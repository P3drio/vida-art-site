# vida-art-site — client product of the jarvis-agency office

This repo holds only VIDA Art's code. Planning, issues, approvals and memory live in `P3drio/jarvis-agency`; open both repos in the same Claude Code session.

- Before work, load the `deploy-vida` skill from jarvis-agency and read its KB map (Grep `^summary:` in `jarvis-agency/docs/kb`); don't explore beyond the files your packet lists.
- Same hard rules as the agency (jarvis-agency `CLAUDE.md`): drafts only, no personal data, no secrets, every price in `jarvis-agency/docs/claims.md`, red test first, draft PRs on branches.
- Never add a form, card field, iframe or tracking pixel: the site links out to Studio Pro in the same tab.
- Components read semantic tokens only; tokens come from the design system artifact.
- English first at the root (`/`); Spanish twin (`tú`) under `/es/` with the same sections in the same order (Pedro, 2026-12-06). Old `/en/*` and Spanish-only URLs redirect in `vercel.json`.
- Header/footer come from `partials/`; regenerate them with `python3 scripts/gen-partials.py`, never edit the HTML partials by hand.
- Main landing page (Pedro, 2026-12-28): Consulting is at `/` and `/es/`, with one band under the facts that sends families to the classes. The dancers page is `/academy/`. `/consulting/` redirects to `/`; Consulting subpages stay under `/consulting/`.
- Styles: one token-based `styles.css`; every band is full-bleed (no inset rounded sections), no `!important` outside the reduced-motion block. Direction (Pedro, 2026-12-28, "the dancers"): the Academy page (`/academy/`) is white like the studio photo, the two dancers span it, and deep wine from the logo (`--stage`, never blue; Pedro, 2026-12-28) opens the gallery of six classes, each linking to Programs. Inner pages with a photo open on that wine (deep teal for Consulting), photo at a size its file can hold, never under text. Red closes. Fraunces for headings, Source Sans 3 for text, pill buttons. One header nav (no utility bar). No photo twice on a page. No eyebrows, arrows, 01/02/03 decoration, glass, glow, card shadows or scroll reveals (`scripts/check-site.js` guards part of this). Consulting is the editorial variant (teal opening with the facts, ivory paper, brass rules, square corners, no photo behind or beside its home H1).
- Motion: two moments only, gated by `prefers-reduced-motion`: the home photo arriving once and the cross-fade between pages. No looping animation and no figures or ribbon.
- Logo: always the original artwork as a still image, never animated or redrawn by a script (Pedro, 2026-12-23). Consulting's header uses the same mark in darker ink.
- Photos: only VIDA's own, self-hosted in `assets/img/`; never stock or AI images shown as VIDA; keep the photographer credit on the piano photo. EN/ES twins are listed once in `scripts/routes.js`.
