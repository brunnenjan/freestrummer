import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative Pfade: läuft auf GitHub Pages unter /freestrummer/ genauso wie lokal
  base: './',
  plugins: [react()],
  server: { port: 5173 },
})
