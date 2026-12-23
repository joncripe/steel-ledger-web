import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig(({ command, mode }) => {
  // HTTPS check
  if (command === "build") {
    const url = loadEnv(mode, process.cwd()).VITE_API_BASE_URL;
    if (
      !url?.startsWith("https://") ||
      !URL.canParse(url) ||
      new URL(url).origin !== url
    ) {
      throw new Error(
        "VITE_API_BASE_URL must be an HTTPS origin, e.g. https://api.example.com",
      );
    }
  }

  return {
    plugins: [react()],
    // The hosted site's CSP blocks data: URIs, so never inline small assets.
    build: { assetsInlineLimit: 0 },
    test: {
      environment: "jsdom",
      env: { VITE_API_BASE_URL: "https://api.test" },
      // React Testing Library only cleans up between tests if afterEach is global.
      globals: true,
      unstubGlobals: true,
      coverage: {
        include: ["src/**/*.{ts,tsx}"],
        reporter: ["text", "json-summary"],
      },
    },
  };
});
