"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { MediaItem } from "@/data/media";
import MediaFrame from "./MediaFrame";

type G = { cat: string; item: MediaItem; key: string };

/** Category filter + masonry-ish grid + cinematic lightbox (keyboard & swipe). */
export default function Gallery({ items, showFilters = true }: { items: G[]; showFilters?: boolean }) {
  const cats = ["All", ...Array.from(new Set(items.map((i) => i.cat)))];
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = cat === "All" ? items : items.filter((i) => i.cat === cat);

  return (
    <>
      {showFilters && cats.length > 2 && (
        <div role="tablist" aria-label="Gallery categories" className="no-scrollbar mt-14 flex gap-6 overflow-x-auto border-b border-current/15 pb-4">
          {cats.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`eyebrow whitespace-nowrap transition-opacity ${cat === c ? "opacity-100" : "opacity-40 hover:opacity-80"}`}>
              {c}
            </button>
          ))}
        </div>
      )}
      <ul className="mt-10 columns-2 gap-4 md:columns-3 md:gap-6">
        {list.map((g, i) => (
          <li key={g.key} className="mb-4 break-inside-avoid md:mb-6">
            <button onClick={() => setOpen(i)} className={`block w-full overflow-hidden ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`} aria-label={`Open ${g.item.alt}`}>
              <span className="block h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.04]">
                <MediaFrame item={g.item} tone={i % 3 === 1 ? "stone" : i % 3 === 2 ? "wood" : "forest"} showBrief={false} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={list} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}

function Lightbox({ items, index, onIndex, onClose }: { items: G[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const touchX = useRef(0);
  const go = useCallback((d: number) => onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    gsap.fromTo(ref.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 });
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    return () => { document.body.style.overflow = ""; };
  }, []);
  useEffect(() => {
    gsap.fromTo(img.current, { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 0.9, ease: "expo.out" });
  }, [index]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [go, onClose]);

  const g = items[index];
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={g.item.alt}
      className="fixed inset-0 z-[70] flex flex-col bg-forest-deep/97 text-ivory outline-none"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touchX.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}
    >
      <div className="container-lux flex h-20 items-center justify-between">
        <p className="eyebrow text-ivory/50">{g.cat} · {index + 1} / {items.length}</p>
        <button onClick={onClose} className="eyebrow link-line">Close</button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 md:px-24">
        <div ref={img} className="aspect-[3/2] max-h-full w-full max-w-6xl"><MediaFrame item={g.item} /></div>
        <button onClick={() => go(-1)} className="eyebrow absolute left-4 top-1/2 hidden md:block" aria-label="Previous">← Prev</button>
        <button onClick={() => go(1)} className="eyebrow absolute right-4 top-1/2 hidden md:block" aria-label="Next">Next →</button>
      </div>
      <p className="container-lux py-6 font-serif text-xl italic text-ivory/70">{g.item.alt}</p>
    </div>
  );
}
