import { Board } from "../components/Board";
import { Button } from "../components/Button";
import { Header } from "../components/Header";
import { type Game, getRoundGains } from "../game/game";
import { useLocale } from "../locales";

/** The slots of the game screen, so the board stays where it was and the answers can be looked over. */
export function ResultScreen({ game, onPlayAgain }: { game: Game; onPlayAgain: () => void }) {
  const { t } = useLocale();
  const total = game.totals.at(-1) ?? 0;
  const gains = getRoundGains(game.totals).join(" + ");
  return (
    <main className="mx-auto flex h-svh min-h-110 max-w-xl flex-col gap-2 px-3 pt-1 pb-[max(0.75rem,env(safe-area-inset-bottom))] short:grid short:min-h-0 short:max-w-5xl short:grid-cols-2 short:grid-rows-[auto_4rem_1fr] short:gap-x-4 short:pt-2">
      <Header />

      <div className="flex h-16 shrink-0 items-stretch gap-2">
        <div className="flex grow flex-col justify-center text-left">
          <h1 className="text-2xl leading-tight font-black">{t.result.title}</h1>
          <p className="text-lg">{`${t.result.rounds}: ${gains}`}</p>
        </div>
        <p className="chunky grid w-24 place-items-center bg-main text-4xl leading-none font-black text-ink">{total}</p>
      </div>

      <div className="mt-1 mb-4 min-h-0 grow short:col-start-2 short:row-span-3 short:row-start-1 short:mt-0">
        <Board cells={game.cells} phase={game.phase} onTap={() => {}} onWrite={() => {}} />
      </div>

      <Button tone="primary" className="h-14 w-full shrink-0 text-xl short:self-end" onClick={onPlayAgain}>
        {t.result.again}
      </Button>
    </main>
  );
}
