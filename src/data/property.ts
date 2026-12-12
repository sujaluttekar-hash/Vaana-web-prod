/**
 * PROPERTY FACTS — single source of truth for everything the site says about Vaana.
 *
 * Every fact carries a `source` and a `status`:
 *   "verified"  → confirmed on an official StayVista source (catalogue / stayvista.com blog)
 *   "partner"   → seen only on a partner listing; confirm with Ops before launch
 *   "pending"   → not yet confirmed; must be filled/approved before launch
 *
 * Do not edit copy in components — edit it here.
 */

export type FactStatus = "verified" | "partner" | "pending";

export interface Fact<T = string> {
  value: T;
  status: FactStatus;
  source: string;
}

const SV_CATALOGUE = "StayVista catalogue (listing prop6b12916bd2202w2rnlqg), checked 12 Dec 2026";
const SV_BLOG = "stayvista.com/blog/vaana-luxury-glamping-suites-getaway-near-mumbai";
const PARTNER = "Partner listing (clubmahindra.com weekend gateways)";

export const property = {
  name: "Vaana by the Fort",
  shortName: "Vaana",
  tagline: "A forest hideaway, reimagined.",
  meaning: { value: "Vaana means “forest” in Sanskrit.", status: "verified", source: SV_BLOG } as Fact,
  location: {
    value: "Below Tikona Fort, facing Pawna Lake — near Lonavala, Maharashtra",
    status: "verified",
    source: SV_BLOG,
  } as Fact,
  driveFromMumbai: { value: "About four hours", status: "verified", source: SV_BLOG } as Fact,
  driveFromPuneAirport: { value: "About 60 km", status: "partner", source: PARTNER } as Fact,
  suites: { value: 12, status: "verified", source: SV_CATALOGUE } as Fact<number>,
  maxGuests: { value: 36, status: "verified", source: SV_CATALOGUE } as Fact<number>,
  rating: { value: 4.74, status: "verified", source: SV_CATALOGUE } as Fact<number>,
  reviewCount: { value: 1293, status: "verified", source: SV_CATALOGUE } as Fact<number>,
  architects: {
    value: "Corporate Skyline Architects (CSPL), with StayVista's in-house design team",
    status: "verified",
    source: SV_BLOG,
  } as Fact,
  cancellation: { value: "Strict", status: "verified", source: SV_CATALOGUE } as Fact,
  petFriendly: { value: false, status: "verified", source: SV_CATALOGUE } as Fact<boolean>,
  wheelchairFriendly: { value: false, status: "verified", source: SV_CATALOGUE } as Fact<boolean>,
  meals: {
    value: "Vegetarian and non-vegetarian meals included with the stay",
    status: "partner",
    source: PARTNER,
  } as Fact,
  checkIn: { value: "", status: "pending", source: "Confirm with Ops" } as Fact,
  checkOut: { value: "", status: "pending", source: "Confirm with Ops" } as Fact,

  houseRules: {
    status: "verified" as FactStatus,
    source: SV_CATALOGUE,
    value: [
      "Quiet hours after 10 PM.",
      "Smoking only in the exterior areas of the glamping suites.",
      "Vaana is not pet-friendly.",
      "Swimwear in the pool, and a shower before entering.",
      "Children should be supervised in and around the pool.",
      "Alcohol in designated areas only; no food or drinks around the pool.",
      "Vaana is not wheelchair-friendly.",
    ],
  },

  /** Shared spaces shown in "The Experience". */
  spaces: [
    {
      id: "pool",
      name: "The Infinity Pool",
      line: "An infinity edge that looks out towards Pawna Lake.",
      detail: "37 × 17 ft, 4.5 ft deep · open 8 AM – 8 PM",
      status: "partner" as FactStatus,
    },
    {
      id: "jacuzzis",
      name: "Private Jacuzzis",
      line: "An open-air jacuzzi on every suite's own deck.",
      detail: "One per suite",
      status: "verified" as FactStatus,
    },
    {
      id: "perch",
      name: "The Perch",
      line: "A nest in the trees, built for long afternoons and slow conversation.",
      detail: "Closed after 6 PM · children with an adult",
      status: "partner" as FactStatus,
    },
    {
      id: "lawn",
      name: "The Lawn",
      line: "Fifteen thousand square feet of grass, hammocks and stargazing daybeds.",
      detail: "≈15,000 sq ft",
      status: "partner" as FactStatus,
    },
    {
      id: "amphitheatre",
      name: "The Amphitheatre",
      line: "Stone steps for evening stories, music and films under the sky.",
      detail: "",
      status: "verified" as FactStatus,
    },
    {
      id: "games",
      name: "Games & Swings",
      line: "Tree swings, a trampoline and indoor and outdoor games for every age.",
      detail: "",
      status: "partner" as FactStatus,
    },
  ],

  experiences: [
    { id: "trek", name: "Tikona Fort trek", line: "A guided climb to the fort above the property — by day, or by night with a picnic dinner.", status: "verified" as FactStatus, extraCost: true },
    { id: "bonfire", name: "Bonfire evenings", line: "Fire, s'mores and a long look at the night sky.", status: "partner" as FactStatus, extraCost: true },
    { id: "alfresco", name: "Alfresco dining", line: "A private table set on the lawn or beside the pool.", status: "verified" as FactStatus, extraCost: true },
    { id: "movies", name: "Movies under the stars", line: "A projector, blankets and the amphitheatre.", status: "verified" as FactStatus, extraCost: true },
    { id: "lake", name: "Pawna Lake", line: "Boating on the lake below the property.", status: "verified" as FactStatus, extraCost: true },
    { id: "spa", name: "Spa treatments", line: "Unhurried treatments, arranged on request.", status: "verified" as FactStatus, extraCost: true },
  ],

  dining: {
    line: "An in-house restaurant cooking for the property alone — meals at the table, by the pool or out on the lawn.",
    moments: ["Poolside breakfasts", "Sunset dinners", "Wine tasting", "Cocktail sessions"],
    status: "verified" as FactStatus,
    source: SV_BLOG,
  },

  nearby: {
    status: "verified" as FactStatus,
    source: SV_CATALOGUE,
    value: [
      { name: "Tikona Fort", distance: "Just above the property" },
      { name: "Pawna Lake", distance: "In view of the property" },
      { name: "Visapur Fort", distance: "13.6 km" },
      { name: "Bedse Caves", distance: "14.0 km" },
      { name: "Bhaje Buddhist Caves", distance: "23.2 km" },
      { name: "Lonavala Station", distance: "26.5 km" },
      { name: "Tiger Point", distance: "27.6 km" },
      { name: "Kune Falls", distance: "29.9 km" },
    ],
  },
} as const;

export const contact = {
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/stayvista_official/",
  stayvista: "https://www.stayvista.com",
};
