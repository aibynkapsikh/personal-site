# Aibyn Kapsikh: personal website (Software Engineering TSIS #01)

Static trilingual (KZ / RU / EN) personal site: plain HTML, CSS and JavaScript, no frameworks, no external requests, no cookies.

## Structure
- `index.html`: page structure (semantic landmarks, one `<h1>`)
- `assets/style.css`: styles (responsive, dark theme, reduced-motion support)
- `assets/i18n.js`: all text in three languages plus `SITE_CONFIG` (school, achievements, contact links)
- `assets/app.js`: language switching (sets `<html lang>`, title, meta description, remembers choice), renders lists

## Run locally
Open `index.html` in a browser, or `python3 -m http.server` in this folder.

## Deploy (InfinityFree)
Upload the contents of this folder to `htdocs` via File Manager or FTP. Use the HTTPS URL of the free subdomain.

## Licenses
No third-party libraries, fonts or images. All code and text are original; the site was generated with an AI assistant and reviewed by the author.
