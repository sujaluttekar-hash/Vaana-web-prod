/**
 * BOOKING INTEGRATION LAYER
 *
 * The website never decides on its own that a booking is confirmed.
 * Providers:
 *   - stayvista-redirect (LIVE today): we collect dates/guests/suite here,
 *     then hand the guest to the official StayVista listing with those
 *     values pre-filled. StayVista takes payment and confirms.
 *   - stayvista-api: placeholder for an authorised StayVista API. Not
 *     implemented — no endpoints are invented. Falls back to redirect.
 *   - demo: development only, sample prices clearly labelled as such.
 */
import type { Tent } from "@/data/tents";

export type BookingMode = "stayvista-redirect" | "stayvista-api" | "demo";

export interface StayQuery {
  checkIn: string; // YYYY-MM-DD
  checkOut: string;
  guests: number;
  suites: Tent["id"][];
}

export const bookingMode: BookingMode =
  (process.env.NEXT_PUBLIC_BOOKING_MODE as BookingMode) || "stayvista-redirect";

const LISTING =
  process.env.NEXT_PUBLIC_STAYVISTA_LISTING_URL ||
  "https://www.stayvista.com/villa/vaana-by-the-fort-v1-hotel-4478";

export function nights(q: Pick<StayQuery, "checkIn" | "checkOut">) {
  const a = Date.parse(q.checkIn), b = Date.parse(q.checkOut);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.max(0, Math.round((b - a) / 86_400_000));
}

export function validate(q: StayQuery): string | null {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  if (!q.checkIn || !q.checkOut) return "Please choose your arrival and departure dates.";
  if (Date.parse(q.checkIn) < today.getTime()) return "Arrival can't be in the past.";
  if (nights(q) < 1) return "Departure must be at least one night after arrival.";
  if (q.guests < 1) return "Please add at least one guest.";
  if (q.suites.length === 0) return "Choose at least one suite.";
  if (q.guests > q.suites.length * 3)
    return `That's more guests than ${q.suites.length === 1 ? "one suite sleeps" : "these suites sleep"}. Add a suite, or speak to our team.`;
  return null;
}

/**
 * Official StayVista hand-off URL. Parameter names (checkin, checkout, adult)
 * match the links StayVista's own catalogue generates for this listing.
 * Suite preference travels as a UTM content tag so Sales/Reservations can see it.
 */
export function stayVistaUrl(q: Partial<StayQuery>) {
  const u = new URL(LISTING);
  if (q.checkIn) u.searchParams.set("checkin", q.checkIn);
  if (q.checkOut) u.searchParams.set("checkout", q.checkOut);
  if (q.guests) u.searchParams.set("adult", String(q.guests));
  u.searchParams.set("utm_source", "vaana-website");
  u.searchParams.set("utm_medium", "direct");
  u.searchParams.set("utm_campaign", "vaana-direct-booking");
  if (q.suites?.length) u.searchParams.set("utm_content", q.suites.join(","));
  return u.toString();
}

/** DEMO ONLY — never shown when bookingMode !== "demo". */
export const DEMO_NIGHTLY_RATE = 15000;
