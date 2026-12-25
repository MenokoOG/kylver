# How Kylver teaches

Kylver has one promise. A beginner learns the 24 runes of the Elder Futhark, reads a short real inscription, and reads and builds a simple bindrune.

## The stone

The home page is a stone with the 24 runes in three rows of 8. It is the menu and the progress view in one. A rune you've carved shows in gold. A button goes to the next rune to carve, and the page says how many runes are due for review.

The runes come in the traditional order, from fehu to othala. Each row is one group. [ADR 0002](https://github.com/MenokoOG/kylver/blob/main/docs/adr/0002-one-stone-one-loop.md) records why the stone is the whole map.

## Five beats for every rune

Opening a rune starts a scene with five beats.

1. **Meet.** The rune's shape, its sound, its name and its meaning. The name and the meaning each carry a label and a source.
2. **Carve.** Draw the rune with a finger or a mouse. Stroke buttons do the same job for a keyboard or a screen reader.
3. **Story.** The rune's stanza from the Old English rune poem, with a note on how much later the poem is. Then any legend, god or study note tied to the rune.
4. **Recall.** Up to three questions: the new rune by sound, an earlier rune by shape, and the new rune by shape.
5. **Read.** A rune that appears in a lesson inscription ends with reading the word, one sound at a time. Today there is one such inscription: the Elgesem stone, which says "alu".

## How carving is checked

A rune is stored as straight strokes on a 100 by 100 grid. Your drawing is compared with those strokes.

- Size and position don't matter. Every rune is compared at one size.
- Stroke order, stroke direction and the number of strokes don't matter.
- The angle of each line does matter. That is what tells ansuz from fehu.
- About three quarters of each straight piece has to be drawn, and a little stray line is forgiven.
- When a piece is missing, the app shows which one.

A rune with a second known shape accepts either. Hagalaz, algiz, berkano and ehwaz have one so far, each with a note that cites where the shape is found. The limits live in `src/domain/strokes/score.ts`, and they are starting points to tune against real fingers on real phones.

## Review

A carved rune comes back for review. Each correct answer in a row pushes the next review further out: 1 day, then 3, 7, 16 and 35.

- A miss sends the rune back to the start and makes it due at once.
- A correct answer before the due date changes nothing, so cramming can't push a rune weeks away.
- A practice session asks up to 10 questions, the longest overdue first. It switches between "see the rune, pick the sound" and "see the sound, pick the rune".
- When nothing is due, the practice page offers extra practice on the runes you've carved.

The schedule is `src/domain/review/schedule.ts`.

## Your progress stays in your browser

Kylver has no accounts and no database. Progress is saved in the browser's local storage under the key `kylver.progress`. It holds the runes you've carved, each rune's review step and due time, and reading test results.

- The progress page downloads it as a file and brings it back, so clearing the browser doesn't cost you your runes.
- An imported file is checked first. A bad file, or one over 100,000 characters, is refused and changes nothing.
- If saved progress is damaged, the app offers to download the damaged copy before starting fresh.
- When the browser can't save, a banner says so.

## Write and bind

Two pages sit beside the loop.

- **Write in runes.** Type a word or a name and see it in runes. The spelling is a modern letter-for-letter rule, and the page says so. The Elder Futhark has no c, q, v, x or y, so those borrow the nearest sound.
- **Bindrunes.** Read four bindrunes made by Kylver, then build your own from 2 to 4 runes and save it as SVG or PNG. The page says that these are made by Kylver or by you. None is passed off as a find.

## Gods, lore and the nine worlds

The gods and lore pages come from the Elder Futhark Academy data and are labeled modern. The nine worlds page and the vegvísir page each open with a note that their sources are far later than the Elder Futhark. [Content and sources](content-and-sources.md) explains the labels.
