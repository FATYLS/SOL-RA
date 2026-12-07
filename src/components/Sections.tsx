"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useBag } from "@/components/Bag";
import { Photo } from "@/components/Photo";
import { BrandMark, SignatureBadge } from "@/components/Symbol";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { BEST_SELLERS, BRAND, COLLECTIONS, formatPrice } from "@/lib/products";

/* ------------------------------------------------------------------ */
/* Navigation : elle prend la couleur du texte de la section en cours. */
/* ------------------------------------------------------------------ */
export function Nav() {
  const { count, open } = useBag();
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    // Après le hero, la barre prend la couleur de fond de la page pour rester lisible.
    const update = () => setSolid(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={`gutter fixed inset-x-0 top-0 z-[60] grid grid-cols-[1fr_auto_1fr] items-center py-3 transition-[background-color,box-shadow] duration-300 max-md:flex max-md:justify-between ${solid ? "bg-inherit shadow-[0_1px_0_color-mix(in_oklab,currentColor_15%,transparent)]" : "bg-transparent"}`}
    >
      <nav aria-label="Navigation principale" className="flex gap-1 text-[13px] font-bold tracking-[0.08em] uppercase max-md:hidden">
        <a href="#collections" className="inline-flex min-h-11 items-center px-2 hover:underline">
          Collections
        </a>
        <a href="#campaign" className="inline-flex min-h-11 items-center px-2 hover:underline">
          Campaign
        </a>
        <a href="#shop" className="inline-flex min-h-11 items-center px-2 hover:underline">
          Shop
        </a>
      </nav>
      <a href="#top" className="flex items-center gap-2 justify-self-center no-underline max-md:col-start-1 max-md:justify-self-start">
        <BrandMark className="size-7" />
        <span className="serif text-2xl tracking-[0.12em]">{BRAND.name}</span>
      </a>
      <button type="button" onClick={open} className="inline-flex min-h-11 items-center justify-self-end rounded-full border-2 border-current px-4 text-[13px] font-bold tracking-[0.08em] uppercase">
        Bag ({count})
      </button>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* 01 · Hero — la photo passe du noir et blanc à la couleur.          */
/* ------------------------------------------------------------------ */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ delay: 0.2 })
          .to(".hero-photo", { filter: "grayscale(0)", scale: 1, duration: 2, ease: "power2.out" })
          .to(".hero-line > span", { y: 0, duration: 1.1, ease: "expo.out", stagger: 0.1 }, 0.3)
          .to(".hero-fade", { opacity: 1, duration: 0.8, stagger: 0.1 }, 0.9);
        gsap.to(".hero-photo", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="top" data-theme="hero" className="relative h-[100svh] min-h-[620px] overflow-hidden">
      <div className="hero-photo absolute inset-0 max-md:[&_img]:object-[72%_50%]">
        <Photo id="hero" sizes="100vw" priority />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#f04438]/70 via-[#f04438]/10 to-transparent max-md:bg-gradient-to-t max-md:from-[#f04438]/85" />
      <div className="gutter relative z-10 flex h-full flex-col justify-end pb-[max(5vw,28px)] text-cream">
        <p className="hero-fade eyebrow mb-4">Contemporary statement jewelry</p>
        <h1 className="poster text-[clamp(78px,14vw,240px)]">
          {["Wear", "your art."].map((line) => (
            <span key={line} className="line-mask hero-line">
              <span>{line}</span>
            </span>
          ))}
        </h1>
        <div className="hero-fade mt-8 flex flex-wrap items-center gap-6">
          <a href="#collections" className="btn btn-light no-underline">
            Explore the collection
          </a>
          <p className="serif max-w-[26ch] text-xl italic">Des bijoux faits pour être vus, pas pour se fondre.</p>
        </div>
      </div>
      <SignatureBadge className="spin absolute top-24 right-[max(4.5vw,18px)] z-10 w-[clamp(110px,12vw,170px)]" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · Brand story — mise en page magazine, asymétrique.             */
/* ------------------------------------------------------------------ */
export function Story() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Chaque élément glisse à sa propre vitesse : effet de profondeur façon collage.
        gsap.utils.toArray<HTMLElement>("[data-speed]", ref.current).forEach((el) => {
          gsap.to(el, { yPercent: Number(el.dataset.speed), ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
        });
        gsap.to(".story-sticker", { rotation: 200, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(".story-word", { yPercent: 100, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".story-title", start: "top 80%" } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} data-theme="cream" className="gutter relative overflow-hidden py-[clamp(90px,12vw,190px)]">
      <span aria-hidden="true" data-speed="-30" className="poster outline-text pointer-events-none absolute top-[6%] right-[2%] text-[clamp(240px,40vw,620px)] text-tomato opacity-60">
        01
      </span>
      <div className="relative grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5 md:pt-[14vh]">
          <p className="eyebrow mb-6 text-tomato">02 · Brand story</p>
          <h2 className="story-title serif text-[clamp(52px,7vw,120px)] italic">
            {["Not", "made", "to", "blend", "in."].map((w) => (
              <span key={w} className="inline-block overflow-hidden pr-[0.22em] align-bottom">
                <span className="story-word inline-block">{w}</span>
              </span>
            ))}
          </h2>
          <p className="mt-8 max-w-[42ch] text-lg">
            SOLÉRA crée des bijoux pour les femmes expressives, créatives et audacieuses. Un bijou n&apos;est pas un simple accessoire : c&apos;est une pièce qui attire le regard, raconte une histoire et donne du caractère à une silhouette.
          </p>
          <p className="serif mt-6 text-2xl italic text-tomato">Jewelry made to be seen.</p>
        </div>
        <div className="relative md:col-span-6 md:col-start-7">
          <div data-speed="-8" className="relative aspect-[3/4] w-[78%] overflow-hidden rounded-[28px] bg-bubblegum">
            <Photo id="story-portrait" sizes="(min-width: 768px) 38vw, 78vw" />
          </div>
          <div data-speed="-22" className="absolute right-0 bottom-[-12%] aspect-[3/4] w-[46%] overflow-hidden rounded-[28px] border-8 border-cream bg-sunshine">
            <Photo id="story-hands" sizes="(min-width: 768px) 24vw, 46vw" />
          </div>
          <BrandMark className="story-sticker sticker absolute -top-6 right-[16%] size-[clamp(70px,8vw,120px)] text-sunshine" petals="#f4c842" stone="#f04438" />
          <BrandMark className="story-sticker sticker absolute bottom-[18%] -left-6 size-[clamp(54px,6vw,90px)]" petals="#f5a0c2" stone="#253dcc" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 03 · Collections — les bijoux comme des œuvres d'art.              */
/* ------------------------------------------------------------------ */
export function Collections() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".collection-card", ref.current).forEach((card, i) => {
          gsap.from(card, { y: 120, rotation: i % 2 ? 5 : -5, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 88%" } });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  const layout = ["md:col-span-5", "md:col-span-4 md:col-start-8 md:mt-[18vh]", "md:col-span-4 md:col-start-2 md:-mt-[6vh]", "md:col-span-5 md:col-start-7 md:mt-[10vh]"];

  return (
    <section ref={ref} id="collections" data-theme="bubblegum" className="gutter py-[clamp(90px,12vw,180px)]">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-6">03 · Collections</p>
          <h2 className="poster text-[clamp(64px,10vw,170px)]">
            Jewelry
            <br />
            as art.
          </h2>
        </div>
        <p className="serif max-w-[22ch] text-2xl italic">Quatre collections, quatre façons de prendre la lumière.</p>
      </div>
      <ul className="grid list-none gap-x-[3vw] gap-y-14 p-0 md:grid-cols-12">
        {COLLECTIONS.map((c, i) => (
          <li key={c.title} className={`collection-card ${layout[i]}`}>
            <a href="#shop" className="group block no-underline">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-cream">
                <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-105 motion-reduce:transition-none">
                  <Photo id={c.image} sizes="(min-width: 768px) 40vw, 100vw" />
                </div>
                <span className="poster absolute top-5 left-5 rounded-full bg-cream px-4 py-2 text-xl text-ink">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="serif mt-5 text-[clamp(30px,3vw,46px)] italic group-hover:underline">{c.title}</h3>
              <p className="mt-1">{c.line}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 04 · Campaign — image pleine largeur, slogan XXL qui défile.       */
/* ------------------------------------------------------------------ */
export function Campaign() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(".campaign-slogan", { xPercent: 8 }, { xPercent: -55, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(".campaign-photo", { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center center", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="campaign" data-theme="electric" className="relative overflow-hidden py-[clamp(70px,9vw,140px)]">
      <p className="eyebrow gutter mb-8">04 · Campaign — Color Therapy, 2026</p>
      <div className="relative mx-[max(4.5vw,18px)] aspect-[4/5] overflow-hidden rounded-[36px] md:aspect-[16/9]">
        <div className="campaign-photo absolute inset-0">
          <Photo id="campaign" sizes="92vw" />
        </div>
      </div>
      <p className="campaign-slogan poster relative -mt-[0.55em] w-max text-[clamp(90px,15vw,260px)] whitespace-nowrap text-sunshine" aria-label="A little extra is never too much.">
        A little extra is never too much.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 05 · Best sellers — la boutique.                                   */
/* ------------------------------------------------------------------ */
export function BestSellers() {
  const ref = useRef<HTMLElement>(null);
  const { add } = useBag();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".product", { y: 80, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: ".product-grid", start: "top 85%" } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="shop" data-theme="sunshine" className="gutter py-[clamp(90px,12vw,170px)]">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-6">05 · Best sellers</p>
          <h2 className="serif text-[clamp(56px,8vw,130px)] italic">Les plus aimés.</h2>
        </div>
        <p className="max-w-[34ch]">Les pièces que tout le monde remarque, et que tout le monde nous demande.</p>
      </div>
      <ul className="product-grid grid list-none grid-cols-2 gap-x-4 gap-y-10 p-0 lg:grid-cols-4">
        {BEST_SELLERS.map((p) => (
          <li key={p.id} className="product flex flex-col">
            <div className="group relative aspect-square overflow-hidden rounded-[28px]" style={{ background: p.color }}>
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2 motion-reduce:transition-none">
                <Photo id={p.image} sizes="(min-width: 1024px) 23vw, 46vw" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-bold">{p.name}</h3>
              <span className="font-bold tabular-nums">{formatPrice(p.price)}</span>
            </div>
            <p className="mb-4 text-sm opacity-80">{p.description}</p>
            <button type="button" className="btn mt-auto" onClick={() => add(p.id)} aria-label={`Ajouter ${p.name} au panier`}>
              Shop now
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 06 · The SOLÉRA Girl — la communauté, façon Instagram.             */
/* ------------------------------------------------------------------ */
export function SoleraGirl() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".girl-photo", { y: 100, rotation: (i: number) => [-6, 4, -3, 6][i % 4], opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".girl-grid", start: "top 85%" } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  const tilt = ["md:-rotate-2", "md:rotate-1 md:mt-16", "md:-rotate-1 md:-mt-6", "md:rotate-2 md:mt-10"];
  const ids = ["girl-1", "girl-2", "girl-3", "girl-4"] as const;

  return (
    <section ref={ref} data-theme="cream" className="gutter py-[clamp(90px,12vw,170px)]">
      <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
        <div>
          <p className="eyebrow mb-6 text-electric">06 · The SOLÉRA Girl</p>
          <h2 className="serif text-[clamp(52px,7vw,116px)]">
            Made for women
            <br />
            <em className="text-electric">who take up space.</em>
          </h2>
        </div>
        <p className="max-w-[40ch] md:justify-self-end">
          Elles portent SOLÉRA au café, au bureau, sur les toits. Partage ton look avec <strong>#SOLERAGIRL</strong> pour apparaître ici.
        </p>
      </div>
      <ul className="girl-grid grid list-none grid-cols-2 gap-4 p-0 md:grid-cols-4">
        {ids.map((id, i) => (
          <li key={id} className={`girl-photo ${tilt[i]}`}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] border-[10px] border-white bg-white shadow-[0_18px_40px_rgb(26_20_18_/_0.12)]">
              <Photo id={id} sizes="(min-width: 768px) 23vw, 46vw" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 07 · Footer — logo XXL, newsletter, liens.                         */
/* ------------------------------------------------------------------ */
export function Footer() {
  return (
    <footer data-theme="tomato" className="gutter overflow-hidden pt-[clamp(80px,10vw,150px)] pb-8">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="serif text-[clamp(36px,4vw,64px)] italic">Rejoins le cercle.</p>
          <p className="mt-3 max-w-[38ch]">Nouvelles collections, éditions limitées et ventes privées, avant tout le monde.</p>
          <Newsletter />
        </div>
        <nav aria-label="Liens du pied de page" className="grid grid-cols-2 gap-6 text-sm font-semibold md:justify-self-end">
          <ul className="list-none space-y-2 p-0">
            <li>
              <a href="#collections" className="hover:underline">Collections</a>
            </li>
            <li>
              <a href="#campaign" className="hover:underline">Campaign</a>
            </li>
            <li>
              <a href="#shop" className="hover:underline">Best sellers</a>
            </li>
          </ul>
          <ul className="list-none space-y-2 p-0">
            <li>Instagram · @solera.studio</li>
            <li>Livraison & retours</li>
            <li>Contact</li>
          </ul>
        </nav>
      </div>
      <p className="serif mt-16 text-center text-[clamp(90px,24vw,420px)] text-cream leading-[0.8] tracking-[-0.02em]" aria-hidden="true">
        {BRAND.name}
      </p>
      <p className="mt-8 border-t border-current/30 pt-5 text-xs opacity-80">
        © 2026 {BRAND.name}. Marque fictive créée pour un projet de portfolio : produits, prix et compte Instagram sont des exemples. Photos générées par IA.
      </p>
    </footer>
  );
}

function Newsletter() {
  const { message, onSubmit } = useNewsletter();
  return (
    <form onSubmit={onSubmit} noValidate className="mt-6 flex max-w-[480px] flex-wrap gap-2.5">
      <label htmlFor="footer-email" className="sr-only">
        Ton adresse e-mail
      </label>
      <input id="footer-email" name="email" type="email" autoComplete="email" placeholder="ton@email.fr" className="min-h-12 flex-[1_1_220px] rounded-full bg-cream px-5 text-base text-ink" />
      <button type="submit" className="btn">
        S&apos;inscrire
      </button>
      <p role="status" className="min-h-5 w-full text-sm">
        {message}
      </p>
    </form>
  );
}


function useNewsletter() {
  const [message, setMessage] = useState("");
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Il manque une adresse e-mail valide.");
      return;
    }
    setMessage("Merci ! C'est une démo : aucun e-mail n'a été envoyé.");
    e.currentTarget.reset();
  };
  return { message, onSubmit };
}
