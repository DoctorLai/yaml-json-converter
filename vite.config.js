import { readFileSync } from 'node:fs';
import { defineConfig, runnerImport } from 'vite';
import react from '@vitejs/plugin-react';
import { siteTags } from './src/siteTags.js';

const pkg = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8')
);
const siteConfig = JSON.parse(
  readFileSync(new URL('./site.config.json', import.meta.url), 'utf8')
);
const base = '/yaml-json-converter/';
const buildDate = new Date().toISOString().slice(0, 10);
const define = {
  'process.env': {},
  __APP_VERSION__: JSON.stringify(pkg.version),
  __BUILD_DATE__: JSON.stringify(buildDate),
};

// Single source of truth for both the Vite build and the Vitest test runner.
export default defineConfig({
  base,
  plugins: [
    react(),
    {
      // Production builds only, so local development is not tracked or served ads.
      name: 'site-tags',
      apply: 'build',
      transformIndexHtml: () => siteTags(siteConfig),
    },
    {
      // Runs last, so every page gets the final asset links and site tags.
      // runnerImport cannot load stylesheets, so main.jsx imports App.css.
      name: 'prerender',
      apply: 'build',
      enforce: 'post',
      async generateBundle(_, bundle) {
        const { module } = await runnerImport('./src/prerender.jsx', {
          base,
          define,
        });
        const index = bundle['index.html'];
        for (const file of module.prerender(index.source)) {
          if (file.fileName === 'index.html') index.source = file.source;
          else this.emitFile({ type: 'asset', ...file });
        }
      },
    },
  ],
  build: {
    outDir: 'dist',
    // List new pages in the sitemap too (see src/prerender.jsx).
    rolldownOptions: { input: ['index.html', 'docs/index.html'] },
  },
  define,
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.js',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json', 'json-summary'],
      include: ['src/**/*.{js,jsx}'],
      // The build runs prerender.jsx outside Vitest; Build.test.js tests it.
      exclude: ['src/main.jsx', 'src/prerender.jsx'],
      thresholds: {
        lines: 80,
        statements: 80,
        functions: 80,
        branches: 80,
      },
    },
  },
});
