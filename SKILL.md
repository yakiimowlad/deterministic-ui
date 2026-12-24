---
name: deterministic-ui
description: Generate, edit and review UI using native layout constraints, reusable components and measured geometry. Apply to HTML, CSS, React, native apps, Figma and other UI work.
---
# Deterministic UI

## Required workflow
1. Inspect existing components, tokens and layout conventions before editing.
2. Express spatial intent as native constraints: center, gap, fill, hug, alignment, intrinsic sizing. Prefer existing components.
3. For icon-only buttons use a shared IconButton with two-axis centering, explicit icon size, symmetric padding, and no incidental line-height or flex shrink. On web prefer `display: inline-grid; place-items: center` and `svg { display: block; }`. In Figma use Auto Layout with both axes centered; in native UI use equivalent layout primitives.
4. Do not approximate centering with top/left offsets, asymmetric margins, padding or corrective transforms. Absolute positioning is valid for intentional overlays, freeform graphics and anchored layers; use constraints where possible.
5. Inspect SVG viewBox and artwork bounds separately. Symmetric glyphs must be geometrically centered; optical adjustments for asymmetric glyphs must be documented and reusable, not guessed per instance.
6. Use gap and shared spacing tokens, intrinsic sizing and responsive layout. Preserve accessibility, hit targets, focus states, and existing design system.
7. Verify rendered geometry after fonts load at representative viewport sizes and interaction states. On web use browser automation and the included audit helper. Check intended alignment, gaps, overflow and unintended overlap. Do not claim checks were run if tools are unavailable.
8. Fix root causes and rerun checks. Report remaining defects and untested states. Do not change unrelated UI.

## Acceptance
For explicitly centered symmetric icon buttons, center delta on each axis <= 0.5 CSS px (or equivalent logical units). Treat this as a configurable default, not an optical alignment metric. No unintended overflow or overlap. Respect intentional scrolling and documented exceptions.

## Web audit
Mark icon-only buttons with `data-icon-button` and their icon element with `data-icon`. Run `audit.mjs` in the browser context (or import its function into a browser test). It measures element boxes, not painted SVG paths; inspect glyph geometry separately. Existing projects may adapt selectors instead of changing markup.
