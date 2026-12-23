# Kylver

Learn to read the Elder Futhark.

Pre-MVP, bootstrapped 2026-12-23. The app is still a placeholder page. 3 of the 24 runes are written.

Kylver is a personal hobby project. It's named after the Kylver Stone, a rune stone from Gotland, Sweden.

## Run it

Needs Node 24.

```bash
npm ci
npm run dev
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

- `content/`: runes, poems, legends and inscriptions
- `src/domain/`: carving score, review schedule, reading score, progress and the content check. Plain TypeScript with no React and no network
- `src/app/`: pages
- `docs/adr/`: why things are the way they are

## Content

Runes, poems, legends and inscriptions are typed files in `content/`. The build stops if a claim has no citation or no label (`historical`, `disputed` or `modern`), if a rune has no poem stanza, or if a test inscription repeats a word from the lessons. Scholarly sources only: Wikipedia is refused.

To add a rune, copy a file in `content/runes/`, list it in `content/index.ts`, and run `npm run check:content`.

## License

Apache 2.0. See [LICENSE](LICENSE).
