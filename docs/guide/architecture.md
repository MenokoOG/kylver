# Architecture

Kylver is Next.js 16, React 19 and strict TypeScript. Every page is prebuilt, so lessons don't depend on a server. There is no database, no account and no tracking.

## The folders

| Folder | What's in it |
|---|---|
| `content/` | Runes, poem stanzas, legends, inscriptions, gods, lore, the nine worlds, articles and sources, as typed files. |
| `src/domain/` | The rules, in plain TypeScript with no React and no network. |
| `src/ui/` | React components: the stone, the rune scene, carving, practice, the rune writer, bindrunes, progress, the menu and the graphics. |
| `src/app/` | Pages and API routes. Thin: a page picks content and hands it to components. |
| `src/server/` | Code that only runs on the server: the security headers, the guide reader, and the AI calls for the rune voices and the tutor, with their budget gate. |
| `scripts/` | The content check and the screenshot script. |
| `tests/` | Browser tests. |
| `docs/adr/` | Why things are the way they are. |
| `docs/guide/` | These pages. |

## Which way the code points

`src/domain` depends on nothing but itself and zod. A lint rule fails the build if it imports React, Next.js, or anything from `app`, `ui` or `server`. That keeps the rules testable without a browser.

`src/ui` and `src/server` both use `src/domain`. `src/app` uses all three. Content is plain data that everything reads and only the content check judges.

## The domain

| Folder | What it decides |
|---|---|
| `strokes/` | Whether a drawing matches a rune, and which piece is missing. |
| `review/` | When a rune is due, and what a practice session asks. |
| `scene/` | The recall questions and the inscription for a rune's scene. |
| `progress/` | The shape of saved progress, with versions and renamed runes. |
| `writing/` | Spelling Latin letters in runes. |
| `bindrune/` | Composing runes into one figure. |
| `reading/` | The reading score and its 80% pass mark. |
| `lore/` | Which gods and notes link to a rune. |
| `voice/` | A rune's instructions, the price table and the request shape. |
| `tutor/` | The passages made from the content, the search over them, and the tutor's instructions. |
| `markdown/` | The small markdown reader behind these pages. |

`content-schema.ts` and `content-check.ts` sit at the top and define what valid content is.

## One source for every glyph

A rune is stored once, as strokes on a 100 by 100 grid. The same strokes draw the glyph, score your carving and build bindrunes. No rune comes from a font. The logo, the icon and the name in runes on the home page are drawn the same way, as SVG.

## Pages are prebuilt

Each page is built ahead of time, including one page per rune, god, lore note and guide page. The only code that runs per request is under `src/app/api/`:

- `/api/health`, which answers 200 and calls nothing;
- `/api/voice` and `/api/voice/status`, for the rune voices;
- `/api/tutor` and `/api/tutor/status`, for the tutor.

Progress never reaches the server. It lives in the browser.

## These pages

The guide is markdown in `docs/guide/`. `src/domain/markdown/parse.ts` reads it into a small tree, and `src/ui/docs/Markdown.tsx` draws the tree as React elements. HTML in a page stays text, so a guide page can't carry a script. A link may go to this site, to another guide page or to an `https` address.

## Testing

- Unit tests sit next to the code as `*.test.ts` and `*.test.tsx`. Coverage has an 80% floor on lines, functions, branches and statements.
- Browser tests in `tests/` carve all 24 runes by touch and by mouse, carve one by keyboard alone, and scan the screens against WCAG 2.2 AA in light and dark.
- The AI code is tested against a fake model. No test spends money.

## Decisions

Each significant choice has a short record in `docs/adr/`.

- [0001: Record architecture decisions](https://github.com/MenokoOG/kylver/blob/main/docs/adr/0001-record-architecture-decisions.md)
- [0002: One stone, one loop](https://github.com/MenokoOG/kylver/blob/main/docs/adr/0002-one-stone-one-loop.md)
- [0003: Strokes are the single source for glyphs](https://github.com/MenokoOG/kylver/blob/main/docs/adr/0003-strokes-are-the-source-for-glyphs.md)
- [0004: Rune voices run behind a budget gate](https://github.com/MenokoOG/kylver/blob/main/docs/adr/0004-rune-voices-behind-a-budget-gate.md)
- [0005: Host on Render](https://github.com/MenokoOG/kylver/blob/main/docs/adr/0005-host-on-render.md)
- [0006: The tutor answers from retrieved content](https://github.com/MenokoOG/kylver/blob/main/docs/adr/0006-tutor-answers-from-retrieved-content.md)
