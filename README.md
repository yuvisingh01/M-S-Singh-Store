# M/S Singh Store Website

A zero-cost, frontend-only business website built with React, TypeScript, Vite, Tailwind CSS, and Lucide icons.

## Development

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```powershell
npm run build
npm run preview
```

The deployable static files are generated in `dist/`.

## Business configuration

Update `src/config/business.ts` for the business name, category, tagline, address, telephone, WhatsApp, Google Maps URL, review URL, and social links.

Global typography, spacing, layout and color tokens are defined at the top of `src/index.css`.
The reusable shop logo and favicon are `public/logo.svg`.

The page is composed from focused section components in `src/components/`. Update `src/data/hours.ts` for hours and `src/data/testimonials.ts` for the explicitly displayed Google review excerpts.

## Photos

The gallery uses local preview photos from the M/S Singh Store Google Maps listing, supplied with the photographer's permission. Photos are stored in `public/images/`; alt text, captions and official Maps photo links are in `src/data/photos.ts`.

These are small listing previews, not the original full-resolution photos. Replace them with the originals when available, keeping the current filenames or updating the gallery data.

## Google Maps

Directions, reviews, and individual photo links open the supplied Google Maps listing. Rating, review excerpts, opening hours, and photo count are manually maintained from the listing and are not live-synchronised.

Map previews use OpenStreetMap with its visible attribution. Google Maps is the primary destination for directions, listing details, and reviews.

## Deployment

The project can be deployed as a static site on GitHub Pages, Cloudflare Pages, or Netlify.

Before deployment:

1. Replace `https://example.com/` in `public/sitemap.xml` with the final public URL.
2. Add the canonical URL to `index.html` if needed.
3. Confirm manually maintained hours, rating, and review excerpts against the listing.

No backend, database, API key, serverless function, paid service, or paid form processor is included.
