import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  server: { host: true },
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-dom/client'],
          'lenis-vendor': ['lenis'],
          'icons-vendor': ['lucide-react', 'react-icons/si', 'react-icons/fa'],
          'three-vendor': ['three'],
        },
      },
    },
  },
})
