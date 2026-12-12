# Vaana by the Fort — website

The direct website for **Vaana by the Fort**, StayVista's luxury glamping retreat below Tikona Fort, facing Pawna Lake.

The homepage *is* the property: visitors arrive above Vaana, explore 12 suite hotspots on the aerial view, and dive into any suite.

> **Status: v0.1 preview.** All media is placeholder and some details still need confirming. See [`HANDOFF.md`](./HANDOFF.md).

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

## Where to change things (no coding needed)

| To change… | Edit this file |
|---|---|
| Any property fact, copy, house rule, experience | `src/data/property.ts` |
| A suite's details, or **a hotspot's position on the aerial view** | `src/data/tents.ts` |
| Any photo or video | Put the file in `public/media/…`, then set its path in `src/data/media.ts` |
| Booking mode, StayVista link, contact details | Environment variables (`.env.example` lists them all) |

## Tech

Next.js 15 (App Router) · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · self-hosted fonts (Cormorant Garamond, Inter).
No WebGL: a 16:9 video/still with a DOM overlay gives the same aerial effect at a fraction of the weight.

## Deploy

GitHub is the source of truth. Connect this repo to **Vercel** → every push to `main` deploys automatically, and every pull request gets a preview link.
The `Build check` GitHub Action type-checks and builds on every push.
