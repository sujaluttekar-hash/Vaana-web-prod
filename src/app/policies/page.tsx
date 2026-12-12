import type { Metadata } from "next";
import { property } from "@/data/property";

export const metadata: Metadata = { title: "House rules & policies" };

export default function Policies() {
  const listing = process.env.NEXT_PUBLIC_STAYVISTA_LISTING_URL || "https://www.stayvista.com/villa/vaana-by-the-fort-v1-hotel-4478";
  return (
    <div className="bg-ivory pb-28 pt-36">
      <div className="container-lux max-w-3xl">
        <p className="eyebrow text-wood">Policies</p>
        <h1 className="display mt-6 text-6xl md:text-8xl">The fine print, kindly.</h1>

        <section id="house-rules" className="mt-20 scroll-mt-28">
          <h2 className="display text-4xl">House rules</h2>
          <ul className="mt-8 divide-y divide-forest/15 border-y border-forest/15">
            {property.houseRules.value.map((r) => <li key={r} className="py-4 text-lg text-forest/80">{r}</li>)}
          </ul>
        </section>

        <section id="cancellation" className="mt-20 scroll-mt-28">
          <h2 className="display text-4xl">Cancellation</h2>
          <p className="mt-6 text-lg leading-relaxed text-forest/80">
            Vaana follows StayVista&apos;s <strong>{property.cancellation.value}</strong> cancellation policy. The exact refund terms for your dates are shown on StayVista before you pay, and in your booking confirmation.
          </p>
          <a href={listing} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-8">View on StayVista ↗</a>
        </section>
      </div>
    </div>
  );
}
