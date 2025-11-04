import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Definimos __dirname manualmente para compatibilidad con ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // CAMBIO CRÍTICO AQUÍ: Aseguramos que el alias termina en '/'
      '@/': path.join(__dirname, 'src') + '/',
    },
    // ** AGREGADO: Especificamos explícitamente las extensiones para una resolución correcta **
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json'],
  },
  // *** SOLUCIÓN AGREGADA AQUÍ ***
  optimizeDeps: {
    // Excluimos las rutas que usan el alias '@/' del escaneo inicial de dependencias.
    exclude: ['@/*'], 
  }
  // ******************************
});