"use client";

/**
 * THE SIGNATURE EXPERIENCE
 * 1. Intro: dark → VAANA → tagline → aerial fades in while the "camera" descends.
 * 2. Explore: 12 hotspots on a 16:9 stage that always covers the viewport, so
 *    % coordinates stay locked to the footage at any screen size.
 * 3. Hover/focus: footprint glows, tent lifts, others dim, editorial card appears.
 * 4. Click: camera dives onto the tent, the frame darkens, suite page takes over.
 * 5. Returning with ?from=tent-NN: we start zoomed on that tent and pull back out.
 *
 * Tech choice: HTML video/still + SVG/DOM overlay + GSAP transforms.
 * No WebGL — it would add weight without improving a 2D drone composition.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { tents, type Tent } from "@/data/tents";
import { media, suiteMedia } from "@/data/media";
import { property } from "@/data/property";
import AerialPlan from "./AerialPlan";
import MediaFrame from "./MediaFrame";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const INTRO_KEY = "vaana:intro-seen";

export default function AerialExplorer() {
  const router = useRouter();
  const params = useSearchParams();
  const returningFrom = params.get("from");

  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);

  const [ready, setReady] = useState(false); // hotspots interactive
  const [active, setActive] = useState<Tent | null>(null);
  const [diving, setDiving] = useState(false);
  const reduced = useRef(false);

  // ── Intro / return choreography ─────────────────────────────────────
  useIsoLayoutEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sc = scroller.current;
    if (sc && sc.scrollWidth > sc.clientWidth) sc.scrollLeft = (sc.scrollWidth - sc.clientWidth) / 2;
    const ctx = gsap.context(() => {
      const from = returningFrom ? tents.find((t) => t.id === returningFrom) : null;
      const seen = sessionStorage.getItem(INTRO_KEY) === "1";

      if (from) {
        // Pull back out of the suite we came from.
        centerOn(from, false);
        gsap.set(stage.current, { transformOrigin: `${from.hotspot.x}% ${from.hotspot.y}%`, scale: 3.2 });
        gsap.set(".intro-layer", { autoAlpha: 0 });
        gsap.set(curtain.current, { autoAlpha: 1 });
        gsap.timeline({ onComplete: () => { setReady(true); setActive(from); } })
          .to(curtain.current, { autoAlpha: 0, duration: 0.6, ease: "power2.out" })
          .to(stage.current, { scale: 1, duration: reduced.current ? 0 : 1.6, ease: "expo.inOut" }, 0.1)
          .from(".hotspot", { autoAlpha: 0, stagger: 0.03, duration: 0.4 }, "-=0.5");
        return;
      }

      if (seen || reduced.current) {
        gsap.set(".intro-layer", { autoAlpha: 0 });
        gsap.set(stage.current, { scale: 1 });
        gsap.from(".hotspot", { autoAlpha: 0, stagger: 0.04, duration: 0.5, onComplete: () => setReady(true) });
        return;
      }

      // First visit: the full opening.
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => { setReady(true); sessionStorage.setItem(INTRO_KEY, "1"); },
      });
      gsap.set(stage.current, { scale: 1.45, transformOrigin: "50% 45%", filter: "brightness(0.5) blur(6px)" });
      gsap.set(".hotspot", { autoAlpha: 0 });
      tl.from(".intro-letter", { yPercent: 110, duration: 1.6, stagger: 0.09 }, 0.4)
        .from(".intro-rule", { scaleX: 0, duration: 1.4, ease: "power3.inOut" }, 1.2)
        .from(".intro-tagline", { autoAlpha: 0, y: 12, duration: 1.2 }, 1.6)
        .to(".intro-wordmark", { autoAlpha: 0, y: -24, duration: 1.1, ease: "power2.in" }, 3.4)
        .to(".intro-layer", { backgroundColor: "rgba(20,28,22,0)", duration: 1.8, ease: "power2.inOut" }, 3.6)
        .to(stage.current, { scale: 1, filter: "brightness(1) blur(0px)", duration: 4.2, ease: "power2.inOut" }, 3.5)
        .set(".intro-layer", { autoAlpha: 0 })
        .to(".hotspot", { autoAlpha: 1, stagger: { each: 0.07, from: "center" }, duration: 0.8 }, "-=1.4")
        .from(".explore-ui", { autoAlpha: 0, y: 16, duration: 1, stagger: 0.1 }, "-=0.8");
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skipIntro = () => {
    gsap.globalTimeline.getChildren(false, true, true).forEach((t) => t.progress(1));
  };

  // On narrow screens the stage is wider than the viewport: pan to a tent.
  const centerOn = useCallback((t: Tent, smooth = true) => {
    const el = scroller.current, st = stage.current;
    if (!el || !st || el.scrollWidth <= el.clientWidth) return;
    const left = (t.hotspot.x / 100) * st.offsetWidth - el.clientWidth / 2;
    el.scrollTo({ left, behavior: smooth ? "smooth" : "auto" });
  }, []);

  // ── Hover / focus states ────────────────────────────────────────────
  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      tents.forEach((t) => {
        const on = active?.id === t.id;
        const dim = active && !on;
        gsap.to(`[data-tent="${t.id}"]`, { scale: on ? 1.12 : 1, autoAlpha: dim ? 0.38 : 1, duration: 0.6, ease: "expo.out" });
        gsap.to(`[data-ring="${t.id}"]`, { autoAlpha: on ? 1 : 0, scale: on ? 1 : 0.6, duration: 0.7, ease: "expo.out" });
      });
    }, root);
    return () => ctx.kill();
  }, [active, ready]);

  // ── Click to dive ───────────────────────────────────────────────────
  const dive = (t: Tent) => {
    if (diving) return;
    setDiving(true);
    sessionStorage.setItem("vaana:lastTent", t.id);
    router.prefetch(`/suites/${t.id}`);
    if (reduced.current) return router.push(`/suites/${t.id}`);
    gsap.timeline({ onComplete: () => router.push(`/suites/${t.id}`) })
      .to(".tent-card", { autoAlpha: 0, y: 10, duration: 0.3 })
      .to(".hotspot", { autoAlpha: 0, duration: 0.3 }, 0)
      .to(".explore-ui", { autoAlpha: 0, duration: 0.4 }, 0)
      .to(stage.current, {
        transformOrigin: `${t.hotspot.x}% ${t.hotspot.y}%`,
        scale: 4.2,
        duration: 1.5,
        ease: "expo.in",
      }, 0.1)
      .to(stage.current, { filter: "blur(4px) brightness(0.7)", duration: 0.6, ease: "power2.in" }, 0.9)
      .to(curtain.current, { autoAlpha: 1, duration: 0.5, ease: "power2.in" }, 1.15);
  };

  const plan = media.aerial.plan;
  const video = media.aerial.descent;

  return (
    <section ref={root} aria-label="Explore Vaana from above" className="relative h-[100svh] w-full overflow-hidden bg-forest-deep">
      {/* Scroll container: phones pan across the 16:9 frame; desktop crops to cover */}
      <div ref={scroller} className="no-scrollbar absolute inset-0 overflow-hidden max-md:overflow-x-auto">
        <div className="aerial-frame absolute top-1/2 -translate-y-1/2 max-md:left-0 md:left-1/2 md:-translate-x-1/2" style={{ ["--ar" as string]: media.aerial.aspect }}>
          <div ref={stage} className="absolute inset-0 will-change-transform" onClick={(e) => { if (e.target === e.currentTarget) setActive(null); }}>
            {video.src ? (
              <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted playsInline poster={video.poster ?? undefined}>
                <source src={video.srcMobile ?? video.src} media="(max-width: 768px)" type="video/mp4" />
                <source src={video.src} type="video/mp4" />
              </video>
            ) : plan.src ? (
              <>
                <MediaFrame item={plan} priority showBrief={false} />
                {/* Cinematic grade: deepen shadows, soften the edges */}
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(20,28,22,0)_45%,rgba(20,28,22,0.55)_100%)]" />
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-forest-deep/15 mix-blend-multiply" />
              </>
            ) : (
              <AerialPlan />
            )}

            {/* Spotlight — dims everything except the active tent's footprint */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 transition-opacity duration-700"
              style={{
                opacity: active && ready ? 1 : 0,
                background: active
                  ? `radial-gradient(circle at ${active.hotspot.x}% ${active.hotspot.y}%, rgba(10,14,11,0) 0, rgba(10,14,11,0) ${active.hotspot.r * 1.1}vw, rgba(10,14,11,0.62) ${active.hotspot.r * 3.2}vw)`
                  : "none",
              }}
            />

            {/* Hotspots — positioned in % of the 16:9 frame */}
            {tents.map((t) => (
              <button
                key={t.id}
                type="button"
                className="hotspot group absolute -translate-x-1/2 -translate-y-1/2 outline-none"
                style={{ left: `${t.hotspot.x}%`, top: `${t.hotspot.y}%`, width: `${t.hotspot.r * 2}%`, aspectRatio: "1" }}
                aria-label={`${t.label}, ${t.name}. Explore this suite`}
                onMouseEnter={() => ready && setActive(t)}
                onFocus={() => { if (ready) { setActive(t); centerOn(t); } }}
                onClick={() => (active?.id === t.id || window.matchMedia("(hover: hover)").matches ? dive(t) : setActive(t))}
              >
                <span data-tent={t.id} className="absolute inset-0 block">
                  <span data-ring={t.id} className="absolute -inset-[18%] rounded-full border border-ember opacity-0 shadow-[0_0_40px_6px_rgba(201,164,106,0.45),inset_0_0_24px_rgba(201,164,106,0.35)]" />
                  <span className="absolute inset-0 rounded-full border border-ivory/50 bg-ivory/[0.04] transition-colors duration-500 group-hover:border-ivory" />
                  <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap font-sans text-[10px] font-medium tracking-[0.28em] text-ivory/90 [text-shadow:0_1px_8px_rgba(0,0,0,.6)]">
                    {String(t.number).padStart(2, "0")}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial hover card */}
      {active && ready && !diving && <TentCard tent={active} onExplore={() => dive(active)} onClose={() => setActive(null)} />}

      {/* Wayfinding — sits over the open field, clear of the suites */}
      <div className={`explore-ui pointer-events-none absolute bottom-24 left-6 z-10 transition-opacity duration-500 md:bottom-32 md:left-auto md:right-12 md:text-right ${active ? "md:opacity-0" : ""}`}>
        <p className="eyebrow text-ivory/80 [text-shadow:0_1px_12px_rgba(0,0,0,.8)]">Explore from above</p>
        <p className="mt-3 max-w-[22ch] md:ml-auto font-serif text-2xl font-light leading-tight text-ivory [text-shadow:0_2px_24px_rgba(0,0,0,.7)] md:text-3xl">
          Twelve suites under the canopy. Choose yours.
        </p>
      </div>

      {/* Bottom rail — tent index (primary control on touch) */}
      <nav aria-label="Suites" className="explore-ui absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-forest-deep/90 to-transparent pb-6 pt-16">
        <ol className="no-scrollbar container-lux flex gap-1 overflow-x-auto">
          {tents.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                onMouseEnter={() => ready && setActive(t)}
                onClick={() => { if (!ready) return; setActive(t); centerOn(t); }}
                className={`eyebrow whitespace-nowrap px-3 py-2 transition-colors duration-500 ${active?.id === t.id ? "text-ember" : "text-ivory/60 hover:text-ivory"}`}
              >
                {String(t.number).padStart(2, "0")}
              </button>
            </li>
          ))}
          <li className="ml-auto hidden md:block">
            <a href="#story" className="eyebrow link-line px-3 py-2 text-ivory/60 hover:text-ivory">Scroll to discover ↓</a>
          </li>
        </ol>
        {!media.aerial.plan.src && !media.aerial.descent.src && (
          <p className="container-lux mt-2 text-[10px] uppercase tracking-[0.2em] text-ivory/35">
            Illustrative plan · tent positions to be set from drone footage
          </p>
        )}
      </nav>

      {/* Intro layer */}
      <div className="intro-layer grain pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-forest-deep">
        <div className="intro-wordmark text-center text-ivory">
          <h1 className="display overflow-hidden text-[22vw] tracking-[0.14em] md:text-[15vw]" aria-label={property.shortName}>
            {"VAANA".split("").map((l, i) => (
              <span key={i} className="intro-letter inline-block">{l}</span>
            ))}
          </h1>
          <div className="intro-rule mx-auto mt-2 h-px w-24 origin-center bg-ember" />
          <p className="intro-tagline eyebrow mt-6 text-ivory/80">{property.tagline.toUpperCase()}</p>
        </div>
      </div>
      {!ready && (
        <button onClick={skipIntro} className="eyebrow absolute bottom-6 right-6 z-30 text-ivory/50 hover:text-ivory">
          Skip intro
        </button>
      )}

      {/* Dive curtain */}
      <div ref={curtain} className="pointer-events-none invisible absolute inset-0 z-40 bg-forest-deep opacity-0" />
    </section>
  );
}

function TentCard({ tent, onExplore, onClose }: { tent: Tent; onExplore: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const right = tent.hotspot.x < 55; // place card on the opposite side of the hotspot
  useEffect(() => {
    gsap.fromTo(ref.current, { autoAlpha: 0, y: 14, clipPath: "inset(0 0 100% 0)" }, { autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "expo.out" });
  }, [tent.id]);
  const m = suiteMedia(tent.id, tent.label);
  return (
    <div className={`absolute bottom-28 z-30 w-[calc(100%-3rem)] max-w-[380px] max-md:left-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 ${right ? "md:right-12" : "md:left-12"}`}>
    <div
      ref={ref}
      role="dialog"
      aria-label={`${tent.label} preview`}
      onMouseLeave={onClose}
      className="tent-card bg-ivory text-forest shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
    >
      <div className="relative aspect-[16/10]">
        <MediaFrame item={m.hero} tone="wood" />
        <span className="eyebrow absolute left-4 top-4 bg-ivory/90 px-2 py-1 text-[10px] text-forest">{tent.label}</span>
      </div>
      <div className="p-6">
        <div className="flex flex-col gap-2">
          <h2 className="display text-[2rem] leading-[1]">{tent.name}</h2>
          <p className="eyebrow text-stone">Up to {tent.maxGuests.value} guests</p>
        </div>
        {tent.signature && <p className="mt-3 font-serif text-lg italic leading-snug text-forest-moss">{tent.signature}</p>}
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-forest/70">
          {tent.highlights.slice(0, 3).map((h) => <li key={h}>— {h}</li>)}
        </ul>
        <div className="mt-6 flex items-center justify-between">
          <button onClick={onExplore} className="btn btn-solid whitespace-nowrap max-md:!px-5">Explore this suite <span aria-hidden>→</span></button>
          <Link href={`/book?suite=${tent.id}`} className="eyebrow link-line text-forest/70">Reserve</Link>
        </div>
      </div>
    </div>
    </div>
  );
}
