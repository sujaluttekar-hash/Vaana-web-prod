"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { MediaItem } from "@/data/media";
import MediaFrame from "./MediaFrame";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

type Item = { id: string; name: string; line: string; detail: string; media: MediaItem };

/** Pinned horizontal editorial gallery on desktop; native swipe on mobile. */
export default function HorizontalSpaces({ items }: { items: Item[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!, w = wrap.current!;
      const distance = () => t.scrollWidth - window.innerWidth;
      gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: w, start: "top top", end: () => `+=${distance()}`, scrub: 0.8, pin: true, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>(".space-img").forEach((img) => {
        gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: w, start: "top top", end: () => `+=${distance()}`, scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={wrap} className="relative overflow-hidden md:h-[100svh]">
      <div ref={track} className="no-scrollbar flex h-full items-center gap-8 overflow-x-auto px-6 py-24 md:gap-16 md:overflow-visible md:px-12 md:py-0">
        <div className="w-[80vw] shrink-0 md:w-[34vw]">
          <p className="eyebrow text-ember">The experience</p>
          <h2 className="display mt-6 text-6xl md:text-[6.5vw]">Shared spaces, rarely crowded.</h2>
          <p className="mt-8 max-w-md text-ivory/65">With twelve suites and room for thirty-six, the property never feels full.</p>
        </div>
        {items.map((it, i) => (
          <article key={it.id} className={`w-[78vw] shrink-0 md:w-[30vw] ${i % 2 ? "md:mt-40" : "md:-mt-20"}`}>
            <div className="aspect-[3/4] overflow-hidden">
              <div className="space-img h-full w-[112%] -ml-[6%]"><MediaFrame item={it.media} tone={i % 2 ? "stone" : "wood"} /></div>
            </div>
            <div className="mt-6 flex items-baseline gap-4">
              <span className="eyebrow text-ember">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display text-4xl">{it.name}</h3>
            </div>
            <p className="mt-3 max-w-sm text-ivory/70">{it.line}</p>
            {it.detail && <p className="eyebrow mt-3 text-ivory/40">{it.detail}</p>}
          </article>
        ))}
        <div className="w-[10vw] shrink-0" />
      </div>
    </div>
  );
}
