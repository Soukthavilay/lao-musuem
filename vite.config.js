import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset paths relative so the build works on GitHub Pages
// (served from /lao-musuem/) and on any other static host without changes.
export default defineConfig({
  plugins: [react()],
  base: './',
})
