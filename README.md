# Tabvire — static product website

Production-ready, dependency-free marketing site for **Tabvire 3.1**, the app that turns an old Android tablet (Android 4.1+, minSdk 16) into a smart secondary display for a Windows PC.

The site is plain HTML, CSS and JavaScript. It has no build step, no npm dependencies, no external fonts, no CDN and no analytics. All paths are relative, so it works from a GitHub Pages project subpath or any other static host.

> [!WARNING]
> **Windows installer 3.1.2 (rebuilt 2026-12-30 with the refreshed dark interface and update notice):** the previous upload was withdrawn after Microsoft Defender flagged it as `Trojan:Win32/Wacatac.B!ml` on one PC. The installer was rebuilt after removing the hidden PowerShell self-delete from the uninstaller; the current upload keeps that fix and also ships the redesigned Tabvire Server window and an in-app notice when a newer GitHub release exists. Download SHA-256: `ca6e6a4c3ebe3b399d3c1d0dc4be0de77ad658d3b7d90b586e0c429102756666`. The installer is still unsigned, so SmartScreen can warn; a matching SHA-256 confirms the file matches the release, not that it is safe.
>
> **Instalador de Windows 3.1.2 (reconstruido el 2026-12-30 con la interfaz oscura renovada y el aviso de actualizaciones):** la subida anterior se retiró después de que Microsoft Defender la marcara como `Trojan:Win32/Wacatac.B!ml` en un equipo. El instalador se reconstruyó tras eliminar del desinstalador el PowerShell oculto que se borraba a sí mismo; la carga actual mantiene ese arreglo y además incluye la ventana rediseñada de Tabvire Server y un aviso dentro de la app cuando hay una versión nueva en GitHub. SHA-256 de la descarga: `ca6e6a4c3ebe3b399d3c1d0dc4be0de77ad658d3b7d90b586e0c429102756666`. El instalador sigue sin firma, así que SmartScreen puede avisar; que el SHA-256 coincida confirma que el archivo es el publicado, no que sea seguro.

> **Publication:** [Website](https://redroxdev.github.io/tabvire-web/) | [Latest downloads](https://github.com/redroxdev/tabvire-web/releases/latest)

## What is on the page

- Sticky navbar with logo, section links, GitHub state, mobile menu and persistent ES/EN switch.
- Hero with a faithful HTML/CSS representation of the real dashboard: seven-segment clock and date, live weather, media card, PC gauges/history, and the PC / Noticias / Mes rail.
- Bento feature section covering weather and the 7-day overlay, news, multimedia, monitoring, gestures, inline APK updates and the 32-slot Deck (9 configured, 23 dimmed “Apagado”/“Off”).
- “Segunda vida” / “Second life” section for native Android, no WebView, PC-side processing and private-LAN operation.
- Three-step how-it-works section with a responsive PC ↔ LAN ↔ tablet diagram.
- Compatibility matrix, physically tested vs. theoretically compatible notes, optional sensor software and honest limitations.
- Downloads for `Tabvire.apk` and `Tabvire-Setup.exe`, release metadata from `assets/data/release.json`, pending state, install steps and a 3.0 / 2.25 changelog.
- Eight-tab documentation guide: installation, first connection, firewall, IP/port, weather, media, updates and troubleshooting.
- Eleven-question FAQ accordion, footer with project/legal/privacy links and the no-public-license note.
- SEO: title/description, Open Graph and Twitter cards, canonical link, icons, `robots.txt`, `sitemap.xml`, `site.webmanifest`, `.nojekyll`.
- Accessibility: landmarks, skip link, focus-visible styles, labelled menu toggle, language group with `aria-pressed`, tablist keyboard support, accordion `aria-expanded`/`aria-controls`, reduced-motion handling.

## Project structure

```text
.
├── index.html
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── README.md
├── SECURITY.md
├── .github/
│   └── workflows/
│       └── pages.yml
└── assets/
    ├── css/
    │   └── styles.css
    ├── data/
    │   └── release.json
    ├── img/
    │   ├── tabvire-logo.svg
    │   ├── tabvire-logo-on-light.svg
    │   ├── tabvire-logo-mono-light.svg
    │   ├── tabvire-logo-mono-dark.svg
    │   ├── tabvire-isotipo.svg
    │   ├── tabvire-isotipo-mono-light.svg
    │   ├── tabvire-isotipo-mono-dark.svg
    │   ├── tabvire-isotipo-on-dark.svg
    │   ├── tabvire-isotipo-on-light.svg
    │   ├── favicon.svg
    │   ├── favicon.ico
    │   ├── favicon-32.png
    │   ├── icon-64.png
    │   ├── icon-192.png
    │   ├── icon-512.png
    │   ├── icon-square-512.png
    │   └── og-image.png
    └── js/
        └── site.js
```

### Logo variants

| File | Use on | Colors |
| --- | --- | --- |
| `tabvire-logo.svg` | Dark backgrounds | Light wordmark, purple mark |
| `tabvire-logo-on-light.svg` | Light backgrounds | Dark wordmark, deeper purple mark |
| `tabvire-logo-mono-light.svg` | Dark backgrounds, single color | All light |
| `tabvire-logo-mono-dark.svg` | Light backgrounds, single color | All dark |
| `tabvire-isotipo.svg` | Any background | Purple mark only |
| `tabvire-isotipo-mono-light.svg` / `tabvire-isotipo-mono-dark.svg` | Single-color marks | Light / dark |
| `tabvire-isotipo-on-dark.svg` / `tabvire-isotipo-on-light.svg` | App-icon style tiles | Purple mark on dark / light rounded tile |
| `favicon.svg` | Browser tab | Purple mark on dark rounded tile |

`favicon.ico` is a multi-size ICO (16, 32 and 48 px) generated from the supplied `favicon-32.png`.

## Local preview

Serve the folder over HTTP so `release.json` is fetched the same way it will be in production:

```powershell
cd tabvire-web
python -m http.server 8080
```

Then open `http://localhost:8080/` in a browser. On Windows, `py -m http.server 8080` works too. Any static server (for example the VS Code Live Server extension) is fine. There is no install or build command.

Opening `index.html` directly with `file://` also renders the page because `site.js` contains an inline fallback copy of the release data. Use the HTTP preview to verify the real `release.json` path.

## Configure GitHub status and downloads

All public-facing GitHub and download state is driven by two files. Both must agree.

### 1. `GITHUB_REPO` in `assets/js/site.js`

At the top of `assets/js/site.js`:

```js
const SITE_CONFIG = {
  GITHUB_REPO: ""
};
```

Set it to a real public repository in `owner/repository` form, for example:

```js
const SITE_CONFIG = {
  GITHUB_REPO: "your-account/tabvire-web"
};
```

Do not add `https://`, a trailing slash, or a URL path. An invalid value is treated as empty.

What happens automatically:

- With `GITHUB_REPO` empty: navbar GitHub, footer GitHub / GitHub Releases / report-an-issue links, the “View GitHub Releases” button and both download buttons are disabled and marked pending.
- With `GITHUB_REPO` set: GitHub links become real links (`repo`, `/releases`, `/releases/latest`, `/issues`).
- Download buttons additionally require `downloadsAvailable: true` in `release.json`. When both conditions are true, the buttons point to:
  - `https://github.com/<owner>/<repo>/releases/latest/download/Tabvire.apk`
  - `https://github.com/<owner>/<repo>/releases/latest/download/Tabvire-Setup.exe`

Those URLs follow GitHub's “latest release asset” convention. Upload both files as assets of the latest non-prerelease GitHub Release.

### 2. `assets/data/release.json`

Current release data. Sizes and SHA-256 are already populated, while downloads intentionally stay disabled because there is no public GitHub repository yet:

```json
{
  "version": "3.0.0",
  "displayVersion": "3.0",
  "releaseDate": "2026-12-29",
  "channel": "stable",
  "downloadsAvailable": false,
  "files": {
    "android": {
      "name": "Tabvire.apk",
      "platform": "Android 4.1+",
      "version": "3.0",
      "versionCode": 29,
      "sizeBytes": 1880326,
      "sha256": "f6e318152565c192505c7431b8434e46dd49b330098a5d87db2c7daf207ee74a"
    },
    "windows": {
      "name": "Tabvire-Setup.exe",
      "platform": "Windows 10/11 x64",
      "version": "3.0",
      "sizeBytes": 37469184,
      "sha256": "b94ab51e120d9e611245207a170e0a338c031cc84638d059c84f5a6637325c43"
    }
  },
  "availabilityNote": "Downloads stay disabled until GITHUB_REPO is set in assets/js/site.js, downloadsAvailable is true, and both release assets are uploaded to GitHub Releases."
}
```

Sizes and SHA-256 are stored independently of availability. With `downloadsAvailable: false` and `GITHUB_REPO` empty, both cards show the real size and hash while every GitHub and download button stays pending. Do not set `downloadsAvailable` to `true` just because those fields are filled.

To verify or update the values when artifacts are rebuilt:

1. On Windows, compute the real values:

   ```powershell
   (Get-Item .\Tabvire.apk).Length
   (Get-FileHash .\Tabvire.apk -Algorithm SHA256).Hash
   (Get-Item .\Tabvire-Setup.exe).Length
   (Get-FileHash .\Tabvire-Setup.exe -Algorithm SHA256).Hash
   ```

2. Compare the output with `sizeBytes` and `sha256` in `release.json`. Replace the values if the artifacts changed; `null`, empty strings or placeholder values are still accepted and rendered as pending.
3. Copy the same values into `FALLBACK_RELEASE` near the top of `assets/js/site.js`. The fallback currently mirrors `release.json`, keeps direct-file previews working, and is only used when fetching the JSON fails. If the two drift, the HTTP site still uses `release.json`.
4. Upload `Tabvire.apk` and `Tabvire-Setup.exe` to the GitHub Release only when you are ready to publish.
5. Set `GITHUB_REPO` and `downloadsAvailable: true` only after both assets are uploaded to the GitHub Release and the hashes have been verified.

The UI treats `null`, empty strings and common placeholders such as `pending`, `tbd`, `placeholder`, `xxx` or `<...>` as missing and shows the localized pending label instead. If a release is available but one field is still empty, only that field shows “Pendiente”/“Pending”.

Display details:

- Release date: `2026-12-29` is formatted in the active language (`29 de diciembre de 2026` / `29 December 2026`), parsed as UTC so the day does not shift by timezone.
- Hero version: `displayVersion` (`3.0`).
- Android card: `version` plus `versionCode` (`3.0 · vC 29`).
- Windows card: `version` (`3.0`).
- Sizes: numeric `sizeBytes` becomes MB/GB automatically; a non-empty string is also accepted if a literal is preferred.

## Publish to GitHub Pages

The included workflow uses `actions/configure-pages`, `actions/upload-pages-artifact` and `actions/deploy-pages`, and runs on pushes to `main` plus `workflow_dispatch`.

1. Create an empty public repository on GitHub.
2. In a terminal at the site root, initialize and push (replace the example remote):

   ```powershell
   git init
   git add -A
   git commit -m "Initial Tabvire website"
   git branch -M main
   git remote add origin https://github.com/your-account/tabvire-web.git
   git push -u origin main
   ```

3. Set `SITE_CONFIG.GITHUB_REPO` to `your-account/tabvire-web`.
4. In the repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
5. Push to `main`, or open **Actions → Deploy static site to GitHub Pages → Run workflow**.
6. Open the deployment URL shown in the workflow output. It will look like `https://your-account.github.io/tabvire-web/`.

The workflow declares the required permissions (`contents: read`, `pages: write`, `id-token: write`) and uses the `github-pages` environment. `.nojekyll` is included, and the artifact is the repository root, so no build step is needed.

### Before going live

- Replace `YOUR-GITHUB-USERNAME` and `tabvire-web` in `sitemap.xml` and `robots.txt` with the real Pages URL. `robots.txt` needs an absolute `Sitemap:` URL and `sitemap.xml` needs absolute `<loc>` values, so they use a clearly marked placeholder until the repo exists.
- Crawlers that do not execute JavaScript will not see the runtime absolute canonical/OG values or language switch. After the final URL is known, consider replacing the static `content="./"` of `og:url`, the relative `og:image`/`twitter:image` values and the relative canonical with absolute URLs for that host, and optionally pre-rendering an English URL. The current setup is deliberately relative-friendly and works on any subpath.
- Set `theme-color` in `index.html` and `site.webmanifest` if the brand palette changes.
- If you use a custom domain, update the canonical/OG values, `sitemap.xml`, `robots.txt` and add the domain in Pages settings.
- Re-run the QA checks below after content changes.

## Create the GitHub Release and enable downloads

1. Upload `Tabvire.apk` and `Tabvire-Setup.exe` as assets of a GitHub Release. A tag such as `v3.0.0` is a sensible convention; the site resolves assets through `/releases/latest/download/<filename>`, not a hard-coded tag.
2. Run the hash commands from the previous section and put the real sizes and SHA-256 values in `assets/data/release.json` and `FALLBACK_RELEASE`.
3. Set `"downloadsAvailable": true`.
4. Set `SITE_CONFIG.GITHUB_REPO` to the real `owner/repository`.
5. Commit and push. Confirm the two download buttons open the intended assets and show the new version, date, size and hash. Confirm the GitHub navigation, footer and releases buttons now point to the right URLs.
6. Remove the placeholder wording only when the real release exists. Both release buttons and all GitHub links are intentionally absent/disabled until configured.

Do not commit signing keys, keystores, server IP addresses, user data or build secrets to this repository.

## Editing bilingual content

- Copy for both languages lives in the `I18N` object in `assets/js/site.js`, as flat dotted keys under `es` and `en`.
- Static HTML carries Spanish fallback text plus attributes such as `data-i18n="hero.titleA"`, `data-i18n-html="features.title"`, `data-i18n-aria-label="nav.menuOpen"` and `data-i18n-title="common.pendingRelease"`.
- When adding a key, add it to **both** dictionaries with the exact same path. If a translation is missing, the runtime falls back to Spanish, but the QA check below should fail before release.
- `data-i18n` sets `textContent`; use `data-i18n-html` only for trusted translations that need inline `<em>` or `<code>`.
- The language is chosen once from `localStorage` (`tabvire-lang`), then from `navigator.languages` (`es*` → Spanish, everything else defaults to English). Choosing ES or EN in the navbar updates `<html lang>`, metadata, dates, the Deck labels and all page copy, then stores the choice.
- The page title and description, Open Graph and Twitter metadata follow the active language.
- The Deck preview, seven-segment displays and download cards are rendered by JavaScript from small arrays/dictionary keys. App names such as Steam, Spotify or OBS stay as product names; `deck.explorer`, `deck.notepad` and `deck.calculator` are localized.

To preview in English without changing the browser language, click **EN** in the navbar or set `tabvire-lang` to `en` in developer tools.

## Content and product facts used on the site

- Tabvire 3.0 APK: versionCode 29, Android 4.1+ / minSdk 16, native Android, no WebView.
- Tabvire Server 3.0: WinForms + local Node 24 server, bundled in the Windows installer; Windows 10/11 x64, verified on Windows 11 x64.
- Private IPv4 LAN/Wi-Fi connection, default port 8080, no USB, no router port forwarding; private-network firewall permission may be needed.
- Reconnect retry every 4 seconds.
- Seven-segment clock/date; live weather from Open-Meteo, preset location in 3.1.2, configurable via `--latitude` and `--longitude`; 7-day forecast overlay by swiping left, live weather hidden, no card background.
- News from Google News RSS for MMA, UFC and boxing; dismiss, clear and unread badge.
- CPU/GPU/RAM gauges with 30-sample history, GPU name, VRAM, disk usage and network rates; optional temperatures via LibreHardwareMonitor, OpenHardwareMonitor, NVIDIA or Windows counters.
- Media card with album artwork from the Windows media session or Deezer/iTunes fallback (Spotify commonly needs the fallback), title/artist, transport actions where the session supports them, progress/position/duration, per-app mute and master volume ±5% with OSD.
- Deck: full-screen launcher via swipe right, 32 fixed slots, unconfigured slots dimmed “Apagado”/“Off”, launches EXE/LNK/URL/`steam://`, per-tile mute, configured from Tabvire Server's “Personalizar Deck”; defaults detect Steam, Spotify, Discord, Edge, Chrome, Explorer, Notepad and Calculator.
- Local data only: tablet SharedPreferences and logs/runtime/config in the PC app folder; no accounts, cloud or telemetry.
- No public GitHub repository, releases, or license file existed when this site was created. The footer and SECURITY document state that no public license is specified. GitHub links are config-driven and never invented.

External services mentioned in the copy (Open-Meteo, Google News RSS, Deezer, iTunes, LibreHardwareMonitor, OpenHardwareMonitor, NVIDIA, Windows) are product dependencies, not scripts loaded by this website.

## Privacy and security

- The site loads no fonts, scripts, styles, images or trackers from third parties.
- The only network request on load is the same-origin `assets/data/release.json`.
- No cookies, analytics or telemetry. The only browser storage is the optional `localStorage["tabvire-lang"]`.
- External links are plain anchors and only open when a visitor activates them. GitHub links appear when `GITHUB_REPO` is configured.
- Product privacy notes, release-integrity guidance and vulnerability-reporting instructions are in [SECURITY.md](SECURITY.md).

## Quality assurance checklist

Run this before every deployment:

1. `node --check assets/js/site.js` passes.
2. Serve locally over HTTP. In browser DevTools, confirm no console errors or failed requests, and that `assets/data/release.json` returns 200.
3. At 1440×1000, check the navbar dropdown-free layout, hero tablet, bento grid, Deck grid, flow diagram, downloads pending states, docs tabs and footer alignment.
4. At 390×844 (and ideally 320px wide), open the mobile menu with the keyboard, switch ES/EN, open/close FAQ items, scroll the docs tabs and confirm no horizontal page scroll.
5. Toggle every docs tab by click and with ArrowLeft/ArrowRight/Home/End. Confirm arrow-key focus moves with selection.
6. Switch to English, reload and verify the choice persists and `<html lang="en">` plus the title/description change. Clear `localStorage` and reload with a Spanish vs. non-Spanish browser locale to check initial detection.
7. With a temporary test value set to a valid `owner/repo` and `downloadsAvailable: true`, verify link construction; then restore the pending local state (or keep the real values once published).
8. With “reduce motion” enabled, confirm content is visible without reveal animations and that animations are effectively disabled.
9. Run an HTML validator or check the page source for unclosed tags and duplicate IDs. Confirm the site has no leading `/` in local `href`, `src` or `url()` references.
10. Confirm `sitemap.xml`, `robots.txt`, `site.webmanifest` and the two JSON files parse correctly.

## License

No `LICENSE` file exists and **no public license is specified**. The footer says “Sin licencia pública especificada” / “No public license specified”. Until a license is added, the code and brand assets remain under default copyright; do not assume permission to redistribute them. If a license is chosen, add a `LICENSE` file, update the footer strings in both languages, and update this section and `SECURITY.md`.
