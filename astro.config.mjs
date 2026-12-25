import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://711500800.es',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
