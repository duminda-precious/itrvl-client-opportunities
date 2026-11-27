import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The design system sits beside app/, not inside it, so it has one owner.
const designSystem = fileURLToPath(new URL('../design-system', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@ds': designSystem },
  },
  server: {
    // One fixed port per project, chosen at kickoff. strictPort makes a clash
    // fail loudly instead of quietly serving on another port.
    port: 5180,
    strictPort: true,
    fs: { allow: ['..'] },
  },
})
