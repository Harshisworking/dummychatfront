import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Same port as before (3000) so the backend's default CORS setting still works.
export default defineConfig({
  plugins: [react()],
  server: { port: 3000, host: true },
  preview: { port: 3000, host: true },
});
