import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PlayerProvider } from "@/components/player/PlayerProvider";
import "./globals.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./vice-city.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Radio Leonida · GTA VI",
  description:
    "Emisoras y música confirmada de Grand Theft Auto VI, con fuentes autorizadas y reproductor persistente.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${mono.variable}`}>
      <body>
        <PlayerProvider>
          <Header />
          <main className="site-main">{children}</main>
          <SiteFooter />
        </PlayerProvider>
      </body>
    </html>
  );
}
