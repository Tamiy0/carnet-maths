import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // L'app se met a jour seule quand une nouvelle version est deployee.
      registerType: "autoUpdate",
      // Le plugin injecte tout seul l'enregistrement du service worker.
      injectRegister: "auto",
      // Fichiers statiques a inclure dans le precache (au-dela du build JS/CSS).
      includeAssets: ["favicon.svg", "icons/apple-touch-icon.png"],
      manifest: {
        name: "Carnet — Pratique Maths",
        short_name: "Carnet",
        description:
          "Pratique mathematique sans friction : un mode selon ton energie, le menu decide le reste.",
        lang: "fr",
        theme_color: "#13161E",
        background_color: "#13161E",
        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        scope: "/",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "icons/icon-512-maskable.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        // Tout ce qui est precache => l'app s'ouvre et fonctionne hors-ligne.
        globPatterns: ["**/*.{js,css,html,woff,woff2,png,svg,ico}"],
      },
      devOptions: {
        // PWA desactivee en dev (evite les surprises de cache pendant le dev).
        enabled: false,
      },
    }),
  ],
});
