import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // Default keeps the existing GitHub Pages base.
  // On Vercel, set VITE_BASE_PATH=/ (or rely on VERCEL=1).
  const base = env.VITE_BASE_PATH || (process.env.VERCEL ? '/' : '/UniHall/')

  return {
    plugins: [react()],
    base,
    server: {
      port: 5173,
      open: false
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false
    }
  }
})
