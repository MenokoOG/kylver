# Kylver

Learn to read the Elder Futhark.

Pre-MVP, bootstrapped 2026-12-23. All 24 runes are written, with names and meanings from the Elder Futhark Academy data. You can learn them, carve them by drawing or with stroke buttons, and read "alu". There are pages for 22 gods and 19 lore notes from the same data, linked to their runes. Practice reviews the runes that are due, the write page spells a word in runes, and the bindrune page lets you read and build bindrunes and save them. Progress stays in your browser, and the progress page saves it to a file and brings it back. There is no tutor yet, and nothing is deployed.

Kylver is a personal hobby project. It's named after the Kylver Stone, a rune stone from Gotland, Sweden.

## Run it

Needs Node 24.

```bash
npm ci
npm run dev
```

To try it on a phone on the same network, build first, serve on all interfaces, and open `http://<this computer's address>:3000`. A firewall may need to allow the port.

```bash
npm run build && npx next start --hostname 0.0.0.0
```

## Checks

```bash
npm run lint
npm run typecheck
npm test
npm run check:content            # also runs at the start of every build
npm run build
npx playwright install chromium   # first time only
npm run test:browser              # needs a build first
```

## Layout

- `content/`: runes, poems, legends, inscriptions, gods and lore
- `src/ui/`: the stone, the rune scene, carving, practice, bindrunes, the rune writer, saved progress, the site menu and the god and lore links
- `src/domain/`: carving score, stroke buttons, recall questions, review schedule and sessions, bindrune composition, rune spelling, reading score, progress, god and lore links and the content check. Plain TypeScript with no React and no network
- `src/app/`: pages
- `docs/adr/`: why things are the way they are

## Content

Runes, poems, legends, inscriptions, gods and lore are typed files in `content/`. The build stops if a claim has no citation or no label (`historical`, `disputed` or `modern`), if a rune has no poem stanza or a poem has no dating claim, or if a test inscription repeats a word from the lessons. Scholarly sources only: Wikipedia is refused.

Gods and lore come from the Elder Futhark Academy data as written. They are labeled modern, and lore can only name gods and runes that exist.

To add a rune, copy a file in `content/runes/`, list it in `content/index.ts`, and run `npm run check:content`.

## License

Apache 2.0. See [LICENSE](LICENSE).
