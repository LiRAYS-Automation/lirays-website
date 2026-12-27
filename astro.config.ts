import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { markdown } from "./src/guide/markdown.ts";

export default defineConfig({
  site: "https://liraysautomation.com",
  trailingSlash: "never",
  build: { format: "file" },
  markdown: { processor: markdown, shikiConfig: { theme: "github-light" } },
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.endsWith("/download/packages") })],
});
