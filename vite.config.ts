import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  define: {
    // Prevent Anthropic SDK from trying to use Node.js built-ins in browser
    'process.env': {},
  },
})