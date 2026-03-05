import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "L'Imprévu – Café, Bistrot & Guesthouse à Cotonou",
  description:
    "L'Imprévu : café, bistrot et guesthouse à Ganhi, Cotonou, Bénin. Face à ECOBANK. 615 avis, 4,3/5, 98% recommandent. Ouvert 10h–23h.",
  keywords: "L'Imprévu Cotonou, café bistrot Cotonou, guesthouse Ganhi, restaurant Bénin, ECOBANK Cotonou",
  openGraph: {
    title: "L'Imprévu – Café, Bistrot & Guesthouse à Cotonou",
    description: "Café, bistrot et guesthouse chaleureux au cœur de Ganhi, Cotonou. 98% de clients satisfaits.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${cormorant.variable} ${inter.variable} antialiased font-inter`}>
        {children}
      </body>
    </html>
  );
}
