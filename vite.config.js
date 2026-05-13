import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import locatorBabel from '@locator/babel-jsx'

export default defineConfig(({ mode }) => ({
  server: { host: true },
  plugins: [
    react({
      babel: {
        plugins: mode === 'development' ? [locatorBabel] : [],
      },
    }),
    tailwindcss(),
  ],
}))
