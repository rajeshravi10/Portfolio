import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Reads the "@/..." import alias from tsconfig.app.json
  resolve: { tsconfigPaths: true },
})
