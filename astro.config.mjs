import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Update site to Gino's production URL
export default defineConfig({
  site: "https://ginosbistrothroop.com",
  // Pure static build for blisteringly fast loading and perfect SEO indexing
  output: "static",
  integrations: [sitemap()],
  compressHTML: true,
});
