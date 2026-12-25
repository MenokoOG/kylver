# Contributing to Kylver

Kylver is a personal hobby project, open source under the Apache 2.0 license. Fixes and corrections are welcome, most of all a correction to a claim with a source behind it.

The full guide is [docs/guide/contributing.md](docs/guide/contributing.md), also on the site at https://kylver-c5l5.onrender.com/docs/contributing. The short version:

1. For anything bigger than a small fix, open an issue first.
2. Fork, branch, and make one change per pull request.
3. Run the checks. CI runs the same ones.

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium   # first time only
npm run test:browser
```

4. Open a pull request that says what changed and how you tested it.

## The rules that don't bend

- Every historical claim carries a label (`historical`, `disputed` or `modern`) and a citation. Wikipedia is a lead, never the citation.
- Reword what you take from a source in copyright. Never copy it.
- The rune poems, the Eddas and Icelandic staves are never presented as Elder Futhark sources.
- A new page must pass the content security policy: no `eval`, nothing loaded from another host.
- Anything that calls the AI goes through the budget gate, and tests never spend money.

## Security problems

Don't open a public issue. See [SECURITY.md](SECURITY.md).

## License

Under section 5 of the Apache 2.0 license, a contribution you submit is under the same terms unless you say otherwise.
