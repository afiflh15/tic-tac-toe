import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";

// Font bulat & ramah untuk nuansa lucu. Variable font, jadi tak perlu set weight.
const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tic-Tac-Toe · Kucing vs Anjing",
  description:
    "Game Tic-Tac-Toe dua pemain bertema pastel yang lucu, dibuat dengan Next.js & React.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${fredoka.variable} h-full antialiased`}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
