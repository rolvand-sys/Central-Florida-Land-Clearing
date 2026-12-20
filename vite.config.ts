import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const isGhDocs = process.env.BUILD_GH_DOCS === '1';

  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs still resolve
      // in production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const outDir = path.resolve(__dirname, isGhDocs ? 'docs' : 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const outAssets = path.resolve(outDir, 'src/assets');
          if (fs.existsSync(outDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, outAssets, {recursive: true, force: true});
          }
          if (isGhDocs && fs.existsSync(outDir)) {
            fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
          }
        },
      },
      ...(isGhDocs
        ? [
            {
              name: 'inject-gh-importmap',
              transformIndexHtml(html: string) {
                const importMap = `    <script type="importmap">
      {
        "imports": {
          "react": "https://esm.sh/react@19.0.1/es2022/react.mjs",
          "react/jsx-runtime": "https://esm.sh/react@19.0.1/es2022/jsx-runtime.mjs",
          "react-dom": "https://esm.sh/react-dom@19.0.1/es2022/react-dom.mjs",
          "react-dom/client": "https://esm.sh/react-dom@19.0.1/es2022/client.mjs",
          "lucide-react": "https://esm.sh/lucide-react@0.546.0?external=react"
        }
      }
    </script>\n`;
                return html.replace('    <script type="module"', `${importMap}    <script type="module"`);
              },
            },
          ]
        : []),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: isGhDocs ? 'docs' : 'dist',
      emptyOutDir: true,
      minify: 'esbuild',
      rollupOptions: {
        ...(isGhDocs
          ? {
              external: [
                'react',
                'react-dom',
                'react-dom/client',
                'react/jsx-runtime',
                'lucide-react',
              ],
            }
          : {}),
        output: {
          manualChunks(id) {
            if (!isGhDocs) {
              if (id.includes('node_modules/react-dom')) return 'vendor-react-dom';
              if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
                return 'vendor-react';
              }
              if (
                id.includes('node_modules/motion') ||
                id.includes('node_modules/framer-motion') ||
                id.includes('node_modules/motion-dom') ||
                id.includes('node_modules/motion-utils')
              ) {
                return 'vendor-motion';
              }
              if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
            }
            if (id.includes('/src/data/')) return 'app-data';
            if (isGhDocs && id.includes('/src/components/LotEstimator')) return 'chunk-estimator';
            if (isGhDocs && id.includes('/src/components/SiteVisitCalendar')) return 'chunk-calendar';
            if (isGhDocs && id.includes('/src/utils/calendarClient')) return 'chunk-calendar-client';
            return undefined;
          },
        },
      },
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
