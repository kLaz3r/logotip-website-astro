import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL("https://www.logotip.ro");
  const sitemap = new URL("sitemap-index.xml", origin).toString();
  const isVercelPreview = process.env.VERCEL_ENV === "preview";

  const lines = isVercelPreview
    ? ["User-agent: *", "Disallow: /", ""]
    : ["User-agent: *", "Allow: /", "", `Sitemap: ${sitemap}`, ""];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
