# Next.js booking backend

Booking records are stored by the Next.js site in MongoDB. Stripe Checkout collects payment; the signed Stripe webhook marks paid bookings confirmed and triggers customer and owner email through Resend. Booking operations do not use Payload.

## Server environment

Keep these values in the deployment's server environment, never in `NEXT_PUBLIC_*` variables:

- `MONGODB_URI` — MongoDB connection string (already present in local `.env.local`)
- `BOOKING_DATABASE_NAME` — optional; otherwise MongoDB's URI database is used
- `BOOKING_ENABLED=true` — explicit switch to show the live checkout path
- `STRIPE_SECRET_KEY` — Stripe test key until test mode is verified
- `STRIPE_WEBHOOK_SECRET` — signing secret for `/api/stripe/webhook`
- `RESEND_API_KEY` and `RESEND_FROM_EMAIL` — verified sender configuration
- `BOOKING_OWNER_EMAIL` — optional; defaults to `shreyasrivastava92006@gmail.com` for testing

Checkout stays in view-only mode unless the switch and every required service credential are present. Configure Stripe to send `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`, and `payment_intent.payment_failed` events to `/api/stripe/webhook`.

The database creates its booking and webhook indexes at runtime. Booking dates, contact details, price snapshots, payment state, and email delivery state are stored in MongoDB. A booking is marked confirmed only after a verified paid event; email delivery failures return an error to Stripe so the webhook can be retried.
