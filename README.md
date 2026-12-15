
# Brain Treatment Center Newport Beach Landing Page

Lead-generation landing page for Brain Treatment Center Newport Beach, a clinic specializing in personalized TMS and EEG-guided MeRT® therapy in Newport Beach, California.

Built with Next.js (App Router), React, Tailwind CSS, and GoHighLevel form integration.

## Page structure

1. Hero with both primary CTAs and responsive treatment imagery.
2. Trust bar highlighting FDA-cleared equipment, drug-free treatment, noninvasive therapy, and TRICARE coverage.
3. Personalized treatment approach explaining the Record, Map, and Personalize process using qEEG and EKG.
4. Standard TMS and EEG-guided MeRT® comparison, including insurance coverage and TRICARE eligibility.
5. Conditions treated, including depression, PTSD, anxiety, TBI, autism, ADHD, and other neurological conditions, with an off-label treatment disclaimer.
6. Clinic overview, treatment statistics, and Medical Director Dr. Julie Kim's credentials.
7. Featured FOX 5 News video about MeRT® therapy.
8. FAQ covering treatment experience, duration, and the consultation process.
9. Free consultation section with the qualification form, contact information, clinic address, and operating hours.
10. Footer with legal links, medical disclaimer, and crisis support information.

## CTAs and integrations

Both CTAs are primary:

- **Find out if you Qualify** — scrolls to the qualification form.
- **Call (949) 418-1108** — dials the tracking number.

The page includes a GoHighLevel lead-generation form for patient inquiries and consultation requests.

Copy, contact details, image references, and configuration are maintained in `src/lib/constants.ts`.

## Design

- Brand-inspired navy blue, cyan, and white color palette.
- Responsive layouts for desktop, tablet, and mobile.
- Full-width hero with a smooth gradient overlay and responsive imagery.
- Reusable components and consistent CTA styling.
- Optimized images and accessible page structure.

## Develop

    npm install
    npm run dev

## Production build

    npm run build
    npm run start

Production check alongside `next dev`:

    NEXT_DIST_DIR=.next-verify npx next build
