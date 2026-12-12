"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import type { Tent } from "@/data/tents";
import type { MediaItem } from "@/data/media";
import MediaFrame from "./MediaFrame";

/** Continues the dive: the page arrives from darkness, image settles from a close zoom. */
export default function SuiteHero({ tent, hero }: { tent: Tent; hero: MediaItem }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .from(".hero-curtain", { autoAlpha: 1, duration: 1.2, ease: "power2.out" })
        .from(".hero-media", { scale: 1.35, filter: "blur(6px)", duration: 2.4 }, 0)
        .from(".hero-line", { yPercent: 110, duration: 1.4, stagger: 0.08 }, 0.5)
        .from(".hero-meta", { autoAlpha: 0, y: 10, duration: 1, stagger: 0.08 }, 1);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden bg-forest-deep text-ivory">
      <div className="hero-media absolute inset-0"><MediaFrame item={hero} priority showBrief={false} /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/20 to-forest-deep/40" />
      <div className="container-lux relative flex h-full flex-col justify-end pb-16 md:pb-24">
        <Link href={`/?from=${tent.id}`} className="hero-meta eyebrow link-line mb-auto mt-28 self-start text-ivory/80">↑ Back to the property</Link>
        <p className="hero-meta eyebrow text-ember">{tent.label} · Vaana by the Fort</p>
        <h1 className="display mt-4 max-w-[14ch] overflow-hidden pb-2 text-[15vw] md:text-[7.5vw]"><span className="hero-line inline-block">{tent.name}</span></h1>
        <div className="hero-meta mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ivory/75">
          <span>Up to {tent.maxGuests.value} guests</span>
          {tent.highlights.slice(0, 3).map((h) => <span key={h}>{h}</span>)}
          <Link href={`/book?suite=${tent.id}`} className="btn btn-ivory ml-auto">Reserve {tent.label}</Link>
        </div>
      </div>
      <div className="hero-curtain pointer-events-none absolute inset-0 bg-forest-deep opacity-0" />
    </section>
  );
}
