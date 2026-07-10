import type { Metadata } from "next";
import { Bodoni_Moda, Manrope, Space_Mono } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "L'Osteria 12 — Zadar | Ulica Špire Brusine 12",
  description:
    "L'Osteria 12 — talijanska osteria skrivena u dvorištu starog Zadra, Ulica Špire Brusine 12. Domaća tjestenina, svježa riba, tartufi. 4.7★, 90 recenzija na TripAdvisoru. Bez rezervacija — dođite.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${bodoni.variable} ${manrope.variable} ${spaceMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
