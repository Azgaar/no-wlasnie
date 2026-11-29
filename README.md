# No właśnie!

Party game of matching answers for 4–12 players, best with 5–8. Each player uses a phone as a game board.
No server and no sync. It is a static PWA and works offline after the first visit.

## Rules

Score the most points in 3 rounds by writing what others write.

1. Each round has one topic. The starting player draws it and reads it aloud. Everyone secretly writes 3 answers in
   any free boxes. After 3 rounds all 9 boxes are full. Any phone can draw.
2. An answer has one or two words. Names can be longer. No answer is written twice: answers that share an important
   word, or have words with the same root, are the same.
3. The starting player reads aloud one of their answers, then the next player clockwise, and so on around the table.
   Only answers not read yet are read. Everyone who has it marks it:
   - **Pair**: exactly two players have it. Both shout “No właśnie!”
   - **Match**: three or more players have it.
   - **Miss**: only the reader has it.
4. Who has all 3 answers as matches or pairs says “I’m done!” and waits for the others. The round ends when all answers
   are read. Answers left unmarked become misses. Answers and marks stay on the board for the next rounds and cannot be
   changed. Bonuses build up over the game.
5. The player with the fewest points starts the next round; in a tie, the first of them clockwise from the last
   starting player. The most points after 3 rounds win; in a tie, the winners share the win.

| Scored                                | Points |
| :------------------------------------ | -----: |
| Match                                 |      1 |
| Miss                                  |      0 |
| Pair                                  |      3 |
| Row of matches and pairs, from top    |  2 3 1 |
| Column of matches and pairs, from left|  1 3 2 |

Rows from the top and columns from the left: the bonus is the number on the edge of the board. A line with an empty
box gives no bonus yet, and one miss takes the bonus of its row and its column away for the rest of the game.

Answers match when they share an important word, or have words with the same root: “scrape ice” and “clear the ice”,
“wash dishes” and “wash windows”, “fishing” and “catch fish”. Prepositions, conjunctions, articles, particles and
pronouns do not count: “to the sea” is not “to the park”. Synonyms do not match (“car” and “automobile”), nor does a
general word with a specific one (“dog” and “poodle”). The table decides in doubt.

## How it works

- The app does not know the players or their number, and does not limit it.
- Phones are not connected: players mark their own answers, and compare the totals aloud.
- The game, the deck, the language, the theme and the sound setting are in `localStorage`, so a refresh loses nothing.
- Each phone shuffles the topics and repeats none until all were shown. Two phones can draw the same topic: skip it.
- A topic is drawn with two taps, so a stray tap draws nothing. The arrows change it, and the eye hides it: the
  next draw shows it again.
- Empty boxes score nothing and stay open while comparing. When 3 answers of the round are written, the other free
  boxes take none.
- An answer has up to 20 characters: the most that fits a box in three lines on a small phone.
- Each tap on an answer goes through the marks: match, pair, miss, and again match. A marked answer is not left
  unmarked again. A player may mark a miss, or leave it to the game. A miss makes no sound. The “done” cue sounds
  once, when the last of the 3 answers becomes a match or a pair: the table hears that the player is done.
- While comparing, the answers of the round have an outline. The main button goes to the next round. With unmarked
  answers it needs two taps, and the first one says that the rest become misses.
- The arrows of a drawn topic need two taps too: the topic was read aloud already.
- Each rule has a short title, so the rules can be scanned.
- Marks and answers of the round can be changed until the next round. A changed answer loses its mark.
- A box is either open and white, or locked as a match, a pair or a miss. A new round locks the answers of the earlier
  round, an unmarked one as a miss, and keeps them for the rest of the game. The header shows the points of the board
  under the round. The final screen shows what each round added.
- The screen stays on, where the browser allows it.
- The service worker downloads a new version in the background. It is used only before and after a game.

## Commands

    npm install
    npm run dev
    npm test
    npm run build

## Deploy

Set GitHub Pages source to "GitHub Actions" and push to `main`.
The workflow passes `/<repo-name>/` as `BASE_PATH`; `vite.config.ts` reads it.

## Layout

- `src/game` — pure rules: board, score, deck, storage, tests
- `src/locales` — typed dictionaries (English, Polish, Belarusian, Russian, Ukrainian) and locale context
- `src/data` — topics per locale
- `src/audio` — sounds and Web Audio playback
- `src/components`, `src/screens` — UI

## Topics

Plain lists, up to 50 characters each. All languages have the same topics in the same order, so switching the language
keeps the drawn card. Tests check the number of topics.

A good topic is broad enough for different answers and narrow enough for them to overlap.

The last topics are about the table: the players on the left, on the right and opposite, the player reading the topic,
the host, the oldest and the youngest, and all of us. Each player has a different neighbour, so those answers overlap
less; the ones about a single player and "who here" topics, answered with names, overlap more.

## Add a language

1. Add `src/locales/<locale>.ts` and `src/data/topics.<locale>.json`.
2. Add its loader and name in `src/locales/index.tsx`, and the topics in `src/data/topics.test.ts`.

## Visual style

- Same as Żarówki: flat and tactile, 3px ink outline, 14px corners, hard `0 4px 0` shadow, Rubik 700–900.
- Made for small phones first: iPhone SE (375 × 553 with the browser bars) without scrolling.
- Nothing jumps: header, topic or total, board and actions are slots of a fixed size in every phase. Answers do not move
  between writing and marking.
- The board gets all the width. Row and column bonuses are tabs on the outer edges of the boxes, in the page margin,
  with a full outline: a tab cut by the screen edge looked broken.
- No help texts on the screen: they are in the rules. Marks show their points, earned bonuses change color and pop
  for a moment, so the jump of the score has a visible cause. While comparing, the legend above the board shows the
  marks with their points in the order of the taps. The edit button has a short label.
- An empty box that takes an answer shows a faint pencil until it gets focus.
- A word longer than 8 letters gets a smaller font, so it does not break in the middle on a small phone.
- The final screen labels its sum: the points that each round added.
- A miss crosses the whole box out, under the answer: a small cross in the corner looked like a delete button.
- Colors are tokens named by role: `ground`, `on-ground`, `ink`, `paper`, `main` (buttons), `match`, `pair` (also earned
  bonuses), `miss` (also repeated answers), `bonus` (not earned yet). `src/themes.ts` has the six themes, and `src/index.css`
  repeats the default one, Plum night. Players change the theme of their phone in the options. Tests check the contrast.

## Status

Not done yet: playtests, review of the topics by native speakers.
