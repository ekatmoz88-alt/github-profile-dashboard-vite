import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const isVercel = process.env.VERCEL === '1'

export default defineConfig({
  base: isVercel ? '/' : '/github-profile-dashboard-vite/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        architectureCaseStudies: 'architecture-case-studies.html',
        filmOpticsAnalyzer: 'film-optics-analyzer.html',
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
})
