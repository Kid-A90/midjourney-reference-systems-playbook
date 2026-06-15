import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(join(root, "index.html"), join(dist, "index.html"));
await cp(join(root, "src"), join(dist, "src"), { recursive: true });
await cp(join(root, "data"), join(dist, "data"), { recursive: true });

// Copy public assets but skip zip files (too large for free hosting)
await cp(join(root, "public"), dist, {
  recursive: true,
  filter: (src) => !src.endsWith(".zip"),
});

console.log(`Built static site to ${dist}`);
