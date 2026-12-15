// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { fileURLToPath } from "node:url";

const sourceCompat = (file: string) =>
  fileURLToPath(new URL(`./src/compat/${file}`, import.meta.url));

export default defineConfig({
  // Keep TanStack's own compatibility layer while Next resolves @/compat/* to compat-next/.
  vite: {
    resolve: {
      alias: {
        "@/compat/link": sourceCompat("link.tsx"),
        "@/compat/navigation": sourceCompat("navigation.ts"),
        "@/compat/intl": sourceCompat("intl.ts"),
        "@/compat/image": sourceCompat("image.tsx"),
      },
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
