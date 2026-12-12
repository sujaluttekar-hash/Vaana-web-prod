import Link from "next/link";
import { property } from "@/data/property";
import { tents, suiteCommon } from "@/data/tents";
import { media, suiteMedia } from "@/data/media";
import MediaFrame from "./MediaFrame";
import Reveal from "./Reveal";
import HorizontalSpaces from "./HorizontalSpaces";
import Gallery from "./Gallery";

export function Story() {
  return (
    <section id="story" className="relative bg-ivory py-28 md:py-44">
      <div className="container-lux grid items-end gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="eyebrow text-wood">{property.meaning.value}</p>
          <h2 className="display mt-8 text-[13vw] md:text-[7.2vw]">
            A hideaway <em className="text-forest-moss">beneath</em> the fort.
          </h2>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-forest/75">
            Vaana sits just below Tikona Fort and looks out over Pawna Lake, about four hours from Mumbai.
            Twelve suites rest under canopy roofs among the trees, each with its own deck and open-air jacuzzi.
            The days here are deliberately unscheduled.
          </p>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-stone">
            Designed by {property.architects.value}.
          </p>
        </Reveal>
        <div className="md:col-span-5">
          <Reveal variant="mask" className="aspect-[4/5] w-full">
            <MediaFrame item={media.story[0]} />
          </Reveal>
        </div>
        <div className="md:col-span-4 md:col-start-2 md:-mt-24">
          <Reveal variant="mask" className="aspect-[5/4] w-full">
            <MediaFrame item={media.story[1]} tone="stone" />
          </Reveal>
        </div>
        <Reveal className="md:col-span-5 md:col-start-8">
          <p className="font-serif text-3xl font-light italic leading-snug text-forest-moss md:text-4xl">
            Something cold to drink, the fort on the ridge, birdsong for an alarm.
          </p>
          <p className="eyebrow mt-6 text-stone">The only itinerary at Vaana</p>
        </Reveal>
      </div>
    </section>
  );
}

export function SuitesIndex() {
  return (
    <section id="suites" className="bg-ivory-warm py-28 md:py-40">
      <div className="container-lux">
        <Reveal className="grid gap-10 md:grid-cols-12">
          <p className="eyebrow text-wood md:col-span-3">The suites — 12</p>
          <div className="md:col-span-8">
            <h2 className="display text-6xl md:text-8xl">One layout. Twelve settings.</h2>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-forest/75">{suiteCommon.layout} {suiteCommon.bathroom}</p>
          </div>
        </Reveal>
        <ol className="mt-20 border-t border-forest/15">
          {tents.map((t) => (
            <li key={t.id} className="group border-b border-forest/15">
              <Link href={`/suites/${t.id}`} className="grid grid-cols-12 items-center gap-4 py-6 transition-colors duration-500 hover:bg-forest hover:text-ivory md:py-8">
                <span className="eyebrow col-span-2 pl-2 text-stone group-hover:text-ember md:col-span-1 md:pl-4">{String(t.number).padStart(2, "0")}</span>
                <span className="display col-span-6 text-4xl md:col-span-4 md:text-5xl">{t.name}</span>
                <span className="col-span-4 hidden text-sm text-forest/60 group-hover:text-ivory/70 md:block">{t.signature ?? t.highlights.slice(0, 3).join(" · ")}</span>
                <span className="eyebrow col-span-4 text-right text-stone group-hover:text-ivory/70 md:col-span-2">Up to {t.maxGuests.value}</span>
                <span className="hidden pr-4 text-right md:col-span-1 md:block" aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="grain relative bg-forest text-ivory">
      <HorizontalSpaces
        items={property.spaces.map((s) => ({ ...s, media: media.spaces[s.id] }))}
      />
    </section>
  );
}

export function Dining() {
  return (
    <section id="dining" className="bg-ivory py-28 md:py-44">
      <div className="container-lux grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal variant="mask" className="aspect-[4/3] w-full">
            <MediaFrame item={media.dining[0]} tone="wood" />
          </Reveal>
        </div>
        <Reveal className="flex flex-col justify-end md:col-span-4 md:col-start-9">
          <p className="eyebrow text-wood">Dining</p>
          <h2 className="display mt-6 text-6xl md:text-7xl">A table, wherever you&apos;d like one.</h2>
          <p className="mt-8 text-lg leading-relaxed text-forest/75">{property.dining.line}</p>
          <ul className="mt-8 space-y-3 border-t border-forest/15 pt-6">
            {property.dining.moments.map((m) => (
              <li key={m} className="flex justify-between font-serif text-2xl"><span>{m}</span><span className="text-ember">—</span></li>
            ))}
          </ul>
        </Reveal>
        <div className="grid grid-cols-2 gap-6 md:col-span-6 md:col-start-2 md:-mt-10">
          <Reveal variant="mask" className="aspect-square"><MediaFrame item={media.dining[1]} tone="stone" /></Reveal>
          <Reveal variant="mask" className="mt-16 aspect-square"><MediaFrame item={media.dining[2]} /></Reveal>
        </div>
      </div>
    </section>
  );
}

export function Experiences() {
  return (
    <section className="bg-ivory-warm py-28 md:py-40">
      <div className="container-lux">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-wood">Experiences</p>
          <h2 className="display mt-6 text-6xl md:text-8xl">Do everything. Or nothing at all.</h2>
        </Reveal>
        <div className="mt-20 grid gap-x-10 gap-y-20 md:grid-cols-3">
          {property.experiences.map((e, i) => (
            <Reveal key={e.id} as="figure" className={i % 3 === 1 ? "md:mt-24" : ""}>
              <div className="aspect-[4/5] overflow-hidden"><MediaFrame item={media.experiences[e.id]} tone={i % 2 ? "stone" : "forest"} /></div>
              <figcaption className="mt-6">
                <h3 className="display text-4xl">{e.name}</h3>
                <p className="mt-3 text-forest/70">{e.line}</p>
                {e.extraCost && <p className="eyebrow mt-4 text-stone">Arranged on request · additional charge</p>}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const items = [
    ...Object.entries(media.spaces).map(([k, m]) => ({ cat: "The property", item: m, key: k })),
    ...tents.slice(0, 4).flatMap((t) => suiteMedia(t.id, t.label).gallery.slice(0, 2).map((m, i) => ({ cat: "Suites", item: m, key: `${t.id}-${i}` }))),
    ...media.dining.map((m, i) => ({ cat: "Dining", item: m, key: `d${i}` })),
    ...Object.entries(media.experiences).map(([k, m]) => ({ cat: "Experiences", item: m, key: `e-${k}` })),
  ];
  return (
    <section id="gallery" className="grain relative bg-forest-deep py-28 text-ivory md:py-40">
      <div className="container-lux">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="display text-6xl md:text-8xl">In pictures</h2>
          <p className="max-w-sm text-ivory/60">Morning mist, long lunches, the fort at dusk.</p>
        </Reveal>
        <Gallery items={items} />
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="bg-ivory py-24">
      <Reveal className="container-lux flex flex-col items-center text-center">
        <p className="display text-8xl md:text-9xl">{property.rating.value.toFixed(2)}</p>
        <p className="eyebrow mt-4 text-stone">Guest rating on StayVista · {property.reviewCount.value.toLocaleString("en-IN")} reviews</p>
      </Reveal>
    </section>
  );
}

export function Location() {
  const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Vaana by the Fort StayVista Tikona");
  return (
    <section id="location" className="bg-ivory-warm py-28 md:py-40">
      <div className="container-lux grid gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-wood">Getting here</p>
          <h2 className="display mt-6 text-6xl md:text-7xl">Between the fort and the lake.</h2>
          <p className="mt-8 text-lg leading-relaxed text-forest/75">
            {property.location.value}. {property.driveFromMumbai.value} by road from Mumbai; Pune airport is {property.driveFromPuneAirport.value.toLowerCase()} away.
          </p>
          <a href={maps} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-10">Open in Maps <span aria-hidden>↗</span></a>
        </Reveal>
        <div className="md:col-span-6 md:col-start-7">
          <Reveal variant="mask" className="aspect-[16/10]"><MediaFrame item={media.location} tone="stone" /></Reveal>
          <ul className="mt-10 divide-y divide-forest/15 border-y border-forest/15">
            {property.nearby.value.map((n) => (
              <li key={n.name} className="flex justify-between py-4"><span className="font-serif text-2xl">{n.name}</span><span className="eyebrow self-center text-stone">{n.distance}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
