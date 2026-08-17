import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Dev-server must be reachable through the preview proxy (0.0.0.0 + any host).
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
});
