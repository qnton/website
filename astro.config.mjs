import { defineConfig } from "astro/config";
import mailObfuscation from "astro-mail-obfuscation";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://qnt.one/",
  prefetch: false,
  integrations: [
    sitemap(),
    mailObfuscation({
      fallbackText: "Please enable JavaScript!",
      allowedTags: ["address", "span"],
    }),
  ],
  output: "static",
  build: {
    inlineStylesheets: "always",
  },
  compressHTML: true,
  trailingSlash: "never",
  server: { port: 3000 },
});
