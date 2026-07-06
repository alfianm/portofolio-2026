import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { defineConfig } from 'vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

export default defineConfig({
  server: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      srcDirectory: 'src',
      // PRD 7.1: static prerendering dipilih (bukan full SSR server, bukan client-only SPA).
      // Output = HTML statis untuk tiap route, deploy ke CDN mana pun (Netlify/Vercel).
      prerender: {
        enabled: true,
        autoSubfolderIndex: true,
        autoStaticPathsDiscovery: true,
        crawlLinks: true, // temukan & prerender /projects/<id> dari link di homepage
        concurrency: 8,
        retryCount: 2,
        failOnError: false,
      },
    }),
    viteReact(),
    nitro(),
  ],
})
