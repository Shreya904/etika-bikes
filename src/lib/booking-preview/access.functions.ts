import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

import { isPreviewHost } from "./preview-host";

/**
 * The booking preview is a temporary development page. It opens in development and on preview
 * addresses only; on the published site it answers "not found" unless BOOKING_PREVIEW_ENABLED
 * is set to "true" on purpose.
 */
export const getBookingPreviewAccess = createServerFn({ method: "GET" }).handler(async () => {
  // The development server (the live preview while editing) always shows it.
  if (import.meta.env.DEV || process.env["BOOKING_PREVIEW_ENABLED"] === "true")
    return { allowed: true };
  return { allowed: isPreviewHost(new URL(getRequest().url).hostname) };
});
