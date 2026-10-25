# CarMaxx Website — Master Plan

## Strategy (from research: findings.md + competitor-research.md)

**Design direction**: Dark premium theme (category standard) — near-black canvas, gloss reflections, brand blue + brand red accents. Logo: CARMAXX (CAR blue / MAXX red), tagline "GLOSS BEYOND LIMITS", Hindi कारमैक्स.

**One-page premium site** (single `/` route) with anchored sections, heavy motion, dual-track booking.

## Section Architecture (top → bottom)
1. Sticky glass header — logo, anchor nav, phone, "Book Now" CTA
2. Hero — generated black-car hero image/video, headline "Gloss Beyond Limits", city SEO line (Car Detailing Studio in Latur), dual CTA, scroll indicator, live "Open now" chip
3. Trust bar — 4.7★ Google, Garware Authorized Studio, animated counters (cars detailed, years, rating), car-brand marquee
4. Services grid — 6 services: PPF, Ceramic Coating, Graphene Coating, Denting (PDR), Painting, Accessories — image cards with hover motion + per-service WhatsApp deep-link
5. Why CarMaxx — Garware e-warranty, authorized studio, trained technicians, transparent pricing (bento grid)
6. Before/After — interactive drag slider (framer-motion) with generated before/after pair
7. Process — 4 steps with scroll-linked progress
8. Packages — transparent pricing by car size (Hatchback/Sedan/SUV) — Maxx Shield (PPF), Maxx Gloss (Ceramic), Maxx Black (Graphene), "starting from" pricing per research
9. Gallery — embla carousel of generated work shots + real storefront photo in About strip
10. Reviews — testimonial cards (4.7★ Google), review marquee
11. FAQ — shadcn accordion (with FAQ schema)
12. Booking — form (name, phone, car model, service, date, message) → POST /api/bookings → saves DB → auto-opens WhatsApp (wa.me) to owner +91 99237 51091 with formatted booking message; plus "instant WhatsApp booking" quick buttons
13. Contact strip — address, hours (10–9), directions link, embedded map (Google Maps embed iframe with place), Instagram link
14. Footer — services, contact, social, warranty note, brand line
15. Sticky mobile bottom bar — Call · WhatsApp · Book Now
16. Floating WhatsApp bubble (desktop)

## Motion System (framer-motion)
- Hero: staggered headline reveal, image scale-in, parallax on scroll
- Scroll reveals: fade+rise for all sections (whileInView)
- Marquees: CSS keyframe infinite scroll (car brands, reviews)
- Counters: animated number count-up
- Before/after: draggable slider handle
- Hover: card lift + image zoom + gloss sweep
- Process: scroll-linked progress line
- Custom "gloss sweep" divider motif (blue→red gradient line)

## Brand Tokens
- bg: #06070B (near black w/ blue undertone), surface #0C0E14, card #10131C
- brand-blue: #2E7DFF (electric blue), brand-red: #FF3131
- text: #F5F7FA, muted: #9AA3B2
- Fonts: Space Grotesk (display), Inter (body) via next/font/google
- Radius: 12-16px cards; generous spacing

## Backend
- Prisma model Booking {id, name, phone, carModel, service, preferredDate, message, status, createdAt}
- POST /api/bookings: zod validate → db.create → returns {booking, whatsappUrl} → client auto-opens wa.me link (formatted message to owner)
- No login needed; single-owner business

## SEO/Marketing (marketing-mode skill)
- Title: "CarMaxx — Car Detailing Studio in Latur | PPF, Ceramic & Graphene Coating"
- LocalBusiness JSON-LD (name/address/geo/phone/hours/rating/sameAs), FAQ schema
- OG card for WhatsApp shares, alt texts w/ keywords, semantic HTML, tel:/wa.me links
- Copy: city keywords woven naturally (Latur, Ausa Rd, Pragati Nagar)

## Images to Generate (z-ai CLI)
1. hero-car.jpg — black SUV in dark studio, water beads, blue+red rim light, wide
2. service-ppf.jpg — hands applying PPF film on hood
3. service-ceramic.jpg — macro water beading on blue paint
4. service-graphene.jpg — glossy black panel, dark
5. service-interior.jpg — interior detailing
6. service-dent.jpg — PDR dent removal tool on panel
7. service-paint.jpg — spray booth painting
8. service-accessories.jpg — car accessories (floor mats/ambient)
9. before.jpg / after.jpg — same car angle: dull/swirl marks vs mirror gloss
10. gallery-1..4 — detailing work shots (polishing, coating applicator, PPF hood strip, foam wash)
11. about-studio — use REAL storefront photo (public/brand/gmaps-cover.jpg)
12. og-card — branded OG image

## Tasks
- [x] 1 Install skills
- [x] 2 Business research + competitor research (subagent)
- [3] Brand system + plan (this file) + logo SVG
- [4] Generate all images (+ try hero video)
- [5] Frontend build (all sections + motion) — main agent
- [6] Backend: prisma + booking API + WhatsApp flow — main agent
- [7] Verify: lint + agent-browser E2E (desktop + mobile) — subagent
- [8] SEO/marketing/technical audit — subagent
- [9] Final REPORT.md (monitor skill) + worklog — main agent
