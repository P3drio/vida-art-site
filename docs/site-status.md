# VIDA site status (2026-12-05)

Production: https://vida-art-site.vercel.app (Vercel, deploys from `main`). Stack: static HTML + `scripts/build-static.js` (ADR 0021 in jarvis-agency).

## Structure (2026-12-06)
English is the primary language at `/`; Spanish lives under `/es/`. Old `/en/*` URLs and Spanish-only slugs (`/inscripcion/`, `/academy/programas/`…) redirect permanently (`vercel.json`).
Every page: utility bar (VIDA Art Academy | VIDA Art Consulting, phone, EN|ES), sticky header with the brand's own logo (VIDA ART ACADEMY or VIDA ART CONSULTING), 6-link menu + one CTA, mobile menu button, skip link, full-bleed bands, shared footer.
Enrollment: `/enrollment/`, `/es/inscripcion/` (4 steps, link out to Studio Pro, no forms).

## Open items for Pedro / VIDA
- Image consent for photos of minors (ship gate).
- Hip Hop photo (card shows a placeholder; the available photo was excluded).
- Confirm campus list, schedules and fees; Studio Pro classes active.
- Social URLs taken from the current site: confirm each one.
