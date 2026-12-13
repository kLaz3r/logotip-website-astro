/**
 * Lightweight sanity check for vercel.json. Full schema validation is done by
 * the Vercel API at deploy time, but this catches the common drift early.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const config = JSON.parse(readFileSync(resolve(root, "vercel.json"), "utf8"));
const errors = [];

if (config.framework !== "astro") errors.push("framework must be astro");
if (config.outputDirectory !== "dist") errors.push("outputDirectory must be dist");
if (config.trailingSlash !== true) errors.push("trailingSlash must be true");
if (!Array.isArray(config.redirects)) errors.push("redirects must be an array");
if (!Array.isArray(config.headers)) errors.push("headers must be an array");

const sources = new Set();
for (const [index, redirect] of (config.redirects ?? []).entries()) {
  if (typeof redirect.source !== "string" || !redirect.source.startsWith("/")) {
    errors.push(`redirect ${index}: invalid source`);
  }
  if (typeof redirect.destination !== "string") {
    errors.push(`redirect ${index}: invalid destination`);
  }
  if (redirect.statusCode !== 301) {
    errors.push(`redirect ${index}: unexpected statusCode ${redirect.statusCode}`);
  }
  if (sources.has(redirect.source)) {
    errors.push(`redirect ${index}: duplicate source ${redirect.source}`);
  }
  sources.add(redirect.source);
}

if ((config.redirects ?? []).length > 2048) {
  errors.push("redirects exceed Vercel's 2048 limit");
}

if (errors.length > 0) {
  console.error(`vercel.json validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `vercel.json validation passed: ${config.redirects.length} redirects, ${config.headers.length} header rules.`,
);
