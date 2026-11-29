import { type CSSProperties, type KeyboardEvent, useRef } from "react";
import {
  type Cell, COLUMN_BONUS, getDuplicates, getScore, isFilled, isFull, MAX_LENGTH, type Phase, ROW_BONUS
} from "../game/game";
import { useLocale } from "../locales";
import { Icon } from "./Icon";

interface Props {
  cells: Cell[];
  phase: Phase;
  onTap: (cell: number) => void;
  onWrite: (cell: number, text: string) => void;
}

/** A match and a pair show their points, so the score needs no other explanation. A miss is struck out. */
export const MARK_STYLE = {
  match: { box: "bg-match text-ink", sign: "+1" },
  pair: { box: "bg-pair text-ink", sign: "+3" },
  miss: { box: "bg-miss text-paper", sign: null }
} as const;

const CELL = "chunky relative flex min-h-0 min-w-0 items-center justify-center overflow-hidden px-1 pt-2";
// The same text in a field and in a button: nothing moves between writing and marking.
const TEXT = "w-full text-center leading-tight font-semibold tracking-tighter hyphens-auto whitespace-pre-wrap wrap-anywhere";
/** Letters in the longest word that still fits a box in the big font on a small phone. */
const LONG_WORD = 8;
/**
 * A long word gets a smaller font instead of a break in the middle.
 * 16px at the least: iOS zooms the page when a smaller field gets focus.
 */
const textSize = (text: string): string =>
  text.split(/\s+/).some(word => [...word].length > LONG_WORD)
    ? "text-base"
    : "text-xl max-[359px]:text-base short:text-lg";

const place = (cell: number): CSSProperties => ({ gridRow: Math.floor(cell / 3) + 1, gridColumn: (cell % 3) + 1 });

export function Board({ cells, phase, onTap, onWrite }: Props) {
  const { t } = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const duplicates = getDuplicates(cells);
  const score = getScore(cells);

  // Enter goes to the next empty box, or closes the keyboard.
  // Answers of earlier rounds are not fields, so the place in the list of fields is not the box number.
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    e.preventDefault();
    const boxes = [...ref.current!.querySelectorAll("textarea")];
    const index = boxes.indexOf(e.currentTarget);
    const order = [...boxes.slice(index + 1), ...boxes.slice(0, index)];
    const next = order.find(box => !box.disabled && box.value.trim() === "");
    if (next) next.focus();
    else e.currentTarget.blur();
  };

  return (
    <div ref={ref} className="grid h-full grid-cols-3 grid-rows-3 gap-x-2 gap-y-2.5">
      {cells.map((cell, i) => {
        const label = t.board.box(i + 1);
        // Answers of earlier rounds keep their marks in every phase, and cannot be changed.
        if (phase === "write" && !cell.locked) {
          const full = isFull(cells, cell);
          return (
            <label
              key={i}
              style={place(i)}
              className={`${CELL} group ${full ? "" : "cursor-text"} ${duplicates.has(i) ? "bg-miss text-paper" : "bg-paper text-ink"}`}
            >
              {/* An empty box that takes an answer shows a pencil until it gets focus. */}
              {!full && !cell.text && (
                <Icon name="edit" className="pointer-events-none absolute inset-0 m-auto size-8 opacity-20 group-focus-within:hidden" />
              )}
              <span className="grid w-full">
                {/* Gives the field the height of its text. */}
                <span aria-hidden className={`${TEXT} ${textSize(cell.text)} invisible [grid-area:1/1]`}>{`${cell.text}​`}</span>
                <textarea
                  aria-label={label}
                  aria-invalid={duplicates.has(i)}
                  value={cell.text}
                  disabled={full}
                  rows={1}
                  maxLength={MAX_LENGTH}
                  enterKeyHint="next"
                  autoCapitalize="off"
                  autoComplete="off"
                  className={`${TEXT} ${textSize(cell.text)} resize-none overflow-hidden outline-none [grid-area:1/1]`}
                  onChange={e => onWrite(i, e.target.value.replaceAll("\n", " "))}
                  onKeyDown={onKeyDown}
                />
              </span>
            </label>
          );
        }
        const mark = cell.mark && MARK_STYLE[cell.mark];
        return (
          <button
            key={i}
            type="button"
            style={place(i)}
            aria-label={`${cell.text || label}${cell.mark ? `: ${t.marks[cell.mark]}` : ""}`}
            disabled={phase !== "mark" || !isFilled(cell) || cell.locked}
            className={`${CELL} touch-manipulation ${mark ? mark.box : "bg-paper text-ink"} ${
              // The answers being compared stand out from the locked and the free boxes.
              phase === "mark" && !cell.locked && isFilled(cell) ? "outline-3 outline-offset-2 outline-on-ground" : ""
            }`}
            onClick={() => onTap(i)}
          >
            {mark?.sign && <MarkSign sign={mark.sign} />}
            {cell.mark === "miss" && <Strike />}
            {/* Above the line, so the answer can still be read. */}
            <span className={`${TEXT} ${textSize(cell.text)} relative`}>{cell.text}</span>
          </button>
        );
      })}
      {/* On the outer edges of the boxes, in the page margin: they take no space from the grid. */}
      {/* The key changes when a bonus is earned, so it pops again. */}
      {ROW_BONUS.map((points, i) => (
        <Bonus
          key={`row-${i}-${score.rows[i]}`}
          points={points}
          earned={score.rows[i]!}
          label={t.board.row}
          className="col-start-3 -mr-2.5 h-10 w-4 self-center justify-self-end rounded-lg text-xs"
          style={{ gridRow: i + 1 }}
        />
      ))}
      {COLUMN_BONUS.map((points, i) => (
        <Bonus
          key={`column-${i}-${score.columns[i]}`}
          points={points}
          earned={score.columns[i]!}
          label={t.board.column}
          className="row-start-3 -mb-3.5 h-5 w-10 self-end justify-self-center rounded-lg text-sm"
          style={{ gridColumn: i + 1 }}
        />
      ))}
    </div>
  );
}

/** A cross over the whole box: a small one in the corner looked like a button that deletes the answer. */
export function Strike() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M0 0 100 100M100 0 0 100" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function MarkSign({ sign }: { sign: string }) {
  return (
    <span aria-hidden className="absolute top-0 right-1.5 text-base font-black">
      {sign}
    </span>
  );
}

interface BonusProps {
  points: number;
  earned: boolean;
  label: string;
  className: string;
  style: CSSProperties;
}

function Bonus({ points, earned, label, className, style }: BonusProps) {
  return (
    <span
      role="img"
      aria-label={`${label}: ${points}${earned ? " ✓" : ""}`}
      style={style}
      className={`pointer-events-none z-10 grid place-items-center border-3 border-ink leading-none font-black transition-colors ${
        earned ? "motion-safe:animate-pop bg-pair text-ink" : "bg-bonus text-paper"
      } ${className}`}
    >
      {points}
    </span>
  );
}
