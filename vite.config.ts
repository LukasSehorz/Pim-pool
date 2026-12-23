// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  // Deploy target: Netlify. Without an explicit `nitro` option the config skips
  // the nitro deploy plugin outside a Lovable sandbox, which leaves Netlify with
  // a static-only build and no SSR handler (→ "Page not found" on every route).
  // Pinning the preset builds Netlify functions + the publish dir for SSR.
  nitro: {
    preset: "netlify",
    // Adressen der alten WordPress-Seite dauerhaft auf passende neue Seiten leiten.
    routeRules: {
      "/pool": { redirect: { to: "/poolabdeckungen", status: 301 } },
      "/schwimmteich": { redirect: { to: "/poolabdeckungen", status: 301 } },
      "/wartung": { redirect: { to: "/kontakt", status: 301 } },
      "/cookie-richtlinie-eu": { redirect: { to: "/datenschutz", status: 301 } },
    },
  },
});
