import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Clean addresses need absolute asset paths, so the base is "/" by default.
// For a sub-folder (yourdomain.com/unxt/) build with:  VITE_BASE=/unxt/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
});
