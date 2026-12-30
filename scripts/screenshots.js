import { execSync } from "node:child_process";
import { rmSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { createServer, preview } from "vite";

const site = resolve(process.argv[2] ?? ".");
const output = resolve("screenshots");

const sizes = {
  phone: {
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  },
  desktop: { viewport: { width: 1440, height: 900 } },
};

// Full paths of nested routes
function pathsOf(routes, parent = "") {
  return routes.flatMap(({ path = "", index, children }) => {
    const full = [parent, path.replace(/^\/|\/$/g, "")]
      .filter(Boolean)
      .join("/");
    const isPage = index || (path && !children);
    return [...(isPage ? [full] : []), ...pathsOf(children ?? [], full)];
  });
}

async function readPaths() {
  const vite = await createServer({
    root: site,
    configFile: false,
    appType: "custom",
    server: { middlewareMode: true, ws: false },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { routes } = await vite.ssrLoadModule("/src/routes.ts");
    return [...new Set(pathsOf(routes))];
  } finally {
    await vite.close();
  }
}

const paths = await readPaths();
const skipped = paths.filter((path) => /[:*?]/.test(path));
for (const path of skipped) {
  console.log(
    `::warning::No screenshot of /${path}, its path has a parameter.`,
  );
}
const pages = [
  ...paths.filter((path) => !skipped.includes(path)),
  "page-not-found",
];

execSync("npm run build", {
  cwd: site,
  stdio: "inherit",
  env: {
    ...process.env,
    VITE_API_BASE_URL: "https://api.dev.steelledger.app",
  },
});

rmSync(output, { recursive: true, force: true });
const server = await preview({
  root: site,
  configFile: false,
  preview: { host: "127.0.0.1", port: 0 },
});
const { port } = server.httpServer.address();
const browser = await chromium.launch();
try {
  for (const [size, options] of Object.entries(sizes)) {
    const context = await browser.newContext({
      ...options,
      baseURL: `http://127.0.0.1:${port}`,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    for (const path of pages) {
      const name = `${path.replaceAll("/", "-") || "home"}-${size}.png`;
      await page.goto(`/${path}`, { waitUntil: "networkidle" });
      await page.screenshot({
        path: resolve(output, name),
        fullPage: true,
        animations: "disabled",
      });
      console.log(`screenshots/${name}`);
    }
  }
} finally {
  await browser.close();
  await server.close();
}
