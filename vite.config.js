import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes the build work everywhere:
//  - username.github.io (root)
//  - username.github.io/repo-name (project page)
//  - a custom domain such as myname.com
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
