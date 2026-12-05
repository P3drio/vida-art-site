# vida-art-site — client product of the jarvis-agency office

This repo holds only VIDA Art's code. Planning, issues, approvals and memory live in `P3drio/jarvis-agency`; open both repos in the same Claude Code session.

- Before work, load the `deploy-vida` skill from jarvis-agency and read its KB map (Grep `^summary:` in `jarvis-agency/docs/kb`); don't explore beyond the files your packet lists.
- Same hard rules as the agency (jarvis-agency `CLAUDE.md`): drafts only, no personal data, no secrets, every price in `jarvis-agency/docs/claims.md`, red test first, draft PRs on branches.
- Never add a form, card field, iframe or tracking pixel: the site links out to Studio Pro in the same tab.
- Components read semantic tokens only; tokens come from the design system artifact.
- Spanish first (`tú`), English twin under `/en`.
