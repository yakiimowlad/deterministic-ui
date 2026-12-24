# Deterministic UI

A small skill for AI-assisted interface design and frontend development: use native layout constraints instead of guessed coordinates, and measure rendered geometry.

- [SKILL.md](SKILL.md) — layout rules, component reuse, icon alignment, and acceptance criteria.
- [audit.mjs](audit.mjs) — a browser-side helper for measuring the centers of icon-only buttons.

## Usage

Copy this repository's `SKILL.md` and `audit.mjs` into a skill folder named `deterministic-ui`, or give the instructions to the coding agent directly. Apply the skill whenever building or reviewing a UI.

For web UI, mark icon-only buttons with `data-icon-button` and their icon with `data-icon`, then import and call `auditIconButtons(document)` in a browser test. The default center tolerance is 0.5 CSS pixels per axis. The helper measures bounding boxes, not the actual painted shape of the SVG; check viewBox and path geometry separately.

The goal is not to make every element strictly geometric. Optical corrections for asymmetric glyphs are valid when intentional, documented, and reused.
