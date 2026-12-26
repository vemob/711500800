import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://711500800.es',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  // Keep even small modules external for the production script-src policy.
  vite: { build: { assetsInlineLimit: 0 } },
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
