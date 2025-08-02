import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'url'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Set '@' to point to the 'src' directory
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  // ADD THIS SERVER CONFIGURATION
  server: {
    proxy: {
      // Proxy API requests to avoid CORS and routing issues during development
      '/api': {
        target: 'http://localhost:3000', // This can be your deployed Vercel URL as well
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
