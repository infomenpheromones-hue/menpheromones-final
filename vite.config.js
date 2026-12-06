import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// Two pages: the storefront (index.html) and the admin panel (admin/index.html).
// In development, /api/* is proxied to the local API server (`npm run api`).
export default defineConfig({
  plugins: [
    react(),
    {
      // Single-page fallbacks for the dev server (production uses vercel.json)
      name: 'spa-fallbacks',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const url = req.url || '/'
          if (/^\/admin(\/|$|\?)/.test(url) && !/\.\w+(\?|$)/.test(url)) req.url = '/admin/index.html'
          else if (/^\/checkout(\/|$|\?)/.test(url) && !/\.\w+(\?|$)/.test(url)) req.url = '/index.html'
          next()
        })
      },
    },
  ],
  preview: {
    proxy: { '/api': 'http://127.0.0.1:8787' },
  },
  server: {
    proxy: { '/api': 'http://127.0.0.1:8787' },
  },
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        admin: resolve(import.meta.dirname, 'admin/index.html'),
      },
    },
  },
})
