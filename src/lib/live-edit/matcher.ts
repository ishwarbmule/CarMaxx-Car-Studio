/**
 * live-edit source matcher — ported from github.com/lakshya1282/live-edit
 * (scripts/live.mjs) and adapted for in-process use by the Website Management
 * admin APIs.
 *
 * Matches visible rendered text against raw source patterns (handling HTML
 * entities, smart/straight quotes and template-string escapes), disambiguates
 * repeated text using sibling card context, and writes replacements straight
 * back into the source files — which the dev server then hot-reloads.
 *
 * Server-only module (uses node:fs).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

/** Directories never searched for source text. */
const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  ".nuxt",
  ".svelte-kit",
  ".live",
  ".agent",
  ".vercel",
  ".turbo",
  "coverage",
  "out",
  // project-specific exclusions: built assets, infra, and the admin panel itself
  "public",
  "mini-services",
  "db",
  "prisma",
]);

/** Path prefixes (relative, forward-slash) never searched. */
const SKIP_PREFIXES = ["src/app/admin", "src/app/api"];

/** Text-ish source extensions that can hold visible site copy. */
const EXT = new Set([
  ".html",
  ".htm",
  ".jsx",
  ".tsx",
  ".js",
  ".ts",
  ".mjs",
  ".vue",
  ".svelte",
  ".astro",
  ".mdx",
  ".md",
  ".json",
]);

const SKIP_FILES = new Set([
  "package.json",
  "package-lock.json",
  "pnpm-lock.yaml",
  "yarn.lock",
  "bun.lock",
  "bun.lockb",
  "tsconfig.json",
  "next.config.ts",
]);

/* ------------------------------ mutation lock ------------------------------ */

let chain: Promise<unknown> = Promise.resolve();

/** Serializes all source-file mutations so concurrent saves can't interleave. */
export function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const p = chain.then(fn, fn);
  chain = p.catch(() => undefined);
  return p;
}

/* -------------------------------- file walk -------------------------------- */

export interface SourceMatch {
  file: string;
  index: number;
  length: number;
  line: number;
  src: string;
}

function* walk(dir: string): Generator<string> {
  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (e.name.startsWith(".") || SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    const rel = path.relative(ROOT, p).split(path.sep).join("/");
    if (SKIP_PREFIXES.some((pre) => rel === pre || rel.startsWith(pre + "/"))) continue;
    if (e.isDirectory()) {
      yield* walk(p);
    } else if (EXT.has(path.extname(e.name)) && !SKIP_FILES.has(e.name)) {
      try {
        if (fs.statSync(p).size < 500_000) yield p;
      } catch {
        /* unreadable — skip */
      }
    }
  }
}

/* ------------------------------- text matching ------------------------------ */

/**
 * Builds a regex matching the visible text as it may be written in source:
 * entities (&apos; &amp; &quot;), curly vs straight quotes, JSX line breaks.
 */
export function textRegex(text: string): RegExp {
  const t = text.trim();
  const words = t.split(/\s+/).map((w) =>
    [...w]
      .map((ch) => {
        if (ch === "'" || ch === "’" || ch === "‘")
          return "(?:'|’|‘|&apos;|&#39;|&rsquo;|&lsquo;|\\\\')";
        if (ch === '"' || ch === "“" || ch === "”")
          return '(?:"|“|”|&quot;|&ldquo;|&rdquo;|\\\\")';
        if (ch === "&") return "(?:&amp;|&)";
        if (ch === "<") return "(?:&lt;|<)";
        if (ch === ">") return "(?:&gt;|>)";
        if (ch === " ") return "(?:\\u00a0|&nbsp;| )";
        return ch.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&");
      })
      .join("")
  );
  const first = /^\w/.test(t) ? "(?<![\\w])" : "";
  const last = /\w$/.test(t) ? "(?![\\w])" : "";
  return new RegExp(first + words.join("\\s+") + last, "g");
}

/** True when no closing bracket / closing tag separates positions a and b,
 *  i.e. both live inside the same object literal, array item or JSX element. */
function sameBlock(src: string, a: number, b: number): boolean {
  const seg = src.slice(Math.min(a, b), Math.max(a, b));
  let depth = 0;
  for (let i = 0; i < seg.length; i++) {
    const c = seg[i];
    if (c === "{" || c === "[" || c === "(") depth++;
    else if (c === "}" || c === "]" || c === ")") {
      if (--depth < 0) return false;
    } else if (c === "<") {
      if (seg[i + 1] === "/") {
        if (--depth < 0) return false;
      } else if (/[A-Za-z]/.test(seg[i + 1] || "")) depth++;
    } else if (c === "/" && seg[i + 1] === ">") {
      if (--depth < 0) return false;
    }
  }
  return true;
}

/**
 * When the same text appears several times, pick the occurrence whose
 * neighbourhood in the file contains the most sibling texts from the same card.
 */
function disambiguate(matches: SourceMatch[], ctx: string[]): SourceMatch | null {
  if (!ctx || !ctx.length) return null;
  const cache = new Map<string, number[]>();
  const positions = (src: string, c: string): number[] => {
    const k = c + "\u0000" + src.length;
    if (!cache.has(k)) {
      const re = textRegex(c);
      const out: number[] = [];
      let x: RegExpExecArray | null;
      while ((x = re.exec(src))) {
        out.push(x.index);
        if (!x[0].length) re.lastIndex++;
      }
      cache.set(k, out);
    }
    return cache.get(k) as number[];
  };
  const scored = matches
    .map((m) => {
      let s = 0;
      for (const c of ctx) {
        if (c.trim().length < 3) continue;
        const ps = positions(m.src, c);
        if (!ps.length) continue;
        let best = 0;
        for (const p of ps) {
          const d = Math.abs(p - m.index);
          if (d >= 300) continue;
          best = Math.max(best, (1 / (1 + d / 60)) * (sameBlock(m.src, p, m.index) ? 1 : 0.15));
        }
        s += best;
      }
      return { m, s };
    })
    .sort((a, b) => b.s - a.s);
  if (scored[0].s > 0.05 && scored[0].s > (scored[1] ? scored[1].s * 1.2 : 0)) return scored[0].m;
  return null;
}

export interface FindResult {
  matches: SourceMatch[];
  scanned: number;
}

/** All parseable JS/TS source files in the project (for the AST auto-apply). */
export function parseableFiles(): string[] {
  const exts = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"]);
  const out: string[] = [];
  for (const f of walk(ROOT)) {
    if (exts.has(path.extname(f))) out.push(f);
  }
  return out;
}

/** Finds every source occurrence of the visible text across the project. */
export function findMatches(oldText: string): FindResult {
  const re0 = textRegex(oldText);
  const out: SourceMatch[] = [];
  let scanned = 0;
  for (const file of walk(ROOT)) {
    scanned++;
    let src: string;
    try {
      src = fs.readFileSync(file, "utf8");
    } catch {
      continue;
    }
    const re = new RegExp(re0.source, "g");
    let m: RegExpExecArray | null;
    while ((m = re.exec(src))) {
      out.push({
        file,
        index: m.index,
        length: m[0].length,
        line: src.slice(0, m.index).split("\n").length,
        src,
      });
      if (m[0].length === 0) re.lastIndex++;
    }
  }
  return { matches: out, scanned };
}

/** Escapes new text so it stays valid inside the quoting / markup context. */
function escapeFor(file: string, before: string, text: string): string {
  const ext = path.extname(file);
  if (before === '"' || before === "'" || before === "`") {
    let t = text.replace(/\\/g, "\\\\").replace(new RegExp(before, "g"), "\\" + before);
    if (before === "`") t = t.replace(/\$\{/g, "\\${");
    return t.replace(/\n/g, "\\n");
  }
  if ([".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte", ".astro", ".mdx"].includes(ext)) {
    let t = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    if ([".jsx", ".tsx", ".svelte", ".astro", ".mdx"].includes(ext))
      t = t.replace(/\{/g, "{'{'}").replace(/\}/g, "{'}'}");
    return t;
  }
  return text;
}

export type ApplyResult =
  | { status: "applied"; file: string; line: number; scanned: number }
  | { status: "notfound"; scanned: number }
  | { status: "ambiguous"; candidates: string[]; scanned: number };

/** Locates `oldText` and rewrites it to `newText` in the matching source file. */
export function applyText(oldText: string, newText: string, ctx?: string[]): ApplyResult {
  const found = findMatches(oldText);
  const scanned = found.scanned;
  let matches = found.matches;
  if (matches.length === 0) return { status: "notfound", scanned };
  if (matches.length > 1) {
    const pick = disambiguate(matches, ctx ?? []);
    if (!pick) {
      return {
        status: "ambiguous",
        scanned,
        candidates: matches.slice(0, 8).map((m) => `${path.relative(ROOT, m.file)}:${m.line}`),
      };
    }
    matches = [pick];
  }
  const m = matches[0];
  const before = m.src[m.index - 1];
  const rep = escapeFor(m.file, before, newText);
  fs.writeFileSync(m.file, m.src.slice(0, m.index) + rep + m.src.slice(m.index + m.length));
  return { status: "applied", file: path.relative(ROOT, m.file), line: m.line, scanned };
}
