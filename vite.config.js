// vite.config.js
// Build, dev-server and test configuration. Vite replaced Create React App's
// react-scripts 3.4.1 on 2026-12-06: react-scripts is no longer maintained and
// its webpack 4 toolchain was the source of every open Dependabot alert.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Same address Create React App served on, so bookmarks and docs still hold.
  server: { port: 3000 },
  // Create React App wrote to build/; keeping the folder keeps .gitignore and
  // any host configuration that expects it valid.
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    // Lets Testing Library register its automatic cleanup between tests.
    globals: true,
  },
});
