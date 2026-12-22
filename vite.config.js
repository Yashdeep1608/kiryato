import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  build: { rollupOptions: { input: {
    main: resolve(__dirname, 'index.html'),
    admin: resolve(__dirname, 'admin.html'),
    ...Object.fromEntries(['medical', 'education', 'decor', 'food', 'ecommerce', 'hotel', 'ai'].map((id) => [id, resolve(__dirname, `demos/${id}.html`)])),
  } } },
});
