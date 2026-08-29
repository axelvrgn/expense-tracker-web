import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // écoute sur 0.0.0.0, nécessaire pour être accessible depuis l'hôte quand Vite tourne dans Docker
    port: 5173,
    strictPort: true,
  },
});
