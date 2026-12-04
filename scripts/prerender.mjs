import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const ssrOutDir = path.join(rootDir, '.ssr-temp');
const distIndex = path.join(rootDir, 'dist', 'index.html');

async function prerender() {
  // Build lightweight SSR module of App.jsx
  await build({
    root: rootDir,
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: ssrOutDir,
      emptyOutDir: true
    }
  });

  const serverEntryPath = path.join(ssrOutDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const appHtml = render();

  let html = fs.readFileSync(distIndex, 'utf8');
  html = html.replace('<div id="root"></div>', appHtml);
  fs.writeFileSync(distIndex, html, 'utf8');

  fs.rmSync(ssrOutDir, { recursive: true, force: true });
  console.log('prerender: injected static HTML into dist/index.html');
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
