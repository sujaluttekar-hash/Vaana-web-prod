"use client";
import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered reveals.
 *  variant "text"  → children rise softly, staggered
 *  variant "mask"  → image unmasks from the bottom with a slow settle
 *  variant "parallax" → child drifts against the scroll
 */
export default function Reveal({
  children,
  variant = "text",
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  variant?: "text" | "mask" | "parallax";
  className?: string;
  as?: "div" | "section" | "figure" | "li";
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      if (variant === "text") {
        gsap.from(el.children, {
          y: 28, autoAlpha: 0, duration: 1.2, ease: "expo.out", stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      } else if (variant === "mask") {
        gsap.fromTo(el, { clipPath: "inset(18% 0 0 0)" }, {
          clipPath: "inset(0% 0 0 0)", duration: 1.6, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
        gsap.fromTo(el.firstElementChild, { scale: 1.18 }, {
          scale: 1, duration: 2, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      } else {
        gsap.fromTo(el.firstElementChild, { yPercent: -8 }, {
          yPercent: 8, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    }, el);
    return () => ctx.revert();
  }, [variant]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <Tag ref={ref as any} className={`${variant !== "text" ? "overflow-hidden" : ""} ${className}`}>{children}</Tag>;
}
