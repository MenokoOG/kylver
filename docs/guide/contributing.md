# Contributing

Kylver is a personal hobby project, open source under the Apache 2.0 license. Fixes and corrections are welcome, most of all a correction to a claim with a source behind it.

## Before you start

For anything bigger than a small fix, open an issue first and say what you want to change. Kylver stays small on purpose. A feature has to fit the loop of stone, scene and review. [How Kylver teaches](how-kylver-teaches.md) describes that loop.

## Make the change

1. Fork the repo and make a branch.
2. Set up as in [Getting started](getting-started.md).
3. Make one change per pull request. Put tests next to the code as `*.test.ts` or `*.test.tsx`.
4. Run the checks.
5. Open a pull request that says what changed and how you tested it.

## The checks

CI runs all of these on every pull request, and a change merges only when they pass.

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:browser
```

- Lint allows no warnings.
- Unit test coverage has an 80% floor.
- The build runs the content check.
- The browser tests include accessibility scans against WCAG 2.2 AA and a check that no screen breaks the content security policy.

## Content rules

These are the rules the project won't bend. [Content and sources](content-and-sources.md) has the detail.

- Every historical claim carries a label and a citation.
- Wikipedia is a lead, never the citation.
- Reword what you take from a source in copyright. Never copy it.
- The rune poems, the Eddas and Icelandic staves are never presented as Elder Futhark sources.
- Rune names, meanings, gods and lore come from the Elder Futhark Academy data and are labeled modern. Changes to those go through the owner.

If you think a claim is wrong, an issue with the source and page number is the most useful thing you can send.

## Code rules

- Strict TypeScript. No `any` to get past the compiler.
- `src/domain` is plain TypeScript with no React, no Next.js and no network. A lint rule holds that line.
- Small files that do one job. Errors are surfaced, never swallowed.
- A new page must pass the content security policy: no `eval`, nothing loaded from another host.
- Anything that calls the AI goes through the budget gate. Tests use a fake model and never spend money.
- Update `README.md`, `CHANGELOG.md` and these pages in the same change when you make them stale.

## Cutting a release

Kylver follows semantic versioning, and `CHANGELOG.md` follows the Keep a Changelog format. Every change adds a line under "Unreleased" in the same pull request.

A release is cut by the owner, in this order:

1. In one pull request, set the new version in `package.json` and `package-lock.json` with `npm version <version> --no-git-tag-version`. Rename "Unreleased" in the changelog to the version and today's date, add a new empty "Unreleased" above it, and update the links at the bottom of the file.
2. Merge it once CI passes.
3. Tag the merge commit on `main` and push the tag.

```bash
git tag -a v0.1.0 -m "Kylver 0.1.0"
git push origin v0.1.0
```

The release workflow does the rest. It fails if the tag and `package.json` disagree or if the changelog has no section for the version. Otherwise it publishes a GitHub release with that section as its notes.

## Accessibility

Carving works by finger, mouse and keyboard, and every screen is scanned in light and dark. A change that adds a screen adds it to a scan. Motion has to stay still for anyone who asks for reduced motion.

## Security problems

Don't open a public issue for a security problem. Use "Report a vulnerability" on the repo's Security tab on GitHub. `SECURITY.md` says what to include.

## License

Kylver is under the Apache 2.0 license. Under section 5 of that license, a contribution you submit is under the same terms unless you say otherwise.
