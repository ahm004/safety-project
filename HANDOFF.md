# UNXT website: handoff note

This is the public website for **UNXT Industrial Solutions LLP**, an industrial safety products company that partners with **Concord Helmets and Safety Products**. It is a single-page React app. It can run on its bundled data alone, or read live products, enquiries, blog, news and terms from the UNXT API (`backend/`) when built with `VITE_API_URL` (see `.env.example`). This note tells the next team what exists, how to run and launch it, what is still open, and what needs a decision.

Last updated: 30 November 2026.

---

## 1. At a glance

| | |
| --- | --- |
| What it is | Marketing and catalogue website with 78 addresses (home, 45 products, 14 categories, 9 solution areas, about, Concord helmets, FAQs, privacy, catalogues, contact) |
| Stack | React 18, Vite 5, React Router 6. Plain CSS in one file. No UI library, no state library, no backend |
| Node | Built and tested on Node 22.14 / npm 10.9. Vite 5 needs Node 18 or newer |
| Status | Front end complete and production-built. **Admin panel and server-side enquiry handling are not built** |
| Tested in | Microsoft Edge (Chromium) only. See section 8 |

## 2. Run it

```
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in dist/
npm run preview    # serve dist/ locally to check it
```

## 3. Launch it

```
SITE_URL=https://www.your-real-domain npm run build
```
Then upload **everything inside `dist/`** to the web host.

- `SITE_URL` is the real public address. It is used only to write `sitemap.xml` (a sitemap needs full addresses). Without it, no sitemap is written, which is fine for testing.
- The site uses **clean addresses** (`/about`, `/product/u3pro`). The host must therefore send every address that is not a real file to `index.html`, otherwise refreshing `/about` gives a 404. The build already includes the rule for each common host:

| Host | What to use |
| --- | --- |
| Netlify, Cloudflare Pages | `_redirects` (copied into `dist/` automatically) |
| Apache, cPanel shared hosting | `.htaccess` (copied into `dist/` automatically) |
| Vercel | `vercel.json` (project root) |
| nginx | add `location / { try_files $uri $uri/ /index.html; }` to the site config |

- **Sub-folder hosting** (for example `company.com/unxt/`): build with `VITE_BASE=/unxt/` and also change `RewriteBase` and the last rule in `.htaccess` to `/unxt/`. On Windows Git Bash, put `MSYS_NO_PATHCONV=1` in front, or use PowerShell (`$env:VITE_BASE="/unxt/"; npm run build`), otherwise Windows rewrites `/unxt/` into a file path.
- Unknown addresses show the "Page not found" screen, marked `noindex`. Most hosts still answer with status 200 for them. That is normal for a single-page app.
- All 78 addresses were opened directly on a server set up like the hosts above, both at the root and in a sub-folder, with no failures.

**Do not commit** `node_modules/` or `dist/`. The `.gitignore` already excludes them.

## 4. Where things are

```
src/
  main.jsx                 router set-up (clean addresses, honours VITE_BASE)
  App.jsx                  all routes
  styles.css               all styling, fonts, design tokens (:root variables)
  pages/                   one file per page
  components/              Header, Footer, Hero, HazardWalk (pinned scroll scene), Showroom,
                           HelmetShowcase, GloveExplorer, Helmet (diagram), Flow, Bits, Motion
  data/
    products.js            all 45 products, the 9 situations, the glove rating scale
    site.js                categories, company address and email, colour guide, helpers
    faqs.js                FAQ text
    concord.js             Concord helmets shown on the site
  lib/motion.js            scroll, reduced-motion and in-view helpers
public/assets/
  img/products/            product photos (webp)       img/hero/       cone cut-outs for the home hero
  img/helmets/             Concord helmet photos       img/catalogue/  page previews from the PDFs
  catalogues/              the two catalogue PDFs (web copies, about 4 MB and 3 MB)
  fonts/                   self-hosted fonts           unxt-*.png      logos
scripts/postbuild.mjs      writes robots.txt and sitemap.xml after the build
```

**Routes** (`src/App.jsx`): `/`, `/about`, `/products`, `/products/:category`, `/product/:id`, `/solutions`, `/solutions/:id`, `/awareness`, `/catalogues`, `/concord`, `/faqs`, `/privacy`, `/contact`, and a catch-all "not found".

## 5. How to change content today

Everything is in code until the admin panel exists.

- **Edit or add a product:** edit `src/data/products.js`. Fields: `id`, `sit` (situation id), `cat` (category name), `page` (catalogue page), `code`, `name`, `img`, `does`, `specs` (label and value pairs), `where` (list), `how` (numbered steps). Gloves also have `glove: true` and `meter` (abrasion, cut, tear, puncture levels). Put the photo in `public/assets/img/products/` and use its file name (without `.webp`) as `img`. Categories appear automatically from the `cat` values.
- **Concord helmets:** edit `src/data/concord.js` and add photos to `public/assets/img/helmets/`.
- **FAQs:** `src/data/faqs.js`. **Colour guide, categories, hero slides, address, email:** `src/data/site.js`.
- **Catalogue PDFs:** replace the files in `public/assets/catalogues/` and update the page lists in `src/pages/Catalogues.jsx` so the "page N" links stay right.
- **Colours and sizes:** the `:root` block at the top of `src/styles.css`.

## 6. Where the content came from, and what needs sign-off

| Content | Source | Needs checking? |
| --- | --- | --- |
| Product names, codes, specifications, glove ratings, about text, mission, address, contact details | The client's two catalogues (read from scanned pages) | Spot-check against the printed catalogue |
| Product photos | Cropped from the same scanned catalogues | Low resolution, with a yellow disc baked in. Replace with originals when available |
| **"Where it is used" and "How to use it" for every product** | **Written for this site, not from the catalogue** | **Yes, by the client's safety team** |
| FAQs, the helmet guide on `/concord`, "how we work with you" steps | Written for this site | Yes |
| Concord helmet names, specs, photos, and the company facts on `/concord` (established 2008, BIS licence list, based in Tiruchirappalli) | Concord's own website, https://www.concordsafetyproducts.in | Yes: confirm permission to use the photos, and that "Concord Helmet & Safety Products Private Limited" (their site) is the same company as "Concord Helmets and Safety Products Pvt. Ltd." (the catalogue) |
| **Privacy policy** | Written to match what the site actually does | **Yes: legal review.** Also confirm three statements: "we do not sell your details", the retention wording, and who handles data requests |
| FAQ answer on price, minimum order and delivery | Written ("we confirm these in your quote") | Yes |

Hero line "Reliable. Resilient. Redefining industrial safety." and the Jodi Rell quote come from the catalogue.

## 7. Not built, and decisions needed

1. **Admin panel and backend.** Planned: manage products, categories and situations, Concord helmets, catalogue PDFs, FAQs, site settings, and an **enquiries inbox** (status, notes, export). Notes for whoever builds it:
   - Today every component reads data synchronously from `src/data/*.js` (22 files import it). Moving to an API means adding a data provider with loading, empty and error states, not just swapping a file.
   - Some products are really families with sizes or variants (queue manager UX-QM01-03, corner guards, speed breakers A-E, cable protector 2 to 6 channels). The data model should allow variants.
   - Gloves need extra fields (the four rating levels), so fields must depend on category.
   - Product codes are inconsistent (`UX-...` and `UNXT TC750`). Agree one format first.
   - Photos: ask for large, square originals on a plain background. Resize and convert to webp on upload.
   - If catalogue PDFs become uploadable, compress them on upload (the originals were 28 MB and 24 MB).
   - Prices are not shown. Decide: quote only, or an optional price field.
2. **Enquiry form.** It currently opens the visitor's email program with the details filled in (`mailto:`). Nothing is sent or stored by the site. A real form needs an endpoint, spam protection, and an email notification. When it is added, update the privacy page.
3. **Phone and WhatsApp numbers, social links.** Not supplied, so not shown.
4. **Search engines.** The site is a single-page app, so crawlers must run JavaScript to see content. If search ranking matters, pre-render the 78 pages at build time. Also add per-page descriptions and share-preview (Open Graph) tags. Today only the page title changes per page.
5. **Analytics and cookies.** None are installed. The privacy page says so. Update it if that changes.
6. **Pages not built:** blog or news, careers, distributor enquiry, testimonials, terms. These need real content from the client.

## 8. What was tested, and what was not

Tested:
- All 78 addresses opened directly (root and sub-folder), with no missing images or errors.
- Every internal link, external link, `mailto:` link and PDF download. The "page N" links into the PDFs.
- 45 product pages each have one `h1` that matches the page title.
- Phone width (390 px): no sideways scroll on the main pages. Also 960 and 1440 px.
- With all outside network blocked, the site still renders correctly (no third-party requests; fonts are self-hosted).

Built in but not formally tested: visible keyboard focus, a "skip to content" link, and `prefers-reduced-motion` support that switches animation off.

**Not tested:** Firefox, Safari, real iPhones and Android phones, screen readers, a speed audit (Lighthouse), email deliverability, the real domain and host. Please test these before launch. All testing so far used Edge.

## 9. Things to know

- **Fonts** (Big Shoulders Display and Figtree) are self-hosted from `public/assets/fonts/`, so the site makes no requests to Google. Both are under the SIL Open Font License 1.1 (see `LICENSE.txt` in that folder).
- **Animation** is written in-house with CSS and small scroll and observer helpers, with no animation library. The signature pieces are the home hero cones, the pinned `HazardWalk` scene, the stage in the colour guide, and the page-wipe between routes. Timings live in `src/styles.css`.
- **Logos** were extracted from the client's PDF as images, not vector. Ask for the original vector files if sharper logos are needed.
- **Small cleanups worth doing:** `About.jsx` has its own copy of the `Flow` component that `components/Flow.jsx` already provides; `ScrollWords` in `Motion.jsx` and the hero image `cmp01.webp` are unused.
- The catalogue PDFs in `public/assets/catalogues/` are smaller web copies made from the originals. Keep the originals elsewhere.

## 10. First steps for the next team

1. `npm install`, `npm run dev`, and click through every page.
2. Decide the host, the real domain, and whether the site sits at the root or in a folder.
3. Get the client's sign-off on the items marked "Yes" in section 6.
4. Test in Firefox, Safari and on real phones.
5. Build with `SITE_URL=...`, upload `dist/`, set the rewrite rule for your host, and check a refresh on `/about`.
6. Decide the admin panel and enquiry approach (section 7).


## Update: backend and admin now exist
- The API (Express + SQLite) lives in `backend/`; the admin is a separate app. Build this site with `VITE_API_URL=https://your-api` to turn on the live catalogue, the enquiry form (stored in the admin inbox, emailed to the team), Blog, News and Terms pages. Without it the site uses `src/data/*.js` and the enquiry form opens the visitor's email app.
- **Media menu:** the navbar item "Media" holds Blog, News, Events and Catalogue. Blog, News and Events appear only when the site is built with `VITE_API_URL`. Events are managed in the admin (Content > Events: date, optional end date, place) and shown on `/events` as upcoming and past.
- If the API is slow or down, the site falls back to the bundled data after 2.5 seconds.
- The privacy page text switches to the server wording when `VITE_API_URL` is set. Have the company confirm it before launch.
- Product pages for products added later in the admin are not in `sitemap.xml` (it is built from the bundled data). Regenerate or extend `scripts/postbuild.mjs` to fetch the catalogue if search-engine coverage of new products matters.
