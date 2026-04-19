# Metal Detector Hire — metaldetectorhire.com.au

Marketing website for a Minelab metal detector rental business based at Freshwater Surf Club, Sydney.

**Phase 1**: Full marketing site with 32 pages, 6 guides, enquiry forms, and SEO foundation.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

```
RESEND_API_KEY=         # Resend API key for form emails
OWNER_EMAIL=            # Where enquiries are sent
FROM_EMAIL=             # From address for emails
```

Without a Resend API key, form submissions log to the console instead of sending email.

## Deploy to Vercel

1. Push to GitHub
2. Connect the repo in [Vercel](https://vercel.com)
3. Set environment variables in Vercel dashboard
4. Deploy

## LOCATION constant

The site references Freshwater Surf Club throughout via a single config constant in `lib/config.ts`:

```ts
export const LOCATION = {
  name: "Freshwater Surf Club",  // change to "Freshwater Beach" if needed
  shortName: "Freshwater",
  beach: "Freshwater Beach",
  // ...
};
```

If the surf club asks not to be named, change `name` to `"Freshwater Beach"` and `fullDescription` to `"Freshwater Beach, near the surf club"`. The entire site updates.

**Note:** Page metadata (`title`, `description`) contains static "Freshwater" references that won't update with the constant — these would need a manual find-and-replace or conversion to `generateMetadata()`.

## Site structure

- **32 marketing pages** across 6 sections: Rent, Lost, Experiences, Buy, Guides, Company
- **6 MDX guides** (1,000-2,200 words each) with reading time and related guides
- **Enquiry forms** on rental, experience, buy, repair, and contact pages — all route to `/api/enquiry` via Resend
- **Schema markup**: LocalBusiness, Product, Service, FAQPage, Article, BreadcrumbList
- **SEO**: sitemap.xml, robots.txt, OG images, per-page metadata

## Tech stack

| Concern | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| Fonts | Fraunces (display) + Inter (body) via next/font |
| Content | MDX files via next-mdx-remote + gray-matter |
| Forms | Server route to Resend API |
| Icons | lucide-react |
| Database | Prisma schema defined (Phase 2) |
| Deploy | Vercel |

## Phase 2 scope (not built yet)

- Live availability calendar per detector
- Bookings stored in database
- Customer accounts
- Admin panel
- Automated reminder emails
- Licence upload

## Phase 3 scope

- Stripe deposits and payments
- Minelab dealer e-commerce (if dealership secured)
- Repair workflow

## To-do for the owner

1. **Talk to Freshwater SLSC committee** about naming the club in marketing. Flip `LOCATION.name` if needed.
2. **Set up Google Workspace email** for hello@metaldetectorhire.com.au
3. **Claim and populate Google Business Profile** (Freshwater area, photos, hours)
4. **Get Resend account** and generate API key
5. **Set up Vercel account** and connect GitHub repo
6. **Confirm domain DNS access** (metaldetectorhire.com.au)
7. **Email Minelab ANZ** about product photography permission and dealer conversation
8. **Log every unsolicited sales enquiry** — this builds the dealer business case
9. **Take owner photos** per the brief (surf club, detectors, meeting point, kids' party kit)
10. **Book a lawyer** to review Terms and Privacy before go-live
11. **Check business insurance** covers rental gear, public liability, surf club operations
12. **Set up Plausible analytics**
