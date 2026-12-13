
- Tour booking data, rules and owner tools live in the client's Payload CMS; `payload-cms/src/booking/` is that code (delivered for them to install), with its rules in `core/` and tests run by `bun run test:booking`. Why: the CMS is the single source of truth for bookings; the website stores none.
- The website's booking flow (`src/lib/booking/`, `src/components/booking/`, `/$lang/booking/...` routes) only calls the CMS booking endpoints, and imports price and validation rules from `payload-cms/src/booking/core/` for previews. Why: one copy of each rule; the CMS always recalculates and decides.
- Tour pages read the website's `BOOKING_ENABLED` setting and never call the CMS to decide where the booking button goes. Why: tour pages must not wait on the CMS, and the button keeps its contact destination until booking is switched on.
- Payload `bookableTours` holds public catalogue/detail fields in explicit `content.en/es/ca` groups alongside booking facts; the bundled website content snapshot fills only missing fields during the admin import. Why: prepare one editable tour source without requiring host-wide localization changes or overwriting existing CMS edits; website fetching is switched only after installation.
- The CMS booking code has no guides, guide availability or schedule-conflict checks; confirming a booking stores only the owner's agreed date, times and private schedule notes. Why: the owner agrees schedules by hand, and the client's CMS has no guide collections.
- `/booking-preview` (`src/routes/booking-preview.tsx`, `src/components/booking-preview/`, `src/lib/booking-preview/`) is a temporary mock-data preview: local state only, no server calls except its access check, and production booking code never imports from it. It is served only in development, on preview hosts (`preview-host.ts`) or with `BOOKING_PREVIEW_ENABLED=true`. Why: the client reviews the customer journey before the CMS and payments go live, and demo payment must not reach the published site.

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (migrated from a Next.js site)

- Languages live in the URL (`/$lang`, `/$lang/$slug`); `src/i18n.ts` lists them. Why: keeps the original site's addresses.
- Localised slugs are defined once in `src/lib/routes.ts`; `src/routes/$lang.$slug.tsx` resolves them through `src/lib/slug-page.server.ts`. Why: one catch-all route mirrors the original routing order (tours, CMS bikes, fixed pages).
- `src/compat/*` stands in for `next/link`, `next/image`, `next/navigation` and `next-intl` in migrated components; new code uses TanStack Router directly. Why: keeps migrated files close to the source.
- Site photos and videos are Lovable CDN assets under `src/assets/site/`, looked up by their original public path with `asset()` from `src/lib/site-assets.ts`. Why: migrated code refers to files by their old `/assets/...` paths; unknown paths render a plain placeholder.
- The CMS base URL comes from `src/lib/cms/config.server.ts` (env `CMS_API_BASE_URL`, with a default) and reaches the browser through loader data and `setCmsBaseUrl`. Why: `process.env` does not exist in the browser.
- CMS documents cross the server-function boundary as JSON text. Why: their shape is owned by the CMS and is not a typed DTO.
- Tour UI building blocks shared by the homepage showcase, the tours catalogue and tour detail pages live in `src/components/tours/`; tour text, prices and photos come only from `src/lib/tours.ts`. Why: one visual language for tours with a single content source.
- Scroll reveals and parallax use the CSS-only `.tour-reveal` / `.tour-parallax` classes in `src/styles.css` (scroll-driven, off for reduced motion and unsupported browsers). Why: no animation dependency or scroll listeners.
- Bicycle-themed decorative linework (wheel, frame, bamboo cane rule) lives in `src/components/decor/BikeDecor.tsx` and is always `aria-hidden`; entrance and scroll motion for the homepage, header and footer uses the `.rise-in`, `.mask-reveal` and `.wheel-spin` classes in `src/styles.css`. Why: one shared decor vocabulary, CSS-only and off for reduced motion.
- Legacy global rules in `src/styles.css` force text colours on `span`/`div` descendants; put a colour utility (or `text-inherit`) on the text element itself rather than relying on inheritance. Why: inherited colours are silently overridden.
- Workshop pages (self-build, carbon repair, custom bikes) keep their three-language copy in `src/lib/workshops/*.ts` and share building blocks from `src/components/workshop/WorkshopParts.tsx`. Why: copy is extracted verbatim from the client's pages, so layouts can change without retyping text.
- Bamboo & Materials copy lives in `src/lib/pages/bamboo-materials.ts`; FAQ groups (`FAQ_GROUP_SIZES`) show no titles. Why: verbatim client copy; the groups have no client-provided names.
- `WorkshopClosing` stays on light bamboo, never dark green. Why: it must read apart from the dark green footer.
- `src/lib/slug-page.server.ts` asks the CMS only for bicycle routes (`CMS_BIKE_ROUTES`); other fixed pages resolve without it. Why: a slow or unreachable CMS must not delay pages that never use it.
- Scroll reveal classes may animate only opacity and translate, never clip, scale or size. Why: scroll-driven animations replay in reverse, which reads as content shrinking.
- Lighter copies of a heavy photo are added as new asset pointers (same photo, WebP or smaller width) and mapped in `site-assets.ts`; originals are kept. Why: client photos are never replaced, only re-encoded.
- Bicycle catalogue and bicycle detail pages take category fallback and price display from `src/lib/cms/bike-display.ts`, and end on `WorkshopClosing` like the workshop pages. Why: one rule for what a bicycle shows, one closing block distinct from the footer.
- Every CMS photo or film address goes through `getPublicMediaUrl`, which re-homes absolute `/api/...` addresses onto the configured CMS origin. Why: some CMS records still store a retired server address.
- Bicycle gallery photos and films keep their own proportions (`getMediaDimensions`, `GalleryVideo`); only catalogue cards crop to a fixed shape. Why: bicycles must not be cut off, and film shapes are unknown until the browser reads them.
- Philosophy & Values copy, SDG badge paths and principle order live in `src/lib/pages/philosophy.ts`; the seven principle drawings live in `src/components/philosophy/PillarArt.tsx`. Why: verbatim client copy and original drawings, so layout can change without retyping.
