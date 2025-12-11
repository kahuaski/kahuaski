// @ts-check
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import flowbiteReact from "flowbite-react/plugin/astro";

// https://astro.build/config
export default defineConfig({
  integrations: [react(), flowbiteReact()],
  vite: {
    // @ts-ignore - Vite version mismatch between astro and @tailwindcss/vite
    plugins: [tailwindcss()],
  },
});
