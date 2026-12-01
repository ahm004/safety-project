# UNXT Industrial Solutions website (React)

**New to this project? Read [HANDOFF.md](HANDOFF.md) first.** It covers launch steps, content that needs sign-off, and what is not built yet.

React 18 + Vite + React Router with clean addresses (/about, /product/u3pro). Fonts: Big Shoulders Display and Figtree, self-hosted in `public/assets/fonts/`.

## Run
```
npm install
npm run dev        # development at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```
Upload the contents of `dist/` to any web host.

## Where things are
- `src/data/products.js`  all 45 products: specs (from the catalogue) and the where-used / how-to-use text
- `src/data/site.js`      categories, hero slides, colour guide, company address and email
- `src/pages/`            Home, About, Products, Category, ProductDetail, Solutions, SolutionDetail, Awareness, Catalogues, Contact
- `src/components/`       Header, Footer, Hero slider, product and solution cards, glove explorer, enquiry form
- `public/assets/`        logos, product images, catalogue PDFs
- `src/styles.css`        all styling

## Notes
- The "where it is used" and "how to use it" text was written for this site, not taken from the catalogues. Have the client's safety team review it.
- With `VITE_API_URL` set the site uses the UNXT API (live catalogue, enquiry form, blog, news, terms). Without it, the enquiry form opens the visitor's email app (mailto) and the bundled data is used.

## Build and deploy

```
SITE_URL=https://www.your-domain.com npm run build     # writes dist/ with sitemap.xml and robots.txt
```
Upload everything inside `dist/`. Without `SITE_URL` the sitemap is skipped (it needs the real address).

Clean addresses need the host to send every address to `index.html`. The build already includes the setting for each common host:

| Host | File that does it |
| --- | --- |
| Netlify, Cloudflare Pages | `_redirects` (in dist) |
| Apache, cPanel shared hosting | `.htaccess` (in dist) |
| Vercel | `vercel.json` (project root) |
| nginx | add `location / { try_files $uri $uri/ /index.html; }` to the site config |

**Windows note:** in Git Bash put `MSYS_NO_PATHCONV=1` in front of a value that starts with `/`, or set it in PowerShell with `$env:VITE_BASE="/unxt/"; npm run build`. Otherwise Windows rewrites `/unxt/` into a file path.

**Sub-folder** (yourdomain.com/unxt/): build with `VITE_BASE=/unxt/ SITE_URL=https://yourdomain.com npm run build`, and edit `RewriteBase` and the last rule in `.htaccess` to `/unxt/`.

A made-up address shows the "Page not found" screen (marked noindex). Most hosts still send status 200 for it, which is normal for this kind of site.

The catalogue PDFs in `public/assets/catalogues/` are smaller web copies (about 4 MB and 3 MB) made from the originals. Keep the originals elsewhere.
