import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// /api and /uploads are forwarded to the .NET API (no CORS problems). vercel.json does the same in production.
// Local API instead of the live one: VITE_PROXY_TARGET=http://localhost:5000 npm run dev
const apiTarget = process.env.VITE_PROXY_TARGET ?? 'http://lahorelabtop.doasp.net'
const proxy = { target: apiTarget, changeOrigin: true }

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { '/api': proxy, '/uploads': proxy },
  },
})
