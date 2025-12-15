import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Ajuste este base se o nome do repositório no GitHub for diferente de "tradutor"
  base: '/tradutor/',
  plugins: [react(), tailwindcss()],
})
