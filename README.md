# Lumen Dental Studio (demo)

Premium single-page dental clinic landing website built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Phosphor Icons.

This is a **demonstration concept** for a dental clinic in Bengaluru. Clinic details, team profiles, patient feedback, images, and service details are illustrative and must be replaced with real, approved information before launch.

## What is included

- Single-page landing experience: hero, tagline reveal, about, treatments, why choose us, dentist profiles, patient journey, testimonials, gallery, FAQ, contact/enquiry, footer
- Supporting pages: `/privacy`, `/terms`, branded `not-found`
- SEO basics: metadata, Open Graph/Twitter tags, canonical URL, `sitemap.xml`, `robots.txt`, semantic structure
- Appointment enquiry form (Formspree endpoint via env)
- Optional WhatsApp enquiry button (hidden when not configured)
- Optional Google Maps embed (address fallback when not configured)
- Demo-safe content labels for profiles and sample feedback

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and set values as needed:

```bash
# Public site URL used for canonical URLs and the sitemap
NEXT_PUBLIC_SITE_URL=https://example.com

# Formspree form endpoint. Leave blank until a real endpoint is configured.
NEXT_PUBLIC_FORMSPREE_ENDPOINT=

# WhatsApp number in international format, for example 919876543210
# The WhatsApp CTA is hidden while this is blank or invalid.
NEXT_PUBLIC_WHATSAPP_NUMBER=

# Google Maps embed URL. The location panel shows an address until this is set.
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL=

# Set to true only when real clinic details are ready for indexing
NEXT_PUBLIC_ALLOW_INDEXING=false
```

### Notes

- **Formspree:** create a Formspree form and paste its endpoint into `NEXT_PUBLIC_FORMSPREE_ENDPOINT`. Until then, the form shows a clear "not connected" message.
- **WhatsApp:** set `NEXT_PUBLIC_WHATSAPP_NUMBER` in international format (digits only is safest, e.g. `919876543210`).
- **Google Maps:** use a Google Maps embed URL for `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`.
- **Indexing:** indexing is off by default for demo safety. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` only after real clinic details are in place.

## Editing content

Main content/config lives in:

- `src/lib/config.ts` - clinic name, contact details, nav, env-driven settings
- `src/lib/content.ts` - treatments, dentists, FAQs, testimonials, journey steps
- `src/lib/images.ts` - central licensed Pexels image registry (replace with real clinic photos before launch)
- `src/app/globals.css` - brand tokens and shared visual styles

## Quality checks

```bash
npm run lint
npm run build
```

## Before launch

- Replace all demo clinic details, team profiles, quotes, and images with real approved content
- Add the real Formspree endpoint and contact details
- Add reviewed Privacy Policy and Terms text
- Confirm treatment/insurance/emergency wording with the clinic
- Set `NEXT_PUBLIC_SITE_URL` to the production domain
- Enable indexing only when ready (`NEXT_PUBLIC_ALLOW_INDEXING=true`)
