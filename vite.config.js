import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Base path for GitHub Pages (uncomment if deploying to GitHub Pages)
  // base: '/seizuresense-landing-page/',
  // For custom domain or root deployment, leave base as default '/'
})
