# Roadmap — website bookings

The live Payload CMS remains responsible for website content such as bicycles and contact submissions. Tour pages use CMS catalogue data when usable and the saved website catalogue as fallback. Booking operations are owned by the Next.js site and must remain independent of Payload.

The step-by-step booking UI exists. Checkout stays disabled until persistent booking storage and the independent Next.js payment/webhook flow are configured and verified.

Open:
- [ ] Select and configure a persistent database for Next.js bookings, payments, webhook idempotency and notification retries
- [ ] Add server-only Stripe test credentials and configure the Next.js webhook route
- [ ] Configure Resend and a verified sender domain for customer and owner confirmations
- [ ] Configure a WhatsApp business number before showing a WhatsApp action for same-day requests
- [ ] Enforce Barcelona start-time and same-day four-hour rules in the Next.js backend and UI
- [ ] Remove obsolete negotiation and pending-review language from the production booking flow
- [ ] Run unit tests and end-to-end Stripe test-mode checks once the backend storage is configured
