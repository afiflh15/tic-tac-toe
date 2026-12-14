import type { Board as BoardType } from "@/lib/game/types";
import { Square } from "./Square";

interface BoardProps {
  board: BoardType;
  winningLine: number[] | null;
  disabled: boolean;
  onSelect: (index: number) => void;
}

/** Grid 3×3 yang menyusun sembilan kotak. */
export function Board({ board, winningLine, disabled, onSelect }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {board.map((value, index) => (
        <Square
          key={index}
          index={index}
          value={value}
          isWinning={winningLine?.includes(index) ?? false}
          disabled={disabled}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
