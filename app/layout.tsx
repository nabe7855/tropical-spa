import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "トロピカルSPA | 大阪・十三のメンズエステ",
  description:
    "大阪・十三にある完全予約制メンズエステ。10代・20代の厳選された美少女セラピストが、南国リゾートの雰囲気で極上の癒やしをご提供します。",
  keywords: "メンズエステ,大阪,十三,トロピカルSPA,リラクゼーション,癒やし",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
