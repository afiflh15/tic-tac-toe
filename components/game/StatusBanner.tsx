import { Handshake, PartyPopper, type LucideIcon } from "lucide-react";
import { PLAYERS } from "@/lib/game/constants";
import type { GameStatus } from "@/lib/game/types";

interface StatusBannerProps {
  status: GameStatus;
}

/** Banner yang memberi tahu giliran siapa, atau siapa pemenang / seri. */
export function StatusBanner({ status }: StatusBannerProps) {
  let Icon: LucideIcon;
  let iconColor: string;
  let text: string;
  let tone: string;
  let trailing: LucideIcon | null = null;

  if (status.kind === "win") {
    const p = PLAYERS[status.winner];
    Icon = p.Icon;
    iconColor = p.iconColor;
    text = `${p.label} menang!`;
    tone = "bg-pastel-mint text-emerald-700 border-pastel-green";
    trailing = PartyPopper;
  } else if (status.kind === "draw") {
    Icon = Handshake;
    iconColor = "text-amber-600";
    text = "Seri! Seru juga nih";
    tone = "bg-pastel-yellow text-amber-700 border-amber-200";
  } else {
    const p = PLAYERS[status.current];
    Icon = p.Icon;
    iconColor = p.iconColor;
    text = `Giliran ${p.label}`;
    tone =
      status.current === "cat"
        ? "bg-pastel-pink text-rose-600 border-pastel-rose/40"
        : "bg-pastel-sky text-sky-600 border-pastel-blue/40";
  }

  const celebrating = status.kind !== "playing";
  const Trailing = trailing;

  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-2",
        "text-[clamp(0.95rem,3vmin,1.2rem)] font-bold tracking-tight",
        "transition-colors duration-300",
        celebrating ? "floaty" : "",
        tone,
      ].join(" ")}
    >
      <Icon className={`h-[1.3em] w-[1.3em] shrink-0 ${iconColor}`} strokeWidth={2.5} />
      <span>{text}</span>
      {Trailing ? (
        <Trailing className="h-[1.3em] w-[1.3em] shrink-0 text-amber-500" strokeWidth={2.5} />
      ) : null}
    </div>
  );
}
