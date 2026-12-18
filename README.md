# 3S HR Consulting — Website

The website for [3S HR Consulting](https://3shrconsulting.com), an HR consultancy in Dubai, UAE.
Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript and Tailwind CSS 4.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

## Project structure

```
app/                  Pages (App Router)
  page.tsx            Home
  about/              About us (incl. client logo wall)
  services/           All services + one page per service (services/[slug])
  pricing/            Pricing
  job-seekers/        Job seekers / CV submission
  contact/            Contact
  globals.css         Theme colours, fonts and shared utilities (btn, card, eyebrow…)
components/           Shared UI: Header, Footer, cards, reviews, contact form, scroll animations
lib/
  content.ts          All site content: contact details, services, pricing, clients, testimonials…
  google-reviews.ts   Live Google reviews (see below)
public/images/        Photos, service images and client logos (public/images/client-logos)
```

Most text changes — services, prices, contact details, client list, testimonials — are made in
`lib/content.ts`, not in the page files.

## Google reviews

The reviews section on the Home and Job Seekers pages pulls live reviews from the business's Google
profile through the **Google Places API (New)**. Without the keys below, it shows the testimonials from
`lib/content.ts` instead.

1. In Google Cloud Console, enable **Places API (New)** and create an API key (restrict it to that API).
2. Find the business's Place ID with Google's
   [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id).
3. Create `.env.local` in the project root (and add the same variables to your hosting environment):

   ```
   GOOGLE_PLACES_API_KEY=your-api-key
   GOOGLE_PLACE_ID=your-place-id
   ```

4. Restart the server. Reviews are cached for a day; Google returns at most 5 reviews per request.

`.env*` files are git-ignored, so the key is never committed.

## Contact form emails

"Send enquiry" on the Contact page sends the visitor's details to the 3S inbox through
[Web3Forms](https://web3forms.com) (free, no email password or server needed). Replying to the email answers
the visitor directly.

1. On web3forms.com, enter the inbox that should receive enquiries (admin@3shrconsulting.com) to get an access key.
2. Add it to `.env.local` and to Vercel → Settings → Environment Variables, then redeploy:

```
NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key
```

The key is public by design: it can only deliver to the inbox it was created for.

The short review link `/review` redirects to Google's "write a review" page (see `next.config.ts`).

## Design notes

- Brand colours (ink, indigo, violet, magenta, orange, sun, sky) are defined in `app/globals.css`.
- Buttons, cards and images use square corners throughout.
- Headings use Poppins, body text uses Inter (loaded in `app/layout.tsx`).
