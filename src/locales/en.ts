import type { Mark } from "../game/game";

export { default as topics } from "../data/topics.en.json";

export interface Dictionary {
  title: string;
  language: string;
  tapAgain: string;
  topic: Record<"draw" | "another" | "hide", string>;
  board: Record<
    "points" | "row" | "column" | "duplicate" | "check" | "edit" | "next" | "finish" | "unmarked",
    string
  > & {
    round: (round: number, total: number) => string;
    box: (n: number) => string;
  };
  marks: Record<Mark, string>;
  result: Record<"title" | "again" | "rounds", string>;
  newGame: Record<"action" | "confirm" | "hint" | "cancel", string>;
  /** Each step has a short title, so the rules can be scanned. */
  rules: Record<"action" | "title" | "close", string> & { steps: [title: string, text: string][] };
  share: Record<"action" | "title" | "hint", string>;
  options: Record<"action" | "color" | "sound" | "on" | "off" | "close", string>;
}

export const en: Dictionary = {
  title: "No właśnie!",
  language: "Language",
  tapAgain: "Tap again",
  topic: {
    draw: "Draw a topic",
    another: "Another topic",
    hide: "Hide the topic"
  },
  board: {
    round: (r, total) => `Round ${r}/${total}`,
    points: "Points",
    box: n => `Answer ${n}`,
    row: "Row bonus",
    column: "Column bonus",
    duplicate: "You have the same answer twice",
    check: "Compare",
    edit: "Edit",
    next: "Next round",
    finish: "Final score",
    unmarked: "Rest are misses?"
  },
  marks: { match: "Match", pair: "Pair", miss: "Miss" },
  result: { title: "Your score", again: "Play again", rounds: "Rounds" },
  newGame: {
    action: "New game",
    confirm: "Start a new game?",
    hint: "Your answers and points will be erased on this phone.",
    cancel: "Cancel"
  },
  rules: {
    action: "Rules",
    title: "How to play",
    close: "Got it",
    steps: [
      ["Goal", "For 4–12 players, best with 5–8. Score the most points in 3 rounds by writing what others write."],
      ["Topic", "One player starts the round: they draw a topic and read it aloud. Tap twice to draw, and use the arrows for another topic. Everyone secretly writes 3 answers in any free boxes. After 3 rounds all 9 boxes are full."],
      ["Answers", "An answer has one or two words. Names can be longer. Do not write the same answer twice, even for another topic: answers that share an important word, or have words with the same root, are the same."],
      ["Reading", "The starting player reads aloud one of their answers, then the next player clockwise, and so on around the table. Only answers not read yet are read: skip yours if it matches one that was read. Everyone who has it raises a hand and marks it."],
      ["Marks", "Exactly two players have it: shout “No właśnie!” together, it is a pair. Three or more: a match. Only you: a miss. A box left empty scores nothing."],
      ["Taps", "Tap your answer: once for a match, twice for a pair, three times for a miss. The next tap starts again from a match."],
      ["End of round", "Who has all 3 answers as matches or pairs says “I’m done!” and waits for the others. The round ends when all answers are read. Answers left unmarked become misses. Answers and marks stay on the board for the next rounds and cannot be changed."],
      ["Points", "A match gives 1 point, a pair 3, a miss 0. A row or column made only of matches and pairs also gives its bonus: the numbers on the edges of the board. Rows from the top give 2, 3, 1, columns from the left 1, 3, 2. A line with an empty box gives no bonus yet, and one miss takes the bonus of its row and its column away for the rest of the game."],
      ["Matches", "Answers match when they share an important word, or have words with the same root. Prepositions, conjunctions, articles, particles and pronouns do not count. Synonyms do not match, nor does a general word with a specific one. The table decides in doubt."],
      ["Examples", "Match: “scrape ice” and “clear the ice”, “work” and “go to work”, “wash dishes” and “wash windows”, “fishing” and “catch fish”, “run” and “running”, “teacher” and “teach”. Do not match: “car” and “automobile”, “big” and “huge”, “dog” and “poodle”, “cleaning” and “wash dishes”, “to the sea” and “to the park”."],
      ["Winning", "The player with the fewest points starts the next round; in a tie, the first of them clockwise from the last starting player. The most points after 3 rounds win; in a tie, the winners share the win."]
    ]
  },
  share: { action: "Invite players", title: "Join the game", hint: "Other players scan this code to open the game on their phones." },
  options: { action: "Options", color: "Color", sound: "Sound", on: "On", off: "Off", close: "Done" }
};
