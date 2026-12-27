import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Must match the GitHub repository name, since Pages serves from /<repo>/.
  base: '/filmkalendern/',
  plugins: [react()],
})
