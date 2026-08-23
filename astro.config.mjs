import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://austincai.com",
  // Emit /about.html rather than /about/index.html, so every URL the Weebly
  // site published keeps working verbatim.
  build: { format: "file" },
});
