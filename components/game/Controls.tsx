import { Eraser, RotateCcw } from "lucide-react";

interface ControlsProps {
  onNewGame: () => void;
  onResetScores: () => void;
}

/** Tombol aksi: mulai ronde baru & reset papan skor. */
export function Controls({ onNewGame, onResetScores }: ControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <button
        type="button"
        onClick={onNewGame}
        className={[
          "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white sm:text-base",
          "bg-gradient-to-br from-pastel-rose to-pastel-purple shadow-lg shadow-pastel-purple/40",
          "transition-transform duration-150 hover:-translate-y-0.5 hover:scale-[1.03]",
          "active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pastel-purple/50",
        ].join(" ")}
      >
        <RotateCcw className="h-5 w-5" strokeWidth={2.5} />
        Main Lagi
      </button>
      <button
        type="button"
        onClick={onResetScores}
        className={[
          "inline-flex items-center gap-2 rounded-full border-2 border-pastel-purple/30 bg-white/70 px-4 py-2.5",
          "text-sm font-semibold text-ink/70 backdrop-blur",
          "transition-colors duration-150 hover:bg-white hover:text-ink",
          "active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pastel-purple/40",
        ].join(" ")}
      >
        <Eraser className="h-4 w-4" strokeWidth={2.5} />
        Reset Skor
      </button>
    </div>
  );
}
