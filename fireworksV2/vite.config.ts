import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Rutas relativas: el sitio funciona en usuario.github.io/fireworks-store/ y también en un dominio propio.
  base: './',
  plugins: [react()],
})
