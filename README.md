# vida-art-site

Bilingual (ES/EN) website for VIDA Art, built and run by the jarvis-agency office (ADR 0019). Static, link-out only: enrollment, payments and children's data live in Studio Pro, never here.

- Plan, issues, gates, SOPs: `P3drio/jarvis-agency` (`docs/kb/artifact-vida-plan.md`, skill `deploy-vida`)
- Design system: https://claude.ai/artifact/MJcFN4wM6icL8Q9UhE6Xds (source of truth for tokens)
- Hosting: Vercel, production at https://vida-art-site.vercel.app (deploys from `main`; every PR gets a preview). Static HTML + `styles.css`; `node scripts/build-static.js` renders the shared header/footer from `partials/` into `dist/` (Vercel runs it).
- Pages: English at `/` (`/enrollment/`, `/academy/programs/`…), Spanish under `/es/` (`/es/inscripcion/`, `/es/academy/programas/`…). Photos in `assets/img/` (EXIF stripped), logos in `brand/logo/` (Academy and Consulting wordmarks), fonts self-hosted in `assets/fonts/` (OFL).
- Local preview: `node scripts/build-static.js && python3 -m http.server -d dist`.

No personal data and no secret values in this repo. Env var names go in `.env.example`.

Consulting's own domain (vidaartconsulting.com): set `CONSULTING_ORIGIN=https://vidaartconsulting.com` in Vercel so Consulting pages get canonical/og URLs on that domain; then add the domain to the Vercel project and a host-based redirect of `/` → `/consulting/` and `/es/` → `/es/consulting/` in `vercel.json`. Check: `node tests/consulting-domain.test.js`.
