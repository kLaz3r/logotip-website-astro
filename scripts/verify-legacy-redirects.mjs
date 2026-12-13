/**
 * QA check for the WordPress -> Astro redirect map.
 *
 * Verifies that every URL from the old WordPress page/post sitemaps either has
 * a recreated Astro page or a matching rule in `public/_redirects`, and that
 * every destination exists in the build.
 *
 * Run after `npm run build`: npm run verify:redirects
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { legacyGone } from "../legacy-redirects.mjs";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");

const vercelConfig = JSON.parse(
  readFileSync(resolve(root, "vercel.json"), "utf8"),
);
const vercelRules = vercelConfig.redirects ?? [];

const readLocs = (file) => {
  const text = readFileSync(resolve(root, file), "utf8");
  return [...text.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname,
  );
};

const recreated = new Set([
  "/",
  "/servicii/",
  "/despre/",
  "/contact/",
  "/texte/",
  "/comunicat-de-presa/",
  "/politica-de-confidentialitate/",
  "/politica-de-cookies/",
]);

const rules = readFileSync(resolve(root, "public/_redirects"), "utf8")
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#"))
  .map((line) => {
    const [source, destination, status = "301"] = line.split(/\s+/);
    return { source, destination, status };
  });

const matches = (source, pathname) =>
  source.endsWith("/*")
    ? pathname.startsWith(source.slice(0, -1))
    : pathname === source;

const findRule = (pathname) =>
  rules.find((rule) => matches(rule.source, pathname)) ?? null;

const vercelMatches = (source, pathname) => {
  if (source.includes(":rest*")) {
    return pathname.startsWith(source.replace(":rest*", ""));
  }
  return pathname === source;
};

const findVercelRule = (pathname) =>
  vercelRules.find((rule) => vercelMatches(rule.source, pathname)) ?? null;

const oldUrls = [
  ...readLocs("scripts/legacy/page-sitemap.xml"),
  ...readLocs("scripts/legacy/post-sitemap.xml"),
];

const errors = [];

for (const pathname of oldUrls) {
  if (recreated.has(pathname)) continue;

  const rule =
    findRule(pathname) ??
    (pathname.endsWith("/") ? null : findRule(`${pathname}/`));

  if (!rule) {
    errors.push(`No redirect: ${pathname}`);
  }

  if (!legacyGone.includes(pathname) && !findVercelRule(pathname)) {
    errors.push(`No Vercel redirect: ${pathname}`);
  }
}

const vercelSources = new Set();
for (const rule of vercelRules) {
  if (vercelSources.has(rule.source)) {
    errors.push(`Duplicate Vercel source: ${rule.source}`);
  }
  vercelSources.add(rule.source);
}

if (vercelRules.length > 2048) {
  errors.push(`Too many Vercel redirects: ${vercelRules.length} (max 2048)`);
}

for (const rule of rules) {
  if (rule.destination === "/404.html") continue;

  const destination = new URL(rule.destination, "https://www.logotip.ro")
    .pathname;
  const candidate = resolve(dist, `.${destination}`);
  const file = destination.endsWith("/")
    ? resolve(candidate, "index.html")
    : candidate;

  if (!existsSync(file)) {
    errors.push(`Missing destination: ${rule.destination} (from ${rule.source})`);
  }
}

for (const rule of vercelRules) {
  if (rule.destination === "/404.html") continue;

  const destination = new URL(rule.destination, "https://www.logotip.ro")
    .pathname;
  const candidate = resolve(dist, `.${destination}`);
  const file = destination.endsWith("/")
    ? resolve(candidate, "index.html")
    : candidate;

  if (!existsSync(file)) {
    errors.push(
      `Missing Vercel destination: ${rule.destination} (from ${rule.source})`,
    );
  }
}

for (const sitemap of [
  "/sitemap_index.xml",
  "/page-sitemap.xml",
  "/post-sitemap.xml",
  "/wp-sitemap.xml",
]) {
  if (!findRule(sitemap)) errors.push(`Missing old sitemap redirect: ${sitemap}`);
  if (!findVercelRule(sitemap)) {
    errors.push(`Missing old sitemap Vercel redirect: ${sitemap}`);
  }
}

if (errors.length > 0) {
  console.error(`Redirect verification failed with ${errors.length} issue(s):`);
  for (const error of errors.slice(0, 50)) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Redirect verification passed: ${oldUrls.length} old URLs checked against ${rules.length} _redirects rules and ${vercelRules.length} Vercel redirects.`,
);
