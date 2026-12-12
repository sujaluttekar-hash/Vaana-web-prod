"use client";
/**
 * Booking journey.
 *   Step 1  Dates & guests
 *   Step 2  Choose suite(s) — on the property plan or from the list
 *   Step 3  Review → hand-off to StayVista, which shows live rates,
 *           takes guest details & payment, and confirms the booking.
 *
 * This page never shows "confirmed". It cannot: StayVista is the system of record.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { tents, type TentId } from "@/data/tents";
import { property } from "@/data/property";
import { bookingMode, nights, stayVistaUrl, validate, DEMO_NIGHTLY_RATE, type StayQuery } from "@/lib/booking";
import { tomorrow, plusDays } from "./BookingBar";

const STEPS = ["Dates", "Suites", "Review"] as const;
const fmt = (s: string) => (s ? new Date(s).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "—");

export default function BookingFlow() {
  const sp = useSearchParams();
  const pre = sp.get("suite") as TentId | null;
  const [step, setStep] = useState(0);
  const [q, setQ] = useState<StayQuery>({
    checkIn: sp.get("in") || "",
    checkOut: sp.get("out") || "",
    guests: Number(sp.get("guests") || 2),
    suites: pre && tents.some((t) => t.id === pre) ? [pre] : [],
  });
  const [error, setError] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      gsap.fromTo(panel.current, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out" });
  }, [step]);

  const n = nights(q);
  const suitesNeeded = Math.max(1, Math.ceil(q.guests / 3));

  const next = () => {
    setError(null);
    if (step === 0) {
      const e = validate({ ...q, suites: q.suites.length ? q.suites : ["tent-01"] });
      if (e) return setError(e);
    }
    if (step === 1) {
      const e = validate(q);
      if (e) return setError(e);
    }
    setStep((s) => Math.min(2, s + 1));
  };

  const toggle = (id: TentId) =>
    setQ((p) => ({ ...p, suites: p.suites.includes(id) ? p.suites.filter((s) => s !== id) : [...p.suites, id] }));

  const handoff = useMemo(() => stayVistaUrl(q), [q]);

  return (
    <div className="min-h-screen bg-ivory pb-24 pt-32">
      <div className="container-lux">
        <p className="eyebrow text-wood">Reserve · Vaana by the Fort</p>
        <h1 className="display mt-6 text-6xl md:text-8xl">Plan your stay</h1>

        <ol className="mt-12 flex gap-8 border-b border-forest/15" aria-label="Booking steps">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                disabled={i > step}
                onClick={() => setStep(i)}
                aria-current={i === step ? "step" : undefined}
                className={`eyebrow -mb-px border-b pb-4 transition-colors ${i === step ? "border-forest text-forest" : "border-transparent text-stone"} disabled:opacity-40`}
              >
                {String(i + 1).padStart(2, "0")} {s}
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-16 md:grid-cols-12">
          <div ref={panel} className="md:col-span-7">
            {step === 0 && (
              <div className="grid gap-10 sm:grid-cols-2">
                <Field label="Arrive">
                  <input type="date" min={tomorrow()} value={q.checkIn}
                    onChange={(e) => setQ((p) => ({ ...p, checkIn: e.target.value, checkOut: !p.checkOut || p.checkOut <= e.target.value ? plusDays(e.target.value, 1) : p.checkOut }))}
                    className="w-full border-b border-forest/30 bg-transparent py-2 font-serif text-3xl outline-none" />
                </Field>
                <Field label="Depart">
                  <input type="date" min={q.checkIn ? plusDays(q.checkIn, 1) : tomorrow()} value={q.checkOut}
                    onChange={(e) => setQ((p) => ({ ...p, checkOut: e.target.value }))}
                    className="w-full border-b border-forest/30 bg-transparent py-2 font-serif text-3xl outline-none" />
                </Field>
                <Field label="Guests">
                  <div className="flex items-center gap-6 border-b border-forest/30 py-2">
                    <button aria-label="Fewer guests" onClick={() => setQ((p) => ({ ...p, guests: Math.max(1, p.guests - 1) }))} className="font-serif text-3xl">−</button>
                    <span className="font-serif text-3xl tabular-nums">{q.guests}</span>
                    <button aria-label="More guests" onClick={() => setQ((p) => ({ ...p, guests: Math.min(property.maxGuests.value, p.guests + 1) }))} className="font-serif text-3xl">+</button>
                  </div>
                </Field>
                <p className="self-end text-sm text-forest/60">
                  {q.guests > 3 ? `A group of ${q.guests} needs at least ${suitesNeeded} suites. ` : ""}
                  For the whole property (up to {property.maxGuests.value} guests), speak to our team.
                </p>
              </div>
            )}

            {step === 1 && (
              <div>
                <p className="text-forest/70">
                  Choose {suitesNeeded > 1 ? `at least ${suitesNeeded} suites` : "your suite"}. All twelve share one layout; they differ in setting and a few details.
                </p>
                <ul className="mt-8 grid gap-px bg-forest/10 sm:grid-cols-2">
                  {tents.map((t) => {
                    const on = q.suites.includes(t.id);
                    return (
                      <li key={t.id}>
                        <button onClick={() => toggle(t.id)} aria-pressed={on}
                          className={`flex h-full w-full items-start justify-between gap-4 p-6 text-left transition-colors duration-500 ${on ? "bg-forest text-ivory" : "bg-ivory hover:bg-ivory-warm"}`}>
                          <span>
                            <span className={`eyebrow ${on ? "text-ember" : "text-stone"}`}>{t.label}</span>
                            <span className="display mt-2 block text-2xl leading-tight">{t.name}</span>
                            <span className={`mt-2 block text-sm ${on ? "text-ivory/70" : "text-forest/60"}`}>{t.signature ?? t.highlights.slice(0, 2).join(" · ")}</span>
                          </span>
                          <span aria-hidden className={`mt-1 h-4 w-4 shrink-0 rounded-full border ${on ? "border-ember bg-ember" : "border-forest/40"}`} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="display text-5xl">Almost there.</h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-forest/75">
                  You&apos;ll finish on StayVista, our booking partner, with your dates and guests filled in. There you&apos;ll see live rates and taxes,
                  add your details and pay securely. Your stay is confirmed only once StayVista confirms it.
                </p>
                {q.suites.length > 0 && (
                  <p className="mt-4 max-w-xl text-sm text-forest/60">
                    Your suite preference ({q.suites.map((s) => tents.find((t) => t.id === s)!.label).join(", ")}) travels with you — please select the same on the next page, or mention it to our team.
                  </p>
                )}
                {bookingMode === "stayvista-api" && (
                  <p className="mt-6 border-l-2 border-ember pl-4 text-sm">Live API mode is configured but not yet connected. Guests are being sent to StayVista.</p>
                )}
                <a href={handoff} rel="noopener" className="btn btn-solid mt-10">Continue to secure booking <span aria-hidden>↗</span></a>
              </div>
            )}

            {error && <p role="alert" className="mt-8 border-l-2 border-[#9b3b2a] pl-4 text-[#9b3b2a]">{error}</p>}

            {step < 2 && (
              <div className="mt-12 flex items-center gap-8">
                <button onClick={next} className="btn btn-solid">Continue <span aria-hidden>→</span></button>
                {step > 0 && <button onClick={() => setStep((s) => s - 1)} className="eyebrow link-line">Back</button>}
              </div>
            )}
          </div>

          {/* Summary */}
          <aside className="md:col-span-4 md:col-start-9">
            <div className="sticky top-28 bg-forest p-8 text-ivory">
              <p className="eyebrow text-ember">Your stay</p>
              <dl className="mt-6 space-y-4 text-sm">
                <Row k="Arrive" v={fmt(q.checkIn)} />
                <Row k="Depart" v={fmt(q.checkOut)} />
                <Row k="Nights" v={n ? String(n) : "—"} />
                <Row k="Guests" v={String(q.guests)} />
                <Row k="Suites" v={q.suites.length ? q.suites.map((s) => tents.find((t) => t.id === s)!.label).join(", ") : "—"} />
              </dl>
              <div className="mt-8 border-t border-ivory/15 pt-6">
                {bookingMode === "demo" ? (
                  <>
                    <p className="eyebrow text-[10px] text-ember">Demo data — not a real price</p>
                    <p className="display mt-2 text-4xl">₹{(DEMO_NIGHTLY_RATE * Math.max(1, q.suites.length) * Math.max(1, n)).toLocaleString("en-IN")}</p>
                  </>
                ) : (
                  <p className="text-sm leading-relaxed text-ivory/70">Live rates, taxes and availability are shown on StayVista before you pay.</p>
                )}
                <p className="mt-4 text-xs text-ivory/50">Cancellation policy: {property.cancellation.value}. <Link href="/policies#cancellation" className="underline">Details</Link></p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="flex flex-col gap-2"><span className="eyebrow text-stone">{label}</span>{children}</label>;
}
function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex justify-between gap-6"><dt className="text-ivory/50">{k}</dt><dd className="text-right font-serif text-lg">{v}</dd></div>;
}
