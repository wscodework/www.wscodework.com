const { build } = require('vite');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');

async function prerender() {
  console.log('[prerender] Step 1: Building client bundle...');
  await build({
    root: ROOT,
    configFile: path.join(ROOT, 'vite.config.js'),
  });

  console.log('[prerender] Step 2: Building SSR bundle...');
  await build({
    root: ROOT,
    configFile: path.join(ROOT, 'vite.config.js'),
    build: {
      outDir: path.join(ROOT, 'dist-server'),
      ssr: 'src/entry-server.jsx',
      write: true,
    },
    ssr: {
      noExternal: [],
    },
  });

  console.log('[prerender] Step 3: Rendering to static HTML...');
  const ssrPath = path.join(ROOT, 'dist-server', 'entry-server.js');
  const ssrUrl = pathToFileURL(ssrPath).href;
  const { render } = await import(ssrUrl);
  const template = fs.readFileSync(path.join(ROOT, 'dist', 'index.html'), 'utf-8');

  const appHtml = render();
  const html = template.replace('<!--app-html-->', appHtml);

  fs.writeFileSync(path.join(ROOT, 'dist', 'index.html'), html, 'utf-8');
  console.log(`[prerender] Wrote dist/index.html (${html.length} bytes)`);

  // Cleanup dist-server
  fs.rmSync(path.join(ROOT, 'dist-server'), { recursive: true, force: true });

  console.log('[prerender] Done!');
}

prerender().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
