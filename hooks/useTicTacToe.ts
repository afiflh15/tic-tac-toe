"use client";

import { useCallback, useMemo, useState } from "react";
import { FIRST_PLAYER } from "@/lib/game/constants";
import {
  createEmptyBoard,
  getGameStatus,
  nextPlayer,
} from "@/lib/game/logic";
import type { Board, GameStatus, Player, Scores } from "@/lib/game/types";

const EMPTY_SCORES: Scores = { cat: 0, dog: 0, draw: 0 };

export interface TicTacToe {
  /** Kondisi papan saat ini (9 kotak). */
  board: Board;
  /** Status permainan: sedang main / menang / seri. */
  status: GameStatus;
  /** Papan skor kumulatif lintas ronde. */
  scores: Scores;
  /** Pemain yang sedang mendapat giliran. */
  current: Player;
  /** Menaruh bidak pemain saat ini di kotak `index`. */
  play: (index: number) => void;
  /** Mulai ronde baru (papan dikosongkan, skor tetap). */
  newGame: () => void;
  /** Reset total: papan kosong + semua skor nol. */
  resetScores: () => void;
}

/**
 * Hook yang mengelola seluruh state Tic-Tac-Toe.
 *
 * Alasan dipisah dari komponen: logika state terkumpul di satu tempat,
 * sedangkan komponen fokus ke tampilan. Mudah diuji & dibaca.
 */
export function useTicTacToe(): TicTacToe {
  const [board, setBoard] = useState<Board>(createEmptyBoard);
  const [current, setCurrent] = useState<Player>(FIRST_PLAYER);
  const [scores, setScores] = useState<Scores>(EMPTY_SCORES);

  // Status selalu diturunkan dari papan — satu sumber kebenaran.
  const status = useMemo(() => getGameStatus(board, current), [board, current]);

  const play = useCallback(
    (index: number) => {
      // Abaikan klik jika permainan sudah selesai atau kotak sudah terisi.
      if (status.kind !== "playing") return;
      if (board[index] !== null) return;

      const updated = board.slice();
      updated[index] = current;

      // Hitung status setelah langkah ini untuk tahu apakah ronde berakhir.
      const result = getGameStatus(updated, nextPlayer(current));
      setBoard(updated);

      if (result.kind === "win") {
        setScores((s) => ({ ...s, [result.winner]: s[result.winner] + 1 }));
      } else if (result.kind === "draw") {
        setScores((s) => ({ ...s, draw: s.draw + 1 }));
      } else {
        setCurrent(result.current);
      }
    },
    [board, current, status],
  );

  const newGame = useCallback(() => {
    setBoard(createEmptyBoard());
    setCurrent(FIRST_PLAYER);
  }, []);

  const resetScores = useCallback(() => {
    setBoard(createEmptyBoard());
    setCurrent(FIRST_PLAYER);
    setScores(EMPTY_SCORES);
  }, []);

  return { board, status, scores, current, play, newGame, resetScores };
}
