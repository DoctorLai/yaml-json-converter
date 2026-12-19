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

### Changed

- `PRIVACY.md` now describes the Google Analytics and AdSense scripts on the
  live site.
- `.nvmrc` now pins Node 26, the current LTS. Node 20 reached end-of-life in
  April 2026.

### Fixed

- The Node.js requirement in `package.json` (`engines`), the README, and
  `CONTRIBUTING.md` is now `^20.19.0 || ^22.13.0 || >=24`, which Vite 8,
  ESLint 10, and jsdom 29 need. It previously said Node 18 or newer.
- The README now says that pushes to `main` deploy the live site through
  GitHub Actions; `npm run deploy` does not. It also lists React 19 and Vite 8.
- Tests failed on Node 25 and newer, whose built-in `localStorage` global hid
  jsdom's. `tests/setup.js` now restores jsdom's storage.

### Security

- Updated dev-only dependencies to fix the 9 vulnerabilities reported by
  `npm audit`. None affected the published site. `@vitest/coverage-v8` now
  matches `vitest` 4.1.12.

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
