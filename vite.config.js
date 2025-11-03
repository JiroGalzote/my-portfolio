import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'  // For ESM __dirname

// Recreate __dirname for ESM
const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),  // Your existing alias
      '~': path.resolve(__dirname, './src'),  // Add this for Shadcn compatibility
    },
  },
})