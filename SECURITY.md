# Security, privacy and release integrity

This repository contains only the static Tabvire product website. It has no backend, accounts, database, server-side code or build pipeline beyond uploading static files to GitHub Pages.

## Reporting a problem

No public repository or issue tracker exists yet, so there is currently no monitored reporting channel. Once the public repository is created:

- Use GitHub's private vulnerability reporting for security issues, if enabled for the repository.
- Use the repository issue tracker for documentation errors and non-sensitive website bugs.
- Do not include personal data, private network details, keys, certificates or server credentials in a public issue.

The footer's “Informar de un problema” link stays disabled until `SITE_CONFIG.GITHUB_REPO` is configured. No contact address is invented here.

## What this website does

- **No backend.** All files are static and can be hosted on any static host or subpath. All local paths are relative.
- **No third-party requests on load.** No external fonts, scripts, stylesheets, images, CDNs, analytics or pixels. The only request is the same-origin `assets/data/release.json` (with an inline fallback when that fetch fails, such as on `file://`).
- **No cookies, fingerprinting or telemetry.**
- **One optional browser storage key:** `localStorage["tabvire-lang"]`, written only after a visitor explicitly chooses ES or EN. It stores `es` or `en`. Nothing is sent anywhere.
- **External links:** GitHub navigation, GitHub Releases, report-an-issue links and download links are generated only from the configured `GITHUB_REPO`. Until it is set, those controls are disabled and labelled pending. External links open in a new tab with `rel="noopener noreferrer"`.
- **CSP note for hosts:** because the site is self-contained, a host-level Content-Security-Policy can reasonably restrict resources to `'self'`, images to `'self' data:`, and scripts/styles to `'self'`. Inline styles are used for data-driven gauge values and SVG icon fills, so allow inline styles if adopting a strict policy. No inline scripts are used in `index.html`.

## Product privacy notes reflected in the copy

These statements describe Tabvire's product behaviour as currently implemented; they are not claims about a hosted service (there is none):

- Configuration on the tablet lives in Android SharedPreferences.
- On the PC, logs, runtime data and configuration live in the application folder.
- Local control works without Internet on the private network.
- Weather (Open-Meteo), news (Google News RSS) and fallback artwork lookup (Deezer/iTunes) are the only features that require Internet access. Those requests go to their respective providers, not to a Tabvire cloud.
- There are no Tabvire accounts, cloud sync, advertising identifiers or telemetry.

## Release integrity

- The site reads version, date, file names, optional size and optional SHA-256 from `assets/data/release.json`. Real sizes and hashes are stored independently of availability, so both appear on the cards while downloads remain disabled by `GITHUB_REPO` being empty and `downloadsAvailable` staying `false`.
- Empty, `null` or obvious placeholder hashes are shown as pending. They are never presented as verified.
- Before enabling downloads, compute SHA-256 for `Tabvire.apk` and `Tabvire-Setup.exe`, put the real 64-character values in `release.json` and the inline fallback in `assets/js/site.js`, upload both assets to the GitHub Release, set `downloadsAvailable` to `true`, and configure a valid `GITHUB_REPO`.
- The product's inline update flow is separate from this website: Tabvire Server serves the APK with `version.json` and SHA-256, keeping the same applicationId and signing key. The site only describes that flow and links to the public installer/APK when available.
- Never commit signing keys, keystores, GitHub tokens, personal IP addresses, private logs or user data. The repository has no secrets or environment files.

## Dependencies and supply chain

- Runtime dependencies: none; vanilla HTML, CSS and JavaScript only.
- The GitHub Actions workflow uses `actions/checkout`, `actions/configure-pages`, `actions/upload-pages-artifact` and `actions/deploy-pages`. Review and pin or update those actions according to your organization's supply-chain policy when the repository is made public.
- There are no npm packages, lockfiles or install scripts.

## License

No `LICENSE` file exists and no public license is specified. Do not assume permission to reuse or redistribute the site code or brand assets. Add a license before publishing if reuse is intended, then update the footer and README.
