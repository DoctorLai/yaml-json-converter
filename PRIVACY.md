# Privacy Policy

_Last updated: 2026-12-26_

**YAML ↔ JSON Converter** is designed to be private by default. This document
explains exactly what the application does and does not do with your data.

## The Short Version

- The app runs **entirely in your browser**. There is no backend server.
- Your YAML/JSON input is **never uploaded, transmitted, or stored remotely**.
- The app itself does **not** collect any personal information.
- The live site loads **Google Analytics** and **Google AdSense**, which may use
  cookies. See [Analytics and Advertising](#analytics-and-advertising).

## Data You Enter

Anything you type or paste into the editors is processed locally in your browser
to perform the conversion. For convenience, the current contents of the two
editors are also saved to your browser's `localStorage` so they are restored when
you reload the page. This data never leaves your device and is never sent over
the network — use the **Clear** button to remove it at any time.

## Local Storage

For convenience, the app stores the following in your browser's `localStorage`:

| Key         | Purpose                                     |
| ----------- | ------------------------------------------- |
| `darkMode`  | Remembers your light/dark theme choice.     |
| `language`  | Remembers your selected interface language. |
| `yamlInput` | Remembers the contents of the YAML editor.  |
| `jsonInput` | Remembers the contents of the JSON editor.  |

This data never leaves your device, except that a page address such as `/fr/`
shows the language to GitHub Pages and the Google services below. You can clear
it at any time via your browser settings.

## Analytics and Advertising

The live site loads two Google services. Each can be turned off in
[`site.config.json`](./site.config.json):

- **Google Analytics** measures visits. The
  [shared script](https://doctorlai.github.io/ga.js) from `doctorlai.github.io`
  loads Google Tag Manager from `www.googletagmanager.com` on HTTPS pages.
- **Google AdSense** shows ads using Google's script from
  `pagead2.googlesyndication.com`.

Google may receive your IP address, browser and device details, and the page
URL. It may use cookies or similar technologies to measure visits and to
deliver, measure, and personalize ads, subject to applicable consent choices.
YAML ↔ JSON Converter does not pass the YAML or JSON you convert to these
services. Their scripts do run on the same page as the editors, so they could
technically read what you enter. To convert passwords or other secrets without
them, [run the app on your own computer](./README.md#installation):
`npm run dev` loads neither service.

Third-party vendors, including Google, use cookies to serve ads based on your
prior visits to this website or other websites. Google's use of advertising
cookies enables it and its partners to serve ads to you based on your visits to
this and/or other sites on the Internet. You can opt out of personalized
advertising in Google's [Ads Settings](https://www.google.com/settings/ads), or
opt out of some third-party vendors' use of cookies for personalized advertising
at [www.aboutads.info](https://www.aboutads.info/choices/).

See [how Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites),
[Google's advertising privacy information](https://policies.google.com/technologies/ads),
and the [Google Privacy Policy](https://policies.google.com/privacy).

## Hosting

The public version is hosted on **GitHub Pages**. As with any web host, GitHub
may collect standard technical logs (such as IP addresses) when the page is
served. Please refer to
[GitHub's Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
for details. This is outside the control of this application.

## Third-Party Links

The footer contains links to external sites (for example, GitHub and Buy Me a
Coffee). Following those links is subject to the privacy policies of those
respective services.

## Changes

If this policy changes, the "Last updated" date above will be revised.

## Contact

Questions about privacy? Please open an issue on
[GitHub](https://github.com/DoctorLai/yaml-json-converter/issues).
