import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

// Served from the custom domain root (https://shivajimaharajpratishthan.org),
// so the base path is "/". Files in public/ (CNAME, assets) are copied
// verbatim into the build output. Two HTML entries are built:
//   index.html       -> the home page (सभागृह donation appeal)
//   letterhead.html  -> the printable blank letterhead (date + Print)
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        letterhead: fileURLToPath(new URL("./letterhead.html", import.meta.url)),
      },
    },
  },
});
