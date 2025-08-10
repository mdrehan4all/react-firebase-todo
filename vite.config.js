import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'https://randomproject247-default-rtdb.asia-southeast1.firebasedatabase.app',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/todolist'),
        secure: true,
      }
    }
  },
  plugins: [react()],
})
