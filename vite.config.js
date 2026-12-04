import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function preserveTasteKitPlugin() {
  return [
    {
      name: 'preserve-taste-kit-pre',
      enforce: 'pre',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html
            .replace(/<script\b[^>]*?\bsrc="assets\/[^"]*"[^>]*><\/script>|<link\b[^>]*?\bhref="assets\/[^"]*"[^>]*>/gi, (m) =>
              `<!--TASTE_KIT_TAG:${Buffer.from(m, 'utf8').toString('base64')}-->`
            );
        }
      }
    },
    {
      name: 'preserve-taste-kit-post',
      enforce: 'post',
      transformIndexHtml: {
        order: 'post',
        handler(html) {
          return html.replace(/<!--TASTE_KIT_TAG:([A-Za-z0-9+/=]+)-->/g, (_, b64) =>
            Buffer.from(b64, 'base64').toString('utf8')
          );
        }
      }
    }
  ];
}

export default defineConfig({
  base: './',
  plugins: [preserveTasteKitPlugin(), react()],
  build: {
    assetsDir: '_bundle',
    modulePreload: {
      polyfill: false,
      resolveDependencies: () => []
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
            return 'react-vendor';
          }
        }
      }
    }
  }
});
