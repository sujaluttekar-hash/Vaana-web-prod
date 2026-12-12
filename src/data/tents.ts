/**
 * THE 12 SUITES — one record per tent.
 *
 * ── HOW TO ADJUST HOTSPOT POSITIONS (no coding needed) ─────────────────
 * `hotspot.x` / `hotspot.y` are PERCENTAGES of the aerial frame
 * (0,0 = top-left, 100,100 = bottom-right). Open the real top-down drone
 * still, hover each tent, note its % position, and update the numbers here.
 * `hotspot.r` is the footprint radius in % of frame width.
 *
 * v0.2: positions are measured on the real top-down aerial photo
 * (/public/media/aerial/vaana-aerial-plan.jpg) — each hotspot sits on a
 * white canopy roof. ⚠️ Which roof is Suite 1, 2, 3… is still to be
 * confirmed by Ops; numbering currently runs left → right across the top
 * row, then the left-side suite, then the two suites by the pool.
 * ───────────────────────────────────────────────────────────────────────
 */
import type { FactStatus } from "./property";

export type TentId =
  | "tent-01" | "tent-02" | "tent-03" | "tent-04" | "tent-05" | "tent-06"
  | "tent-07" | "tent-08" | "tent-09" | "tent-10" | "tent-11" | "tent-12";

export interface Tent {
  id: TentId;
  number: number;
  label: string; // "Suite 04"
  name: string; // official name: "Glamping Suite @ Vaana 4"
  hotspot: { x: number; y: number; r: number; positionStatus: FactStatus };
  maxGuests: { value: number; status: FactStatus; note: string };
  beds: { value: string; status: FactStatus };
  jacuzzi: { value: string; status: FactStatus };
  outdoor: { value: string; status: FactStatus };
  bathroom: { value: string; status: FactStatus };
  highlights: string[]; // short amenity chips
  signature?: string; // what makes this tent different, if anything
  /** Colour palette — the blog confirms 4 palettes, but not which tent has which. */
  palette: { value: "maroon" | "mustard" | "blue" | "green" | null; status: FactStatus };
}

/** Shared by all suites — confirmed on stayvista.com blog: same layout, canopy roof. */
export const suiteCommon = {
  layout: "Every suite shares one layout under a canopy roof: a four-poster bed hung with sheer curtains, jute rugs and solid-wood furniture.",
  bathroom: "Ensuite bathroom built around two natural rocks excavated from the site itself.",
  amenities: ["Air-conditioning", "Wi-Fi", "Private open-air jacuzzi", "Private deck", "Hair dryer", "Ensuite bathroom"],
  status: "verified" as FactStatus,
};

/** Measured on the real aerial photo: [x%, y%] of the frame. */
const POSITIONS: Array<[number, number]> = [
  [5.9, 20.8], [14.9, 21.1], [24.6, 30.2], [39.4, 26.7], [48.7, 17.3], [58.3, 25.8],
  [72.0, 33.3], [82.2, 29.2], [93.7, 25.8], [8.0, 40.9], [16.5, 70.8], [29.6, 69.5],
];

const DERIVED_CAPACITY =
  "Derived from the official total (36 guests across 12 suites). Confirm per-suite occupancy with Ops.";

export const tents: Tent[] = POSITIONS.map(([x, y], i) => {
  const n = i + 1; // eslint-disable-line
  const id = `tent-${String(n).padStart(2, "0")}` as TentId;
  const base: Tent = {
    id,
    number: n,
    label: `Suite ${String(n).padStart(2, "0")}`,
    name: `Glamping Suite @ Vaana ${n}`,
    hotspot: { x, y, r: 3.6, positionStatus: "partner" },
    maxGuests: { value: 3, status: "pending", note: DERIVED_CAPACITY },
    beds: { value: "Four-poster bed, plus an extra sleeping arrangement", status: "partner" },
    jacuzzi: { value: "Private open-air jacuzzi on the deck", status: "verified" },
    outdoor: { value: "Private deck with an attached balcony", status: "partner" },
    bathroom: { value: suiteCommon.bathroom, status: "verified" },
    highlights: ["Private jacuzzi", "Canopy roof", "Four-poster bed", "Private deck"],
    palette: { value: null, status: "pending" },
  };

  // ── Per-tent differences (partner listing; confirm with Ops) ──
  if (n === 3) {
    // Real guest photos of this suite — see src/data/media.ts for sourcing/status.
    base.highlights = ["Private jacuzzi", "Canopy roof", "Four-poster bed", "Real photos"];
  }
  if (n === 1) {
    base.beds = { value: "Queen four-poster bed, plus a sofa-bed", status: "partner" };
    base.jacuzzi = { value: "Private four-seater open-air jacuzzi", status: "partner" };
    base.outdoor = { value: "Private deck, balcony and an outdoor swing", status: "partner" };
    base.signature = "The largest jacuzzi on the property, and a swing of its own.";
    base.highlights = ["4-seater jacuzzi", "Outdoor swing", "Balcony", "Sofa-bed"];
  }
  if (n === 5) {
    base.outdoor = { value: "Private deck, balcony and a private hammock", status: "partner" };
    base.signature = "The only suite with a hammock of its own.";
    base.highlights = ["Private hammock", "Private jacuzzi", "Balcony", "Canopy roof"];
  }
  if (n === 11 || n === 12) {
    base.outdoor = { value: "Private deck with jacuzzi", status: "partner" };
  }
  return base;
});

export const getTent = (id: string) => tents.find((t) => t.id === id);
export const otherTents = (id: string, count = 3) => {
  const i = tents.findIndex((t) => t.id === id);
  return Array.from({ length: count }, (_, k) => tents[(i + k + 1) % tents.length]);
};
