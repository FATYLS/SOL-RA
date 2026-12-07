"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Photo } from "@/components/Photo";
import { formatPrice, productById } from "@/lib/products";
import { lockScroll } from "@/lib/scroll";

type Line = { id: string; qty: number };

type Bag = {
  lines: Line[];
  count: number;
  total: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (id: string) => void;
  remove: (id: string) => void;
};

const BagContext = createContext<Bag | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const add = useCallback((id: string) => {
    setLines((list) => (list.some((l) => l.id === id) ? list.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)) : [...list, { id, qty: 1 }]));
    setIsOpen(true);
  }, []);
  const remove = useCallback((id: string) => setLines((list) => list.filter((l) => l.id !== id)), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * (productById(l.id)?.price ?? 0), 0),
      isOpen,
      open,
      close,
      add,
      remove,
    }),
    [lines, isOpen, open, close, add, remove],
  );
  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): Bag {
  const bag = useContext(BagContext);
  if (!bag) throw new Error("useBag doit être utilisé dans <BagProvider>");
  return bag;
}

/** Panier en panneau latéral : boîte de dialogue (focus, Échap, retour du focus, scroll bloqué). */
export function BagDrawer() {
  const { lines, total, isOpen, close, remove } = useBag();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
      previous?.focus();
      setMessage("");
    };
  }, [isOpen, close]);

  return (
    <div className={`fixed inset-0 z-[90] ${isOpen ? "visible" : "invisible"}`} aria-hidden={!isOpen}>
      <button type="button" tabIndex={-1} aria-label="Fermer le panier" onClick={close} className={`absolute inset-0 bg-ink/40 transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        className={`absolute inset-y-0 right-0 flex w-[min(420px,100vw)] flex-col bg-cream text-ink transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between bg-tomato px-6 py-5 text-ink">
          <h2 id="bag-title" className="poster text-3xl">
            Your bag
          </h2>
          <button ref={closeRef} type="button" onClick={close} className="eyebrow min-h-11 px-2 hover:underline">
            Fermer
          </button>
        </div>
        {lines.length === 0 ? (
          <p className="flex-1 px-6 py-10">Ton panier est vide. Il mérite un peu d&apos;éclat.</p>
        ) : (
          <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6" data-lenis-prevent>
            {lines.map((line) => {
              const product = productById(line.id);
              if (!product) return null;
              return (
                <li key={line.id} className="grid grid-cols-[76px_minmax(0,1fr)_auto] items-center gap-4 py-4">
                  <div className="relative aspect-square overflow-hidden rounded-2xl" style={{ background: product.color }}>
                    <Photo id={product.image} sizes="76px" />
                  </div>
                  <div>
                    <p className="font-semibold">
                      {product.name} {line.qty > 1 ? `× ${line.qty}` : ""}
                    </p>
                    <button type="button" onClick={() => remove(line.id)} className="min-h-8 text-sm underline opacity-70">
                      Retirer
                    </button>
                  </div>
                  <span className="font-semibold whitespace-nowrap tabular-nums">{formatPrice(product.price * line.qty)}</span>
                </li>
              );
            })}
          </ul>
        )}
        <div className="border-t border-ink/10 px-6 py-5">
          <div className="mb-4 flex justify-between font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </div>
          <button type="button" className="btn w-full" disabled={lines.length === 0} onClick={() => setMessage("Démo : aucune commande n'est passée.")}>
            Checkout
          </button>
          <p role="status" className="mt-3 min-h-5 text-sm opacity-70">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
