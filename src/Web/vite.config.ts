import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Enables external access (e.g., Docker container)
    port: 5173,
    watch: {
      usePolling: true // Ensures file change detection on Windows/Docker
    }
  }
})
