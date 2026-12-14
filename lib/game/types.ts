import type { LucideIcon } from "lucide-react";

/**
 * Tipe-tipe inti untuk game Tic-Tac-Toe.
 * Dipisah di sini supaya logika, hook, dan komponen berbagi "bahasa" yang sama.
 */

/** Dua pemain dalam game. Pakai nama hewan biar lebih lucu. */
export type Player = "cat" | "dog";

/** Isi sebuah kotak: ditempati seorang pemain, atau masih kosong (null). */
export type SquareValue = Player | null;

/** Papan 3×3 direpresentasikan sebagai array sepanjang 9. */
export type Board = SquareValue[];

/**
 * Status permainan saat ini. Dibuat sebagai discriminated union
 * agar komponen bisa menangani tiap kemungkinan secara aman (type-safe).
 */
export type GameStatus =
  | { kind: "playing"; current: Player }
  | { kind: "win"; winner: Player; line: number[] }
  | { kind: "draw" };

/** Papan skor (bonus): menghitung kemenangan tiap pemain dan jumlah seri. */
export interface Scores {
  cat: number;
  dog: number;
  draw: number;
}

/** Metadata tampilan untuk tiap pemain. */
export interface PlayerConfig {
  /** Nama yang ditampilkan ke pemain. */
  label: string;
  /** Komponen ikon lucide-react yang dipakai sebagai "bidak". */
  Icon: LucideIcon;
  /** Kunci warna aksen pastel (lihat globals.css). */
  accent: "rose" | "sky";
  /** Kelas warna teks Tailwind untuk ikon pemain ini. */
  iconColor: string;
}
