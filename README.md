# FONDO-TECHNOLOGIES-# FONDO Technologies Website

Static site: HTML, CSS and vanilla JavaScript. No framework, no build step.

## Divisions
- FONDO Automation: business process automation and intelligent workflows
- FONDO Labs: research, innovation, experimentation and technology development

## Brand
- Background: black `#000`
- Electric blue: `#1F6BFF` (glow `#4D8DFF`)
- Text: white, with muted grey `#8B93A3` for secondary copy
- Headings: Sora. Body: system font.

All brand values live in `css/base.css` under `:root`.

## Structure
```
index.html          Home (built)
about.html          About (to build)
automation.html     FONDO Automation (to build)
labs.html           FONDO Labs (to build)
products.html       Products (to build)
contact.html        Contact (to build)
css/base.css        tokens, reset, type, buttons
css/layout.css      header, mobile menu, footer
css/pages.css       page styles
js/main.js          mobile menu, footer year
assets/             logo-full.png, logo-mark.png
```

## Run locally
Open `index.html` in a browser. Keep the folder structure intact.

## Deploy (free)
1. Upload the whole `fondo` folder to a GitHub repository.
2. Connect the repo to Cloudflare Pages or Netlify. Build command: none. Output folder: `/`.
3. Add your custom domain in the host's settings.

## Editing
- Change colours or spacing: `css/base.css`.
- Change nav or footer: edit them in every HTML page (they are repeated on each page).
- Change copy: edit the HTML directly.

## Notes
- Contact form (later): Web3Forms or Formspree, no backend needed.
- To self-host the font: add Sora 600 WOFF2 to `assets/`, add `@font-face` in `base.css`, remove the Google Fonts lines from each page's `<head>`.
- `logo-full.png` is about 135 KB. Converting to WebP would shrink it.
