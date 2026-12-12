/**
 * MEDIA MANIFEST — the ONLY place asset paths live.
 *
 * To add real media: drop the optimised file into /public/media/<folder>/
 * and set its `src` below. Anything left as `null` renders as a clearly
 * labelled placeholder, so nothing breaks while assets are pending.
 *
 * Recommended specs
 *   Photos : JPG/WebP, 2400px long edge, < 600 KB
 *   Hero / aerial video : MP4 (H.264) 1920×1080 < 8 MB  +  720p mobile version < 3 MB
 *   Every video needs a poster JPG (first frame).
 */
import type { TentId } from "./tents";

export interface MediaItem {
  src: string | null;
  alt: string;
  /** Shown on the placeholder so the team knows what to shoot / supply. */
  brief: string;
}
export interface VideoItem {
  src: string | null; // desktop
  srcMobile: string | null;
  poster: string | null;
  brief: string;
}

const pending = (alt: string, brief: string): MediaItem => ({ src: null, alt, brief });

/**
 * REAL PHOTOS — found 12 Dec 2026 via Airbnb's own listing for "Glamping Suite 3 @
 * Vaana" (room 1385984217456415574), which StayVista also lists. Hotlinked directly
 * from Airbnb's media CDN (a0.muscache.com) because this workspace has no browser and
 * cannot download files; nothing is copied onto our own storage yet.
 * ⚠️ Unofficial source, confirm with Ops which suite this actually is before launch —
 * numbering on a listing aggregator is not reliable. See HANDOFF.md.
 */
const AIRBNB_SUITE_3 = [
  "https://a0.muscache.com/im/pictures/miso/Hosting-1385984217456415574/original/26e8374f-f858-4111-a8ec-3aa1a4967300.jpeg",
  "https://a0.muscache.com/im/pictures/miso/Hosting-1385984217456415574/original/d7b8669b-5747-4d18-ae0a-7de65658816b.jpeg",
  "https://a0.muscache.com/im/pictures/miso/Hosting-1385984217456415574/original/b49de1f7-6c87-466f-ba3c-24255da9c4a8.jpeg",
  "https://a0.muscache.com/im/pictures/miso/Hosting-1385984217456415574/original/20d73b47-69ba-456b-abb3-a3a39362b66d.jpeg",
  "https://a0.muscache.com/im/pictures/miso/Hosting-1385984217456415574/original/3aa69583-3d33-43ea-8a70-cb0af8176003.jpeg",
];
const real = (src: string, alt: string): MediaItem => ({
  src, alt, brief: "Real photo (Airbnb listing, unconfirmed suite number) — verify before public launch",
});

export const media = {
  aerial: {
    /** Straight-down drone still. Hotspot % coordinates are measured on THIS image. */
    plan: {
      src: "/media/aerial/vaana-aerial-plan.jpg",
      alt: "Vaana by the Fort seen from directly above: twelve canopy-roof suites around the lawns and pool",
      brief: "Supplied 540×360 (top strip trimmed to remove watermark) — replace with the full-resolution original (3000px+) when available",
    } as MediaItem,
    /** Width ÷ height of the plan (and of the descent video's final frame). */
    aspect: 540 / 318,
    /** Slow descending / orbit clip that ENDS on the same framing as `plan`. */
    descent: {
      src: null, srcMobile: null, poster: null,
      brief: "10–15 s drone descent ending in the exact top-down framing of the plan still",
    } as VideoItem,
  },
  hero: {
    video: { src: null, srcMobile: null, poster: null, brief: "Golden-hour establishing shot" } as VideoItem,
  },
  story: [
    pending("Canopy roofs among the trees", "Wide: suites under the forest canopy"),
    pending("Tikona Fort above Vaana", "Fort on the ridge, shot from the lawn"),
  ],
  spaces: {
    pool: pending("The infinity pool", "Pool with the lake beyond, soft morning light"),
    jacuzzis: pending("A private jacuzzi on a suite deck", "Jacuzzi on a deck, steam, dusk"),
    perch: pending("The Perch", "The nest in the trees, with someone in it for scale"),
    lawn: pending("The lawn at dusk", "Lawn with hammocks and daybeds"),
    amphitheatre: pending("The amphitheatre", "Amphitheatre steps, evening"),
    games: pending("Tree swings and games", "Swings / games area, candid"),
  } as Record<string, MediaItem>,
  dining: [
    pending("Dinner set by the pool", "Alfresco table by the pool at sunset"),
    pending("A plate from the Vaana kitchen", "Close-up signature dish"),
    pending("The restaurant", "Restaurant interior, warm light"),
  ],
  experiences: {
    trek: pending("The trail to Tikona Fort", "Trek trail / fort steps"),
    bonfire: pending("Bonfire on the lawn", "Bonfire, faces lit warm"),
    alfresco: pending("An alfresco table", "Private table set on the lawn"),
    movies: pending("Movie night", "Projector screen in the amphitheatre"),
    lake: pending("Pawna Lake", "Lake at sunrise"),
    spa: pending("Spa treatment", "Treatment detail, hands / oils"),
  } as Record<string, MediaItem>,
  location: pending("Pawna Lake and Tikona Fort", "Wide landscape: fort + lake together"),
  branding: {
    logo: null as string | null, // e.g. "/media/branding/vaana-logo.svg"
  },
};

/** Per-suite media. Fill `/public/media/suites/tent-NN/` and list files here. */
export function suiteMedia(id: TentId, label: string) {
  // tent-03 is our best guess for which suite the AIRBNB_SUITE_3 photos belong to
  // (see the warning above) — swap this out once Ops confirms the real mapping.
  const real3 = id === "tent-03";
  return {
    hero: real3
      ? real(AIRBNB_SUITE_3[0], `${label} — real guest photo`)
      : pending(`${label} — the suite`, `${label}: wide hero of the suite exterior / deck`),
    gallery: real3
      ? AIRBNB_SUITE_3.slice(1).map((src, i) => real(src, `${label} — real guest photo ${i + 2}`))
      : [
      pending(`${label} — four-poster bed`, `${label}: bed under the canopy`),
      pending(`${label} — private jacuzzi`, `${label}: jacuzzi on the deck`),
      pending(`${label} — bathroom`, `${label}: bathroom with the natural rocks`),
      pending(`${label} — the view`, `${label}: view from the deck`),
      pending(`${label} — details`, `${label}: textures — jute, wood, linen`),
    ],
    /** Optional short clip used for the click-to-dive transition. */
    approach: { src: null, srcMobile: null, poster: null, brief: `${label}: 3–4 s drone push-in onto the tent` } as VideoItem,
    folder: `/media/suites/${id}/`,
  };
}
