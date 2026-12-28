# HandyKit

HandyKit is a lightweight, mobile-first static website for free browser-based utility tools. It uses HTML5, CSS3, and vanilla JavaScript. There is no framework, build step, backend, database, or dependency installation.

## Current tools

- Text Cleaner: remove duplicate lines, reduce extra spaces, and remove empty lines; copy the result.
- Word Counter: live word, character, sentence, and paragraph counts.
- Percentage Calculator: what percentage, percentage of a number, increase/decrease, and discount modes.
- Random Team Generator: split names into randomly generated teams with balanced sizes; copy the results.
- Time Zone Converter: convert dates and times between IANA time zones with daylight-saving handling.

## Run locally

Open `index.html` in a browser, or serve the project root with any static file server. The tools work without a build step. Some browsers restrict clipboard access on `file://` URLs; if that happens, use a local static server or the deployed GitHub Pages site.

There is no required Node, Python, or package installation.

## Project structure

```text
/
├── index.html
├── privacy.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── DESIGN.md
├── assets/
│   ├── css/styles.css
│   ├── js/common.js
│   ├── js/tools/
│   │   ├── text-cleaner.js
│   │   ├── word-counter.js
│   │   ├── percentage-calculator.js
│   │   ├── random-team-generator.js
│   │   └── time-zone-converter.js
│   └── favicon.svg
└── tools/
    ├── text-cleaner/index.html
    ├── word-counter/index.html
    ├── percentage-calculator/index.html
    ├── random-team-generator/index.html
    └── time-zone-converter/index.html
```

## Privacy behavior

- Tool inputs are processed locally in the browser.
- No account, login, contact form, or server-side storage is used.
- No analytics or tracking script is included.
- Advertising is disabled. Empty reserved ad slots are not visible and make no ad requests.
- The theme preference may be stored in `localStorage`; text inputs are not saved by HandyKit.
- The hosting provider may process standard technical request data such as IP addresses. Review the host's privacy policy for that processing.

Read [privacy.html](privacy.html) for the full page.

## GitHub Pages deployment

1. Create a GitHub repository for the project.
2. Upload the project files so the repository root contains `index.html`, `privacy.html`, `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`, `assets/`, `tools/`, and `tests.html`. Do not upload a parent folder as an extra nested level.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose the branch, usually `main`, and the folder `/ (root)`. Save.
6. Wait for the Pages deployment to finish, then open the supplied GitHub Pages URL.
7. Production URLs are already configured as `https://thansagak-pixel.github.io/handykit/`. If you change your GitHub username or use a custom domain, update this URL in:
   - `index.html` (canonical and Open Graph URL)
   - `privacy.html` (canonical and Open Graph URL)
   - each file in `tools/*/index.html` (canonical and Open Graph URL)
   - `sitemap.xml` (all `<loc>` entries)
   - `robots.txt` (Sitemap line)
8. If you use a GitHub Pages project site, the site is served under `/repository-name/`. The project already uses relative asset and page links, so keep them relative and do not change them to absolute root paths. If you use a user or organization site, the same relative links still work from the root.
9. If you use a custom domain, update the same URLs and configure DNS according to GitHub's documentation.

This project includes `.nojekyll` so GitHub Pages serves the files without Jekyll processing. No GitHub token is configured in the current environment, so no repository was created, committed, or published as part of this work. Publishing requires your explicit approval and GitHub access.

## Testing notes

`tests.html` contains the manual QA checklist for all five tools and shared site behavior.

Verified in the in-app browser at a 360px-wide viewport:

- Homepage search filters tools, shows a no-results state, and restores all tools.
- Light/dark theme toggle updates the theme and persists the choice.
- Text Cleaner removes duplicates, collapses extra spaces, and removes blank lines; copy failure falls back to selecting the result.
- Word Counter updates word, character, sentence, and paragraph counts and clears correctly.
- Percentage Calculator checks all four modes, including the zero-whole error and reset behavior.
- Random Team Generator produces balanced team sizes and handles an invalid team count and clear.
- Time Zone Converter handles a normal conversion, a nonexistent spring-forward time, and an ambiguous fall-back time (first occurrence).
- Each page has one h1, no duplicate IDs, all form controls have labels, all buttons have accessible names, and no horizontal overflow at 360px.
- Checked color contrast for text, muted text, accent text, danger, and success on both themes; all checked pairs exceeded 5.7:1.

The in-app browser blocked direct clipboard writes in this environment. The copy buttons therefore use the built-in selection fallback: the result is selected and the status explains that the user can use the browser's Copy command. The clipboard logic itself includes the async Clipboard API and a synchronous fallback.

This was a browser smoke test, not a full cross-browser or automated regression suite. Tested only in the in-app browser environment; external Safari/Firefox/Edge behavior was not available here.

## Advertising preparation

Advertising is disabled. Tool pages include one hidden reserved slot:

```html
<div class="ad-slot" data-ad-slot="tool-name-bottom" aria-hidden="true"></div>
```

The slot is hidden by default through CSS. To enable an approved provider later, add the provider script and toggle the slot's `is-enabled` class or remove its hidden state. Do not add fake advertisements or ad scripts without approval. Keep the privacy policy updated if analytics or advertising is added.

- Design tokens and rationale are in [DESIGN.md](DESIGN.md).
- Shared styles are in `assets/css/styles.css`.
- Shared behavior, including theme handling and clipboard fallback, is in `assets/js/common.js`.
- Each tool has its own script under `assets/js/tools/`.
- Add a new tool by creating `tools/tool-name/index.html`, a matching script, a card on `index.html`, and a sitemap entry.
