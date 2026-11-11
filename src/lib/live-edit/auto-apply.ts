/**
 * live-edit structural auto-apply — replaces the original tool's AI-agent
 * workflow (`live.mjs wait` + `done`) with one-tap application from the admin
 * panel's Website Management queue.
 *
 * Given a pending `duplicate` / `delete` op captured on the site, this engine
 * finds the source node that renders that card — a data entry inside an array
 * (services, packages, reviews, FAQs, brands…) or a static JSX element — and
 * splices it out / clones it using exact AST source ranges, then re-parses the
 * result to guarantee the file still compiles before writing.
 *
 * Server-only module.
 */
import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import { parseableFiles } from "./matcher";

/* ------------------------------ minimal AST types ---------------------------- */

interface Node {
  type: string;
  start?: number;
  end?: number;
  [key: string]: unknown;
}

const PARSE_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"]);
const ITERATION_METHODS = new Set([
  "map",
  "flatMap",
  "forEach",
  "filter",
  "reduce",
  "reduceRight",
  "some",
  "every",
  "sort",
  "find",
  "findIndex",
  "findLast",
]);

export interface StructuralOp {
  type: "duplicate" | "delete";
  text?: string | null;
  parentText?: string[] | null;
}

export type AutoResult =
  | { ok: true; file: string; line: number }
  | { ok: false; error: string };

const norm = (s: string): string => s.replace(/\s+/g, " ").trim();

/* --------------------------------- AST walk --------------------------------- */

/** Is `child` an argument of an array-iteration call like `items.map(...)`? */
function isIterationArg(child: Node, parent: Node | null): boolean {
  if (!parent || parent.type !== "CallExpression") return false;
  const callee = parent.callee as Node | undefined;
  if (!callee || callee.type !== "MemberExpression") return false;
  const prop = callee.property as Node | undefined;
  const name =
    prop && prop.type === "Identifier" ? (prop.name as string) : null;
  if (!name || !ITERATION_METHODS.has(name)) return false;
  const args = parent.arguments as Node[] | undefined;
  return Array.isArray(args) && args.includes(child);
}

const SKIP_KEYS = new Set([
  "loc",
  "range",
  "leadingComments",
  "trailingComments",
  "innerComments",
  "extra",
]);

function walkNode(
  node: Node,
  parent: Node | null,
  insideCb: boolean,
  cb: (n: Node, parent: Node | null, insideCb: boolean) => void
): void {
  cb(node, parent, insideCb);
  for (const key of Object.keys(node)) {
    if (SKIP_KEYS.has(key)) continue;
    const val = node[key] as unknown;
    if (Array.isArray(val)) {
      for (const v of val as unknown[]) {
        if (isNode(v)) walkNode(v, node, insideCb || isIterationArg(v, node), cb);
      }
    } else if (isNode(val)) {
      walkNode(val, node, insideCb || isIterationArg(val, node), cb);
    }
  }
}

function isNode(v: unknown): v is Node {
  return !!v && typeof v === "object" && typeof (v as Node).type === "string";
}

/* -------------------------------- candidates -------------------------------- */

type Candidate =
  | { kind: "object" | "jsx"; node: Node; start: number; end: number }
  | { kind: "string"; node: Node; start: number; end: number; value: string };

function collectCandidates(root: Node): Candidate[] {
  const out: Candidate[] = [];
  walkNode(root, null, false, (n, parent, insideCb) => {
    if (
      parent &&
      parent.type === "ArrayExpression" &&
      Array.isArray(parent.elements) &&
      (parent.elements as Node[]).includes(n) &&
      typeof n.start === "number" &&
      typeof n.end === "number"
    ) {
      if (n.type === "ObjectExpression") {
        out.push({ kind: "object", node: n, start: n.start, end: n.end });
      } else if (n.type === "StringLiteral") {
        out.push({
          kind: "string",
          node: n,
          start: n.start,
          end: n.end,
          value: String(n.value ?? ""),
        });
      }
    }
    if (n.type === "JSXElement" && !insideCb && typeof n.start === "number" && typeof n.end === "number") {
      out.push({ kind: "jsx", node: n, start: n.start, end: n.end });
    }
  });
  return out;
}

/** All string literals / template texts / JSX text inside a candidate subtree. */
function stringsOf(c: Candidate): string[] {
  const out: string[] = [];
  walkNode(c.node, null, false, (n) => {
    if (n.type === "StringLiteral") out.push(String(n.value ?? ""));
    else if (n.type === "TemplateElement") {
      const v = (n as { value?: { cooked?: unknown } }).value;
      if (v && typeof v.cooked === "string") out.push(v.cooked);
    } else if (n.type === "JSXText") out.push(String(n.value ?? ""));
  });
  return out.map(norm).filter(Boolean);
}

/**
 * Scores how well a candidate's own field strings explain the card's visible
 * text (which is the joined blob of everything inside the selected element):
 *  - a field string appearing verbatim inside the card text  -> +1
 *  - a field string that IS the card text (single-text card)  -> +2
 *  - the card text being a truncated part of one longer field -> +1
 */
function scoreCandidate(strings: string[], primary: string): number {
  let score = 0;
  for (const s of strings) {
    if (s.length < 3) continue;
    if (s === primary) score += 2;
    else if (primary.includes(s)) score += 1;
    else if (primary.length >= 8 && s.includes(primary)) score += 1;
  }
  return score;
}

/* ------------------------------- splice helpers ------------------------------- */

/** Removes an array element / JSX element plus one adjacent separator comma. */
function deleteRange(src: string, start: number, end: number): string {
  let s = start;
  let e = end;
  const after = src.slice(e);
  const before = src.slice(0, s);
  const mAfter = /^\s*,\s*/.exec(after);
  const mBefore = /\s*,\s*$/.exec(before);
  if (mAfter) e = e + mAfter[0].length;
  else if (mBefore) s = s - mBefore[0].length;
  return src.slice(0, s) + src.slice(e);
}

function elementIndent(src: string, start: number): string {
  const nl = src.lastIndexOf("\n", start - 1);
  const seg = src.slice(nl + 1, start);
  return /^[ \t]*$/.test(seg) ? seg : "";
}

/** Inserts a (possibly modified) copy right after the element. */
function duplicateRange(src: string, start: number, end: number, modified: string): string {
  const after = src.slice(end);
  const mAfter = /^\s*,\s*/.exec(after);
  if (mAfter) {
    const sep = mAfter[0];
    return src.slice(0, end) + sep + modified + sep + after.slice(sep.length);
  }
  // element is last in its list — append after it with matching indentation
  const indent = elementIndent(src, start);
  return src.slice(0, end) + ",\n" + indent + modified + after;
}

/** Gives a duplicated data entry a fresh unique `id` (and static JSX `key`). */
function bumpIds(snippet: string, src: string): string {
  let out = snippet;
  const idm = /(^|[,{\s])id\s*:\s*(["'])([^"']*)\2/.exec(out);
  if (idm) {
    const quote = idm[2];
    const base = idm[3] || "item";
    let candidate = `${base}-copy`;
    let n = 2;
    while (src.includes(quote + candidate + quote)) candidate = `${base}-copy-${n++}`;
    out = out.replace(idm[0], `${idm[1]}id: ${quote}${candidate}${quote}`);
  }
  const keym = /(\skey\s*=\s*)(\{")?([^"{}]+)("\}?)/.exec(out);
  if (keym) {
    const base = keym[3];
    let candidate = `${base}-2`;
    let n = 3;
    while (src.includes(candidate)) candidate = `${base}-${n++}`;
    out = out.replace(keym[0], `${keym[1]}"${candidate}"`);
  }
  return out;
}

/* ---------------------------------- engine ---------------------------------- */

function parseFile(src: string): Node | null {
  try {
    return parse(src, {
      sourceType: "module",
      plugins: [
        "typescript",
        "jsx",
        ["decorators", { decoratorsBeforeExport: true }],
        "classProperties",
        "optionalChaining",
        "nullishCoalescingOperator",
      ],
    }).program as unknown as Node;
  } catch {
    return null;
  }
}

/**
 * Applies a structural op to source code. Strategy:
 *  1. locate candidate files via the text matcher (fast pre-filter)
 *  2. parse them, collect data-array entries / static JSX elements
 *  3. score against the card's own + sibling texts, require a confident unique winner
 *  4. splice via exact AST ranges, re-parse to validate, write
 */
export function autoApplyStructural(op: StructuralOp): AutoResult {
  // The overlay's op.text is the joined blob of everything visible inside the
  // selected card (all its fields), while parentText holds SIBLING cards'
  // texts — so only op.text identifies this card's own data entry.
  const primary = norm(op.text ?? "");
  if (primary.length < 2) {
    return { ok: false, error: "This card has no text to locate it by — resolve it manually." };
  }

  // Parse every project source file — the card's visible text is a joined
  // blob of its fields, so per-file text pre-filtering is unreliable; project
  // sources are few and small, so parsing them all is cheap and robust.
  const files = parseableFiles().filter((f) => PARSE_EXT.has(path.extname(f))).slice(0, 120);
  if (files.length === 0) {
    return {
      ok: false,
      error:
        "Couldn't find this card's text in the site code — it may come from the database (Our Work items) or be composed at runtime.",
    };
  }

  interface Scored {
    file: string;
    src: string;
    cand: Candidate;
    score: number;
  }
  const scored: Scored[] = [];

  for (const file of files) {
    let src: string;
    try {
      src = fs.readFileSync(file, "utf8");
    } catch {
      continue;
    }
    const ast = parseFile(src);
    if (!ast) continue;
    for (const cand of collectCandidates(ast)) {
      if (cand.kind === "string") {
        // Plain string arrays (e.g. the brand list): exact value match.
        if (cand.value && cand.value === primary) {
          scored.push({ file, src, cand, score: 2 });
        }
        continue;
      }
      const score = scoreCandidate(stringsOf(cand), primary);
      if (score > 0) scored.push({ file, src, cand, score });
    }
  }

  if (scored.length === 0) {
    return {
      ok: false,
      error:
        "Couldn't confidently match this card to a data entry in the code. Edit it manually, then resolve.",
    };
  }

  // Confidence: a single clear winner with a meaningful score (at least two
  // field strings — or one exact — from the card's own text).
  const bestScore = Math.max(...scored.map((s) => s.score));
  const best = scored.filter((s) => s.score === bestScore);
  if (best.length !== 1 || bestScore < 2) {
    const n = best.length > 1 ? best.length : 0;
    return {
      ok: false,
      error: n
        ? `Ambiguous — ${n} equally-matching data entries. Edit it manually, then resolve.`
        : "Match wasn't confident enough (only partial text overlap). Edit it manually, then resolve.",
    };
  }
  const win = best[0];

  try {
    let out: string;
    if (op.type === "delete") {
      out = deleteRange(win.src, win.cand.start, win.cand.end);
    } else {
      const snippet = win.src.slice(win.cand.start, win.cand.end);
      const modified =
        win.cand.kind === "string" ? snippet : bumpIds(snippet, win.src);
      out = duplicateRange(win.src, win.cand.start, win.cand.end, modified);
    }
    // Validate before writing: the file must still parse cleanly.
    if (!parseFile(out)) {
      return { ok: false, error: "Auto-edit would break the file — left untouched. Edit manually." };
    }
    fs.writeFileSync(win.file, out);
    const line = out.slice(0, win.cand.start).split("\n").length;
    return { ok: true, file: path.relative(process.cwd(), win.file), line };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Auto-apply failed" };
  }
}

/* --------------------------- DB-backed card fallback --------------------------- */

export interface DbCardLike {
  id: string;
  title: string;
  carModel?: string | null;
  note?: string | null;
}

/**
 * Tries to match a structural op against DB-driven cards (Work items) using the
 * card's own + sibling texts. Returns the single matching row, if unambiguous.
 */
export function matchDbCard<T extends DbCardLike>(items: T[], op: StructuralOp): T | null {
  const targets = [op.text ?? "", ...(op.parentText ?? [])]
    .map(norm)
    .filter((t) => t.length >= 2);
  if (targets.length === 0) return null;
  const hits: T[] = [];
  for (const it of items) {
    const fields = [it.title, it.carModel ?? "", it.note ?? ""].map(norm).filter(Boolean);
    // op.text is the joined card text, so a field can match either by being
    // the whole text, containing it, or appearing inside it.
    const strong = targets.some(
      (t) =>
        t.length >= 4 &&
        fields.some((f) => f === t || (f.length >= 6 && f.includes(t)) || (f.length >= 3 && t.includes(f)))
    );
    if (strong) hits.push(it);
  }
  return hits.length === 1 ? hits[0] : null;
}
