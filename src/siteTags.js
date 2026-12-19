// Build-time <head> tags for the services configured in site.config.json.
// Used by the `site-tags` plugin in vite.config.js.

// Google Analytics for doctorlai.github.io. Other sites can load the same Google tag with
//   <script async src="https://doctorlai.github.io/ga.js"></script>
const GOOGLE_ANALYTICS_SRC = 'https://doctorlai.github.io/ga.js';
const ADSENSE_SRC =
  'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
const ADSENSE_CLIENT = /^ca-pub-\d{16}$/;

// Returns Vite HTML tag descriptors for the enabled services. Throws on invalid
// settings so a bad config fails the build instead of silently changing what
// is deployed.
export function siteTags(config) {
  for (const key of ['googleAnalyticsEnabled', 'adsenseEnabled']) {
    if (typeof config[key] !== 'boolean') {
      throw new Error(`site.config.json: "${key}" must be true or false`);
    }
  }

  const tags = [];
  if (config.googleAnalyticsEnabled) {
    tags.push({
      tag: 'script',
      attrs: { async: true, src: GOOGLE_ANALYTICS_SRC },
      injectTo: 'head',
    });
  }
  if (config.adsenseEnabled) {
    if (!ADSENSE_CLIENT.test(config.adsenseClient)) {
      throw new Error(
        `site.config.json: "adsenseClient" must be "ca-pub-" followed by 16 digits, got "${config.adsenseClient}"`
      );
    }
    tags.push({
      tag: 'script',
      attrs: {
        async: true,
        src: `${ADSENSE_SRC}?client=${config.adsenseClient}`,
        crossorigin: 'anonymous',
      },
      injectTo: 'head',
    });
  }
  return tags;
}
