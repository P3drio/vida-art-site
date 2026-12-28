# vida-art-site — client product of the jarvis-agency office

This repo holds only VIDA Art's code. Planning, issues, approvals and memory live in `P3drio/jarvis-agency`; open both repos in the same Claude Code session.

- Before work, load the `deploy-vida` skill from jarvis-agency and read its KB map (Grep `^summary:` in `jarvis-agency/docs/kb`); don't explore beyond the files your packet lists.
- Same hard rules as the agency (jarvis-agency `CLAUDE.md`): drafts only, no personal data, no secrets, every price in `jarvis-agency/docs/claims.md`, red test first, draft PRs on branches.
- Never add a form, card field, iframe or tracking pixel: the site links out to Studio Pro in the same tab.
- Components read semantic tokens only; tokens come from the design system artifact.
- English first at the root (`/`); Spanish twin (`tú`) under `/es/` with the same sections in the same order (Pedro, 2026-12-06). Old `/en/*` and Spanish-only URLs redirect in `vercel.json`.
- Header/footer come from `partials/`; regenerate them with `python3 scripts/gen-partials.py`, never edit the HTML partials by hand.
- Styles: one token-based `styles.css`; every band is full-bleed (no inset rounded sections), no `!important` outside the reduced-motion block. Direction (2026-12-23, "the curtain"): every page opens on one flat field of color (`--stage`: curtain red for Academy, deep teal for Consulting); Academy closes on it too. The opening photo hangs in the field at a size its file can hold (max 640 px wide), never stretched and never under text. White paper between, one near-black "house" band for La Huella/events, gold only as a small accent. On the home page the disciplines are links inside the hero. No photo twice on a page. No eyebrows, arrows, 01/02/03, glass, glow, card shadows or scroll reveals (`scripts/check-site.js` guards part of this). Consulting is the editorial variant (teal opening with the facts, ivory paper, brass rules, square corners, no photo behind or beside its home H1).
- Motion: three moments only, all gated by `prefers-reduced-motion`: the opening photo parting like a curtain, the page figure (standing on the photo's top edge) and her ribbon (`assets/lines.js`, which also adds the footer "Pause animations" button for WCAG 2.2.2), and the cross-fade between pages. `assets/playbill.js` answers the visitor (hover, focus) on the home page.
- Logo: always the original artwork as a still image, never animated or redrawn by a script (Pedro, 2026-12-23). Consulting's header uses the same mark in darker ink.
- Photos: only VIDA's own, self-hosted in `assets/img/`; never stock or AI images shown as VIDA; keep the photographer credit on the piano photo. EN/ES twins are listed once in `scripts/routes.js`.
