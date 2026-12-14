"use client";

import { Cat, Dog } from "lucide-react";
import { useTicTacToe } from "@/hooks/useTicTacToe";
import { Board } from "./Board";
import { Controls } from "./Controls";
import { Scoreboard } from "./Scoreboard";
import { StatusBanner } from "./StatusBanner";

/**
 * Komponen utama yang merakit seluruh game.
 * State diurus oleh hook `useTicTacToe`, komponen ini fokus ke susunan UI.
 */
export function Game() {
  const { board, status, scores, play, newGame, resetScores } = useTicTacToe();

  const winningLine = status.kind === "win" ? status.line : null;
  const gameOver = status.kind !== "playing";

  return (
    <section
      className={[
        "flex w-full max-w-md flex-col gap-3",
        "rounded-[1.75rem] border border-white/70 bg-white/60 p-4",
        "shadow-[0_20px_60px_-15px_rgba(160,130,220,0.45)] backdrop-blur-xl",
      ].join(" ")}
    >
      <header className="text-center">
        <h1 className="bouncy text-[clamp(1.5rem,5vmin,2rem)] font-extrabold leading-tight tracking-tight text-ink">
          Tic-Tac-Toe
        </h1>
        <p className="flex items-center justify-center gap-1.5 text-[clamp(0.75rem,2.5vmin,0.9rem)] font-semibold text-ink/60">
          <Cat className="h-4 w-4 text-rose-500" strokeWidth={2.5} />
          Kucing
          <span className="text-pastel-purple">vs</span>
          Anjing
          <Dog className="h-4 w-4 text-sky-500" strokeWidth={2.5} />
        </p>
      </header>

      <StatusBanner status={status} />

      <div className="board-fit">
        <Board
          board={board}
          winningLine={winningLine}
          disabled={gameOver}
          onSelect={play}
        />
      </div>

      <Controls onNewGame={newGame} onResetScores={resetScores} />

      <div className="flex flex-col gap-1.5">
        <p className="text-center text-[10px] font-bold uppercase tracking-widest text-ink/40">
          Papan Skor
        </p>
        <Scoreboard scores={scores} />
      </div>
    </section>
  );
}
