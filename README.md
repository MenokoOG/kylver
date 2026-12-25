<p align="center">
  <img src="src/app/icon.svg" alt="The Kylver logo: the rune kenaz in gold on a dark tile" width="96">
</p>

<h1 align="center">Kylver</h1>

<p align="center">
  Learn to read the Elder Futhark, the oldest runic alphabet.<br>
  Carve each of the 24 runes with your finger, learn its sound and meaning, and read a real inscription.
</p>

<p align="center">
  <a href="https://github.com/MenokoOG/kylver/actions/workflows/ci.yml"><img src="https://github.com/MenokoOG/kylver/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status"></a>
  <a href="https://github.com/MenokoOG/kylver/releases/latest"><img src="https://img.shields.io/github/v/release/MenokoOG/kylver?sort=semver" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue" alt="License: Apache 2.0"></a>
  <img src="https://img.shields.io/badge/node-24-339933" alt="Node 24">
  <img src="https://img.shields.io/badge/WCAG-2.2%20AA%20scanned-informational" alt="Scanned against WCAG 2.2 AA">
</p>

<p align="center">
  <a href="https://kylver-c5l5.onrender.com"><strong>Live site</strong></a> ·
  <a href="https://kylver-c5l5.onrender.com/docs">Docs</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://github.com/MenokoOG/kylver/releases">Releases</a> ·
  <a href="https://github.com/MenokoOG/kylver/issues">Issues</a>
</p>

![The stone: 24 runes in three rows, 11 of them carved in gold](docs/screenshots/stone-desktop.png)

## About

Kylver is a free, open source web app that teaches the Elder Futhark one rune at a time. It's named after the Kylver Stone, a rune stone from Gotland, Sweden.

It runs in the browser, needs no account, and keeps your progress on your own device. There is no database and no tracking.

Every claim in it carries a label and a source, and the build fails when one is missing.

Kylver is a personal hobby project by Lawrence Jefferson II (Menoko OG).

## Contents

- [Features](#features)
- [How the content stays honest](#how-the-content-stays-honest)
- [Quick start](#quick-start)
- [Checks](#checks)
- [How it's built](#how-its-built)
- [Docs](#docs)
- [Versioning and releases](#versioning-and-releases)
- [Status](#status)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)

## Features

### Learn a rune in five beats

Every rune has a scene: meet it, carve it, read its story, recall it, then read it in a word. Carving works by finger, mouse or keyboard. The app checks your strokes and shows which piece is missing.

<p>
  <img src="docs/screenshots/rune-meet-phone.png" alt="Meeting ansuz: its shape, sound, name and meaning, each with a label and a source" width="260">
  <img src="docs/screenshots/rune-carve-phone.png" alt="Carving ansuz on the stone with a faint guide" width="260">
  <img src="docs/screenshots/rune-story-phone.png" alt="The story of ansuz: its Old English poem stanza, with a note on the poem's date" width="260">
</p>

### Practice, write and bind

- **Practice.** Carved runes come back for review after 1, 3, 7, 16 and 35 days. A miss brings a rune back at once.
- **Write in runes.** Type a word or your name and see it in runes. Tap a rune to open its lesson.
- **Bindrunes.** Read four bindrunes, then build your own from 2 to 4 runes and save it as SVG or PNG. The same runes always give the same file.

<p>
  <img src="docs/screenshots/practice-phone.png" alt="A review question that shows a rune and asks for its sound" width="260">
  <img src="docs/screenshots/write-phone.png" alt="The words kylver stone spelled in runes" width="260">
  <img src="docs/screenshots/bindrune-phone.png" alt="A bindrune built from gebo and ansuz, with buttons to save it" width="260">
</p>

### Gods and lore

22 gods and beings and 19 lore notes, each tied to the runes it's linked with. Every rune's story links to them.

![The gods page, grouped into Aesir, Vanir and others](docs/screenshots/gods-desktop.png)

![Odin's page: summary with sources, functions, domains and linked runes](docs/screenshots/god-desktop.png)

### The nine worlds and the vegvísir

The worlds page sets out what the Poetic Edda and Snorri's Edda say about the nine worlds and the tree Yggdrasil, one cited claim at a time. It says plainly that neither text lists the nine, and that the usual list is a translator's note from 1923.

The vegvísir page covers the "Viking compass". The sources put it in Icelandic books of magic from the 1800s, so the page says it is no rune and far later than the Elder Futhark.

<p>
  <img src="docs/screenshots/worlds-dark-desktop.png" alt="The nine worlds page with a drawing of a tree holding nine lights" width="400">
  <img src="docs/screenshots/vegvisir-dark-desktop.png" alt="The vegvísir page with a modern drawing of the eight-armed stave" width="400">
</p>

### Talk with a rune

Each rune has a talk page. Ask it about its sound, its shape or what the sources say, and it answers in its own voice. An AI plays the rune, working only from the same cited notes as the lesson. It says when a reading is modern, and it turns down fortune-telling. This part needs an API key and is off without one. The lessons never depend on it.

The page also writes out the rune's own words from its lesson: its sound, its meaning and its poem stanza, with the sources underneath. The writing arrives in one of four effects picked at random (smoke, carve, ember or tide), and a button writes it again in another. With the voice on, the words sit above the talk. While a voice is off, they are the whole page.

<p>
  <img src="docs/screenshots/words-dark-desktop.png" alt="Ansuz writing out its own words in glowing ember letters, part of the way through the verse" width="520">
  <img src="docs/screenshots/words-dark-phone.png" alt="The same page on a phone" width="220">
</p>

### Ask the tutor

The tutor page takes a question in your own words. Kylver finds the passages of its own checked content that match, and an AI answers from those passages only. Each answer lists the passages it used, with their labels and sources. When the content has nothing on a question, the tutor says so. With no API key the page still shows the matching passages as written.

### Keep your progress

Progress lives in your browser. The progress page downloads it as a file and brings it back, so clearing the browser doesn't cost you your runes.

### Light or dark

A switch in the menu turns on the dark theme: black mirror glass with gold edges. With no choice saved, Kylver follows your device.

On the landing page all 24 runes rise slowly behind the stone, and the name and tagline gather out of smoke a letter at a time. Anyone whose device asks for reduced motion gets a still page.

![The stone in the dark theme, under the app's name written in runes and mirrored, with faint gold runes floating behind it](docs/screenshots/stone-dark-desktop.png)

![The landing page a second after it opens: the name Kylver still blurred as it gathers out of smoke](docs/screenshots/smoke-dark-desktop.png)

<p>
  <img src="docs/screenshots/rune-meet-dark-phone.png" alt="Meeting ansuz in the dark theme" width="260">
  <img src="docs/screenshots/bindrune-dark-phone.png" alt="Three tiwaz runes stacked on one stave, in the dark theme" width="260">
</p>

## How the content stays honest

Runes attract a lot of confident claims. Kylver holds its own to a few rules, and the build fails when one is broken.

- Every claim carries a label: `historical`, `disputed` or `modern`.
- Every claim cites a source. Wikipedia is refused as a citation.
- Rune names, meanings, gods and lore come from the Elder Futhark Academy data, used as written and labeled `modern`.
- The rune poems are much later than the Elder Futhark. Each stanza is shown with a dated note that says so.
- The Eddas and the vegvísir are later still. Their pages say so at the top, and their drawings are marked as modern.
- Bindrunes on the bindrune page are made by Kylver or by you, and the page says so. None is passed off as a find.
- The write page uses a modern letter-for-letter spelling and says so.
- A rune's voice is an AI, and its page says so. It is given the labeled notes and nothing else, and told to keep modern readings marked as modern.
- The tutor is an AI, and its page says so. It is given only the passages found for the question. The server drops any citation of a passage it didn't send, and the page marks an answer that cites nothing.

## Quick start

Needs Node 24.

```bash
npm ci
npm run dev
```

Then open http://localhost:3000.

To try it on a phone on the same network, build first, serve on all interfaces, and open `http://<this computer's address>:3000`. A firewall may need to allow the port.

```bash
npm run build && npx next start --hostname 0.0.0.0
```

### Turn on the rune voices

The voices call the Claude API, which costs money. Copy `.env.example` to `.env.local` and set `ANTHROPIC_API_KEY`. Then `npm run dev` and open a rune's talk page.

- Every call reserves its worst-case cost against a monthly cap before it is made. The cap is $20 unless `KYLVER_VOICE_CAP_USD` says otherwise. Past the cap the voices rest until the next month.
- A visitor gets 20 messages a day, a talk ends at 20 messages, and a message is 500 characters at most.
- The model is `claude-opus-5-6` unless `KYLVER_VOICE_MODEL` names `claude-sonnet-5-6` or `claude-haiku-5-5`.
- On a local server, spend is counted in the server's memory. That holds for one server and nowhere else, so a production build keeps the voices resting unless it has a shared store. Set `KYLVER_VOICE_STORE=memory` only for a single server you run yourself.
- On a public host, spend is counted in Upstash Redis. Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (the standard token, since the read-only one can't count), plus `TRANSCRIPT_SIGNING_KEY` and `VISITOR_HASH_KEY`, two long random strings of your own. If the store can't be reached, the voices rest and no call is made.
- Kylver stores no chat text. Messages go to Anthropic.
- The tutor at `/tutor` turns on with the same settings. It shares the cap and the daily limit, and a talk with it ends at 10 questions.

### Host it

`render.yaml` describes Kylver as one Render web service on an always-on instance. Creating the service asks for no secrets: Render makes the two signing keys, and the rune voices rest until you add `ANTHROPIC_API_KEY` and the two Upstash settings in the dashboard. Set `KYLVER_CLIENT_IP_HEADER` to the header your host sets with the visitor's address, since the daily limit per visitor counts by it. Any host that runs a Node server works the same way: `npm ci --include=dev && npm run build`, then `npm run start`.

## Checks

```bash
npm run lint
npm run typecheck
npm test                          # unit tests, with an 80% coverage floor
npm run check:content             # also runs at the start of every build
npm run build
npx playwright install chromium   # first time only
npm run test:browser              # needs a build first
```

The browser tests carve all 24 runes by touch and by mouse, carve one by keyboard alone, and scan the screens against WCAG 2.2 AA. CI runs all of the above on every push.

## How it's built

Next.js 16, React 19 and strict TypeScript. Every page is prebuilt, so lessons don't depend on a server. There is no database, no account and no tracking.

| Folder | What's in it |
|---|---|
| `content/` | Runes, poem stanzas, legends, inscriptions, gods, lore, the nine worlds, articles and sources, as typed files. One rune per file. |
| `src/domain/` | The rules, in plain TypeScript with no React and no network: carving score, review schedule and sessions, rune spelling, bindrune composition, reading score, progress, the tutor's search and the content check. A lint rule keeps framework code out. |
| `src/server/voice/` | The budget gate, the signed conversation and the Claude call for a rune's voice. With the tutor's call, the only code that costs money. |
| `src/server/tutor/` | The tutor: finds passages, makes one Claude call through the same gate, and checks every citation. |
| `src/server/docs/` | Reads the guide's markdown for the `/docs` pages. |
| `src/ui/` | The stone, the rune scene, carving, practice, the rune writer, bindrunes, progress, the site menu, the theme switch and the graphics. |
| `src/app/` | Pages, and the routes under `api/voice` and `api/tutor`. |
| `scripts/` | The content check and the screenshot script. |
| `tests/` | Browser tests. |
| `docs/adr/` | Why things are the way they are. |
| `docs/guide/` | The guide, as markdown. The site builds `/docs` from it. |

A rune is stored once, as strokes on a 100 by 100 grid. The same strokes draw the glyph, score your carving and build bindrunes. No rune comes from a font. The logo, the icon and the name in runes on the home page are drawn the same way, as SVG.

### Add or change content

Copy a file in `content/runes/`, `content/gods/` or `content/lore/`, list it in that folder's index, and run `npm run check:content`. The check names the entry and the field when something is missing.

### Retake the screenshots

```bash
npm run build && npm run screenshots
```

This starts the built app, loads a sample learner with 11 runes carved, and writes the images in `docs/screenshots/`. Two of the pictures catch an effect part of the way through, so they differ a little from run to run.

### Security headers

Every response carries a content security policy, HSTS and the usual hardening headers, set in `next.config.ts` from `src/server/security-headers.ts`. The policy keeps scripts, styles, images and requests to the site itself. Inline scripts and styles are allowed, because the pages are built ahead of time and Next.js writes its start-up data inline.

## Docs

The guide is on the site at https://kylver-c5l5.onrender.com/docs and in [`docs/guide/`](docs/guide/).

| Page | What it covers |
|---|---|
| [Getting started](docs/guide/getting-started.md) | Running Kylver on your own computer. |
| [How Kylver teaches](docs/guide/how-kylver-teaches.md) | The stone, the five beats of a rune and the review schedule. |
| [Content and sources](docs/guide/content-and-sources.md) | Labels, citations and the content check. |
| [Architecture](docs/guide/architecture.md) | How the code is laid out and why. |
| [Rune voices and the budget gate](docs/guide/rune-voices.md) | The AI voices, the monthly cap and the limits on a talk. |
| [The tutor](docs/guide/tutor.md) | How a question finds passages and gets a cited answer. |
| [Hosting](docs/guide/hosting.md) | Putting Kylver on a public host. |
| [Contributing](docs/guide/contributing.md) | How to send a change, and how a release is cut. |

The reasons behind the larger choices are in [`docs/adr/`](docs/adr/).

## Versioning and releases

Kylver follows [semantic versioning](https://semver.org/). The version lives in `package.json`, and every release is a git tag of the form `v0.1.0` with a matching [GitHub release](https://github.com/MenokoOG/kylver/releases).

[CHANGELOG.md](CHANGELOG.md) lists what changed in each version, in the [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format. Work that has merged but isn't released yet sits under "Unreleased".

While the version is below 1.0.0, a minor version can change how things work. Saved progress files are the exception: a newer Kylver always reads an older file.

Pushing a version tag runs the release workflow. It checks that the tag matches `package.json` and publishes the release with that version's changelog section as its notes. The steps are in the [contributing guide](docs/guide/contributing.md#cutting-a-release).

## Status

The current release is 0.1.0. It is live at https://kylver-c5l5.onrender.com with the rune voices and the tutor switched on.

Working now: all 24 runes, carving, practice, writing in runes, bindrunes, gods, lore, the nine worlds, the vegvísir, the rune voices, the tutor, light and dark themes, and progress files. On your own computer the voices and the tutor need your own API key. Without one, the tutor shows the matching passages and calls no AI.

Not built yet:
- Evals for the rune voices and the tutor against the real model.
- The AI tutor that proposes your next step.
- The reading challenges at the end of each group, and the final reading test. Only one inscription is written so far.
- Variant shapes for more runes. Hagalaz, algiz, berkano and ehwaz have theirs. The rest wait for a source that can be read and cited.

## Contributing

Fixes and corrections are welcome, most of all a correction to a claim with a source behind it. Start with [CONTRIBUTING.md](CONTRIBUTING.md). For anything bigger than a small fix, [open an issue](https://github.com/MenokoOG/kylver/issues) first.

## Security

Please don't open a public issue for a security problem. [SECURITY.md](SECURITY.md) says how to report one privately.

## License

Kylver is released under the [Apache License 2.0](LICENSE).

Copyright 2026 Lawrence Jefferson II.
