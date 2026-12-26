// @vitest-environment node
import { JSDOM } from 'jsdom';
import { build } from 'vite';
import { describe, it, expect } from 'vitest';
import { languages, translations } from '../src/lang';

const SITE = 'https://doctorlai.github.io/yaml-json-converter/';
const pathOf = (code) => (code === 'en' ? '' : `${code}/`);

describe('production build', () => {
  it('has translated HTML for every language and lists every page in the sitemap', async () => {
    const { output } = await build({
      logLevel: 'silent',
      build: { write: false },
    });
    const read = (name) => output.find((f) => f.fileName === name)?.source;
    const alternates = languages.map(({ code }) => [code, SITE + pathOf(code)]);

    for (const { code, dir } of languages) {
      const t = translations[code];
      const html = read(`${pathOf(code)}index.html`);
      const { document } = new JSDOM(html).window;
      const root = document.getElementById('root');

      expect(document.documentElement.lang).toBe(code);
      expect(document.documentElement.dir).toBe(dir);
      expect(document.title).toBe(t.title);
      expect(document.querySelector('meta[name="description"]').content).toBe(
        t.description
      );
      expect(document.querySelector('link[rel="canonical"]').href).toBe(
        SITE + pathOf(code)
      );
      expect(
        [...document.querySelectorAll('link[hreflang]')].map((link) => [
          link.hreflang,
          link.href,
        ])
      ).toEqual([...alternates, ['x-default', SITE]]);
      expect(root.querySelector('h1').textContent).toBe(t.title);
      expect(root.querySelector('select').value).toBe(code);
      expect(root.textContent).toContain(t.convertToJson);
      expect(
        root.querySelector('a[href="/yaml-json-converter/docs/"]').textContent
      ).toBe(t.tutorial);
    }

    const tutorial = new JSDOM(read('docs/index.html')).window.document;
    expect(tutorial.querySelector('link[rel="canonical"]').href).toBe(
      `${SITE}docs/`
    );

    const locations = read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g);
    expect([...locations].map((match) => match[1])).toEqual([
      ...alternates.map(([, url]) => url),
      `${SITE}docs/`,
    ]);
  }, 30_000);
});
