import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import {
  fetchBookingStatus,
  fetchTourBookingInfo,
  retryBookingCheckout,
  runDemoCheckout,
  submitBooking,
} from "./api.server";

const locale = z.enum(["en", "es", "ca"]);
const reference = z.string().regex(/^[A-Z0-9-]{6,24}$/);
const token = z.string().regex(/^[a-f0-9]{64}$/);
const tourId = z.string().regex(/^[a-z0-9-]{1,80}$/);

export const getTourBookingInfo = createServerFn({ method: "GET" })
  .inputValidator((data) => z.object({ tourId, locale }).parse(data))
  .handler(async ({ data }) => fetchTourBookingInfo(data.tourId, data.locale));

// Shape and length limits only: the CMS validates again and is the one that prices the request.
const bookingRequest = z.object({
  tourId,
  adults: z.number().int().min(0).max(99),
  minors: z.number().int().min(0).max(99),
  requestedDate: z.string().max(10),
  requestedTime: z.string().max(5),
  fullName: z.string().max(120),
  email: z.string().max(254),
  phone: z.string().max(30),
  notes: z.string().max(1000),
  locale,
  acknowledged: z.boolean(),
  idempotencyKey: z.string().regex(/^[A-Za-z0-9-]{16,64}$/),
  honeypot: z.string().max(200).optional(),
});

export const submitBookingRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => bookingRequest.parse(data))
  .handler(async ({ data }) => submitBooking(data));

export const getBookingStatus = createServerFn({ method: "GET" })
  .inputValidator((data) => z.object({ reference, token }).parse(data))
  .handler(async ({ data }) => fetchBookingStatus(data.reference, data.token));

export const retryBookingPayment = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ reference, token }).parse(data))
  .handler(async ({ data }) => retryBookingCheckout(data.reference, data.token));

export const simulateDemoPayment = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ reference, token, outcome: z.enum(["paid", "failed", "cancelled"]) }).parse(data),
  )
  .handler(async ({ data }) => runDemoCheckout(data.reference, data.token, data.outcome));
