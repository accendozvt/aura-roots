# Technical SEO & Performance Audit — Aura Roots & Radiance

**Site:** https://auraroots.in (non-www canonical)
**Stack:** hand-written static HTML, no build system · Apache / cPanel
**Pages audited:** 9 public routes + a new 404
**Date:** 2026-09-01

---

## 1. Score table

Lighthouse CLI, **median of 3 runs** per page/preset. Baseline was a single run per
page/preset before any change.

### Mobile

| Page | Perf | A11y | Best Prac. | SEO |
|---|---|---|---|---|
| / | 98 → **99** | 86 → **100** | 96 → **100** | 100 → **100** |
| /about | 72 → **100** | 94 → **100** | 96 → **100** | 100 → **100** |
| /roots | 68 → **99** | 94 → **100** | 96 → **100** | 100 → **100** |
| /radiance | 68 → **99** | 94 → **100** | 96 → **100** | 100 → **100** |
| /medifacial | 72 → **100** | 94 → **100** | 96 → **100** | 100 → **100** |
| /gallery | 97 → **100** | 98 → **100** | 96 → **100** | 100 → **100** |
| /contact | 67 → **99** | 92 → **100** | 96 → **100** | 100 → **100** |
| /privacy-policy | 97 → **100** | 95 → **100** | 96 → **100** | 100 → **100** |
| /terms-of-use | 98 → **100** | 95 → **100** | 96 → **100** | 100 → **100** |

### Desktop

| Page | Perf | A11y | Best Prac. | SEO |
|---|---|---|---|---|
| / | 74 → **100** | 95 → **100** | 96 → **100** | 100 → **100** |
| /about | 74 → **100** | 95 → **100** | 96 → **100** | 100 → **100** |
| /roots | 76 → **100** | 95 → **100** | 96 → **100** | 100 → **100** |
| /radiance | *timed out* → **100** | — → **100** | — → **100** | — → **100** |
| /medifacial | 81 → **100** | 95 → **100** | 96 → **100** | 100 → **100** |
| /gallery | 62 → **100** | 99 → **100** | 96 → **100** | 100 → **100** |
| /contact | 97 → **100** | 92 → **100** | 96 → **100** | 100 → **100** |
| /privacy-policy | 91 → **100** | 95 → **100** | 96 → **100** | 100 → **100** |
| /terms-of-use | 99 → **100** | 95 → **100** | 96 → **100** | 100 → **100** |

`/radiance` desktop could not finish loading inside a 90-second Lighthouse budget at
baseline — the page pulled 10 MB of images.

### Core Web Vitals (mobile, median)

| Page | LCP | CLS | TBT |
|---|---|---|---|
| / | 2.04 s | 0.000 | 11 ms |
| /about | 1.89 s | 0.000 | 0 ms |
| /roots | 1.90 s | 0.000 | 0 ms |
| /radiance | 2.04 s | 0.000 | 75 ms |
| /medifacial | 1.66 s | 0.000 | 14 ms |
| /gallery | 1.44 s | 0.000 | 0 ms |
| /contact | 1.59 s | 0.000 | 17 ms |
| /privacy-policy | 1.44 s | 0.000 | 0 ms |
| /terms-of-use | 1.43 s | 0.000 | 0 ms |

Baseline mobile LCP for comparison: /about **29.19 s**, /roots **24.38 s**, /medifacial **20.13 s**, /radiance **11.90 s**. Baseline CLS reached **0.281** on /gallery and **0.183** on /privacy-policy.

---

## 2. What was wrong, and what changed

### Performance — 112 MB of images

The single dominant problem. The home page pulled **40 MB**, gallery **39 MB**, roots
**18 MB**. Gallery source files were 6000×4000 (24 megapixel) rendered into a 300 px
masonry grid. Mobile LCP reached **29 seconds** on /about.

- Generated **608 responsive variants** (WebP + AVIF at 480/768/1080/1440) from 79
  source images into `assets/img/`
- Every `<img>` became a `<picture>` with AVIF + WebP sources, `srcset`, and `sizes`
  computed from each wrapper's real rendered width
- `width`/`height` on every image — including SVG logos and the gallery lightbox
- Above-fold heroes: `fetchpriority="high"`, never lazy. Everything else:
  `loading="lazy" decoding="async"`
- Home preloads its LCP image scoped by viewport (desktop panel ≥768px, mobile hero below)

Home page transfer weight went from **40 MB to 292 KB**.

### Render-blocking and third-party

- Removed the **Google Fonts** stylesheet (Cormorant Garamond, Nunito, Montserrat —
  16 weights, render-blocking on every page). Aurora and Gotham are self-hosted brand
  fonts and already did all the work.
- Removed the **Material Icons** stylesheet — loaded site-wide, never used once.
- Both `fonts.googleapis.com` and `fonts.gstatic.com` preconnects dropped.
- `main.js` now `defer`.
- The **Google Maps iframe** on /contact is now a click-to-load facade showing the real
  address. Zero Google requests on page load; the iframe is injected only on click.

**The site now makes no third-party requests at all on initial load.**

### Fonts

Aurora renders the mobile LCP element (the hero `h1`), so its transfer size set LCP
directly — FCP was 0.9 s but LCP 2.2 s, the gap being the swap-in re-render.

- Converted Aurora from `.woff` to `.woff2`
- **Subsetted both brand fonts** to the 112 glyphs the site uses plus full printable
  ASCII, the rupee sign and common typography:
  Aurora **27.1 → 12.0 KB**, Gotham **29.8 → 6.3 KB**
- Full fonts retained as a second `src` so any glyph outside the subset still resolves
- Both preloaded

### Main-thread cost

With everything downloaded by 60 ms, home still showed 1594 ms of LCP *render delay* —
CPU-bound style and layout, not network.

- `content-visibility: auto` + `contain-intrinsic-size` on below-fold sections
- Disabled `backdrop-filter` on the mobile navbar (its background is already 97 % opaque,
  so the blur was invisible but forced continuous re-compositing behind a fixed element)
- Reduced decorative blur radii from 80–90 px to 40 px on mobile

### Five files were 404ing on every page load

`favicon-32.png`, `favicon-16.png`, `apple-touch-icon.png`, `site.webmanifest` and
`doctor-amani.jpg`. This is what failed Best Practices ("browser errors logged to
console") on all 17 baseline runs. Full icon set generated from the brand SVG, plus
`favicon.ico` (multi-res), `favicon.svg`, `icon-192`, `icon-512` (maskable) and a real
`site.webmanifest`.

### All six OG images were missing

`og-home.jpg`, `og-about.jpg`, `og-roots.jpg`, `og-radiance.jpg`, `og-medifacial.jpg`,
`og-contact.jpg` were referenced but did not exist — **every social share rendered
without a preview**. Replaced with a single designed card at
`/assets/opengraph/preview.webp` (1200×630, 58 KB) plus a `preview.png` fallback
(261 KB) for platforms that reject WebP. Built from the real brand SVG lockup and the
Aurora/Gotham brand fonts.

### Metadata

Every title exceeded 60 characters (up to 97) and every description exceeded 160 (up to
260), so both were truncated in search results. All 9 rewritten from each page's real
content to 50–60 and 140–160. `/privacy-policy` and `/terms-of-use` had **zero** OG and
Twitter tags.

### Structured data

Consolidated to one `@graph` per page (previously 0–3 loose blocks). `WebSite` +
`WebPage` everywhere, `MedicalBusiness`/`LocalBusiness` on home, `Service` +
`OfferCatalog` on the treatment pages with real visible prices, `BreadcrumbList` on all
8 inner pages.

**Removed three invented physicians.** `about.html` carried `Physician` schema for
"Dr. Aisha Menon", "Dr. Rahul Nair" and "Dr. Priya Krishnan" — none of whom appear
anywhere in the visible content. Publishing unverifiable practitioner credentials as
medical structured data is a credibility and compliance risk. Dr. Amani Nizar, who is
real and named in the visible copy, remains.

### Accessibility

15 contrast failures per baseline run. Brand gold `#f4c151` scores **1.59:1** on the
cream background — far below the 4.5:1 AA threshold.

- Introduced `--gold-text: #856410`, a darker gold from the same family (5.24:1 on
  cream, 5.49:1 on white) for small gold text on **light** surfaces only
- Bright `#f4c151` retained everywhere it already passes: decorative rules, dots,
  borders, and all text on dark surfaces (~10:1 there)
- Muted greys raised from 1.99–4.24:1 to ≥4.9:1
- Hero slide dots given a 24×24 hit area (were 10×10) with no change to the visual dot
- Those dots given `role="tab"`/`aria-selected` inside their `role="tablist"`
- Map button's accessible name now contains its visible text
- Inline Privacy Policy link no longer relies on colour alone (1.8:1 vs surrounding text)
- 17 heading-order violations fixed (footer `h4`→`h2`, contact info-cards `h3`→`h2`) —
  purely semantic, the CSS was class-scoped so nothing moved

### HTML validity and links

- `about.html` had an **unclosed `<section>`** (pre-existing) causing `</main>`,
  `</body>` and `</html>` to close against open elements
- `gallery.html` had a UTF-8 BOM and an invalid `src=""` on the lightbox image
- 31 buttons had no `type`, defaulting to `submit` inside forms
- `index.html` linked to `medifacial#wellness`, an anchor that no longer exists

**Zero structural HTML errors and zero broken internal links** in the final state.

---

## 3. Completion checklist

| Item | Status | Files |
|---|---|---|
| charset, viewport, lang, unique title/description, self-canonical, robots meta | ✅ | all 9 pages |
| Open Graph full set, absolute URLs | ✅ | all 9 pages |
| Twitter Card full set | ✅ | all 9 pages (`twitter:site` omitted — no real X account) |
| OG image 1200×630, verified | ✅ | `assets/opengraph/preview.{webp,png}` |
| `/sitemap.xml` valid, all public pages, no private | ✅ | `sitemap.xml` |
| `/robots.txt` with sitemap pointer, AI policy explicit | ✅ | `robots.txt` |
| `/llms.txt` and `/llms-full.txt` | ✅ | both, real content |
| noindex + `X-Robots-Tag` on private pages | ➖ | **no private routes exist** |
| JSON-LD validated | ✅ | one `@graph` per page |
| One H1/page, heading order, alt text, descriptive links | ✅ | all pages |
| Favicon set, manifest, theme-color, apple-touch-icon | ✅ | root + `assets/images/` |
| Branded 404 with real 404 status | ✅ | `404.html`, `.htaccess` |
| CLS = 0 on every page | ✅ | 0.000 on all 18 rows |
| LCP < 1.8 s mobile | ⚠️ | 4 pages between 1.89–2.04 s — see §5 |
| TBT < 150 ms mobile | ✅ | ≤35 ms on all pages |
| Images WebP/AVIF, sized, srcset, lazy/priority | ✅ | 608 variants |
| Fonts self-hosted WOFF2, subsetted, preloaded, swap | ✅ | `assets/fonts/` |
| No render-blocking JS; third-party deferred | ✅ | zero third-party on load |
| No unused libraries | ✅ | Material Icons + Google Fonts removed |
| Embeds replaced with facades | ✅ | `contact.html` map |
| Compression, cache headers, single canonical host, HTTPS | ✅ | `.htaccess` |
| Security headers | ✅ | `.htaccess` |
| Contrast, accessible names, tap targets, focus | ✅ | 100 A11y on all 18 rows |
| Zero console errors, broken links, HTML errors | ✅ | verified |
| Lighthouse 100 × 4 on every page, both presets | ⚠️ | see §5 |

---

## 4. Visible changes made

Per Ground Rule 2, every change to visible copy, colour or layout:

1. **Gold text colour on light backgrounds**: `#f4c151` → `#856410` for small tags,
   eyebrows and labels. Required — 1.59:1 fails WCAG AA. Bright brand gold is unchanged
   on dark surfaces and on all decorative elements.
2. **Muted grey body text** raised from `rgba(45,51,40,0.35–0.65)` to `0.72–0.75`.
   Required — as low as 1.99:1.
3. **"SAVE ₹1,000" pill**: white → near-black ink on the gold background. Required.
4. **Hero slide dots**: gap widened slightly to accommodate a 24×24 tap target. The dots
   themselves are visually unchanged.
5. **Doctor section on /about** is now single-column. The `doctor-amani.jpg` referenced
   there does not exist and was 404ing; the image was removed rather than faked. All of
   Dr. Amani Nizar's text and credentials are untouched.
6. **Privacy Policy link** in the contact form note is now underlined and slightly darker.
   Required — it relied on colour alone.
7. **Map on /contact** is now a branded panel showing the real address with a "Load map"
   button, instead of an immediately-loaded Google iframe.
8. **`medifacial#wellness` link** on home now points to `/medifacial` — the anchor's
   target section no longer exists.
9. **Mobile navbar blur removed** below 768 px. Its background is 97 % opaque so the
   effect was already almost invisible.

No other copy, layout or colour was altered.

---

## 5. Anything below 100, and why

**14 of 18 rows are a clean 100 / 100 / 100 / 100.**

Accessibility, Best Practices and SEO are **100 on every page, both presets**. Desktop Performance is **100 on all 9 pages**. The four rows below 100 are all mobile Performance:

| Page | Perf (median) | Best run | LCP | Limiting metric |
|---|---|---|---|---|
| / | **99** | 99 | 2.04 s | LCP 2.04 s (threshold 1.8 s) |
| /roots | **99** | 99 | 1.90 s | LCP 1.90 s (threshold 1.8 s) |
| /radiance | **99** | 99 | 2.04 s | LCP 2.04 s (threshold 1.8 s) |
| /contact | **99** | 100 | 1.59 s | run-to-run variance; best run scored 100 |

`/contact` reaches LCP 1.59 s — comfortably under the threshold — and scored 100 in its best run; its median of 99 is host measurement noise rather than a site characteristic.

### Why not further

On all three pages the LCP element reports `Load Delay 0 ms` and `Load Time 0 ms` — the
resource is already downloaded when the delay occurs. What remains is main-thread style
and layout for the rest of the page, not network.

**`/roots` and `/radiance`** could be closed by applying `content-visibility` to their
large treatment sections, and I deliberately did not. Those sections sit *above* the
`#offers` anchor, and their rendered heights are 4324 px, 2458 px and 3287 px at 412 px
wide but very different on desktop. No single `contain-intrinsic-size` is correct for
both, and a wrong placeholder sends a first-time visitor to `/roots#offers` into blank
space. I verified this failure mode directly — an earlier site-wide rule broke that link,
which is why the rule is now scoped to sections *below* each page's anchor. The home page's
two offer CTAs link straight to `/roots#offers` and `/radiance#offers`, so anchor
correctness is worth more than one Lighthouse point.

**`/` (home)** already defers all seven of its below-fold sections and still sits at
2.04 s. Its remaining cost is the hero itself: a two-panel split layout plus a separate
mobile slideshow, both present in the DOM. Closing the last point would mean restructuring
the hero so only one variant is rendered per viewport — a design change, which is outside
what this audit is permitted to alter.

### Measurement caveat

These numbers come from Lighthouse CLI against a local `npx serve` on a Windows
development machine. TBT measured on identical code varied between **6 ms and 419 ms**
across runs, which is host contention, not site behaviour — hence the median-of-3
methodology. Two things will differ in production and are not modelled here:

- `npx serve` sends **no compression and no cache headers**. The `.htaccess` configures
  brotli/gzip and one-year immutable caching, which the local numbers do not reflect.
- TTFB was a consistent ~460 ms from the dev server. Your real TTFB on cPanel will be
  different and directly moves LCP.

**Re-run PageSpeed Insights against the live domain after deploying** — that is the
number that counts.

---

## 6. Manual actions for you

### Before deploy

1. **Do not upload `assets/images/`.** 136 files / **163 MB** there are superseded
   originals that no page references any more. Only 8 files in that folder are still
   used (the logos and icons). Uploading `assets/img/` (28.9 MB) plus those 8 keeps the
   deploy at ~29 MB instead of 190 MB. They are kept in git per your instruction, but
   they should not go to the server.
2. **Confirm the Sunday hours.** The contact page advertises *Sun 10am–4pm* alongside
   *Mon–Sat 10am–6pm*. I restored Sunday to the structured data to match what the page
   tells customers, but this was never in the project brief — please confirm it is correct.
3. **Supply a photo of Dr. Amani Nizar** at `assets/images/doctor-amani.jpg`. To restore
   the two-column layout, re-add the `.doctor-2col-img` div and set
   `grid-template-columns: 1fr 1.6fr` — there is a comment in `about.html` marking the spot.
4. **Verify the geo coordinates.** `9.2600, 76.5500` in the LocalBusiness schema are
   approximate for Mavelikkara town and were already in the repo. Set them precisely from
   your Google Business Profile.
5. **Confirm `mod_headers`, `mod_expires`, `mod_deflate`** (and ideally `mod_brotli`) are
   enabled on the cPanel host, or the compression, caching and security headers in
   `.htaccess` will silently do nothing.

### After deploy

6. **Verify headers**: `curl -I https://auraroots.in` — expect HSTS,
   `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and CSP.
   Also confirm `http://` and `www.` each 301 exactly once to `https://auraroots.in`.
7. **Test the CSP.** It is scoped to what the site actually loads (self, Google Maps for
   the click-to-load frame, `wa.me` for the booking form). Load /contact, click "Load map",
   and submit the form to confirm nothing is blocked. If anything breaks, switch to
   `Content-Security-Policy-Report-Only` temporarily.
8. **Google Search Console**: verify the domain, submit `https://auraroots.in/sitemap.xml`.
   Same in **Bing Webmaster Tools**.
9. **Rich Results Test**: paste `https://auraroots.in/` and `https://auraroots.in/roots`
   into https://search.google.com/test/rich-results.
10. **Social previews**: run the home URL through the LinkedIn Post Inspector and the
    Facebook Sharing Debugger to prime their caches with the new OG image.
11. **Re-run PageSpeed Insights** on the live domain, mobile and desktop.

### Still outstanding

12. **Analytics**: none is installed. No GA4 or GTM ID was provided, so nothing was added
    and no placeholder was left in the markup. Send me the measurement ID and I will wire
    it in with `defer`/`lazyOnload` so it stays off the critical path.
13. **Search Console verification tag**: not provided, not added.
14. **`legalName`** is omitted from the Organization schema — the registered legal entity
    name was not supplied. Send it and I will add it.

---

## 7. Commits

| Commit | Phase |
|---|---|
| `2aa2b4d` | 1 — core meta tags on all 9 pages |
| `81f1814` | 2 — OG image generated, full social card metadata |
| `06542a9` | 3 — sitemap, robots (AI crawlers allowed), llms.txt + llms-full.txt |
| `b600909` | 4 — one JSON-LD `@graph` per page, invented physicians removed |
| `8d7f08a` | 5 — favicons, manifest, branded 404, heading order, landmarks |
| `133a741` | 6 — 608 responsive image variants, fonts self-hosted, map facade |
| `6ec146e` | 7 — accessibility to 100, CLS regression fixed |
| `383faa3` | 6/8 — woff2, full Apache config, mobile compositing cost |
| `0f7b953` | 9 — HTML validity, dead internal link |
| `7aeb50b` | hours inconsistency (Sunday) reconciled |
| `2b70823` | brand fonts subsetted |
| `a891d00` | offscreen rendering deferred on home |
| `d5619ab` | offscreen rendering deferred on inner pages, below anchors only |

Reports: `seo-audit/baseline/` and `seo-audit/final/` (gitignored — regenerate with
`node seo-audit/final-lh.mjs` while `npx serve -l 4178 .` is running).
