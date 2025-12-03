import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../server/dist',  // Builds directly into server/dist
    emptyOutDir: true 
  },
  server: {
    proxy: {  // proxies API calls to backend
      '/api': 'http://localhost:3000'
    }
  }
});