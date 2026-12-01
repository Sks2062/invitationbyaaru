import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build:single` packs the whole site into one HTML file.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), mode === 'single' && viteSingleFile()],
}));
