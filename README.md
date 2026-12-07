# SOLÉRA — Jewelry made to be seen.

Site vitrine et boutique pour **SOLÉRA**, une marque de bijoux **fictive** : des bijoux colorés, sculpturaux, pensés comme des œuvres d'art à porter.
Projet de portfolio front-end. L'idée de départ : **la page change de couleur pendant qu'on scrolle**. Chaque section a sa propre couleur (tomate, crème, rose bonbon, bleu électrique, jaune soleil), et la page passe de l'une à l'autre en douceur, comme on change de bijou.

> Les photos ont été générées par IA (Higgsfield) pour la démo. Les produits, les prix, le compte Instagram et les personnes sont inventés.

## Ce qu'on peut faire sur le site

| Section | Couleur | Interaction |
| --- | --- | --- |
| **Hero** — *Wear your art.* | Tomate | La photo passe du **noir et blanc à la couleur**, le titre monte ligne par ligne, la pastille « Jewelry made to be seen » tourne. Parallaxe au scroll. |
| **Brand story** — *Not made to blend in.* | Crème | Mise en page magazine : un « 01 » géant en contour et deux photos qui défilent à des vitesses différentes, des fleurs SOLÉRA qui tournent au rythme du scroll. |
| **Collections** | Rose bonbon | Grille asymétrique de quatre collections. Les cartes arrivent en pivotant légèrement ; zoom de la photo au survol. |
| **Campaign** | Bleu électrique | Photo pleine largeur qui se resserre, slogan jaune XXL *A little extra is never too much.* qui défile avec le scroll. |
| **Best sellers** | Jaune soleil | Quatre bijoux avec prix. **Shop now** les ajoute au **bag** (panneau latéral avec quantités et total). |
| **The SOLÉRA Girl** | Crème | Photos façon polaroïd, inclinées, qui tombent en place. #SOLERAGIRL. |
| **Footer** | Tomate | Inscription à la newsletter (démo, avec validation), liens, logo XXL. |

La barre de navigation reste lisible partout : elle prend la couleur de la section en cours et devient opaque une fois le hero passé.

## Stack

| Outil | Rôle |
| --- | --- |
| Next.js 16 (App Router) + React 19 | Structure, rendu statique, optimisation des images (`next/image`) |
| TypeScript (strict) | Typage de bout en bout, catalogue produits et images compris |
| Tailwind CSS 4 | Mise en page et couleurs de la marque via `@theme` |
| GSAP + ScrollTrigger + `@gsap/react` | Changement de couleur au scroll, parallaxe, apparitions |
| Lenis | Scroll fluide synchronisé avec GSAP |
| Bodoni Moda, DM Sans, Anton | Typographie (élégant + affiche), auto-hébergée avec Fontsource |
| sharp | Optimisation des photos au téléchargement |

## Structure

```
src/
├── app/                   # layout (polices, script de démarrage), page, globals.css
├── components/
│   ├── Sections.tsx       # Nav, Hero, Story, Collections, Campaign, BestSellers, SoleraGirl, Footer
│   ├── ThemeScroller.tsx  # change la couleur de la page selon la section visible
│   ├── Bag.tsx            # état du panier (Context) + panneau accessible
│   ├── Symbol.tsx         # fleur SOLÉRA en SVG + pastille qui tourne
│   ├── Photo.tsx          # photo optimisée à partir du catalogue
│   └── SmoothScroll.tsx   # Lenis
├── lib/                   # gsap, produits, verrouillage du scroll
└── data/images.json       # catalogue des photos (fichier, format, texte alternatif, source)
scripts/download-images.mjs  # télécharge et optimise les photos
```

## Choix techniques

**La couleur suit le scroll.** Chaque section porte un attribut `data-theme`. `ThemeScroller` crée un ScrollTrigger par section : quand elle passe au milieu de l'écran, GSAP anime le fond et la couleur du texte de `<body>`. Les sections elles-mêmes sont transparentes, si bien que toute la page change d'un seul geste. Sans JavaScript, chaque section garde simplement sa propre couleur de fond.

**Une identité dessinée en code.** Le symbole (une fleur à six pétales autour d'une pierre taillée) est un SVG de quelques lignes, réutilisé partout : logo, stickers, pastille. Le texte de la pastille suit un cercle (`textPath`) et s'ajuste exactement à sa longueur.

**Des animations qui s'adaptent.** Chaque effet passe par `gsap.matchMedia()` et ne s'active qu'avec `prefers-reduced-motion: no-preference`. Les animations n'utilisent que `transform`, `opacity` et `filter`.

**Pas de flash au chargement.** Un script inline ajoute `.js` sur `<html>` avant le premier rendu : le CSS pose l'état de départ des animations (titre masqué, photo en noir et blanc) seulement quand le JavaScript va pouvoir les jouer.

## Accessibilité

- `prefers-reduced-motion` respecté : pas de scroll fluide, pas d'animation, les changements de couleur deviennent instantanés.
- Panier en vraie boîte de dialogue : focus déplacé à l'ouverture, Échap pour fermer, focus rendu au bouton, scroll de la page bloqué.
- Contrastes vérifiés sur chaque couleur de fond ; zones cliquables d'au moins 44 px.
- Toutes les photos ont un texte alternatif ; les éléments décoratifs (stickers, grands chiffres) sont masqués aux lecteurs d'écran.
- Formulaire de newsletter avec message d'erreur et de confirmation annoncés.

## Lancer le projet

Il faut Node.js 20 ou plus récent.

```bash
npm install     # installe les dépendances ET télécharge les photos dans public/images
npm run dev     # http://localhost:3000
```

Si les photos n'ont pas pu être téléchargées (pas de connexion), relance :

```bash
npm run images
```

Pense à **ajouter `public/images` à ton dépôt Git** une fois les photos téléchargées : le site ne dépendra plus de leur source.

Autres commandes : `npm run build`, `npm run start`, `npm run typecheck`.

## Mettre en ligne

Pousse le projet sur GitHub (avec `public/images`), puis importe le dépôt dans [Vercel](https://vercel.com). Aucune configuration n'est nécessaire.

## Pistes d'amélioration

- Page produit avec choix de la couleur d'émail et transition animée depuis la grille.
- Vraie boutique branchée sur Shopify (Storefront API).
- Version française complète du site.

---

SOLÉRA est une marque fictive, imaginée pour un projet de portfolio.
