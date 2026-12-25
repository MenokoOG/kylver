# Getting started

Kylver is a Next.js app. It runs on your own computer with one install and one command. It needs no account, no database and no API key.

## What you need

- Node 24. The repo's `.nvmrc` says so, and `nvm use` picks it up.
- npm, which comes with Node.
- Git.

## Run it

```bash
git clone https://github.com/MenokoOG/kylver.git
cd kylver
npm ci
npm run dev
```

Then open http://localhost:3000 in a browser. The stone with all 24 runes is the home page.

## Try it on a phone

Carving is made for a finger, so a phone is the real test. Build first, serve on all interfaces, and open `http://<this computer's address>:3000` on a phone on the same network. A firewall may need to allow the port.

```bash
npm run build && npx next start --hostname 0.0.0.0
```

## Run the checks

CI runs every one of these on each push. Run them before you send a change.

```bash
npm run lint
npm run typecheck
npm test
npm run check:content
npm run build
npx playwright install chromium
npm run test:browser
```

| Command | What it does |
|---|---|
| `npm run lint` | ESLint with no warnings allowed. |
| `npm run typecheck` | Strict TypeScript over the whole repo. |
| `npm test` | Unit tests with Vitest. Coverage under 80% fails the run. |
| `npm run check:content` | Checks every rune, claim and source. It also runs at the start of every build. |
| `npm run build` | The production build. Every page is prebuilt. |
| `npm run test:browser` | Playwright tests on a desktop and a phone size, with accessibility scans. It needs a build first. |

Two things to know. Run `npx playwright install chromium` once, the first time. And don't run `typecheck` and `build` at the same moment, because both write to `.next`.

## The AI part is off by default

Each rune has a talk page where an AI plays the rune. It calls the Claude API, which costs money, so it rests until you set an API key. The lessons never depend on it. [Rune voices and the budget gate](rune-voices.md) covers how to turn them on and what keeps the spend under a cap.

The tutor page at `/tutor` answers questions from Kylver's own content. With no API key it still finds the matching passages and shows them as written. [The tutor](tutor.md) explains how.

## Where to go next

- [How Kylver teaches](how-kylver-teaches.md) for what a learner sees.
- [Content and sources](content-and-sources.md) before you touch anything in `content/`.
- [Architecture](architecture.md) for a map of the code.
