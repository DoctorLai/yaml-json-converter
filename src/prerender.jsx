// Build-time HTML for search engines and other readers that do not run
// JavaScript. Used by the `prerender` plugin in vite.config.js.
import { JSDOM } from 'jsdom';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { languages, getLanguagePath, getTranslations } from './lang';

// App reads saved settings while rendering; a build has none.
globalThis.localStorage = { getItem: () => null };

// Returns a translated copy of the built index.html for every language, plus a
// sitemap.xml listing them and the tutorial (docs/index.html). The canonical
// link in index.html is the site root.
export function prerender(indexHtml) {
  const dom = new JSDOM(indexHtml);
  const { document } = dom.window;
  const canonical = document.querySelector('link[rel="canonical"]');
  const siteUrl = canonical.href;
  const pages = languages.map(({ code, dir }) => {
    const path = getLanguagePath(code);
    return { code, dir, path, url: siteUrl + path };
  });

  for (const { code, url } of [...pages, { code: 'x-default', url: siteUrl }]) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = code;
    link.href = url;
    document.head.append('  ', link, '\n  ');
  }

  const files = pages.map(({ code, dir, path, url }) => {
    const t = getTranslations(code);
    document.documentElement.lang = code;
    document.documentElement.dir = dir;
    document.title = t.title;
    document.querySelector('meta[name="description"]').content = t.description;
    canonical.href = url;
    document.getElementById('root').innerHTML = renderToStaticMarkup(
      <App pageLanguage={code} />
    );
    return { fileName: `${path}index.html`, source: dom.serialize() };
  });

  const urls = [...pages.map(({ url }) => url), `${siteUrl}docs/`];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;
  return [...files, { fileName: 'sitemap.xml', source: sitemap }];
}
