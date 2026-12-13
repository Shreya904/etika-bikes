# Roadmap — tour booking system

Decisions: no guides or automatic scheduling; bookings live in the client's Payload CMS (files delivered for them to install); minors are charged the tour price until a minor price is set.

Done: CMS booking files with tests, website booking flow in three languages, handover guide.

Done: tour catalogue fields in the CMS tours collection; guide features removed; `/booking-preview` mock preview of the customer journey.

Open — waiting on the client:
- [ ] Install `payload-cms/src/booking/` in the real CMS and try it there (first real run with MongoDB and the admin screens)
- [ ] Set `BOOKING_ENABLED=true` for the website once the CMS has the booking endpoints
- [ ] Stripe test keys and webhook, then a real test payment and refund
- [ ] Resend key and verified sender domain, then a real email test
- [ ] Booking policy text, minor prices if wanted
- [ ] Add the `scheduleNotes` field and updated booking files to the real CMS
- [ ] Remove `/booking-preview` once the real booking flow is live
