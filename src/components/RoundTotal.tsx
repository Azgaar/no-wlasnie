import { MARKS, POINTS } from "../game/game";
import { useLocale } from "../locales";
import { MARK_STYLE } from "./Board";

/** The marks with their points, in the order of the taps on an answer, and the points of the board so far. */
export function RoundTotal({ total }: { total: number }) {
  const { t } = useLocale();
  return (
    <div className="flex h-full items-stretch gap-2">
      <ol className="flex grow items-center justify-around">
        {MARKS.map(mark => (
          <li key={mark} className="flex min-w-0 flex-col items-center gap-0.5 text-xs leading-4">
            <span
              aria-hidden
              className={`grid h-7 w-10 place-items-center rounded-lg border-2 border-ink text-sm font-black ${MARK_STYLE[mark].box}`}
            >
              {MARK_STYLE[mark].sign ?? POINTS[mark]}
            </span>
            <span className="whitespace-nowrap">{t.marks[mark]}</span>
          </li>
        ))}
      </ol>
      <p
        aria-label={`${t.board.points}: ${total}`}
        className="chunky grid w-20 shrink-0 place-items-center bg-paper text-4xl leading-none font-black text-ink"
      >
        {total}
      </p>
    </div>
  );
}
