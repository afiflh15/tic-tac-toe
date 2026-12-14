import { WINNING_LINES } from "./constants";
import type { Board, GameStatus, Player, SquareValue } from "./types";

/**
 * Fungsi-fungsi murni (pure functions) untuk aturan main Tic-Tac-Toe.
 * Tidak ada state React di sini — mudah diuji dan dipakai ulang.
 */

/** Membuat papan kosong baru (9 kotak berisi null). */
export function createEmptyBoard(): Board {
  return Array<SquareValue>(9).fill(null);
}

/**
 * Mengembalikan garis kemenangan (array 3 indeks) jika ada pemenang,
 * atau null jika belum ada.
 */
export function getWinningLine(board: Board): number[] | null {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] !== null && board[a] === board[b] && board[a] === board[c]) {
      return [...line];
    }
  }
  return null;
}

/** Apakah seluruh kotak sudah terisi? */
export function isBoardFull(board: Board): boolean {
  return board.every((square) => square !== null);
}

/**
 * Menghitung status permainan dari kondisi papan.
 * `current` dipakai hanya ketika permainan masih berjalan.
 */
export function getGameStatus(board: Board, current: Player): GameStatus {
  const line = getWinningLine(board);
  if (line) {
    return { kind: "win", winner: board[line[0]] as Player, line };
  }
  if (isBoardFull(board)) {
    return { kind: "draw" };
  }
  return { kind: "playing", current };
}

/** Mengembalikan giliran pemain berikutnya. */
export function nextPlayer(player: Player): Player {
  return player === "cat" ? "dog" : "cat";
}
