import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path is the repo name so asset URLs resolve correctly on GitHub Pages
// (served from https://<user>.github.io/life-os/).
export default defineConfig({
  plugins: [react()],
  base: '/life-os/',
});
