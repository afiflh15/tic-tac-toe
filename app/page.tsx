import { Game } from "@/components/game/Game";

/**
 * Halaman utama. Dibuat sebagai Server Component agar bisa mengekspor
 * metadata, lalu merender <Game /> (Client Component) untuk interaksinya.
 */
export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-2 p-3">
      <Game />
      <footer className="shrink-0 text-center text-[11px] font-medium text-ink/40">
        Dibuat Next.js &amp; React
      </footer>
    </main>
  );
}
