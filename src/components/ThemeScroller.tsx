"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const THEMES: Record<string, { bg: string; fg: string }> = {
  // Le hero garde un texte crème (grand titre sur photo) ; ailleurs, le tomate prend un texte encre pour rester lisible.
  hero: { bg: "#f04438", fg: "#f8f0df" },
  tomato: { bg: "#f04438", fg: "#1a1412" },
  cream: { bg: "#f8f0df", fg: "#1a1412" },
  bubblegum: { bg: "#f5a0c2", fg: "#1a1412" },
  electric: { bg: "#253dcc", fg: "#f8f0df" },
  sunshine: { bg: "#f4c842", fg: "#1a1412" },
};

/**
 * La signature du site : à chaque section, toute la page change de couleur.
 * Un ScrollTrigger par section [data-theme] fait glisser le fond et le texte du <body>
 * vers les couleurs de la section qui arrive (dans les deux sens de scroll).
 * Avec « réduire les animations », le changement est instantané.
 */
export function ThemeScroller() {
  useGSAP(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = (name: string) => {
      const theme = THEMES[name];
      if (!theme) return;
      gsap.to(document.body, { backgroundColor: theme.bg, color: theme.fg, duration: reduce ? 0 : 0.7, ease: "power2.out", overwrite: true });
      document.body.dataset.current = name;
    };

    const sections = gsap.utils.toArray<HTMLElement>("[data-theme]");
    if (sections[0]) apply(sections[0].dataset.theme ?? "cream");
    const triggers = sections.map((section) =>
      ScrollTrigger.create({
        trigger: section,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && apply(section.dataset.theme ?? "cream"),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  });

  return null;
}
