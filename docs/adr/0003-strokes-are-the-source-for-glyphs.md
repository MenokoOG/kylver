# 0003: Strokes are the single source for glyphs
Date: 2026-12-23 · Status: Accepted

## Context
Kylver draws each rune in lessons, scores a learner's carving of it, and combines runes into bindrunes. Device fonts draw runes differently, and some devices have no runic font at all.

## Decision
We will store each rune as strokes: lists of points on a 100 by 100 grid, with the origin at the top left. Lessons, carving and bindrunes all read the same strokes. The Unicode character is kept for text, search and screen readers, and never for the drawn shape.

## Alternatives considered
- A web font. Good for text, but it can't score a drawing or join two runes on one stave. We'd add one if runic text ever has to appear in running prose.
- One SVG file per rune. It draws well, but scoring would have to recover strokes from path data.

## Consequences
One correction fixes a rune everywhere. The shapes are straight-line models of runes that carvers cut in many ways, so real variants have to be added as we source them. Point order doesn't mean stroke order, which isn't graded.

## Related
Spec, Drawing section.
