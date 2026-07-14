import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative base so built asset URLs resolve under the GitHub Pages repo
  // subpath (https://<user>.github.io/mac-safety1/) as well as at the root
  // during local `npm run dev`.
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
})
