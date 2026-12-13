# AGENTS.md

## Scope
Single-page personal website of a KBTU Information Systems student. Languages: Kazakh (kk), Russian (ru), English (en). Must work on desktop and mobile.

## Conventions
- No frameworks, no build step, no external requests (fonts, CDNs, analytics).
- All visible text lives in `assets/i18n.js`; never hard-code text in HTML except the `<noscript>` message.
- Add a string to all three languages at the same time. Render user-facing text with `textContent`, not `innerHTML`.
- Do not publish phone, home address, grades, documents or private identifiers. Do not invent achievements or claims.

## Commands
- Preview: `python3 -m http.server 8000`
- Syntax check: `node --check assets/app.js && node --check assets/i18n.js`

## Acceptance criteria
- Language switch works for every section; `<html lang>`, title and meta description change.
- Keyboard navigation works with visible focus; text contrast is at least 4.5:1.
- No horizontal scroll at 360 px width; no broken links or missing assets.
- Kazakh letters render correctly (ә ғ қ ң ө ұ ү һ і).
