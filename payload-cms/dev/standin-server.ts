// Local stand-in for the CMS booking endpoints, for checking the website flow before the
// booking files are installed in the real CMS. It runs the real booking services and
// endpoint handlers on an in-memory store, in demo mode. Nothing is saved; never deploy it.
//
//   PAYLOAD_SECRET=dev bun payload-cms/dev/standin-server.ts
//   then run the website with BOOKING_ENABLED=true BOOKING_API_BASE_URL=http://localhost:4010/api

import { bookingEndpoints } from "../src/booking/endpoints";
import { importWebsiteTours } from "../src/booking/services/demo";
import { createFakePayload } from "../test-stubs/fakePayload";

process.env["PAYLOAD_SECRET"] ||= "standin-secret";
const payload = createFakePayload();
payload.globals.set("bookingSettings", { ownerNotificationEmail: "owner@example.com" });
await importWebsiteTours(payload as never);

const routes = bookingEndpoints.map((endpoint) => ({
  endpoint,
  pattern: new RegExp(`^/api${endpoint.path.replace(/:([a-z]+)/gi, "(?<$1>[^/]+)")}$`),
}));

const port = Number(process.env["PORT"] ?? 4010);
Bun.serve({
  port,
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/__tables") {
      return Response.json(Object.fromEntries(payload.tables)); // stand-in only: lets a test look inside
    }
    for (const { endpoint, pattern } of routes) {
      const match = pattern.exec(url.pathname);
      if (!match || endpoint.method !== request.method.toLowerCase()) continue;
      const raw = await request.text();
      return endpoint.handler({
        payload,
        user: request.headers.get("x-standin-admin") ? { role: "admin", email: "owner@standin" } : null,
        url: request.url,
        headers: request.headers,
        routeParams: match.groups ?? {},
        json: async () => JSON.parse(raw || "{}"),
        text: async () => raw,
      } as never);
    }
    return Response.json({ error: "not_found" }, { status: 404 });
  },
});
console.log(`Booking stand-in listening on http://localhost:${port}/api`);
