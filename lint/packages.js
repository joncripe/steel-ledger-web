import { existsSync, readFileSync } from "node:fs";

const installedFile = "node_modules/.package-lock.json";

// Lockfile packages
function readPackages(file) {
  if (!existsSync(file)) return {};
  return JSON.parse(readFileSync(file, "utf8")).packages;
}

const installed = readPackages(installedFile);
const outdated = Object.entries(readPackages("package-lock.json"))
  .filter(([path, { optional }]) => path && (installed[path] || !optional))
  .filter(([path, { version }]) => installed[path]?.version !== version)
  .map(([path]) => path.replace("node_modules/", ""));

if (outdated.length) {
  console.error(
    `Installed packages don't match package-lock.json. Run npm ci.\n${outdated.join("\n")}`,
  );
  process.exitCode = 1;
}
