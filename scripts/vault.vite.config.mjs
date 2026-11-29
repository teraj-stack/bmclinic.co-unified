import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../chronos-vault-module', import.meta.url));
export default defineConfig({
  root,
  base: '/vault/',
  plugins: [react(), tailwind()],
  resolve: { dedupe: ['react', 'react-dom', 'firebase', 'three'] },
  build: { outDir: '../public/vault', emptyOutDir: true },
});
