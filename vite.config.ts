import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Lizenzhinweise (z. B. von React, MIT) im Bundle behalten
    rolldownOptions: { output: { comments: { legal: true } } },
  },
})
