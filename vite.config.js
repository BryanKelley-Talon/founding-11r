import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The desk's design notes ("hooks") stay in the source and never ship in the page's code (as in 1832, 2026-12-29).
const stripHooks = {
  name: 'strip-hooks',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('gameData.js')) return null
    return code.replace(/,\s*"hooks":\s*(?:null|"(?:[^"\\]|\\.)*")/g, '')
  },
}

// Flashpoint games deploy to Netlify at the site root, so base stays "/".
export default defineConfig({
  plugins: [stripHooks, react()],
  build: {
    outDir: 'dist',
    // Keep the payload honest against the school-wifi weight rule.
    chunkSizeWarningLimit: 700,
  },
})
