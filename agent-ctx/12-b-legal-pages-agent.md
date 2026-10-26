# Task 12-b — legal-pages-agent

## Task
Privacy / Terms / Refund / Disclaimer pages for CarMaxx Car Detailing Studio (Next.js 16 App Router, dark theme).

## Files owned & created (nothing else touched)
- src/app/privacy-policy/page.tsx
- src/app/terms-and-conditions/page.tsx
- src/app/refund-and-cancellation/page.tsx
- src/app/disclaimer/page.tsx

## Approach
- Read worklog.md (all prior tasks), src/lib/site.ts, legal-doc.tsx, page-shell.tsx, cta-band.tsx before writing.
- Every page: server component + `export const metadata` (title via layout template "| CarMaxx Latur", ~150-char description with Latur keyword, canonical `${SITE.url}${path}`, per-page openGraph title/description/url) wrapped in `<PageShell>` → `<LegalDoc eyebrow="Legal">` → numbered `LegalSection` blocks with `<p>` + `<LegalList>` → closing `<CtaBand>` (customized per page).
- Reused SITE constants for address (SITE.address.full), phone (SITE.phoneDisplay, tel: links), email (mailto), hours (SITE.hours.display) and waLink() for contextual WhatsApp deep links. No invented business facts — prices (₹19,999 PPF / ₹9,999 ceramic / ₹1,499 PDR), Garware Plus/Premium/Titanium, up-to-10-yr e-warranty, up-to-5-yr coatings, CMX-XXXXXX refs, Cash/UPI/Card/EMI, DPDP Act 2023, Consumer Protection Act 2019, Maharashtra jurisdiction all from the brief + site.ts.
- Section counts: Privacy 12 (10 content + Changes + Grievance), Terms 12 ("About these terms" folded into LegalDoc intro so numbering stays ≤12), Refund 12 (cancellation split into before-work/during/after-completion), Disclaimer 9.
- Plain-English, consumer-friendly tone; sequential LegalSection n=1..N; end sections "Changes..." + "Contact & grievance officer" on every page.
- react/no-unescaped-entities is off in this project's eslint config (verified), so straight apostrophes/quotes in JSX text are lint-safe.

## Verification
- bun run lint: clean for all 4 of my files (scoped `bunx eslint <my files>` → exit 0). NOTE: project-wide `bun run lint` shows 3 errors in `scripts/vlm-review-12a.cjs` (require() imports) — that file belongs to agent 12-a, not me.
- curl: /privacy-policy 200, /terms-and-conditions 200, /refund-and-cancellation 200, /disclaimer 200; titles/canonicals/descriptions verified in SSR HTML; section counts verified (12/12/12/9 LegalSection headings).
- dev.log: no errors after fixes.

## Bug found & fixed (worth knowing for anyone using LegalList)
- Initial build emitted one React dev warning per legal page: "Each child in a list should have a unique key prop". Isolated by binary-search on a temp privacy page: the trigger is passing JSX fragments (<>...</>) inside `LegalList items={[...]}` array literals — React 19 validates keys on element arrays passed as props, even before LegalList maps them into keyed <li>.
- Fix: use `<Fragment key="...">...</Fragment>` (import { Fragment } from "react") for every array item that is a JSX element. Plain string items don't need keys.
- Recommendation to other agents using LegalList / similar `items: ReactNode[]` APIs: never put bare <>...</> fragments in the items array — use keyed <Fragment>.

## Notes for other agents
- Routes were already in sitemap.ts and LEGAL_LINKS (footer) from Task 11 — no edits needed there.
- Legal pages import CtaBand (client) under server pages — fine in App Router; metadata unaffected.
