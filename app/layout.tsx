import type { Metadata } from "next";
import {
  Amiri,
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import "./animations.css";


const serifFr = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif-fr",
  display: "swap",
});

const sansFr = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-fr",
  display: "swap",
});

const serifAr = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-serif-ar",
  display: "swap",
});

const sansAr = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-ar",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lycée Régional des Mathématiques Sadek Hamani — Constantine",
  description:
    "Pôle régional d'excellence en mathématiques de l'Est et du Sud-Est algérien, Cité Daksi Abdeslam, Constantine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${serifFr.variable} ${sansFr.variable} ${serifAr.variable} ${sansAr.variable} scroll-smooth`}
    >
      <body className="bg-[#F7F4EC] text-[#0B192C] antialiased">
        {children}
      </body>
    </html>
  );
}
