# VIDA site status (2026-12-07)

Production: https://vida-art-site.vercel.app (Vercel, deploys from `main`). Stack: static HTML + `scripts/build-static.js` (ADR 0021 in jarvis-agency).

## Structure (2026-12-06)
English is the primary language at `/`; Spanish lives under `/es/`. Old `/en/*` URLs and Spanish-only slugs (`/inscripcion/`, `/academy/programas/`…) redirect permanently (`vercel.json`).
Every page: utility bar (VIDA Art Academy | VIDA Art Consulting, phone, EN|ES), sticky header with the brand's own logo (VIDA ART ACADEMY or VIDA ART CONSULTING), 6-link menu + one CTA, mobile menu button, skip link, full-bleed bands, shared footer.
Enrollment: `/enrollment/`, `/es/inscripcion/` (4 steps, link out to Studio Pro, no forms).

## Photos and checks (2026-12-07)
- Pexels stock photos removed from all 12 pages; neutral placeholders mark 10 photo slots. Shot list and swap steps: `docs/photo-plan.md`.
- Hip Hop card uses the same neutral placeholder (slot `class-hip-hop`); class grids are 3 columns on desktop (9 dance + 6 music cards, no orphan card).
- Class photos on Programs are 800×600 WebP (1.1 MB of JPG down to 0.4 MB).
- Accessibility (axe, WCAG 2.2 AA, 13 key pages EN/ES, desktop): 0 violations. Fixed: utility bar is a labelled landmark, Store skip link reaches `#main`, Store "More options" links start their accessible name with the visible text.
- Guardrails: `node scripts/check-site.js` (no Pexels, skip-link targets, placeholder slots listed in the plan).

## Open items for Pedro / VIDA
- Before the domain leaves GoDaddy: self-host the 2 photos still loaded from `img1.wsimg.com` (see `docs/photo-plan.md`).
- VIDA's own photos for the 10 slots in `docs/photo-plan.md`.
- Image consent for photos of minors (ship gate).
- Confirm campus list, schedules and fees; Studio Pro classes active.
- Social URLs taken from the current site: confirm each one.
