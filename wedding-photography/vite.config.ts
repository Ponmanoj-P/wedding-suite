import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Main chunk is React + Router + Framer Motion; pages are split per route.
    chunkSizeWarningLimit: 650,
  },
})
