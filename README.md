# Clifford's Automotive Repair: website

New website for **Clifford's Automotive Repair Inc.**, S83W18576 Saturn Dr, Muskego, WI 53150 · (262) 679-3456. Owner: Forrest Sirovina.

Built with [Astro](https://astro.build) (fast static site) and hosted on **Vercel**.

## Pages

| Page | URL | Purpose |
|---|---|---|
| Home | `/` | Hero with the shop photo, services, why Clifford's, reviews, owner, map |
| Services | `/services` | Eight service areas with photos from the shop |
| About | `/about` | New-ownership story, how we work, shop details |
| Reviews | `/reviews` | Real Google reviews + link to leave a review |
| Contact | `/contact` | Service request form, hours, map |

## Where the content came from (Dec 2026)

- **Google Business listing:** address, phone, hours (Mon–Fri 8–5:30), 4.8★ from 60 reviews, review quotes, amenities (wheelchair accessible, card/mobile pay, appointments recommended).
- **Facebook page:** all photos (building, shop work, owner), logo, owner name and email.

## Editing common things

- **Business details, hours, reviews, form key:** `src/site.config.ts`
- **Services text & photos:** `src/lib/services.ts`
- **Photos:** `src/assets/photos/` (auto-compressed to WebP on build)

## Before launch: TODO

1. **Contact form:** get a free access key at <https://web3forms.com> using the shop's email, then paste it into `contactForm.accessKey`. Until then, the form shows a "please call us" message.
2. **Domain:** set the real domain in `site.url` (`src/site.config.ts`).
3. **Confirm with Forrest:** the service list (especially clutches/differentials and tire work), and whether to advertise a parts & labor warranty (one directory mentions 12 months / 12,000 miles; not on the site yet).
4. **Logo:** the logo was cut from a Facebook graphic. Ask for the original logo file for a sharper version.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

## Deploy (Vercel)

Import this repo into Vercel (it detects Astro automatically). Every push to `main` redeploys; other branches get their own preview URL.
