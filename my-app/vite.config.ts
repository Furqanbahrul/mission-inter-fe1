import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Enable polling so file changes on mounted Windows drives are detected by Vite running in WSL
    watch: {
      usePolling: true,
      // polling interval in ms (optional)
      interval: 100,
    },
  },
})
