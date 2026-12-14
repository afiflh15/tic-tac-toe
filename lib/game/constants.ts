import { Cat, Dog } from "lucide-react";
import type { Player, PlayerConfig } from "./types";

/**
 * Semua kombinasi garis kemenangan pada papan 3×3
 * (3 baris, 3 kolom, 2 diagonal).
 */
export const WINNING_LINES: readonly number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // baris
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // kolom
  [0, 4, 8],
  [2, 4, 6], // diagonal
];

/** Konfigurasi tampilan tiap pemain: nama, ikon lucide, dan warna aksen. */
export const PLAYERS: Record<Player, PlayerConfig> = {
  cat: { label: "Kucing", Icon: Cat, accent: "rose", iconColor: "text-rose-500" },
  dog: { label: "Anjing", Icon: Dog, accent: "sky", iconColor: "text-sky-500" },
};

/** Pemain yang jalan duluan di setiap ronde baru. */
export const FIRST_PLAYER: Player = "cat";
