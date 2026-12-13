import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { resolveSlugPage } from "./slug-page.server";

export const loadSlugPage = createServerFn({ method: "GET" })
  .inputValidator((data) => z.object({ lang: z.string(), slug: z.string() }).parse(data))
  .handler(async ({ data }) => resolveSlugPage(data.lang, data.slug));
