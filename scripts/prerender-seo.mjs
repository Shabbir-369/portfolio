import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

async function prerender() {
  const rootDir = process.cwd();
  const distHtmlPath = path.resolve(rootDir, 'dist/index.html');

  const vite = await createServer({
    server: { middlewareMode: true, watch: null },
    appType: 'custom',
  });

  try {
    const [{ SeoStaticShell }, { buildStructuredDataGraph }] = await Promise.all([
      vite.ssrLoadModule('/src/seo/SeoStaticShell.tsx'),
      vite.ssrLoadModule('/src/seo/structuredData.ts'),
    ]);

    const staticMarkup = renderToStaticMarkup(React.createElement(SeoStaticShell));
    const jsonLd = JSON.stringify(buildStructuredDataGraph()).replace(/</g, '\\u003c');
    const jsonLdTag = `<script type="application/ld+json">${jsonLd}</script>`;

    let html = await fs.readFile(distHtmlPath, 'utf-8');

    if (html.includes('<!--STRUCTURED_DATA_PLACEHOLDER-->')) {
      html = html.replace('<!--STRUCTURED_DATA_PLACEHOLDER-->', jsonLdTag);
    } else {
      html = html.replace('</head>', `    ${jsonLdTag}\n  </head>`);
    }

    if (!html.includes('<div id="root"></div>')) {
      throw new Error('Could not locate empty <div id="root"></div> in dist/index.html');
    }
    html = html.replace('<div id="root"></div>', `<div id="root">${staticMarkup}</div>`);

    await fs.writeFile(distHtmlPath, html, 'utf-8');
    console.log('Pre-rendered semantic SEO HTML and JSON-LD into dist/index.html');
  } finally {
    await vite.close();
  }
}

prerender().catch((err) => {
  console.error('SEO prerender failed:', err);
  process.exit(1);
});
