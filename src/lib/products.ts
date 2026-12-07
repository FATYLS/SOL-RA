import type { ImageKey } from "@/components/Photo";

export const BRAND = { name: "SOLÉRA", signature: "Jewelry made to be seen." };

export type Product = { id: string; name: string; description: string; price: number; image: ImageKey; color: string };

// Best-sellers fictifs : SOLÉRA est une marque imaginée pour un projet de portfolio.
export const BEST_SELLERS: Product[] = [
  { id: "bloom", name: "Bloom Earrings", description: "Boucles fleur sculpturales, émail rose et or", price: 145, image: "bs-earrings", color: "#f5a0c2" },
  { id: "candy", name: "Candy Chain", description: "Collier à maillons émaillés multicolores", price: 185, image: "bs-necklace", color: "#f4c842" },
  { id: "pebble", name: "Pebble Ring", description: "Bague organique, cabochon bleu électrique", price: 120, image: "bs-ring", color: "#f8f0df" },
  { id: "sunburst", name: "Sunburst Cuff", description: "Jonc doré serti de pierres en éventail", price: 160, image: "bs-bracelet", color: "#f04438" },
];

export const COLLECTIONS: { title: string; line: string; image: ImageKey }[] = [
  { title: "Statement Earrings", line: "Des boucles qui parlent avant toi.", image: "col-earrings" },
  { title: "Color Therapy", line: "Toutes les couleurs, en même temps.", image: "col-color" },
  { title: "Sculptural Rings", line: "Des bagues comme de petites sculptures.", image: "col-rings" },
  { title: "Precious Objects", line: "Des objets précieux, en édition limitée.", image: "col-objects" },
];

export const productById = (id: string) => BEST_SELLERS.find((p) => p.id === id);

export const formatPrice = (value: number) => `${value} €`;
