// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages のプロジェクトサイト: https://sara-panna.github.io/sara-notation/
export default defineConfig({
  site: 'https://sara-panna.github.io',
  base: '/sara-notation',
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: {
    // Typst の wasm はそのままの形で配る
    assetsInclude: ['**/*.wasm'],
    build: { chunkSizeWarningLimit: 4000 },
  },
});
