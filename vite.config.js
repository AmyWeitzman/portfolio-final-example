import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// NOTE: For GitHub Pages you can set `base` to '/your-repo-name/'
// or leave it as './' to use relative paths. Replace as needed.
export default defineConfig({
  plugins: [react()],
  base: 'portfolio'
})
