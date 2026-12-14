import { Cat, Dog, Handshake, type LucideIcon } from "lucide-react";
import type { Scores } from "@/lib/game/types";

interface ScoreboardProps {
  scores: Scores;
}

interface StatTileProps {
  Icon: LucideIcon;
  iconColor: string;
  label: string;
  value: number;
  tone: string;
}

function StatTile({ Icon, iconColor, label, value, tone }: StatTileProps) {
  return (
    <div
      className={[
        "flex flex-col items-center gap-0.5 rounded-2xl border-2 px-2 py-2",
        "transition-transform duration-150 hover:-translate-y-0.5",
        tone,
      ].join(" ")}
    >
      <Icon className={`h-5 w-5 ${iconColor}`} strokeWidth={2.25} aria-hidden />
      <span className="text-[11px] font-semibold opacity-70">{label}</span>
      <span className="text-xl font-extrabold leading-none tabular-nums">
        {value}
      </span>
    </div>
  );
}

/** Papan skor (bonus): menghitung menang Kucing, seri, dan menang Anjing. */
export function Scoreboard({ scores }: ScoreboardProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <StatTile
        Icon={Cat}
        iconColor="text-rose-500"
        label="Kucing"
        value={scores.cat}
        tone="bg-pastel-pink/60 border-pastel-rose/40 text-rose-600"
      />
      <StatTile
        Icon={Handshake}
        iconColor="text-amber-500"
        label="Seri"
        value={scores.draw}
        tone="bg-pastel-yellow/60 border-amber-200 text-amber-700"
      />
      <StatTile
        Icon={Dog}
        iconColor="text-sky-500"
        label="Anjing"
        value={scores.dog}
        tone="bg-pastel-sky/60 border-pastel-blue/40 text-sky-600"
      />
    </div>
  );
}
