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
    // See https://github.com/joncripe/steel-ledger-infra/blob/main/docs/adr/0011-dns-and-static-web-hosting.md
    build: { assetsInlineLimit: 0 },
    test: {
      environment: "jsdom",
      env: { VITE_API_BASE_URL: "https://api.test" },
      // See https://testing-library.com/docs/react-testing-library/api/#cleanup
      globals: true,
      unstubGlobals: true,
      coverage: {
        include: ["src/**/*.{ts,tsx}"],
        reporter: ["text", "json-summary"],
      },
    },
  };
});
