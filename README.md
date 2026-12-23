# Mohsin Furniture website

React, Vite, TypeScript, Tailwind CSS, Framer Motion, React Router. Every page is prerendered to static HTML at build time.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 22 or newer) |
| `npm run dev` | Development server at http://localhost:5173 |
| `npm run build` | Type-check, build and prerender into `dist/` |
| `npm run preview` | Serve the finished build at http://localhost:4173 |
| `npm run images` | Rebuild responsive images after changing anything in `photos/` |

## Replacing the placeholders

1. **Business details:** `src/data/business.ts`. Fill in phone, WhatsApp, email, address, hours, map and social links. Empty fields show as "to be added" and stay out of structured data.
2. **Enquiries:** same file.
   - Set `whatsapp` and both forms open a WhatsApp chat with the enquiry written out.
   - Set `enquiry.endpoint` to a form service or API and forms are sent there instead. Set `acceptsAttachments` to `true` only if it accepts multipart uploads; that turns on the file field in the commercial form.
   - With neither set, visitors are told clearly that the enquiry was not sent.
3. **Photos:** overwrite a file in `photos/` keeping its name, update its description in `src/data/photos.ts`, then run `npm run images`. `photos/grade.json` tones down the colour of some stock photos so they sit together: delete the line for any photo you replace with your own. To add a photo, put it in `photos/`, run the command, then add its description.
4. **Projects:** `src/data/projects.ts`. Replace each sample and set `sample: false`. Samples carry a visible label and a `noindex` tag, and are left out of the sitemap.
5. **Services:** `src/data/services.ts`. The list is provisional. Each entry gets its own page at `/services/<id>`, and the forms, footer and sitemap follow the list.
6. **Other copy:** `src/data/content.ts`, `src/pages/About.tsx`, `src/pages/Commercial.tsx`.
7. **Logo:** `src/components/common/Logo.tsx` and `public/favicon.svg`.
8. When everything is genuine, set `showPlaceholderNotices: false` in `business.ts`.

## Deploying

**GitHub Pages:** in the repository choose Settings > Pages > Source: **GitHub Actions**. Every push to `main` then builds and publishes the site through `.github/workflows/deploy.yml`. Do not use "Deploy from a branch": it publishes the source code unbuilt, which shows a blank page.

**Other hosts:**

1. Set `siteUrl` in `business.ts` to the final domain. This switches on canonical links and `sitemap.xml`. (The `SITE_URL` environment variable overrides it.)
2. Run `npm run build` and publish `dist/`. On Vercel, Netlify or Cloudflare Pages use build command `npm run build` and output directory `dist`.
3. On other hosts, make sure `/about` serves `about.html` and unknown URLs serve `404.html`.

## Photography

All current photos are stock images from Unsplash, chosen from results filtered to its free licence (https://unsplash.com/license). None of them show work by Mohsin Furniture. See `photos/SOURCES.md`.
