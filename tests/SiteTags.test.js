import { describe, it, expect } from 'vitest';
import { siteTags } from '../src/siteTags';

const GA = 'https://doctorlai.github.io/ga.js';
const ADSENSE =
  'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5311181282559050';

function config(overrides = {}) {
  return {
    googleAnalyticsEnabled: true,
    adsenseEnabled: true,
    adsenseClient: 'ca-pub-5311181282559050',
    ...overrides,
  };
}

describe('siteTags', () => {
  it('adds async head scripts for Google Analytics and AdSense', () => {
    expect(siteTags(config())).toEqual([
      { tag: 'script', attrs: { async: true, src: GA }, injectTo: 'head' },
      {
        tag: 'script',
        attrs: { async: true, src: ADSENSE, crossorigin: 'anonymous' },
        injectTo: 'head',
      },
    ]);
  });

  it.each([
    { analytics: true, ads: false, srcs: [GA] },
    { analytics: false, ads: true, srcs: [ADSENSE] },
    { analytics: false, ads: false, srcs: [] },
  ])(
    'switches services independently (analytics: $analytics, ads: $ads)',
    ({ analytics, ads, srcs }) => {
      const tags = siteTags(
        config({ googleAnalyticsEnabled: analytics, adsenseEnabled: ads })
      );
      expect(tags.map((t) => t.attrs.src)).toEqual(srcs);
    }
  );

  it('does not require a client ID while ads are disabled', () => {
    const tags = siteTags(config({ adsenseEnabled: false, adsenseClient: '' }));
    expect(tags.map((t) => t.attrs.src)).toEqual([GA]);
  });

  it.each([
    '',
    undefined,
    'pub-5311181282559050',
    'ca-pub-123',
    'ca-pub-5311181282559050"',
  ])('rejects the AdSense client ID %j', (adsenseClient) => {
    expect(() => siteTags(config({ adsenseClient }))).toThrow(
      /"adsenseClient" must be "ca-pub-" followed by 16 digits/
    );
  });

  it.each([
    ['googleAnalyticsEnabled', 'false'],
    ['adsenseEnabled', undefined],
  ])('rejects a non-boolean %s (%j)', (key, value) => {
    expect(() => siteTags(config({ [key]: value }))).toThrow(
      `"${key}" must be true or false`
    );
  });
});
