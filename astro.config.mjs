// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Placeholder domain — replace with the production URL before launch.
// It is used for canonical URLs, Open Graph metadata and the sitemap.
export default defineConfig({
  site: "https://logotip.example",
  trailingSlash: "ignore",
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      // Legal pages contain placeholder copy and stay out of the sitemap
      // until their final text is published.
      filter: (page) => !page.includes("/politica-"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
