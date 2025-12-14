import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Força o Vite a usar a versão correta do mapbox-gl
      'mapbox-gl': 'mapbox-gl',
    },
  },
  optimizeDeps: {
    // DICA MOBILE: Isso pré-carrega o mapa para ele não travar 
    // quando o usuário abrir o app no celular
    include: ['mapbox-gl', 'react-map-gl'],
  },
  server: {
    host: true, // Permite testar no seu celular via Wi-Fi local se precisar
  }
})