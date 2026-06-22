# 📸 Image Filenames — What Goes Where

Your website expects these **exact filenames** in `assets/images/`. The homepage now uses
the same WordPress filenames your original site used — so if you dropped the WordPress
uploads folder into `assets/images/`, the homepage will work as-is.

The inner pages still use placeholder names — rename your files or swap the names in the
HTML when you know which image goes where.

## Homepage — uses original WordPress filenames

These are already referenced in `index.html`. Just drop them into `assets/images/` with
these exact names.

| Role                                   | Filename                         |
|----------------------------------------|----------------------------------|
| Hero — Roots panel (desktop left)      | `creation_2565652117.png`        |
| Hero — Radiance panel (desktop right)  | `creation_2565685768.png`        |
| Hero — mobile slide 1 cutout           | `03-BG-scaled.png`               |
| Hero — mobile slide 2 cutout           | `01-BG-scaled.png`               |
| Hero — mobile slide 3 cutout           | `02-BG-scaled.png`               |
| Logo monogram (medallion + small nav)  | `Layer-2.png`                    |
| Philosophy section portrait image      | `AURA-CLINIC-FINAL-3D.png`       |
| Offering card — Roots                  | `creation_2565523761.png`        |
| Offering card — Radiance               | `creation_2565564070.png`        |
| Offering card — Medifacial             | `creation_2565623080.png`        |
| Offering card — Wellness               | `creation_2565626937.png`        |
| Signature — Panchakarma (large)        | `creation_2565792353.png`        |
| Signature — Fire & Ice                 | `creation_2565685768.png` *(reused)* |
| Signature — Laser Suite                | `creation_2565650652.png`        |
| Signature — Shirodhara                 | `creation_2565652117.png` *(reused)* |
| Signature — 24K Gold Facial            | `creation_2565652843.png`        |
| Signature — Bridal Glow                | `creation_2565720724.png`        |
| Wellness packages banner               | `creation_2565769545.png`        |
| Location background image              | `1192.jpg`                       |

## Logo & Favicon (shared across all pages)

These appear in the navbar, footer, and browser tab. Add whatever you have.

| Role                          | Filename              |
|-------------------------------|-----------------------|
| Full logo with wordmark (nav) | `logo-full.png`       |
| Monogram for dark footer      | `logo-mark-light.png` |
| Favicon 32×32                 | `favicon-32.png`      |
| Favicon 16×16                 | `favicon-16.png`      |
| Apple touch icon 180×180      | `apple-touch-icon.png`|

## Social sharing (6 Open Graph images, 1200×630 each)

Shown when someone shares a page link on Facebook, WhatsApp, LinkedIn, etc.

| Page         | Filename            |
|--------------|---------------------|
| Home         | `og-home.jpg`       |
| About        | `og-about.jpg`      |
| Roots        | `og-roots.jpg`      |
| Radiance     | `og-radiance.jpg`   |
| Medifacial   | `og-medifacial.jpg` |
| Contact      | `og-contact.jpg`    |

## Inner pages — placeholder names

These pages still reference invented filenames. Either:
**(a)** rename your files to match these names, or
**(b)** open the HTML and Find/Replace the filename to whatever you actually have.

### About (`about.html`)
- `about-origin.png` — origin story portrait
- `about-room.png` — treatment room (optional decorative)
- `doctor-aisha.jpg`, `doctor-rahul.jpg`, `doctor-priya.jpg` — three doctor portraits

### Roots / Ayurveda (`roots.html`)
- `roots-hero.png` — hero portrait
- `roots-abhyangam.png`, `roots-udwartanam.png`, `roots-dhara.png`, `roots-bodyspa.png`
- `roots-elakizhi.png`, `roots-podikizhi.png`, `roots-narangakizhi.png`, `roots-njavarakizhi.png`

### Radiance / Cosmetology (`radiance.html`)
- `radiance-hero.jpg` — hero portrait
- `rad-chem-peel.png`, `rad-dandruff-peel.png`, `rad-acne.png`
- `rad-microneedling.png`, `rad-microderm.png`, `rad-consult.png`

### Medifacial (`medifacial.html`)
- `mf-postnatal.jpg`, `mf-bridal.jpg` — two package card images

## Tip — batch rename on Windows / macOS

If you have the WordPress files but want to use my placeholder names, you can rename
in bulk:

**macOS/Linux** (cd into the folder first):
```bash
mv creation_2565652117.png hero-roots.png
mv creation_2565685768.png hero-radiance.png
# ...etc
```

**Windows PowerShell**:
```powershell
Rename-Item creation_2565652117.png hero-roots.png
Rename-Item creation_2565685768.png hero-radiance.png
```

But honestly, the opposite approach is easier: keep your filenames as they are and
use Find/Replace in your editor across all the HTML files.
