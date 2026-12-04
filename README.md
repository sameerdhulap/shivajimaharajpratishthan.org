# shivajipratishthan.org

Official website for **श्री. छत्रपती शिवाजी महाराज प्रतिष्ठान**, धुळपवाडी - ओमळी, ता. चिपळूण, जि. रत्नागिरी.

🌐 Live: https://shivajipratishthan.org

## What it is

A full-screen digital letterhead for the sanstha — logo, title, location banner, date field, and contact footer — served as a static page via GitHub Pages. Open it in a browser and use the **Print / Save PDF** button to print on the letterhead or export a PDF (A4 portrait).

## Project structure

- `index.html` — the letterhead page (self-contained HTML + CSS, Devanagari web fonts)
- `assets/` — logos (`emblem.jpg` — Shivaji Maharaj medallion, `logo.jpg` — hands emblem)
- `_config.yml` — Jekyll config (`jekyll-theme-cayman`) that styles any future Markdown pages
- `CNAME` — custom domain (`shivajipratishthan.org`)

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Deployment

Hosted on **GitHub Pages** from the `main` branch (root folder). Pushing to `main` rebuilds and redeploys the site automatically. The custom domain uses an auto-renewing Let's Encrypt certificate with HTTPS enforced.
