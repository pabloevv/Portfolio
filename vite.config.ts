import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { existsSync } from 'node:fs';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = process.env.VITE_BASE_PATH || env.VITE_BASE_PATH || '/';
  const siteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || process.env.URL || 'https://pabloevv.github.io/Portfolio').replace(/\/$/, '');
  return {
    base,
    define: { __CV_AVAILABLE__: JSON.stringify(existsSync('public/cv/Pablo_Valenciano_CV.pdf')) },
    plugins: [react(), tailwindcss(), {
      name: 'portfolio-site-metadata',
      transformIndexHtml: html => html.replaceAll('__SITE_URL__', siteUrl),
    }],
    build: { rollupOptions: { output: { manualChunks: (id: string) => /node_modules[\\/]react(?:-dom)?[\\/]/.test(id) ? 'react-vendor' : undefined } } },
  };
});
