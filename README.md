# vida-art-site

Bilingual (ES/EN) website for VIDA Art, built and run by the jarvis-agency office (ADR 0019). Static, link-out only: enrollment, payments and children's data live in Studio Pro, never here.

- Plan, issues, gates, SOPs: `P3drio/jarvis-agency` (`docs/kb/artifact-vida-plan.md`, skill `deploy-vida`)
- Design system: https://claude.ai/artifact/MJcFN4wM6icL8Q9UhE6Xds (source of truth for tokens)
- Deploys: GitHub Actions → VIDA's own Vercel Pro team. Previews on draft PRs; production only through the protected `production` environment after the ship gate.

No personal data and no secret values in this repo. Env var names go in `.env.example`.
