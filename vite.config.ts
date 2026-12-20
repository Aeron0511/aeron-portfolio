// IMPORTANT (Macaly agent): Do not change or remove anything in this file unless you 100% understand it.
// This config wires up Macaly-specific behavior (Visual Edits tagger, allowed hosts, dev build, prerender).
// Modifying it without full understanding can break Macaly app functionality for the user.

import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import tsconfigPaths from 'vite-tsconfig-paths'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { nitro } from 'nitro/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import errorOverlay from "@visulima/vite-overlay"
import { macalyTagger } from '@macaly/static-tagger'

const config = defineConfig({
  // GitHub Pages：以 PAGES_BASE=/aeron-portfolio/ 建置時，網站放在子路徑
  ...(process.env.PAGES_BASE && { base: process.env.PAGES_BASE }),
  server: {
    allowedHosts: ['.macaly.dev', '.macaly.app', '.macaly-app.com', '.macaly-user-data.dev', '.e2b.app', '.e2b-juliett.dev'],
  },
  ...(process.env.DEV_BUILD && {
    build: {
      target: 'esnext',
      minify: false,
      cssMinify: false,
      sourcemap: false,
      reportCompressedSize: false,
      modulePreload: {
        polyfill: false,
      },
    },
  }),
  plugins: [
    devtools({ injectSource: { enabled: false } }),
    // Macaly Tagger is crucial for proper functionality of Visual Edits in Macaly
    !!process.env.DEV_BUILD && macalyTagger({
      ignorePackages: [
        '@react-three/fiber',
        '@react-three/drei',
        '@react-three/postprocessing',
      ],
    }),
    errorOverlay({
      forwardConsole: true,
      forwardedConsoleMethods: ["error", "warn"],
    }),
    tsconfigPaths({ projects: ['./tsconfig.json'] }),
    tailwindcss(),
    tanstackStart({
      prerender: {
        // Keep prerender enabled for DEV_BUILD (preview) otherwise preview will not work!
        // Also enabled for production so secondary routes (e.g. /works) are emitted as static pages.
        enabled: true,
        autoSubfolderIndex: true,
        autoStaticPathsDiscovery: true,
        crawlLinks: false,
        failOnError: true,
      },
    }),
    // IMPORTANT: Do not remove nitro() — required for production build. Do NOT create nitro.config.ts; it breaks both production and preview builds.
    nitro(),
    viteReact(),
  ],
})

export default config
