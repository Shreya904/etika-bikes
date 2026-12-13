import path from "node:path";
import { defineConfig } from "vitest/config";

// Runs the booking tests on their own, without the CMS, the website, Stripe or Resend.
export default defineConfig({
  root: __dirname,
  test: { environment: "node", include: ["src/**/*.test.ts"] },
  resolve: { alias: { stripe: path.resolve(__dirname, "test-stubs/stripe.ts") } },
});
