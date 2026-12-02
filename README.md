# Exquisite Camping ZW

Website for Exquisite Camping ZW, a glamping and outdoor experiences business in Harare, Zimbabwe. They set up styled tents, picnics and occasion setups (birthdays, anniversaries, proposals, group and corporate outings) at partner venues such as Haka Game Park and Wingate Powerboat Club, or at a customer's own location.

The site exists to answer the questions customers ask before booking (what's included, how much it costs, where it happens, what the terms are) and to turn that interest into a WhatsApp enquiry. There is no online payment or booking system. Bookings are confirmed by the business over WhatsApp.

The project started from an open source Next.js travel landing page template. The layout and visual design were kept, and the content, components and functionality were rebuilt around the business.

## Features

### Done

- **Packages and pricing.** Nine packages with price, intended audience, listed inclusions and a photo. Each card has a "Book This Package" button (pre-fills the booking form) and a WhatsApp link with the package name already in the message.
- **Pricing breakdown.** Package prices, optional extras, venue entrance fees and venue activities are shown separately, so it's clear what is paid to Exquisite Camping and what is paid to the venue.
- **Booking enquiry form.** Collects name, WhatsApp number, date, day or night booking, package, guest count, location, occasion, extras and notes, then opens WhatsApp with a formatted message to +263 77 962 9600. It does not claim the booking is confirmed. The form shows booking times for the selected option, and the deposit and cancellation terms before submission, including the separate terms for proposal and birthday packages.
- **Booking information.** Day and night booking times, deposit, cancellation terms (standard and proposal/birthday), weather contingency and on-call support, in one section on the home page.
- **Locations.** Haka Game Park, Wingate Powerboat Club, Waters Edge Resort (indicative only) and custom locations.
- **FAQ.** Uses the same policy text as the booking information section.
- **WhatsApp everywhere.** Floating button on every page, plus package, support and general enquiry links.
- **Blog ("Outdoor Experiences & Camping Guide").** Ten articles across four categories, with category pages, related articles, featured and inline photos, and a booking call to action at the end of each article. Articles link back to the booking form with the package or occasion pre-selected where it makes sense.
- **SEO basics.** Per-page titles and descriptions, canonical URLs, Open Graph tags, `BlogPosting` JSON-LD on articles, `sitemap.xml` and `robots.txt`.
- **Branding and photography.** Supplied logo files and business photos are used throughout. No stock imagery.

### Not built yet

- Gallery page
- About page
- Online payments or a booking backend (bookings stay on WhatsApp by design)
- A contact email address. Two different addresses were supplied, so none is shown until the business confirms which one is monitored. Set `BUSINESS.email` in `constants/index.ts` and it appears in the footer.

## Tech stack

- [Next.js 13.5](https://nextjs.org/) (App Router), exported as a static site
- React 18
- TypeScript 5
- Tailwind CSS 3 (with PostCSS and Autoprefixer)

That's the full dependency list. There is no database, CMS, analytics or third-party API.

## Getting started

You need Node.js 18 or later and npm.

```bash
git clone https://github.com/ebenjonathan/exquisite-camping-zw.git
cd exquisite-camping-zw
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

## Environment variables

None. The project doesn't read any environment variables, so there is no `.env` file to set up.

The production domain (`https://www.exquisitecamping.co.zw`) is hard-coded in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts` and `app/blog/[slug]/page.tsx`. If the domain changes, update it in those four places.

## Project structure

```text
app/                      Routes (App Router)
  page.tsx                Home page: puts the section components together
  layout.tsx              Navbar, footer, floating WhatsApp button, site metadata and icons
  blog/                   Blog index, /blog/[slug] articles and /blog/category/[category]
  sitemap.ts, robots.ts
components/               Home page sections (Hero, Camp, Packages, Guide, Pricing,
                          Features, GetApp, Policies, Booking, Faq) and shared pieces
                          (Button, Logo, Photo, PhoneMockup, WhatsAppButton)
  blog/                   Blog cards, cover, category nav, article renderer, CTA block
constants/index.ts        Business details, packages, prices, locations, booking
                          policies, FAQ, navigation and footer content
lib/
  blog.ts                 Blog registry and helpers (categories, related posts, dates)
  blog-types.ts           Blog types and booking link helpers
  photos.ts               Photo registry: dimensions, alt text and focal points
content/
  blog/                   One file per article
  exquisite-camping-website-content.md   Source content reference for the business
public/                   Logos, icons and original photos
  photos/                 Resized photo copies served by the site
```

Most content changes only touch `constants/index.ts` or a file in `content/blog/`.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server on port 3000 |
| `npm run build` | Builds the site and exports static HTML to `out/` |
| `npm run start` | Runs `next start`. Not useful with this setup, because the site is a static export. Serve `out/` instead |
| `npm run lint` | Runs `next lint`. ESLint isn't installed or configured yet, so this starts Next's interactive ESLint setup |

## Deployment

The site is a static export (`output: 'export'` in `next.config.js`), so `npm run build` produces a plain `out/` folder of HTML, CSS, JS and images. Deploy that folder to any static host: Netlify, Vercel, Cloudflare Pages, GitHub Pages or ordinary web hosting.

Pages are exported as files like `out/blog/haka-game-park-guide.html`. Hosts with "clean URLs" support (Netlify, Vercel, Cloudflare Pages) serve them at `/blog/haka-game-park-guide` automatically. On plain Apache or Nginx hosting you'll need a rewrite rule, or set `trailingSlash: true` in `next.config.js` so pages export as `folder/index.html`.

## Project notes

- **Static export only applies to production builds.** `next.config.js` sets `output: 'export'` only when `NODE_ENV` is `production`. In Next 13.5, dev mode with export enabled wrongly reports the dynamic blog routes as missing `generateStaticParams()`, even though they export it. `next build` validates and exports them correctly.
- **Windows path casing.** On Windows, run `npm run build` from a path with an uppercase drive letter (`C:\...`, not `c:\...`). Next 13.5 fails to find the dynamic blog routes when the drive letter is lowercase. Some editors and terminals open the folder as `c:\`.
- **Images are not optimised at build time.** Static export can't use the Next.js image optimiser (`images.unoptimized` is on). Photos are served from pre-resized copies in `public/photos/` (`<name>-800.jpg` and `<name>-1600.jpg`, JPEG quality around 80) through the `Photo` component, which sets `srcset` and `sizes`. To add a photo, put the original in `public/`, create both sizes, and register it in `lib/photos.ts` with its dimensions and alt text.
- **Booking policies live in one place.** Times, deposit, cancellation, weather and support text are defined once in `constants/index.ts` and reused by the booking information section, booking form, FAQ and blog. Proposal and birthday bookings use separate cancellation terms, controlled by `SPECIAL_TERMS_PACKAGE_IDS`.
- **Blog articles** are TypeScript files with a small Markdown-style body (headings, lists, callouts, bold, links and `![caption](photo-key)` images), rendered by `components/blog/ArticleBody.tsx`. There is no Markdown library. To add an article, create a file in `content/blog/` and register it in `lib/blog.ts`. All ten articles are currently dated 2 December 2026.
- **Venue details are third-party.** Entrance fees and activity prices for Haka Game Park and Wingate Powerboat Club are set by those venues and are shown as indicative. Waters Edge Resort's ~$80 per person is also indicative until confirmed.
- **Photo locations aren't confirmed**, so alt text describes what's in each photo without naming a venue.
- **Logo files.** `logo-inverse-208x46.png` has the dark tagline and is the one for light backgrounds. `logo-default-208x46.png` is for dark backgrounds. The header logo is only 208x46, so it looks slightly soft on high-density screens. A larger or SVG version would fix that. The favicon is 16x16.
- **Booking form submission** uses `window.open` to a `wa.me` link. If a browser blocks the new tab, the form shows a fallback link.
