export const ROUNDS = 3;
export const CELLS = 9;
/** Each round has one topic and 3 answers, so the board is full after the last round. */
export const ANSWERS = CELLS / ROUNDS;
/** Characters in an answer: the longest that still fits a box on a small phone in three lines. */
export const MAX_LENGTH = 20;
/** Bonus for each row, top to bottom, and each column, left to right. The center is the hot spot. */
export const ROW_BONUS = [2, 3, 1] as const;
export const COLUMN_BONUS = [1, 3, 2] as const;
/** A player marks a miss too, or leaves it to the game: an answer left unmarked when its round ended is a miss. */
export const POINTS = { match: 1, pair: 3, miss: 0 } as const;

export type Mark = keyof typeof POINTS;

export interface Cell {
  text: string;
  mark: Mark | null;
  /** Written in an earlier round: compared already, so the answer and its mark stay as they are. */
  locked: boolean;
}

/** Writing the answers of the round, comparing them, and the end of the game. */
export type Phase = "write" | "mark" | "final";

export interface Game {
  round: number;
  phase: Phase;
  cells: Cell[];
  /** Score of the board at the end of each finished round. The board is kept, so the last one is the game score. */
  totals: number[];
}

export interface Score {
  matches: number;
  pairs: number;
  bonus: number;
  total: number;
  rows: boolean[];
  columns: boolean[];
}

export type Action =
  | { type: "write"; cell: number; text: string }
  | { type: "mark"; cell: number; mark: Mark | null }
  | { type: "phase"; phase: "write" | "mark" }
  | { type: "next" }
  | { type: "new" };

const emptyCells = (): Cell[] => Array.from({ length: CELLS }, () => ({ text: "", mark: null, locked: false }));

export const newGame = (): Game => ({ round: 1, phase: "write", cells: emptyCells(), totals: [] });

export const isFilled = (cell: Cell): boolean => cell.text.trim() !== "";

export const isUntouched = (game: Game): boolean => game.round === 1 && !game.cells.some(isFilled);

/** Answers of this round. */
export const getNewAnswers = (cells: Cell[]): Cell[] => cells.filter(c => !c.locked && isFilled(c));

const scores = (cell: Cell): boolean => cell.mark === "match" || cell.mark === "pair";

const isMarkedBy = (game: Game, marked: (cell: Cell) => boolean): boolean => {
  const answers = getNewAnswers(game.cells);
  return answers.length === ANSWERS && answers.every(marked);
};

/** All 3 answers of the round are written and marked, so no unmarked answer becomes a miss by surprise. */
export const isAllMarked = (game: Game): boolean => isMarkedBy(game, c => c.mark !== null);

/** All 3 answers of the round are matches or pairs: the player says “I’m done!” and waits for the others. */
export const isDone = (game: Game): boolean => isMarkedBy(game, scores);

/** A free box that takes no answer: the 3 answers of the round are written. */
export const isFull = (cells: Cell[], cell: Cell): boolean =>
  !cell.locked && !isFilled(cell) && getNewAnswers(cells).length >= ANSWERS;

const normalize = (text: string): string =>
  text.trim().toLowerCase().replaceAll("ё", "е").replace(/\s+/g, " ");

/** Cells with an answer that is already in another cell. */
export function getDuplicates(cells: Cell[]): Set<number> {
  const texts = cells.map(c => normalize(c.text));
  return new Set(texts.flatMap((text, i) => (text && texts.some((other, j) => j !== i && other === text) ? [i] : [])));
}

/** Each tap on an answer: match, pair, miss, and again match. An answer once marked is not left unmarked. */
export const MARKS: readonly Mark[] = ["match", "pair", "miss"];
export const nextMark = (mark: Mark | null): Mark => MARKS[mark ? (MARKS.indexOf(mark) + 1) % MARKS.length : 0]!;

export function getScore(cells: Cell[]): Score {
  const lines = [0, 1, 2];
  const rows = lines.map(r => lines.every(c => scores(cells[r * 3 + c]!)));
  const columns = lines.map(c => lines.every(r => scores(cells[r * 3 + c]!)));
  const matches = cells.filter(c => c.mark === "match").length;
  const pairs = cells.filter(c => c.mark === "pair").length;
  const bonus =
    ROW_BONUS.reduce<number>((sum, points, i) => sum + (rows[i] ? points : 0), 0) +
    COLUMN_BONUS.reduce<number>((sum, points, i) => sum + (columns[i] ? points : 0), 0);
  return { matches, pairs, bonus, total: matches * POINTS.match + pairs * POINTS.pair + bonus, rows, columns };
}

/** Phone keyboards with suggestions can type past the limit of the field. */
const limit = (text: string): string => [...text].slice(0, MAX_LENGTH).join("");

function write(cells: Cell[], index: number, input: string): Cell[] {
  const text = limit(input);
  return cells.map((cell, i) => {
    if (i !== index || cell.locked || (isFull(cells, cell) && text.trim() !== "")) return cell;
    // A changed answer must be checked again.
    const mark = normalize(text) === normalize(cell.text) ? cell.mark : null;
    return { ...cell, text, mark };
  });
}

/** Points that each round added to the board. */
export const getRoundGains = (totals: number[]): number[] => totals.map((total, i) => total - (totals[i - 1] ?? 0));

export function reduce(game: Game, action: Action): Game {
  switch (action.type) {
    case "write":
      return game.phase === "write" ? { ...game, cells: write(game.cells, action.cell, action.text) } : game;
    case "mark": {
      const target = game.cells[action.cell];
      if (game.phase !== "mark" || !target || !isFilled(target) || target.locked) return game;
      return { ...game, cells: game.cells.map((c, i) => (i === action.cell ? { ...c, mark: action.mark } : c)) };
    }
    case "phase":
      // An empty box stays open: it scores nothing, and it can be written later.
      return game.phase === "final" ? game : { ...game, phase: action.phase };
    case "next": {
      if (game.phase !== "mark") return game;
      const totals = [...game.totals, getScore(game.cells).total];
      // The board is kept: the answers of the round are locked, an unmarked one as a miss, and free boxes are filled next.
      const cells = game.cells.map(c => (isFilled(c) ? { ...c, mark: c.mark ?? "miss", locked: true } : c));
      if (game.round === ROUNDS) return { ...game, phase: "final", cells, totals };
      return { ...game, round: game.round + 1, phase: "write", cells, totals };
    }
    case "new":
      return newGame();
  }
}

const isInteger = (value: unknown, min: number, max: number): value is number =>
  Number.isInteger(value) && (value as number) >= min && (value as number) <= max;

function isCell(value: unknown): value is Cell {
  const cell = value as Cell | null;
  return (
    typeof cell === "object" &&
    cell !== null &&
    typeof cell.text === "string" &&
    (cell.mark === null || Object.hasOwn(POINTS, cell.mark)) &&
    (cell.locked === undefined || typeof cell.locked === "boolean")
  );
}

/** A saved game, or a new one when nothing usable was saved. */
export function restoreGame(saved: unknown): Game {
  const game = saved as Game | null;
  const valid =
    typeof game === "object" &&
    game !== null &&
    isInteger(game.round, 1, ROUNDS) &&
    // Older versions showed the score of the round in a phase of its own.
    ["write", "mark", "score", "final"].includes(game.phase) &&
    Array.isArray(game.cells) &&
    game.cells.length === CELLS &&
    game.cells.every(isCell) &&
    Array.isArray(game.totals) &&
    game.totals.length === (game.phase === "final" ? ROUNDS : game.round - 1) &&
    game.totals.every(total => isInteger(total, 0, 99));
  if (!valid) return newGame();
  // Older versions had no locks, and marked empty boxes as misses.
  const cells = game.cells.map((c): Cell => {
    const locked = isFilled(c) && c.locked === true;
    return { text: c.text, mark: isFilled(c) ? c.mark : null, locked };
  });
  return { ...game, phase: (game.phase as string) === "score" ? "mark" : game.phase, cells };
}
