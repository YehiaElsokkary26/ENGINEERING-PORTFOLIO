import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { existsSync } from 'fs'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // résumé buttons show only once public/resume.pdf is there, so none of them is a dead link
  define: {
    __HAS_RESUME__: JSON.stringify(existsSync(path.resolve(__dirname, 'public/resume.pdf'))),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
