# Etika Bikes — tour booking for Payload CMS

Everything under `src/booking/` is meant to be copied into your Payload project. The
website side is already built in this repository and talks to the endpoints below.

**Status, honestly:** the booking rules, services, tour imports and endpoints are covered by automated
tests and type-check against Payload 3.94 and Stripe 23. The website flow was exercised in a
browser against a local stand-in that runs these same services in memory. **Not yet run:** the
code inside your real CMS (MongoDB, your roles file, the admin screens) and anything against
real Stripe or Resend. Treat the first install as a test install.

## 1. Install

1. Copy `src/booking/` to `src/booking/` in the CMS project. Do **not** copy `src/access`,
   `src/utils`, `test-stubs` or `dev`: those are local test stand-ins.
2. `src/booking/host.ts` imports `isAdmin` from `../access/roles` and `checkRateLimit` from
   `../utils/rateLimit`. Adjust those two paths if yours differ. It is the only file that
   touches the rest of your project.
3. `pnpm add stripe` (needed only once a Stripe mode is used; demo mode works without it).
4. In `payload.config.ts`:

   ```ts
   import { bookingAdminComponents, bookingCollections, bookingEndpoints, BookingSettings } from "./booking";

   export default buildConfig({
     admin: {
       components: { beforeDashboard: [bookingAdminComponents.overview] },
     },
     collections: [/* yours */ ...bookingCollections],
     globals: [/* yours */ BookingSettings],
     endpoints: [/* yours */ ...bookingEndpoints],
   });
   ```

5. Admin component paths in `src/booking/admin/paths.ts` assume `admin.importMap.baseDir` is
   `src`. Change `BASE` if not, then run `payload generate:importmap` and `payload generate:types`.
6. Add the variables from `.env.example`. With none set, the system runs in demo mode
   (in production it additionally needs `BOOKING_ALLOW_DEMO_IN_PRODUCTION=true`).
7. Sign in as an admin. On the dashboard, press **Add missing website tours**: it creates the
   eight tours with today's website prices (€35–€100, €20 single-participant supplement, minor
   price empty), original image URLs and complete EN/ES/CA catalogue/detail content. For
   existing tours it fills only missing public content fields; it never changes existing
   prices, limits, booking settings or edited content. Check *Bookings → Tours (booking)*.
8. On the website, set `BOOKING_ENABLED=true`. Until then tour buttons keep going to the contact page.

Nothing here changes Bicycles, BlogPosts, ContactSubmissions, Media or Users.

## 2. What is added

| Collection / global | Purpose | Who can read |
| --- | --- | --- |
| `bookableTours` | Complete tour catalogue/detail content in EN/ES/CA, images, order/category, prices, limits, duration and booking on/off. Stable `tourId`. | Public tour information only |
| `bookings` | The request: customer, participants, requested schedule, confirmed schedule, private schedule notes, price snapshot, both statuses, history. | Admin |
| `paymentRecords` | One per checkout attempt: mode, session and payment ids, amounts, refunds, events. Never card data. | Admin, read-only |
| `bookingPaymentEvents` | Processed event ids, so a repeated webhook is ignored. Hidden. | Admin |
| `bookingNotifications` | Demo outbox and real send log, with a rendered preview. | Admin |
| `bookingSettings` (global) | Booking on/off, owner address, who gets emails, optional policy text (EN/ES/CA). | Admin |

Endpoints (all under `/api`):

| Method and path | Caller | Notes |
| --- | --- | --- |
| `GET /booking/config` | Website | Prices and limits. No private data. |
| `POST /booking/requests` | Website | Validates, prices on the server, creates the booking, opens checkout. Rate limited. |
| `GET /booking/requests/:reference?token=` | Website | Customer's own view. Needs the private token. |
| `POST /booking/requests/:reference/retry` | Website | Reopens checkout for an unpaid request. |
| `POST /booking/demo-checkout` | Website | Simulated payment. 403 outside demo mode. |
| `POST /booking/webhooks/stripe` | Stripe | Signature checked on the raw body. |
| `GET /booking/admin/overview` | CMS admin | Dashboard numbers. |
| `POST /booking/admin/bookings/:id/actions` | CMS admin | All owner actions. |
| `POST /booking/admin/tours/import` | CMS admin | Adds missing tours; never overwrites. |
| `POST /booking/admin/demo/seed` · `/reset` | CMS admin | Demo mode only. |

## 3. Architecture

```text
website form ──► POST /booking/requests ──► services/bookings ──► PaymentProvider
                                              │                     ├─ DemoPaymentProvider
                                              │                     └─ StripePaymentProvider
Stripe webhook / demo checkout ──► recordPaymentOutcome ──► bookings + paymentRecords
CMS buttons ──► /booking/admin/.../actions ──► services/ownerActions ──► services/refunds
every event ──► services/notifications ──► NotificationProvider (Demo | Resend) ──► bookingNotifications
```

- `core/` is plain TypeScript with no Payload import: pricing, statuses, schedule checks,
  refunds, configuration, validation, email wording. This is where the rules live.
- `services/` applies those rules to Payload data. `providers/` are the only files that know
  Stripe or Resend. Switching mode changes which provider is picked, nothing else.
- Workflow fields on a booking are read-only in the admin. They change only through the
  action buttons (server-checked) or verified payment events.

## 4. Lifecycle

Booking status and payment status are separate.

```text
pending_payment/unpaid ──verified payment──► pending_review/paid
pending_review ─► contacted ─► negotiating ─► confirmed ─► completed
        any of these ─► reschedule_requested (customer emailed) ─► confirmed
        any open status ─► cancelled   (refund is a separate, explicit action)
paid ─► partially_refunded ─► refunded   (only when the provider reports success)
```

- **Confirm** needs a date and a start time. The end time defaults to start + tour duration and
  must be after the start. Optional private schedule notes can be saved with it.
- There are no guides, no availability records and no automatic calendar checks: the owner agrees
  the schedule with the customer by hand, and bookings may share the same date and time.
- The customer's requested date and time are never overwritten; the confirmed schedule is stored
  separately and a booking is only "confirmed" when the owner presses *Confirm*.
- A failed or cancelled checkout never yields a paid booking. A payment arriving after an unpaid
  request was cancelled is recorded as paid and listed under "Cancelled but not yet refunded".
- Refunds are stored as "in progress" before the provider is called, keyed per click, and capped
  at what is left, so the same money cannot go back twice.

Rules that were chosen and are easy to change: minors pay the adult price until a minor price
is set; at least one adult per request; the €20 supplement applies to a one-person booking.
No cancellation deadline or refund policy is built in.

## 5. Demo mode

Default when nothing is configured. Real: the form, validation, booking records, statuses, owner
actions, refund bookkeeping, email generation. Simulated: taking money and sending email.

- The website shows its own "Simulated checkout" page labelled **DEMO MODE — No real payment
  will be charged**, with buttons for success, failure and cancel. It asks for no card details.
- Every record made in demo mode carries `isDemo`.
- **Seed:** dashboard → *Create demo bookings*. It adds five "DEMO Customer … (sample)" bookings
  in different states, by running the real workflow.
- **Inspect:** *Bookings → Bookings*, filter by status; open one to use the action buttons.
- **Emails:** *Bookings → Booking emails (outbox)*. Each entry shows recipient, subject, a
  rendered preview and the plain text. Status "Preview – not sent".
- **Reset:** dashboard → *Remove all demo data*. Deletes only `isDemo` records; tours stay.
- Seed and reset answer 403 unless the payment mode is demo.

## 6. Stripe

1. Test: `BOOKING_PAYMENT_MODE=stripe_test`, `STRIPE_SECRET_KEY=sk_test_…`,
   `BOOKING_SITE_URL=<website address>`.
2. Webhook endpoint: `https://<cms>/api/booking/webhooks/stripe`, events
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
   `checkout.session.async_payment_failed`, `checkout.session.expired`, `charge.refunded`,
   `refund.updated`, `refund.failed`. Put its signing secret in `STRIPE_WEBHOOK_SECRET`.
3. Locally: `stripe listen --forward-to localhost:3000/api/booking/webhooks/stripe` (use the
   `whsec_…` it prints), pay with card `4242 4242 4242 4242`, then `stripe events resend <id>`
   to confirm a repeat changes nothing.
4. Live: `BOOKING_PAYMENT_MODE=stripe_live`, a `sk_live_…` key, a **live** webhook endpoint and
   secret, and `BOOKING_EMAIL_MODE=resend`.

A Stripe mode with a missing key, a key of the wrong kind, or no webhook secret makes booking
unavailable with the reason shown on the dashboard. It never falls back to demo. A live key
alone does nothing: the mode must say `stripe_live`. The website's return page never marks
anything paid; it waits for the webhook.

## 7. Resend

Verify your sending domain in Resend, then set `BOOKING_EMAIL_MODE=resend`, `RESEND_API_KEY`,
`BOOKING_EMAIL_FROM` (an address on that domain). Set the owner address in *Booking settings*.
Sent and failed messages stay visible in the outbox list. Customer emails use the customer's
language; owner emails are in English.

## 8. Leaving demo mode

Set a Stripe mode and `resend`, set `BOOKING_ALLOW_DEMO_IN_PRODUCTION=false`, press *Remove all
demo data* **before** switching (the button disappears afterwards), then make one real test
booking and refund it.

## 9. Still needed from Etika

- Confirm the eight tour prices and the €20 supplement after the import; add minor prices if wanted.
- Booking policy text (cancellation and refund terms) in three languages, if you want one shown.
- Owner notification address; Stripe and Resend accounts; the website's public address.
- Not built: customers cancelling or rescheduling by themselves (they contact you), and any
  calendar or availability view.

## 10. Tests

From the website repository: `bun run test:booking`. To try the website flow without the CMS:
`bun payload-cms/dev/standin-server.ts`, then run the site with `BOOKING_ENABLED=true
BOOKING_API_BASE_URL=http://localhost:4010/api`.

## 11. Tours as the catalogue/detail content source

The **existing** `bookableTours` collection now holds all fields needed by the homepage
tour previews, tour catalogue and individual tour pages. No second tours collection is
added and the booking relationships, identifiers and pricing rules stay unchanged.

After copying the updated booking package, regenerate Payload types/import map (and run
your database migrations if your adapter requires them), then press **Add missing website
tours**. Added fields are optional so pre-existing booking-only records remain valid.
The import response lists `created`, `kept`, and `enriched` tour IDs; it is safe to repeat.
An empty string, empty array, zero or false counts as an existing editor value and is
preserved; null/absent fields are filled. The bundled `data/website-tours.json` is an exact
one-time migration snapshot, not a runtime dependency on the website.

### Fields and frontend mapping

| CMS field | Website tour field / purpose |
| --- | --- |
| `tourId` | `id`; stable booking identifier, never use the Payload record ID instead |
| `category` | Catalogue filter: `city`, `street-art`, `culinary` |
| `displayOrder` | Homepage/catalogue order and previous/next tour navigation |
| `badgeStyle` | Design variant: yellow, red, blue, green, street-art, street-art-2, street-art-3, purple; map to the website's existing badge classes |
| `image` / `imageUrl` | `image`: uploaded `media` URL takes precedence, otherwise original CDN URL; resolve CMS uploads with the existing public-media URL helper |
| `content.en`, `content.es`, `content.ca` | Explicit language groups; no host-wide Payload localization setup needed |
| `content.<lang>.slug` | Existing detail URL segment |
| `content.<lang>.title`, `.badge`, `.shortDescription` | Catalogue, homepage and detail headings/intro |
| `content.<lang>.duration`, `.price` | Exact existing display wording; `durationMinutes` controls scheduling and `adultPrice`/`minorPrice` control charging |
| `content.<lang>.bookingUrl` | Optional existing destination override; absent in the imported tours |
| `content.<lang>.stops`, `.includes` | Ordered `{ label }` rows; flatten to string arrays for the current components |
| `content.<lang>.sitesIntro`, `.keySites` | Itinerary introduction and ordered `{ name, description }` rows |
| `content.<lang>.closingNarrative`, `.pillars`, `.closingCta` | Detail narrative, ordered `{ title, description }` rows, closing call to action |
| `title` | Existing booking/admin/email title, separate from localized page titles |
| `adultPrice`, `minorPrice`, `soloSupplement`, `currency`, `durationMinutes`, `minParticipants`, `maxParticipants`, `bookingEnabled` | Existing booking facts, unchanged |

Update localized display prices/durations when changing numeric booking facts; display
text never determines a payment amount. General page labels and section headings stay in
the website translations, not individual tour records. Do not put internal notes or
customer information in this public collection.

### Fetching after installation

Payload automatically supplies its REST API; no custom endpoint is needed:

```text
GET https://cms.etikabikes.com/api/bookableTours?sort=displayOrder&depth=1&limit=100
GET https://cms.etikabikes.com/api/bookableTours?where[content.en.slug][equals]=visit-barcelona-2-hours-center-coast&depth=1&limit=1
```

Read `docs`, choose `content[language]`, flatten label rows and map the badge variant.
Follow `hasNextPage`/`nextPage` for catalogues beyond the requested page size. A paused
`bookingEnabled` must not remove a tour from the catalogue. Check that the chosen language
has the required page content before switching the website to this source.

**Website cutover is not performed by this collection update.** The live CMS cannot be
changed from this repository; the current website continues using its existing tour
source until this package is installed and the website fetch is switched separately.
