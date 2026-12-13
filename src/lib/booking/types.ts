// Shapes exchanged with the CMS booking endpoints (see payload-cms/src/booking/endpoints).

export type BookingUnavailableReason =
  | "site_disabled"
  | "not_configured"
  | "booking_disabled"
  | "tour_not_bookable"
  | "unreachable";

export type TourBookingPricing = {
  adultPrice: number;
  minorPrice: number | null;
  soloSupplement: number;
  currency: string;
  min: number;
  max: number;
};

export type TourBookingInfo =
  | { available: false; reason: BookingUnavailableReason }
  | {
      available: true;
      paymentMode: string;
      pricing: TourBookingPricing;
      policyText: string;
      /** Earliest date that can be requested (today in Barcelona). */
      today: string;
    };

export type PublicBooking = {
  reference: string;
  tourId: string;
  tourTitle: string;
  locale: string;
  adults: number;
  minors: number;
  requestedDate: string;
  requestedTime: string;
  confirmedDate: string | null;
  confirmedStartTime: string | null;
  confirmedEndTime: string | null;
  bookingStatus: string;
  paymentStatus: string;
  pricing: {
    adultUnitPrice: number;
    minorUnitPrice: number;
    adultSubtotal: number;
    minorSubtotal: number;
    supplement: number;
    total: number;
    currency: string;
  };
  refundedAmount: number;
  paymentMode: string;
  canRetryPayment: boolean;
};

export type CheckoutStartResult =
  | { ok: true; reference: string; token: string; paymentMode: string; checkoutUrl: string | null }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

export type BookingStatusResult = { found: true; booking: PublicBooking } | { found: false; unreachable: boolean };
