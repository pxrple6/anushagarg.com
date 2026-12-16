import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Builds into the repo root, which GitHub Pages serves from `main`.
// emptyOutDir is off so CNAME, images and the resume at the root are kept.
export default defineConfig({
  plugins: [react()],
  base: './',
  publicDir: false,
  build: { outDir: '..', emptyOutDir: false, assetsDir: 'assets' },
})
