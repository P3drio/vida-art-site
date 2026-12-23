# vida-art-site — client product of the jarvis-agency office

This repo holds only VIDA Art's code. Planning, issues, approvals and memory live in `P3drio/jarvis-agency`; open both repos in the same Claude Code session.

- Before work, load the `deploy-vida` skill from jarvis-agency and read its KB map (Grep `^summary:` in `jarvis-agency/docs/kb`); don't explore beyond the files your packet lists.
- Same hard rules as the agency (jarvis-agency `CLAUDE.md`): drafts only, no personal data, no secrets, every price in `jarvis-agency/docs/claims.md`, red test first, draft PRs on branches.
- Never add a form, card field, iframe or tracking pixel: the site links out to Studio Pro in the same tab.
- Components read semantic tokens only; tokens come from the design system artifact.
- English first at the root (`/`); Spanish twin (`tú`) under `/es/` with the same sections in the same order (Pedro, 2026-12-06). Old `/en/*` and Spanish-only URLs redirect in `vercel.json`.
- Header/footer come from `partials/`; regenerate them with `python3 scripts/gen-partials.py`, never edit the HTML partials by hand.
- Styles: one token-based `styles.css`; every band is full-bleed (no inset rounded sections), no `!important` outside the reduced-motion block. Direction (2026-12-23, "the stage"): VIDA's own stage photos carry the pages, on white paper and a near-black "house"; curtain red marks actions and La Huella, gold is only a small accent. No eyebrows, arrows, 01/02/03, glass, glow, card shadows or scroll reveals (`scripts/check-site.js` guards part of this). Consulting is the editorial variant (ivory, deep teal ink, brass rules, square corners).
- Motion: three moments only, all gated by `prefers-reduced-motion`: the hero photo's house lights, the logo dancer plus the page figure and her ribbon (`assets/lines.js`, which also adds the footer "Pause animations" button for WCAG 2.2.2), and the cross-fade between pages. `assets/playbill.js` answers the visitor (hover, focus, scroll) on the home page.
- Photos: only VIDA's own, self-hosted in `assets/img/`; never stock or AI images shown as VIDA; keep the photographer credit on the piano photo. EN/ES twins are listed once in `scripts/routes.js`.
