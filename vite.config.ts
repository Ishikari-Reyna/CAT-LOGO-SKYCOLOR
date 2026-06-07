import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Esto obliga a Vite a levantar los estilos correctamente en la previsualización local
  server: {
    hmr: {
      overlay: true
    }
  }
});