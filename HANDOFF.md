# Vaana by the Fort — Handoff

Read this first if you are picking up the project.

---

## Version history

| Version | Date | Author | What changed |
|---|---|---|---|
| **v0.2.1** | 12 Dec 2026 | Claude (for Nexus / StayVista) | Added the first real photos: Suite 03's hero + 4 gallery photos now hotlink to a real Airbnb listing for Vaana ("Glamping Suite 3 @ Vaana"), and the official StayVista cover photo is now the site's link-preview (OG) image. See §8 — this is a stopgap, not the production asset pipeline. |
| **v0.2** | 12 Dec 2026 | Claude (for Nexus / StayVista) | Real aerial photo replaces the illustrated plan (watermark strip trimmed). All 12 hotspots placed on the actual canopy roofs. Suites renamed **"Glamping Suite @ Vaana 1–12"** (labels "Suite 01–12"); tree names removed. Aerial frame now follows the photo's shape; landscape screens show the full width so edge suites are never cropped. Wayfinding moved over the open field. |
| **v0.1** | 12 Dec 2026 | Claude (for Nexus / StayVista) | First full build: cinematic intro, aerial explorer with 12 hotspots, hover cards, click-to-dive, 12 suite pages, booking journey with StayVista hand-off, editorial sections, gallery + lightbox, policies page, CI. All media is placeholder. |

---

## 1. Status at a glance

| Area | Status | Notes |
|---|---|---|
| Cinematic intro (VAANA → tagline → descent) | 🟢 Built | Plays once per session; "Skip intro" provided; skipped for reduced-motion users |
| Aerial explorer + 12 hotspots | 🟢 Real aerial photo; hotspots on actual roofs | 🟡 Photo is low-res (540 px) — supply the full-resolution original. 🟡 Confirm which roof is Suite 1…12 (see §3) |
| Hover: spotlight, glow, lift, editorial card | 🟢 Built | Touch: first tap previews, second tap enters |
| Click-to-dive + "Back to property" pull-out | 🟢 Built | Will look far better once the real footage is in |
| 12 suite pages `/suites/tent-01 … tent-12` | 🟢 Built | Statically generated |
| Booking journey | 🟢 Built (redirect mode) | Dates → suites → review → official StayVista listing with dates/guests pre-filled |
| Live pricing / payment on this site | 🔴 Not possible yet | Needs authorised StayVista API access (see §4) |
| Real photography & video | 🔴 Pending | Every placeholder states what shot is needed |
| Hosting on Vercel + domain | 🔴 Pending | Needs Vercel account + domain owner (see §6) |
| Contact details in footer | 🔴 Pending | Set the `NEXT_PUBLIC_CONTACT_*` variables |

---

## 2. Facts: what is verified and what isn't

The single source of truth is `src/data/property.ts`. Every fact carries a `status`.

**🟢 Verified from the official StayVista catalogue (12 Dec 2026):**
- 12 suites, sleeps 36 in total
- Rating 4.74 from 1,293 reviews
- Cancellation policy: Strict
- **Not pet-friendly** (a partner site wrongly says Tents 5 and 10 are; the website follows the official listing)
- Not wheelchair-friendly; full house-rules list
- Nearby attractions and distances

**🟢 Verified from the stayvista.com blog:**
- "Vaana" means forest in Sanskrit; below Tikona Fort, facing Pawna Lake, ~4 h from Mumbai
- Architects: Corporate Skyline Architects (CSPL) with StayVista design
- All suites share one layout under a canopy roof, in 4 palettes (maroon, mustard, blue, green); four-poster beds, jute rugs, solid wood; bathrooms with two natural rocks from the site
- Infinity pool, amphitheatre, hammocks, tree swings, nest in the trees, trek to Tikona, movie nights, spa, lake boating

**🟡 Partner listing only — confirm with Ops:**
- Suite 1: 4-seater jacuzzi, outdoor swing, sofa-bed
- Suite 5: private hammock
- Suites 11 and 12: no balcony
- (These partner-site details are tied to suite *numbers*, so they only become correct once the map numbering is confirmed)
- Pool size (37 × 17 ft, 4.5 ft deep, 8 AM–8 PM), 15,000 sq ft lawn, The Perch closes at 6 PM
- Meals included (veg and non-veg)

**🔴 Still needed:**
- Per-suite maximum guests (the site shows "up to 3", worked out as 36 ÷ 12)
- Which suite has which colour palette
- Check-in and check-out times
- Full cancellation terms text

## 3. Creative decisions to approve

- **Suite names:** "Glamping Suite @ Vaana 1" … "12", as confirmed by Nexus. Short labels are "Suite 01" … "Suite 12"; URLs stay `/suites/tent-01` … `tent-12`.
- **Suite numbering on the map — please confirm with Ops.** The current order is a placeholder: left to right across the top row (1–9), then the single suite on the left below the row (10), then the two suites beside the pool, left to right (11, 12). To fix it, reorder the `POSITIONS` list in `src/data/tents.ts`; the first entry is Suite 1.
- Tagline "A forest hideaway, reimagined." is used as supplied in the brief.
- Palette: forest green, ivory, beige, stone and wood, with a muted gold accent. Type: Cormorant Garamond for headlines, Inter for body text.

## 4. Booking architecture

`src/lib/booking/index.ts`, switched by `NEXT_PUBLIC_BOOKING_MODE`:

| Mode | What happens | Use |
|---|---|---|
| `stayvista-redirect` (default) | Guest picks dates, guests and suites here, then goes to the official listing `stayvista.com/villa/vaana-by-the-fort-v1-hotel-4478` with `checkin`, `checkout` and `adult` pre-filled. StayVista shows live rates, takes payment and confirms. Suite choice travels as `utm_content`. | **Production today** |
| `stayvista-api` | Placeholder. No endpoints have been invented. Falls back to redirect. | When StayVista tech grants API access |
| `demo` | Shows a clearly labelled demo price | Local development only |

The site **never** claims a booking is confirmed.

**Ask the StayVista tech team for:** an availability/pricing API (or partner booking widget) for listing `prop6b12916bd2202w2rnlqg`; whether the listing page can pre-select a specific room/tent; and whether `utm_content` reaches Reservations.

## 5. Media: how to add real assets

1. Optimise the files: photos under 600 KB at 2,400 px; videos MP4/H.264 under 8 MB for desktop plus a 720p mobile version under 3 MB, each with a poster JPG.
2. Put them in `public/media/<folder>/` (suites go in `public/media/suites/tent-NN/`).
3. Set the `src` for each one in `src/data/media.ts`.
4. **Hotspots:** open the top-down drone still, find each tent's centre as a % of width and height, and update `hotspot.x` / `hotspot.y` in `src/data/tents.ts`. The descent video must **end on exactly the same framing** as that still.
5. Raw camera files (.mov, RAW) stay in Google Drive, not in Git.

## 6. Deployment checklist

- [ ] Create a Vercel project and import `sujaluttekar-hash/Vaana-web-prod` (framework: Next.js, no extra settings)
- [ ] Add the environment variables from `.env.example` in Vercel → Settings → Environment Variables
- [ ] When ready to go public, set `NEXT_PUBLIC_PREVIEW_BANNER=off`. This hides the preview tag and allows search engines to index the site.
- [ ] Custom domain: add it in Vercel → Domains, then update DNS at the domain registrar
- [ ] Check that the footer Terms and Privacy links on stayvista.com are the correct URLs

## 7. Known limitations (v0.1)

- The aerial view is a still photo at low resolution; the descent video is still to come.
- There is no CMS: content changes are made by editing the files in `src/data`.
- No analytics yet. Recommended funnel events: `hotspot_hover` → `suite_view` → `booking_step` → `handoff_click`.

## 8. Why the real gallery still isn't fully on the site (read before trying again)

You asked to pull every photo and video from the official listing. Here's exactly what happened and why it's partial:

- **The official listing page loads its gallery with JavaScript**, after the page opens. Fetching the page's raw HTML (the only way to read a page from this workspace without a browser) shows none of it — the gallery, suite photos and any video are not there until a browser runs the page's code.
- **This workspace has no browser connected**, so I couldn't load the page the way a visitor's browser would and capture what appears.
- **This workspace cannot download files.** Its only way to reach the internet for research is read-only (search and fetch page text) — not a general-purpose download. So even a direct image link can't be saved as a file here; it can only be used as a *hotlink* (the visitor's own browser fetches it straight from wherever it's hosted, same as any website linking to an external image).
- **What I could get this way:** a search turned up 5 real photos of one Vaana suite, hosted on Airbnb's own servers via a listing titled "Glamping Suite 3 @ Vaana" — these are now hotlinked on Suite 03. I can't confirm these are *actually* suite 3 and not a different one; "3" comes from the listing's own title, nothing more. There was no drone/aerial video findable this way at all.

**To get everything — all 12 suites, every section, and video — one of these is needed:**

| Option | What it gets you | What it needs |
|---|---|---|
| **Connect a browser to this chat** (Claude in Chrome or the Claude desktop app) | I can open the real listing, scroll its gallery, and pull every photo and video it actually shows | You turning that on from the card the app shows when asked |
| **You download the gallery yourself** | Complete, certain to be the right photos in the right order | A few minutes in your own browser on the listing page, then share the files or a Drive folder link here |
| **Keep using hotlinked photos found by search** | Fast, but partial and unverified — as with Suite 03 above | Nothing, but don't rely on it for a full gallery |

Once real files are in hand (from either of the first two), they still need to go through the normal path: optimise, drop into `public/media/...`, and set the `src` in `src/data/media.ts` — or, once the admin upload panel exists, upload them straight there.
