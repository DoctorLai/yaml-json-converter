# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Google Analytics, through the shared `doctorlai.github.io/ga.js` script, and
  Google AdSense in production builds. Each can be switched on or off in
  `site.config.json`, which also sets the AdSense client ID.
- A **Privacy Policy** link in the footer, translated into all 25 languages.
- A static HTML page for each language, such as `/fr/`, with translated text,
  title, and description, a canonical URL, and `hreflang` links. `sitemap.xml`
  lists them all.
- A [tutorial](https://doctorlai.github.io/yaml-json-converter/docs/) in
  English, linked from the footer in all 25 languages and listed in
  `sitemap.xml`.

### Changed

- `PRIVACY.md` now describes the Google Analytics and AdSense scripts on the
  live site.
- Choosing a language now updates the page URL and title.
- The page description and keywords now describe the converter, not its
  framework.
- `.nvmrc` now pins Node 26, the current LTS. Node 20 reached end-of-life in
  April 2026.
- js-yaml 5 now parses the YAML. Dates such as `2024-01-31` stay as written
  instead of becoming `2024-01-31T00:00:00.000Z`. A closing `]` or `}` must now
  be indented further than its key.

### Fixed

- YAML merge keys (`<<: *name`) are merged again. The js-yaml 5 upgrade had
  left a literal `"<<"` key in the JSON.
- The page no longer goes blank when the browser blocks `localStorage` or the
  text is too large for it. The text is just not remembered after a reload.
- <kbd>Shift</kbd> + <kbd>Tab</kbd> now moves focus out of an editor instead of
  inserting spaces.
- Browsers set to Hong Kong, Macau, or another Traditional Chinese locale now
  get Traditional Chinese instead of Simplified Chinese.
- Footer text and links now have enough contrast in both themes, and the
  converter is in a `<main>` landmark for screen readers.
- Dark mode no longer has a white border around the page.
- In Arabic, Persian, and Hebrew, the footer is now right-aligned and the arrows
  on the convert buttons point the right way.
- The Node.js requirement in `package.json` (`engines`), the README, and
  `CONTRIBUTING.md` is now `^22.22.2 || ^24.15.0 || >=26`, which jsdom 31
  needs. It previously said Node 18 or newer.
- The README now says that pushes to `main` deploy the live site through
  GitHub Actions; `npm run deploy` does not. It also lists React 19 and Vite 8.
- Tests failed on Node 25 and newer, whose built-in `localStorage` global hid
  jsdom's. `tests/setup.js` now restores jsdom's storage.
- The YAML and JSON editors now stay left-to-right in Arabic, Persian, and
  Hebrew.
- Removed the broken DeepWiki badge from the README; the wiki link remains.

### Security

- Updated dev-only dependencies to fix the 9 vulnerabilities reported by
  `npm audit`. None affected the published site. `@vitest/coverage-v8` now
  matches `vitest`.
- The CI workflow's `GITHUB_TOKEN` is now read-only.
- YAML whose aliases expand into more than about 50 million characters of JSON
  is now rejected. A 400-byte file could freeze the page for over a minute.
- The privacy and security policies now say that the Google scripts on the live
  site share a page with the editors, and how to convert secrets without them.

## [1.1.0] - 2026-07-12

### Added

- **Internationalization (i18n)** for the entire UI with **25 languages**,
  including Simplified Chinese (`zh-CN`) and Traditional Chinese (`zh-TW`), plus
  right-to-left (RTL) support for Arabic, Persian, and Hebrew.
- A **language selector** that auto-detects the browser language and remembers
  the choice in `localStorage`.
- **Copy-to-clipboard** buttons for both the YAML and JSON editors, with inline
  "Copied!" feedback.
- **ESLint** (flat config) plus new `lint`, `lint:fix`, `check`, and
  `test:watch` npm scripts. `npm run check` runs format + lint + coverage +
  build.
- Project documentation: `SECURITY.md`, `CONTRIBUTING.md`, `SUPPORT.md`,
  `PRIVACY.md`, `CODE_OF_CONDUCT.md`, and this `CHANGELOG.md`.
- Repository tooling: GitHub pull-request template, Dependabot configuration,
  `.gitattributes`, `.nvmrc`, and `.editorconfig`.
- Additional status badges in the README.

### Changed

- Consolidated the Vitest configuration into `vite.config.js` (single source of
  truth) and raised coverage thresholds to **80%** across the board.
- The responsive two-pane layout now uses the intended CSS containers, so the
  editors stack correctly on small screens.
- Parse errors now include the underlying reason for easier debugging.
- Updated the funding / "buy me a coffee" links.

### Removed

- The unused Jest/Babel toolchain (`jest`, `babel-jest`, `@babel/*`,
  `babel.config.js`) and the deprecated `crypto` dependency, reducing install
  size and the dependency-vulnerability surface.

### Fixed

- Corrected the test setup file path that the Vite test config pointed to.

## [1.0.0] - 2025-05-03

### Added

- Initial release: convert YAML ↔ JSON in the browser, dark mode, tab-to-spaces
  support, and one-command deployment to GitHub Pages.

[Unreleased]: https://github.com/DoctorLai/yaml-json-converter/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/DoctorLai/yaml-json-converter/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/DoctorLai/yaml-json-converter/releases/tag/v1.0.0
