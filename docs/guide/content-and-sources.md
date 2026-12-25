# Content and sources

Runes attract a lot of confident claims. Kylver holds its own content to a few rules, and the build fails when one is broken.

## A claim has a label and a citation

Every statement about history is a claim. A claim is a small object with three parts.

```ts
{
  text: "The word itself means \"ale\". Why people carved it on stones isn't known.",
  label: "disputed",
  citations: [{ sourceId: "looijenga-2003", pages: "191, 194-195" }],
}
```

| Label | What it means |
|---|---|
| `historical` | It rests on a cited source. |
| `disputed` | Sources or scholars disagree, and the claim says how. |
| `modern` | A present-day reading. It is no evidence from the age of the Elder Futhark. |

The app shows the label and the source beside the text, every time.

## Citations

A citation names a source by its id and says where to look.

- `pages` for a source with page numbers.
- `section` for a part of a work that has no pages, such as a poem in the Edda.
- Neither, only for a source with no pages at all, such as a data file.

Every source lives in `content/sources.ts` with its author, title, publisher, year and a note on rights. A link must be `https`. Wikipedia is refused as a source: it is a lead, never the citation.

## The house rules

- Rune names, meanings, gods and lore come from the Elder Futhark Academy data, used as written and labeled `modern`.
- The rune poems are much later than the Elder Futhark. Each stanza is shown with a dated note that says so.
- The Eddas and Icelandic staves are later still. They are never presented as Elder Futhark sources. Their pages say so at the top.
- Text from a source in copyright is reworded and cited. It is never copied.

## The content check

`checkContent()` in `src/domain/content-check.ts` reads all of `content/` and returns one message per problem. An empty list means the content is fit to publish.

```bash
npm run check:content
```

It runs at the start of every build, so a broken claim stops a deploy. It checks that:

- every entry has the right shape, and every claim has a label and at least one citation;
- every citation names a source in `content/sources.ts`;
- no source is Wikipedia;
- no id is used twice;
- every rune has its place in the row, its group and a poem stanza;
- a rune with a second shape has a cited note that says where the shape comes from;
- every stanza's poem has a dating claim;
- every rune and god that an entry names exists;
- an inscription's runes spell its transliteration, and nothing in the reading test has a disputed reading.

A message names the entry and the field, like `runes[ansuz] gloss.citations: needs at least one citation`.

## What is in `content/`

| Folder | What it holds |
|---|---|
| `content/runes/` | One file per rune: strokes, sound, name, meaning and its poem stanza. |
| `content/poems/` | Each rune poem, with a claim that dates it. |
| `content/legends/` | Short retellings tied to runes, one claim at a time. |
| `content/inscriptions/` | Real inscriptions to read. |
| `content/gods/` and `content/lore/` | Gods and study notes from the academy data. |
| `content/realms/` | The nine worlds, each claim naming the text it comes from. |
| `content/articles/` | Cited pieces that belong to no single rune, such as the vegvísir. |
| `content/sources.ts` | Every source. |

The shapes are zod schemas in `src/domain/content-schema.ts`.

## Add a claim

1. Find the entry in `content/`, or copy a nearby file for a new one.
2. Write the claim in your own words, with the label that fits.
3. Cite it. If the source is new, add it to `content/sources.ts` first.
4. List a new file in its folder's `index.ts`, or in `content/index.ts` for runes, legends and inscriptions.
5. Run `npm run check:content`.

## Add or change a rune

All 24 runes are written, so this is mostly about fixing one. A rune file sets the id, order, group, Unicode glyph, the Latin letter, the name and meaning as claims, a sound note and the strokes.

Strokes are lists of points on a 100 by 100 grid with the origin at the top left. The same strokes draw the rune, score a carving and build bindrunes, so one fix corrects it everywhere. A variant shape goes in `variants`, and it needs a `variantNote` claim that cites where the shape is found.

Rune ids are saved in learners' progress. Renaming one needs an entry in `src/domain/progress/progress.ts` so saved progress moves with it.

## What the AI is given

A rune's voice works from this same content and nothing else. Each note it receives carries its label. See [Rune voices and the budget gate](rune-voices.md). The tutor searches this content one claim at a time and cites the claims it uses. See [The tutor](tutor.md).
