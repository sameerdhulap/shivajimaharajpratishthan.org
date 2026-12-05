# shivajipratishthan.org

Official website for **श्री. छत्रपती शिवाजी महाराज प्रतिष्ठान**, धुळपवाडी - ओमळी, ता. चिपळूण, जि. रत्नागिरी.

🌐 Live: https://shivajipratishthan.org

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
  CNAME                 Custom domain (shivajipratishthan.org)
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

## Adding pages later

Add a component under `src/`, render it from `App.jsx` (or introduce a router
such as `react-router-dom`), and reuse `<Header/>` / `<Footer/>` to keep the
look consistent. Put any new images in `public/assets/`.
