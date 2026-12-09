import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://migo1203.github.io',
  base: '/migo-portfolio',
  output: 'static',
  trailingSlash: 'always',
  publicDir: './.public',
});
