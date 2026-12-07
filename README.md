# shivajimaharajpratishthan.org

Official website for **श्री. छत्रपती शिवाजी महाराज प्रतिष्ठान**, धुळपवाडी - ओमळी, ता. चिपळूण, जि. रत्नागिरी.

🌐 Live: https://shivajimaharajpratishthan.org

Built with **React + Vite** and deployed to **GitHub Pages** automatically via GitHub Actions.

## Project structure

```
index.html              Vite entry (GA4 tag, fonts, #root mount)
src/
  main.jsx              React entry — mounts <App/>
  App.jsx               Print toolbar + <Home/>
  styles.css            All letterhead styles
  components/
    Header.jsx          Emblem, org name, location banner, gold rule
    Footer.jsx          Contact line (address, phone, email, website)
  pages/
    Home.jsx            The letterhead sheet: Header + date + body + Footer
public/
  CNAME                 Custom domain (shivajimaharajpratishthan.org)
  assets/               Logos (emblem.jpg, logo.jpg)
.github/workflows/
  deploy.yml            Build + deploy to GitHub Pages
```

Files in `public/` are copied verbatim into the build, so `CNAME` and the
logos keep their paths (`/assets/...`) on the live site.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default http://localhost:5173).

To preview a production build locally:

```bash
npm run build
npm run preview
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes `dist/` to GitHub Pages. The custom domain uses an
auto-renewing Let's Encrypt certificate with HTTPS enforced.

### DNS setup (custom domain)

The domain is registered at **NameCheap**. To point it at GitHub Pages, open
**Domain → Advanced DNS**, remove the default parking records (the
`CNAME @ → parkingpage` and any default `www`), then add:

| Type  | Host | Value                   |
| ----- | ---- | ----------------------- |
| A     | `@`  | `185.199.108.153`       |
| A     | `@`  | `185.199.109.153`       |
| A     | `@`  | `185.199.110.153`       |
| A     | `@`  | `185.199.111.153`       |
| CNAME | `www`| `sameerdhulap.github.io.`|

Optional IPv6 (four `AAAA @` records): `2606:50c0:8000::153`,
`2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

The custom domain is already set in **Settings → Pages** (it also lives in
`public/CNAME`). Once DNS propagates, GitHub provisions the TLS certificate;
then tick **Enforce HTTPS**.

## Donor ticker

The scrolling "देणगीदार" banner at the top of the home page is driven by the
GitHub repository variable **`DONORS`** — no code change is needed to update it.

Edit it under **Settings → Secrets and variables → Actions → Variables**, one
donor per line as `Name | Amount` (the amount is optional). The amount is shown
exactly as written, so include the `₹` symbol if you want it:

```
श्री. समीर सीताराम धुलप | ₹ २००००
श्री. प्रतिक शि. वाघरे | ₹ ५०००
```

The deploy workflow passes `DONORS` to the build as `VITE_DONORS`, which Vite
inlines into the banner. Any push to `main` (or a manual re-run of the deploy
workflow) picks up the latest value.

- **Clear the variable to hide the banner** — an empty `DONORS` removes the
  ticker from the page entirely.
- If the variable has never been set, a built-in fallback list in
  `src/components/DonorBanner.jsx` is shown instead.

## Adding pages later

Add a component under `src/`, render it from `App.jsx` (or introduce a router
such as `react-router-dom`), and reuse `<Header/>` / `<Footer/>` to keep the
look consistent. Put any new images in `public/assets/`.
