import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        turista: resolve(__dirname, 'turista.html'),
        parceiro: resolve(__dirname, 'parceiro.html'),
        qr: resolve(__dirname, 'qr.html'),
        guia: resolve(__dirname, 'guia.html'),
        crm: resolve(__dirname, 'crm.html'),
      },
    },
  },
});
