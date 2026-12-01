// Runs after "vite build". Writes robots.txt and, when the real address is known, sitemap.xml.
//   SITE_URL=https://www.example.com npm run build
// Without SITE_URL no sitemap is written, because a sitemap must contain full addresses.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const site = (process.env.SITE_URL || "").replace(/\/$/, "");
const base = (process.env.VITE_BASE || "/").replace(/\/$/, "");

// Same slug rule as src/data/site.js
const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const src = readFileSync(join(root, "src/data/products.js"), "utf8");
const productIds = [...src.matchAll(/\bid:"([a-z0-9]+)"/g)].map((m) => m[1]);
const situationIds = [...src.matchAll(/\{ id: "([a-z]+)", name:/g)].map((m) => m[1]);
const categories = [...new Set([...src.matchAll(/cat:"([^"]+)"/g)].map((m) => m[1]))].map(slugify);

const pages = [
  "", "about", "products", "solutions", "awareness", "catalogues", "concord", "faqs", "privacy", "contact",
  ...(process.env.VITE_API_URL ? ["blog", "news", "events", "terms"] : []),
  ...categories.map((s) => `products/${s}`),
  ...situationIds.map((s) => `solutions/${s}`),
  ...productIds.map((s) => `product/${s}`),
];

let robots = "User-agent: *\nAllow: /\n";
if (site) {
  const urls = pages.map((p) => `  <url><loc>${site}${base}/${p}</loc></url>`).join("\n");
  writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  robots += `Sitemap: ${site}${base}/sitemap.xml\n`;
  console.log(`postbuild: sitemap.xml written with ${pages.length} addresses for ${site}`);
} else {
  console.log("postbuild: SITE_URL not set, so no sitemap.xml was written. Set it to your real address when you build for launch.");
}
writeFileSync(join(dist, "robots.txt"), robots);
console.log(`postbuild: robots.txt written (${pages.length} addresses known: ${categories.length} categories, ${situationIds.length} solutions, ${productIds.length} products)`);
