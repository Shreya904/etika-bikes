import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { getSiteTours } from "./tours-source.server";

/** The tours a page should show, read from the CMS tours collection. */
export const loadSiteTours = createServerFn({ method: "GET" })
  .inputValidator((data) => z.object({ locale: z.enum(["en", "es", "ca"]) }).parse(data))
  .handler(async ({ data }) => getSiteTours(data.locale));
