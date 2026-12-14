# samuelpowellweb.com

Personal portfolio for Samuel Powell, built with [Astro](https://astro.build) and hosted on GitHub Pages. Rebuilt from the original Webflow home page.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

- `src/pages/index.astro` – the home page
- `src/data/content.ts` – all the copy: featured work, stack, education, work history, testimonials, FAQ, archive
- `src/data/images.ts` – every image URL in one place
- `src/styles/site.css` – the site styles (ported from Webflow), `src/styles/base.css` – reset and nav basics
- `public/` – static files served as-is

## Deploying

Every push to `main` builds and deploys through `.github/workflows/deploy.yml`.

One-time setup in the GitHub repo:

1. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
2. To use the custom domain, enter `www.samuelpowellweb.com` under **Settings → Pages → Custom domain**, then point DNS at GitHub Pages: a `CNAME` record for `www` to `spowell0162.github.io`, and `A` records for the apex (`samuelpowellweb.com`) to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Tick **Enforce HTTPS** once the certificate is issued.

The workflow reads the site URL and base path from the Pages settings, so the site works both at `spowell0162.github.io/samuelpowellweb` and on the custom domain without code changes.
