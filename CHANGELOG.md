# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow semver.

## [Unreleased]

### Fixed
- Progress saved in one tab is no longer lost when another tab, last on a page that doesn't show progress, saves after it.

## [0.1.0] - 2026-12-25

The first tagged release.

### Added
- Other forms for three more runes, each with a cited note, and either form can be carved: algiz turned over, berkano with four pockets, and ehwaz with a straight bar. The first two are from the Hole rune-stone (Solheim and others 2025).
- The tutor at `/tutor`: ask a question and get an answer built from Kylver's own checked content. Plain code finds the matching claims, one AI call answers from them, and each answer lists the claims it used with their labels and sources. The server drops any citation of a claim it didn't send. It shares the rune voices' monthly cap, daily limit and signed conversation. While the AI rests, the page shows the matching claims as written. ADR 0006.
- A guide page on the tutor.
- Docs at `/docs`: seven pages on running Kylver, how it teaches, content and sources, architecture, the rune voices and budget gate, hosting and contributing. They are markdown files in `docs/guide/`, prebuilt into the site by a small reader that never treats HTML as markup. The menu and the footer link to them.
- `CONTRIBUTING.md`.
- While a rune's voice rests, its talk page writes out the rune's own words from the lesson (sound, meaning and poem stanza, with sources) in one of four effects picked at random: smoke, carve, ember or tide. A button writes it again in another.
- The landing page: all 24 runes rise slowly behind it, and its heading and tagline gather out of smoke a letter at a time. Both stay still for anyone who asks for reduced motion.
- Security headers on every response: a content security policy, HSTS, no framing, no content sniffing, a referrer policy and a permissions policy.
- A footer on every page that names the maker and links to his site, his GitHub and the source code.
- First public deploy, on Render, with the rune voices resting.
- `/api/health` for the host's health check. It calls nothing, so it can't use up the budget store's commands.
- The Render blueprint asks for no secrets. Render makes the two signing keys, and the voices rest until the API key and Upstash settings are added by hand.
- `render.yaml`, a blueprint for hosting on Render on an always-on instance with a health check, and ADR 0005.
- `KYLVER_CLIENT_IP_HEADER` names the header the host sets with the visitor's address.
- A shared budget store for the rune voices, on Upstash Redis. Reserving, settling and counting visitors each run as one atomic script, and a repeated settle is harmless. With it set, the voices can run on a public host.
- Talk with a rune: each rune answers in its own voice, played by an AI from the lesson's cited notes. It runs behind a hard monthly cap, a daily limit per visitor and a signed conversation, and rests when no API key or budget store is set. ADR 0004.
- Browser tests can run on another port with `KYLVER_TEST_PORT`.
- Repo bootstrap: README, license, changelog, first ADR.
- Next.js app with a placeholder home page, strict TypeScript, and lint rules that keep `src/domain` free of framework code.
- Unit tests with an 80% coverage floor, and browser tests with an accessibility scan.
- CI, Dependabot and a security policy.
- ADR 0002: one stone, one loop.
- Content format for sources, runes, stanzas, legends, inscriptions and bindrunes, and a check that stops the build when a claim has no citation or label.
- First content: uruz, ansuz and laguz, a short piece on Odin, and the Elgesem stone, which reads "alu".
- ADR 0003: strokes are the single source for glyphs.
- Carving score that ignores size, position and stroke order, and names the missing piece.
- Review schedule, reading score with an 80% pass mark, and versioned progress that can be saved, exported and imported.
- The stone as the home screen: the 24-rune row, carved as you learn.
- A scene for each written rune with five beats: meet, carve, story, recall and read. It ends with reading "alu".
- Carving by finger or mouse, with missing pieces highlighted, and stroke buttons for keyboard and screen reader use.
- A dating claim for the Old English rune poem, shown with its stanza.
- Warnings when progress can't be saved, and a download of damaged progress before starting fresh.

- The rest of the first group: fehu, thurisaz, raidho, kenaz, gebo and wunjo, with stanzas and a short piece on Reginn.

- The second group: hagalaz, nauthiz, isa, jera, eihwaz, perthro, algiz and sowilo, with stanzas and a short piece on Frodi.
- hagalaz shows its two-barred form with a citation, and either form can be carved.

- The third group: tiwaz, berkano, ehwaz, mannaz, ingwaz, dagaz and othala, with Old English stanzas. All 24 runes are written.

- Gods: 22 gods and beings from the Elder Futhark Academy data, each with its summary, sources and linked runes.
- Lore: 19 study notes from the same data, tied to the gods and runes they name.
- The story beat links each rune to its gods and lore.
- A site menu, and a button on the home page that goes to the next rune to carve.
- Practice: review sessions for the runes that are due, with a score, and extra practice when nothing is due.
- Write in runes: type a word or a name and see it spelled in runes, each linked to its lesson.
- The home page says how many runes are due for review.
- Your progress: download it as a file, bring it back from a file, or start over. A bad or oversized file is refused and changes nothing.
- Bindrunes: read four made by Kylver, where every rune has to be named, then build your own from 2 to 4 runes, stacked on one stave or joined as a ligature, and save it as SVG or PNG. The same runes, order and mode always give the same file.
- The nine worlds: what the Poetic Edda and Snorri's Edda say about each world and about Yggdrasil, claim by claim, with a note that the usual list of nine is Bellows's and that he called the ninth uncertain.
- Vegvísir: a page that dates the stave to Icelandic manuscripts of the 1800s and says it is not a rune. Its drawing is marked as modern.
- Vegvísir: the year of the Huld manuscript is now shown as disputed. One source gives 1860 and the museum in Hólmavík gives 1847.
- Dark theme: black mirror glass with gold edges. A switch in the menu saves the choice, and with none saved the app follows the device.
- Graphics: a kenaz logo and browser icon, and the app's name in runes on the home page, mirrored below.
- README rewritten around screenshots of the app, with a script that retakes them (`npm run screenshots`).
- Citations can name a part of a work, such as a poem in the Edda, when there are no page numbers.

### Fixed
- When a setting keeps the rune voices and the tutor resting, the server log now names which one, once per reason. It never logs a value.
- When the budget store can't be reached, the server log now says why: the store's HTTP status or the kind of network error. It never logs the address or the token.
- The price table had Claude Haiku 5.5's cache-read price at the full input price. It is now the published $0.01 per million tokens. The old figure overcounted, so no cap was ever at risk.
- The line above the stone said "24 are ready to learn" whatever you had carved. It now says how many are left to carve.
- Headings no longer land under the sticky menu when the page jumps to them.
- The menu is pinned only on wide screens. On a phone it took too much of the lesson.

### Changed
- A rune's talk page writes out the rune's own words, in the four effects, with the voice on as well as while it rests. They sit above the talk.
- README screenshots retaken with the floating runes, the smoke text and a rune writing out its own words.
- The rune voices no longer read a Netlify header for the visitor's address.
- New look: CENTO light glass tiles with a gold accent, replacing the dark stone theme.
- Every rune's name and meaning now comes from the Elder Futhark Academy data and is labeled modern. Citations without page numbers are allowed for it.
- Removed the later-names line from each rune.
- Rune ids berkanan and othalan are now berkano and othala.
- Rune names: kaunan is now kenaz and raido is now raidho. Saved progress moves with them.
- Stroke buttons offer as few as 3 wrong answers for runes with many pieces, to stay at 8 choices.
- Carving now checks which way each line runs and compares every rune at one size. Before this, ansuz drawn for fehu was accepted.
- Stroke buttons offer at most 8 choices, and recall questions vary their wrong answers.
- The placeholder home page is replaced by the stone.

[Unreleased]: https://github.com/MenokoOG/kylver/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/MenokoOG/kylver/releases/tag/v0.1.0
