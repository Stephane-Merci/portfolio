import { defineConfig } from 'vite';
// Relative paths, so the build works at any address (GitHub Pages, Netlify, a subfolder...).
// The build goes to docs/, which GitHub Pages serves from the master branch.
export default defineConfig({ base: './', build: { outDir: 'docs', chunkSizeWarningLimit: 800 } });
