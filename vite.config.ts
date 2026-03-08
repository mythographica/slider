import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  server: {
    port: 3030,
    strictPort: true
  },
  preview: {
    port: 8080,
    strictPort: true
  },
  build: {
    cssMinify: false,
    outDir: '../docs',
    emptyOutDir: true,
    chunkSizeWarningLimit: 2048
  },
  plugins: [
    react(),
  ],
})
