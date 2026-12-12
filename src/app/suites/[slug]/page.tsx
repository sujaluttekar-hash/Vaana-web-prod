import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { tents, getTent, otherTents, suiteCommon } from "@/data/tents";
import { suiteMedia } from "@/data/media";
import { property } from "@/data/property";
import MediaFrame from "@/components/MediaFrame";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import SuiteHero from "@/components/SuiteHero";
import BookingBar from "@/components/BookingBar";

export const dynamicParams = false;
export function generateStaticParams() {
  return tents.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = getTent((await params).slug);
  if (!t) return {};
  return {
    title: `${t.label} · ${t.name}`,
    description: `${t.label} at Vaana by the Fort — a canopy-roof glamping suite with a private open-air jacuzzi, below Tikona Fort.`,
  };
}

export default async function SuitePage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTent((await params).slug);
  if (!t) notFound();
  const m = suiteMedia(t.id, t.label);

  const details = [
    { k: "Sleeps", v: `Up to ${t.maxGuests.value} guests` },
    { k: "Beds", v: t.beds.value },
    { k: "Jacuzzi", v: t.jacuzzi.value },
    { k: "Outdoors", v: t.outdoor.value },
    { k: "Bathroom", v: t.bathroom.value },
    { k: "Cancellation", v: `${property.cancellation.value} — see full policy on StayVista` },
  ];

  return (
    <>
      <SuiteHero tent={t} hero={m.hero} />

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-lux grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <p className="eyebrow text-wood">{t.label} · The suite</p>
            <h2 className="display mt-6 text-5xl md:text-7xl">{t.signature ?? "Your own corner of the forest."}</h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-forest/75">{suiteCommon.layout}</p>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-forest/70">
              {suiteCommon.amenities.map((a) => <li key={a}>— {a}</li>)}
            </ul>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8">
            <dl className="divide-y divide-forest/15 border-y border-forest/15">
              {details.map((d) => (
                <div key={d.k} className="grid grid-cols-3 gap-4 py-5">
                  <dt className="eyebrow pt-1 text-stone">{d.k}</dt>
                  <dd className="col-span-2 font-serif text-xl leading-snug">{d.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <BookingBar suite={t.id} />

      <section className="grain relative bg-forest-deep py-24 text-ivory md:py-32">
        <div className="container-lux">
          <h2 className="display text-5xl md:text-7xl">Inside {t.name}</h2>
          <Gallery items={m.gallery.map((g, i) => ({ cat: t.label, item: g, key: `${t.id}-${i}` }))} showFilters={false} />
        </div>
      </section>

      <section className="bg-ivory-warm py-24 md:py-32">
        <div className="container-lux">
          <div className="flex items-end justify-between">
            <h2 className="display text-5xl md:text-6xl">Neighbouring suites</h2>
            <Link href={`/?from=${t.id}`} className="eyebrow link-line hidden md:inline">↑ Back to the property</Link>
          </div>
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {otherTents(t.id).map((o) => (
              <li key={o.id}>
                <Link href={`/suites/${o.id}`} className="group block">
                  <div className="aspect-[4/5] overflow-hidden">
                    <div className="h-full transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105">
                      <MediaFrame item={suiteMedia(o.id, o.label).hero} tone="wood" showBrief={false} />
                    </div>
                  </div>
                  <p className="eyebrow mt-5 text-stone">{o.label}</p>
                  <p className="display mt-2 text-4xl">{o.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
