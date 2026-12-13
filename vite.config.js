import { defineConfig } from 'vite';
import { readdirSync, cpSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  build: { rollupOptions: { input: readdirSync('.').filter(name => name.endsWith('.html')).map(name => resolve(name)) } },
  plugins: [{ name: 'copy-shop-images', closeBundle() { cpSync('images', 'dist/images', { recursive: true }); cpSync('sitemap.xml', 'dist/sitemap.xml'); } }]
});
