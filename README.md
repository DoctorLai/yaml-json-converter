# YAML ↔ JSON Converter

<!-- Status -->
[![CI](https://github.com/DoctorLai/yaml-json-converter/actions/workflows/ci.yaml/badge.svg)](https://github.com/DoctorLai/yaml-json-converter/actions/workflows/ci.yaml)
[![Test Coverage](https://github.com/DoctorLai/yaml-json-converter/actions/workflows/coverage.yaml/badge.svg)](https://github.com/DoctorLai/yaml-json-converter/actions/workflows/coverage.yaml)
[![Code style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg)](https://github.com/prettier/prettier)
[![License: MIT](https://img.shields.io/github/license/DoctorLai/yaml-json-converter)](./LICENSE)
![Node](https://img.shields.io/badge/node-%5E22.22.2%20%7C%7C%20%5E24.15%20%7C%7C%20%3E%3D26-5FA04E?logo=node.js&logoColor=white)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

<details>
<summary>Repository activity and languages</summary>

<!-- Project activity -->
![Last commit](https://img.shields.io/github/last-commit/DoctorLai/yaml-json-converter)
![Commit activity](https://img.shields.io/github/commit-activity/m/DoctorLai/yaml-json-converter)
![Repo size](https://img.shields.io/github/repo-size/DoctorLai/yaml-json-converter)
[![Open issues](https://img.shields.io/github/issues/DoctorLai/yaml-json-converter)](https://github.com/DoctorLai/yaml-json-converter/issues)
[![Open PRs](https://img.shields.io/github/issues-pr/DoctorLai/yaml-json-converter)](https://github.com/DoctorLai/yaml-json-converter/pulls)

<!-- Languages -->
![JavaScript](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/DoctorLai/yaml-json-converter/badges/javascript.json)
![Top language](https://img.shields.io/github/languages/top/DoctorLai/yaml-json-converter)

<!-- Community -->
[![Stars](https://img.shields.io/github/stars/DoctorLai/yaml-json-converter?style=social)](https://github.com/DoctorLai/yaml-json-converter/stargazers)
[![Forks](https://img.shields.io/github/forks/DoctorLai/yaml-json-converter?style=social)](https://github.com/DoctorLai/yaml-json-converter/network/members)
[![Watchers](https://img.shields.io/github/watchers/DoctorLai/yaml-json-converter?style=social)](https://github.com/DoctorLai/yaml-json-converter/watchers)

</details>

A simple, fast, **fully client-side** web tool to convert **YAML → JSON** and
**JSON → YAML**. Built with React + Vite, it runs entirely in your browser —
paste your data into either editor and convert with a single click. Nothing you
type ever leaves your device.

## Features

- **YAML ↔ JSON conversion** powered by [`js-yaml`](https://github.com/nodeca/js-yaml).
- **🌍 25 languages** out of the box — including Simplified Chinese (简体中文) and
  Traditional Chinese (繁體中文) — with automatic browser-language detection and
  right-to-left (RTL) support.
- **📋 One-click copy** for each editor, with inline "Copied!" feedback.
- **🌗 Dark mode** that remembers your preference.
- **⇥ Tab support** — pressing <kbd>Tab</kbd> inserts spaces instead of moving
  focus. <kbd>Shift</kbd> + <kbd>Tab</kbd> leaves the editor.
- **📱 Responsive** two-pane layout that stacks on small screens.
- **🔒 Privacy-friendly** — no backend; your YAML and JSON never leave your
  browser. The live site uses Google Analytics and AdSense; see
  [Analytics and Ads](#analytics-and-ads).
- **🚀 Automatic deployment** — every push to `main` is deployed to GitHub Pages
  by the [Deploy workflow](./.github/workflows/deploy.yaml).

## Live Demo

Try it live: **[doctorlai.github.io/yaml-json-converter](https://doctorlai.github.io/yaml-json-converter/)**

New to YAML or JSON? Read the
[tutorial](https://doctorlai.github.io/yaml-json-converter/docs/).

![Screenshot of the YAML to JSON Converter](https://github.com/user-attachments/assets/86d78642-6da0-4ad4-b4df-46e64c1873d0)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) `^22.22.2 || ^24.15.0 || >=26` (the version in
  [`.nvmrc`](./.nvmrc) is recommended — run `nvm use`).

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/DoctorLai/yaml-json-converter.git
cd yaml-json-converter

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open [http://localhost:5173/yaml-json-converter/](http://localhost:5173/yaml-json-converter/).

## Usage

1. **Enter YAML** in the left editor and click **"Convert to JSON →"**.
2. **Enter JSON** in the right editor and click **"← Convert to YAML"**.
3. Use the **📋 Copy** button on either editor to copy the result.
4. Switch the interface **Language** from the selector in the top-right corner.
5. Toggle **Light / Dark Mode** with the button at the bottom.

## Available Scripts

| Script                 | Description                                            |
| ---------------------- | ------------------------------------------------------ |
| `npm run dev`          | Start the Vite dev server.                             |
| `npm run build`        | Build the production bundle into `dist/`.              |
| `npm run preview`      | Preview the production build locally.                  |
| `npm run test`         | Run the test suite once.                               |
| `npm run test:watch`   | Run the tests in watch mode.                           |
| `npm run coverage`     | Run tests and enforce the 80% coverage thresholds.     |
| `npm run lint`         | Lint the codebase with ESLint.                         |
| `npm run lint:fix`     | Lint and auto-fix where possible.                      |
| `npm run format`       | Check formatting with Prettier.                        |
| `npm run format:fix`   | Auto-format the codebase with Prettier.                |
| `npm run check`        | Run format + lint + coverage + build (the full gate).  |
| `npm run deploy`       | Push a build to `gh-pages`; not used by the live site. |

## Internationalization

The entire UI is translated into **25 languages**:

> English · 简体中文 · 繁體中文 · Español · हिन्दी · العربية · বাংলা · Português ·
> Русский · 日本語 · Deutsch · Français · 한국어 · Italiano · Türkçe · Tiếng Việt ·
> Polski · Українська · Nederlands · ไทย · Bahasa Indonesia · فارسی · עברית ·
> Svenska · Ελληνικά

Each language has its own page, such as `/fr/`; English is at the root.
`npm run build` writes them as static HTML with a translated title, description,
and text, which search engines can read without running JavaScript, and lists
them in `sitemap.xml`. The root page switches to the visitor's saved or browser
language. The tutorial, [`docs/index.html`](./docs/index.html), is published at
`/docs/` in English only.

Translations live in [`src/lang/`](./src/lang/) — one JSON file per language.
Want to add or improve a translation? See the
[Adding a Translation](./CONTRIBUTING.md#adding-a-translation) guide.

## Analytics and Ads

Production builds add two Google scripts to the `<head>` of every page: the
[shared Google Analytics script](https://doctorlai.github.io/ga.js) for
`doctorlai.github.io` and the Google AdSense loader. The deployed site and
`npm run preview` include them; `npm run dev` does not. Configure them in
[`site.config.json`](./site.config.json):

| Key                      | Purpose                                                                 |
| ------------------------ | ----------------------------------------------------------------------- |
| `googleAnalyticsEnabled` | Load the shared Google Analytics script.                                |
| `adsenseEnabled`         | Load Google AdSense.                                                    |
| `adsenseClient`          | AdSense client ID (`ca-pub-` + 16 digits); required when AdSense is on. |

Set a switch to `false` to remove that script; the two are independent. The
build fails if a switch is not `true` or `false`, or if AdSense is enabled
without a valid client ID. Changes reach the live site on the next deployment
from `main`. See the [Privacy Policy](./PRIVACY.md) for what these services may
collect.

Google requires a certified consent message for visitors in the EEA, the UK,
and Switzerland. Set it up in AdSense under **Privacy & messaging → European
regulations**; the AdSense script shows it, so no code is needed here.

## Testing

Tests are written with [Vitest](https://vitest.dev/) and
[Testing Library](https://testing-library.com/). Coverage is enforced at **80%**
for statements, branches, functions, and lines.

```bash
npm run test       # run once
npm run coverage   # run with coverage report
```

On pull requests, a coverage summary is posted automatically as a comment.

## Tech Stack

- **UI:** React 19
- **Build tool:** Vite 8
- **Parser:** js-yaml
- **Testing:** Vitest + Testing Library (jsdom)
- **Quality:** ESLint + Prettier

## Contributing

Contributions of all kinds are welcome! Please read the
[Contributing Guide](./CONTRIBUTING.md) and our
[Code of Conduct](./CODE_OF_CONDUCT.md) to get started. Make sure
`npm run check` passes before opening a pull request.

## Documentation & Policies

- 📖 [Tutorial](https://doctorlai.github.io/yaml-json-converter/docs/)
- 📚 [AI-generated wiki](https://deepwiki.com/DoctorLai/yaml-json-converter)
- 📝 [Changelog](./CHANGELOG.md)
- 🤝 [Contributing](./CONTRIBUTING.md)
- 🛟 [Support](./SUPPORT.md)
- 🔐 [Security Policy](./SECURITY.md)
- 🕵️ [Privacy Policy](./PRIVACY.md)
- 📜 [Code of Conduct](./CODE_OF_CONDUCT.md)

## License

This project is licensed under the MIT License — see the [LICENSE](./LICENSE)
file for details.

## Acknowledgments

- Built with ❤️ by [@justyy](https://github.com/doctorlai).
- Initial boilerplate contributed by ChatGPT-4o and o4-mini.
- If you found this tool useful, consider buying me a
  [coffee](https://buymeacoffee.com/y0btg5r) ☕.

