"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const iso = (d: Date) => d.toISOString().slice(0, 10);
export const tomorrow = () => { const d = new Date(); d.setDate(d.getDate() + 1); return iso(d); };
export const plusDays = (s: string, n: number) => { const d = new Date(s); d.setDate(d.getDate() + n); return iso(d); };

export default function BookingBar({ suite }: { suite?: string }) {
  const router = useRouter();
  const [checkIn, setIn] = useState("");
  const [checkOut, setOut] = useState("");
  const [guests, setGuests] = useState(2);

  const go = () => {
    const p = new URLSearchParams();
    if (suite) p.set("suite", suite);
    if (checkIn) p.set("in", checkIn);
    if (checkOut) p.set("out", checkOut);
    p.set("guests", String(guests));
    router.push(`/book?${p}`);
  };

  return (
    <section aria-label="Check dates" className="sticky bottom-0 z-40 border-t border-forest/10 bg-ivory/95 backdrop-blur-md">
      <form className="container-lux grid grid-cols-2 items-end gap-4 py-4 md:flex md:gap-8" onSubmit={(e) => { e.preventDefault(); go(); }}>
        <label className="flex flex-col gap-1">
          <span className="eyebrow text-[10px] text-stone">Arrive</span>
          <input type="date" min={tomorrow()} value={checkIn} onChange={(e) => { setIn(e.target.value); if (!checkOut || checkOut <= e.target.value) setOut(plusDays(e.target.value, 1)); }} className="border-b border-forest/30 bg-transparent py-1 font-serif text-lg outline-none" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="eyebrow text-[10px] text-stone">Depart</span>
          <input type="date" min={checkIn ? plusDays(checkIn, 1) : tomorrow()} value={checkOut} onChange={(e) => setOut(e.target.value)} className="border-b border-forest/30 bg-transparent py-1 font-serif text-lg outline-none" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="eyebrow text-[10px] text-stone">Guests</span>
          <select value={guests} onChange={(e) => setGuests(+e.target.value)} className="border-b border-forest/30 bg-transparent py-1 font-serif text-lg outline-none">
            {Array.from({ length: 3 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <button type="submit" className="btn btn-solid justify-center md:ml-auto">Check availability</button>
      </form>
    </section>
  );
}
