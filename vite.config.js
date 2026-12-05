import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from the custom domain root (https://shivajipratishthan.org),
// so the base path is "/". Files in public/ (CNAME, assets) are copied
// verbatim into the build output.
export default defineConfig({
  base: "/",
  plugins: [react()],
});
