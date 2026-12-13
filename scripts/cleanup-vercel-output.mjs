/**
 * Vercel reads redirects from vercel.json, not from Apache/Netlify files.
 * Remove those static-host artifacts from the deployed output so they are not
 * publicly downloadable on Vercel.
 */
import { rmSync } from "node:fs";
import { resolve } from "node:path";

if (process.env.VERCEL) {
  const root = resolve(import.meta.dirname, "..");
  rmSync(resolve(root, "dist/.htaccess"), { force: true });
  rmSync(resolve(root, "dist/_redirects"), { force: true });
  console.log("Vercel output cleaned: removed .htaccess and _redirects.");
}
