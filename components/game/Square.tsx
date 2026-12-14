import { Pencil } from "lucide-react";
import { PLAYERS } from "@/lib/game/constants";
import type { SquareValue } from "@/lib/game/types";

interface SquareProps {
  value: SquareValue;
  index: number;
  isWinning: boolean;
  disabled: boolean;
  onSelect: (index: number) => void;
}

/** Satu kotak pada papan. Tombol dengan emoji pemain di dalamnya. */
export function Square({
  value,
  index,
  isWinning,
  disabled,
  onSelect,
}: SquareProps) {
  const player = value ? PLAYERS[value] : null;

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      disabled={disabled || value !== null}
      aria-label={
        player
          ? `Kotak ${index + 1}, diisi ${player.label}`
          : `Kotak ${index + 1}, kosong`
      }
      className={[
        "group relative flex aspect-square items-center justify-center",
        "rounded-2xl border-2",
        "transition-all duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pastel-purple/50",
        isWinning
          ? "win-cell border-pastel-green bg-pastel-mint"
          : value !== null
            ? "border-white bg-white shadow-sm"
            : "border-pastel-blue/60 bg-pastel-sky",
        value === null && !disabled
          ? "cursor-pointer hover:-translate-y-1 hover:border-pastel-blue hover:bg-white hover:shadow-lg hover:shadow-pastel-blue/40"
          : "cursor-default",
      ].join(" ")}
    >
      {player ? (
        <player.Icon
          strokeWidth={2.25}
          className={`pop h-[56%] w-[56%] drop-shadow-sm ${player.iconColor}`}
        />
      ) : (
        <Pencil
          aria-hidden
          className="h-[30%] w-[30%] text-sky-500/40 opacity-0 transition-opacity group-hover:opacity-100"
        />
      )}
    </button>
  );
}
