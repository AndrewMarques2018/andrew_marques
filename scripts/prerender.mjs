// Gera o HTML de cada página, com título, descrição e conteúdo próprios,
// além do sitemap. Roda no fim de `npm run build`.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pages, render, SITE_URL } from '../dist-ssr/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');
const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const head = (page) => {
  const title = escape(page.title);
  const description = escape(page.description);
  const url = SITE_URL + page.path;
  const image = SITE_URL + page.image;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta name="robots" content="${page.noindex ? 'noindex' : 'index, follow, max-image-preview:large'}">`,
    page.noindex ? '' : `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Andrew Marques">`,
    `<meta property="og:locale" content="pt_BR">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    page.jsonLd
      ? `<script type="application/ld+json">${JSON.stringify(page.jsonLd).replace(/</g, '\\u003c')}</script>`
      : '',
  ].filter(Boolean).join('\n  ');
};

mkdirSync('dist/projetos', { recursive: true });
for (const page of pages) {
  const html = template
    .replace(/<!--seo-start-->[\s\S]*<!--seo-end-->/, () => head(page))
    .replace('<div id="root"></div>', () => `<div id="root">${render(page.path)}</div>`);
  if (html.includes('seo-start') || html.includes('<div id="root"></div>')) {
    throw new Error(`Não foi possível gerar ${page.path}`);
  }
  // O Netlify serve /projetos/x a partir de projetos/x.html e usa 404.html para endereços inexistentes.
  writeFileSync(`dist${page.path === '/' ? '/index' : page.path}.html`, html);
}

const today = new Date().toISOString().slice(0, 10);
const urls = pages
  .filter((page) => !page.noindex)
  .map((page) => `  <url><loc>${SITE_URL}${page.path}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n');
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
rmSync('dist-ssr', { recursive: true });
console.log(`${pages.length} páginas geradas.`);
