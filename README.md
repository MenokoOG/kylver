# Kylver

Learn to read the Elder Futhark.

Pre-MVP, bootstrapped 2026-12-23. The app is a placeholder page while the toolchain settles.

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
npm run build
npx playwright install chromium   # first time only
npm run test:browser              # needs a build first
```

## License

Apache 2.0. See [LICENSE](LICENSE).
