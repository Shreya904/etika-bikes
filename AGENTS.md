# Project instructions

- This is a Next.js App Router website. Routes and layouts live in `app/`; keep the website on the single Next.js router.
- The live Payload CMS remains external and provides website content such as bicycles and contact submissions. Preserve its configured API integration.
- Tours use the live CMS catalogue when it returns usable records and the saved catalogue in `lib/tours.ts` as a fallback. A CMS outage or empty response must not hide saved tours.
- Booking UI and server routes belong to Next.js. Do not send booking creation, payment, webhook, status, or email operations to Payload. MongoDB (`MONGODB_URI`) is the independent booking store. Keep checkout disabled unless `BOOKING_ENABLED=true` and MongoDB, Stripe, webhook signing, and Resend sender configuration are all present.
- Booking pricing and validation helpers used by the website live under `lib/booking/core/`; keep them free of CMS imports.
- `/booking-preview` is a temporary mock-data preview: local state only, no booking API calls, and no production booking code imports from the preview. Serve it only in development, on preview hosts, or with `BOOKING_PREVIEW_ENABLED=true`.
- Locales are `ca`, `en`, and `es`, listed in `i18n.ts`; translated messages live in `messages/`, and localized slugs live in `lib/routes.ts`.
- Public images and videos are served from `public/`; resolve legacy asset paths through `lib/site-assets.ts`.
- Shared tour UI belongs in `components/tours/` and `components/sections/`; tour copy and fallback data belong in `lib/tours.ts`.
- Scroll reveals and parallax use CSS-only `.tour-reveal` and `.tour-parallax` classes in `app/globals.css`, with reduced-motion support.
- Keep bicycle gallery media at its natural proportions; only catalogue cards should crop media to a fixed shape.
