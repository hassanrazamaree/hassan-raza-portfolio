import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the build works on GitHub Pages (project sub-path) and file hosting alike.
export default defineConfig({
  plugins: [react()],
  base: './',
});
