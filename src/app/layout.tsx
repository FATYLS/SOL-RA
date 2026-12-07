import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bodoni-moda/index.css";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/anton/400.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "SOLÉRA — Jewelry made to be seen",
  description: "SOLÉRA, bijoux statement : boucles sculpturales, colliers colorés, bagues organiques. Marque fictive, projet de portfolio front-end.",
};

export const viewport: Viewport = { themeColor: "#f04438" };

const boot = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
