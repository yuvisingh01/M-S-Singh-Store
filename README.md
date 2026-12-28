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

GitHub Actions builds and deploys the site to GitHub Pages whenever changes are pushed to `main`.
In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** if it is not already selected.
If Pages is enabled after a failed first deploy, open **Actions → Deploy to GitHub Pages → Run workflow**, select `main`, and start it again.

The site URL is `https://yuvisingh01.github.io/M-S-Singh-Store/`.

No backend, database, API key, serverless function, paid service, or paid form processor is included.
