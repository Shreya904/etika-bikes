# Roadmap — website bookings

The live Payload CMS remains responsible for website content such as bicycles and contact submissions. Tour pages use CMS catalogue data when usable and the saved website catalogue as fallback. Booking operations are owned by the Next.js site and must remain independent of Payload.

The step-by-step booking UI and the independent Next.js MongoDB, Stripe Checkout and signed webhook handlers are implemented. Checkout stays disabled until all required server credentials and `BOOKING_ENABLED=true` are configured.

Open:
- [x] Select MongoDB for Next.js bookings, payments, webhook idempotency and notification retries
- [ ] Add server-only Stripe test credentials and set `STRIPE_WEBHOOK_SECRET` for the Next.js webhook route
- [ ] Configure Resend API key and a verified sender address for customer and owner confirmations
- [ ] Configure a WhatsApp business number before showing a WhatsApp action for same-day requests
- [ ] Enforce Barcelona start-time and same-day four-hour rules in the Next.js backend and UI
- [ ] Remove obsolete negotiation and pending-review language from the production booking flow
- [ ] Run unit tests and end-to-end Stripe test-mode checks once the backend storage is configured
