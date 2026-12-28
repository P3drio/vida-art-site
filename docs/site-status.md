# VIDA site status (2026-12-07)

Production: https://vida-art-site.vercel.app (Vercel, deploys from `main`). Stack: static HTML + `scripts/build-static.js` (ADR 0021 in jarvis-agency).

## Structure (2026-12-06)
English is the primary language at `/`; Spanish lives under `/es/`. Old `/en/*` URLs and Spanish-only slugs (`/inscripcion/`, `/academy/programas/`…) redirect permanently (`vercel.json`).
Every page: utility bar (VIDA Art Academy | VIDA Art Consulting, phone, EN|ES), sticky header with the brand's own logo (VIDA ART ACADEMY or VIDA ART CONSULTING), 6-link menu + one CTA, mobile menu button, skip link, full-bleed bands, shared footer.
Enrollment: `/enrollment/`, `/es/inscripcion/` (4 steps, link out to Studio Pro, no forms).

## Redesign and checks (2026-12-23)
- VIDA's own stage photos hang in every Academy opening; 16 GoDaddy hotlinks replaced with local files; direction and motion rules are in `CLAUDE.md`, photos in `docs/photo-plan.md`.
- axe (WCAG 2.0, 2.1 and 2.2 A/AA) on all 44 pages at 375 and 1440 px: 0 violations. No console errors, missing files or horizontal overflow. Text over photos still needs a person's eye: axe cannot measure it.
- Guardrails: `node scripts/check-site.js`, `node scripts/check-redirects.js`, `node --test tests/*.test.js`.

## Open items for Pedro / VIDA
- Image consent for photos of minors (ship gate) and the other photo items in `docs/photo-plan.md`.
- Confirm campus addresses, schedules and fees; Studio Pro classes active.
- Social URLs taken from the current site: confirm each one.
