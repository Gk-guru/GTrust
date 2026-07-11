# NOVARA — Premium Brand Website

A modern, minimalist, responsive brand website built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Included pages
- Home (hero, featured products, about/crew/collaborations previews, contact CTA)
- About (story, mission, vision, core values, philosophy)
- Crew (team profile cards)
- Products (product catalog with hover zoom)
- Collaborations (partner logo grid)
- Contact (form, contact details, embedded map)

## Getting started

Requires Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:3000

To build for production:

```bash
npm run build
npm run start
```

## Customizing

- **Brand name, copy, crew, products, partners** — all in `lib/data.ts`. This is the one file you'll want to edit first; the placeholder brand name is "NOVARA" and the copy/team/products are placeholder content to replace with your real brand info.
- **Colors** — defined in `tailwind.config.ts` under `theme.extend.colors` (navy, accent, hover, background, section, textPrimary, textSecondary, borderColor), matching the brand palette you provided.
- **Fonts** — Space Grotesk (headings) and Inter (body), loaded via `next/font/google` in `app/layout.tsx`.
- **Images** — currently pulled from Unsplash as placeholders. Swap the URLs in `lib/data.ts` and the page files for your own photography, or drop files into `/public` and reference them locally (update `next.config.js` if you remove the Unsplash remote pattern).
- **Contact form** — `components/ContactForm.tsx` currently only shows a success state on submit. Wire the `handleSubmit` function up to an API route, email service (e.g. Resend), or form backend (e.g. Formspree) to actually send messages.
- **Map** — the embed in `app/contact/page.tsx` uses a Google Maps query string; replace the address in the `src` URL with your real office location.

## Structure

```
app/                Route pages (App Router)
  about/  crew/  products/  collaborations/  contact/
components/         Shared UI (Navbar, Footer, Button, Reveal, ContactForm, SectionHeading)
lib/data.ts         All site content — edit this first
```
