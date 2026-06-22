# Aura Roots &amp; Radiance — Website

Clean, static, SEO-optimized multi-page website for auraroots.in.

## 📁 File Structure

```
aura-website/
├── index.html              ← Homepage (split hero, philosophy, pillars)
├── about.html              ← About (origin, team, doctors, stats)
├── roots.html              ← Ayurveda treatments (full body, head/scalp, Kizhi)
├── radiance.html           ← Cosmetology (PRP, peels, laser, targeted)
├── medifacial.html         ← Medifacials + Ayurvedic facials + packages
├── contact.html            ← Booking form, map, contact info
├── privacy-policy.html     ← DPDP Act 2023 compliant
├── terms-of-use.html       ← Clinic + website terms
├── robots.txt              ← Crawl rules
├── sitemap.xml             ← All pages with images
├── llms.txt                ← AI crawler guidance
├── .htaccess               ← HTTPS, pretty URLs, caching, security
└── assets/
    ├── css/main.css        ← Shared styles
    ├── js/main.js          ← Nav scroll, drawer, animations
    ├── js/include.js       ← Auto-injects header + footer
    └── images/             ← (you upload here — see list below)
```

## 🖼 Images You Need to Upload

Place all images in `assets/images/` with these **exact filenames**:

### Logo &amp; Favicon (6)
- `logo-full.png` — full-color logo with wordmark (180×96 used in header)
- `logo-mark.png` — icon/monogram only (48×48 used in small header + drawer)
- `logo-mark-light.png` — light/white version for the dark footer (150×80)
- `favicon-32.png` — 32×32 favicon
- `favicon-16.png` — 16×16 favicon
- `apple-touch-icon.png` — 180×180 for iOS home screen
- `site.webmanifest` — optional, for PWA metadata

### Open Graph / Social Sharing (6) — 1200×630px each
- `og-home.jpg`
- `og-about.jpg`
- `og-roots.jpg`
- `og-radiance.jpg`
- `og-medifacial.jpg`
- `og-contact.jpg`

### Homepage (17)
**Hero (5):**
- `hero-roots.png` — left desktop panel, Ayurveda themed (tall, ~960×1080)
- `hero-radiance.png` — right desktop panel, aesthetics themed (~960×1080)
- `hero-mob-1.png` — mobile slide 1 cutout (intro, transparent PNG)
- `hero-mob-2.png` — mobile slide 2 cutout (cosmetology)
- `hero-mob-3.png` — mobile slide 3 cutout (ayurveda)

**Philosophy section (1):**
- `philosophy.png` — portrait photo (3:4 aspect, ~440×585)

**Offerings cards (4) — portrait, 2:3 aspect, fitted inside a circle:**
- `offering-roots.png` — Ayurveda oils/herbs
- `offering-radiance.png` — skin treatment
- `offering-medifacial.png` — medi facial
- `offering-wellness.png` — wellness stones

**Signature Treatments / Bento (6):**
- `signature-panchakarma.png` — large card (tall)
- `signature-fire-ice.png` — small card
- `signature-laser.png` — small card
- `signature-shirodhara.png` — medium card
- `signature-gold-facial.png` — medium card (has "Gold Standard" badge)
- `signature-bridal.png` — medium card

**Wellness banner (1):**
- `wellness-banner.png` — wide background image (~1400×600)

**Location (1):**
- `location-map.jpg` — background for the custom map tile (~700×450)

### About Page (5)
- `about-origin.png` — origin story image (420×560, portrait)
- `about-room.png` — treatment room image (optional decorative, 340×510)
- `doctor-aisha.jpg` — Dr. Aisha Menon headshot (220×330, portrait)
- `doctor-rahul.jpg` — Dr. Rahul Nair headshot (220×330, portrait)
- `doctor-priya.jpg` — Dr. Priya Krishnan headshot (220×330, portrait)

### Roots / Ayurveda Page (9)
- `roots-hero.png` — hero image (380×507, portrait)
- `roots-abhyangam.png`
- `roots-udwartanam.png`
- `roots-dhara.png`
- `roots-bodyspa.png`
- `roots-elakizhi.png`
- `roots-podikizhi.png`
- `roots-narangakizhi.png`
- `roots-njavarakizhi.png`

All treatment images: **16:9 aspect ratio**, ideally 960×540 or higher.

### Radiance / Cosmetology Page (6)
- `radiance-hero.jpg` — hero (380×570, portrait)
- `rad-chem-peel.png`
- `rad-dandruff-peel.png`
- `rad-acne.png`
- `rad-microneedling.png`
- `rad-microderm.png`
- `rad-consult.png` — used in "Why Aura" card (480×360, landscape 4:3)

### Medifacial Page (2)
- `mf-postnatal.jpg` — post-natal care package (560×350)
- `mf-bridal.jpg` — bridal radiance package (560×350)

**Tip:** Use JPEG for photos, PNG for images with transparency. Keep files under 200KB each — use [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/) to compress.

## 🚀 Deployment Notes

### 1. Update Contact Details
Search and replace in all files if these change:
- Phone: `+91 98765 43210`
- Email: `hello@auraroots.in`
- Address: `Mavelikkara, Kerala 690101`
- Social: `aura_roots_and_radiance` (Instagram), `aurarootsandradiance` (Facebook), `+919876543210` (WhatsApp)

### 2. Replace Google Maps Embed
In `contact.html`, the iframe uses a placeholder Google Maps API key. Get your own free key at [Google Cloud Console](https://console.cloud.google.com/google/maps-apis) and replace the `key=` value, OR use the simpler embed URL from Google Maps (click "Share" → "Embed a map" on your actual clinic location).

### 3. Hook Up the Booking Form
The form in `contact.html` currently uses `mailto:` which is clunky. Better options:
- **Formspree** (free tier, easy): change `action="mailto:..."` to `action="https://formspree.io/f/YOUR_ID"`
- **Netlify Forms** (if hosting on Netlify): add `netlify` attribute to `<form>`
- **Custom PHP handler** on your server

### 4. Google Search Console &amp; Bing
After deploying:
- Add verification meta tag to each page's `<head>` (near the top)
- Submit `sitemap.xml` in Search Console
- Request indexing for the homepage

### 5. Analytics
To add Google Analytics 4, paste the gtag snippet just before `</head>` in each page. (Or, better, add it to `include.js` so it loads on all pages automatically.)

### 6. HTTPS &amp; HSTS
The `.htaccess` file forces HTTPS. After you've confirmed HTTPS works, uncomment the HSTS line for maximum security:
```apache
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
```

## ✅ SEO Checklist (Already Done)

- ✓ Unique title + meta description per page
- ✓ Canonical URLs
- ✓ Open Graph + Twitter Card meta
- ✓ Schema.org: MedicalBusiness + LocalBusiness + HealthAndBeautyBusiness
- ✓ Breadcrumb schema on every inner page
- ✓ Physician schema on About page
- ✓ ItemList schema (services catalog) on Roots/Radiance/Medifacial
- ✓ ContactPage schema on Contact
- ✓ robots.txt with AI bot rules
- ✓ sitemap.xml with images
- ✓ llms.txt for AI crawlers
- ✓ Skip-to-content link (accessibility)
- ✓ Semantic HTML (main, nav, article, section)
- ✓ Alt text on all images (update once you know the actual images)

## 🛠 How the Shared Header/Footer Works

Instead of copy-pasting the header and footer into all 6+ pages, I used a small `include.js` pattern:

- Every page has `<div id="aura-header"></div>` at the top of `<body>` and `<div id="aura-footer"></div>` at the bottom.
- `/assets/js/include.js` injects the actual navbar + footer HTML into those divs on page load.
- To edit the navbar or footer, **edit `include.js` in one place** — it updates everywhere.

This is a vanilla-JS, no-build-step solution. If JS is disabled, the header/footer won't show, but all page content is still fully accessible (the `<main>` is not inside the include).

## 📝 Credits / Placeholders to Update

- Phone number `+91 98765 43210` — replace with your actual clinic number
- Email `hello@auraroots.in` — confirm the new domain email works
- Doctor bios — confirm names, degrees, and descriptions match your actual team
- Stats on About page (8000+ consultations, 12+ years) — update if different
- Google Maps API key in `contact.html`
