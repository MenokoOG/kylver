# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow semver.

## [Unreleased]

### Added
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

### Changed
- Rune names: kaunan is now kenaz and raido is now raidho. Saved progress moves with them.
- Stroke buttons offer as few as 3 wrong answers for runes with many pieces, to stay at 8 choices.
- Carving now checks which way each line runs and compares every rune at one size. Before this, ansuz drawn for fehu was accepted.
- Stroke buttons offer at most 8 choices, and recall questions vary their wrong answers.
- Each rune's first beat also gives its names in later sources, with citations.
- The placeholder home page is replaced by the stone.
