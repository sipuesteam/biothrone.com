# BioThrone.com — product site v2 (2026-12-13)

Owner's actual product site, rebuilt from ALL owner assets (supersedes the
v1 brand-asset build; nothing was deployed). **Not deployed** — parent
handles GitHub/Cloudflare/DNS + Email Routing verification. Audit:
`~/workspace/domainadmin-os/audits/biothrone.com-2026-12-13.md` (incl.
CORRECTION). Full asset inventory: `ASSETS.md`.

## Product (owner sources only)

BioThrone toilet freshener gel by Cristian Vergara / SIPUES TEAM — eco-
friendly, made in USA, noncorrosive, bleach-free (owner label). Sizes on
label artwork: 50 ml (1.6 oz) to-go pouch, 16 oz spray pouch, 32 oz
(947 ml) refill pouch. Use: shake, spray/pour (2 oz per use up to
5 gallons per 32 oz label), sit a few minutes, wipe, flush.
Variants/prices from owner draft catalogue: Classic (lavender) $14.99,
Citrus Burst $16.99, Mint Fresh $17.99 — labelled draft prices.
A freshener, NOT a disinfectant — stated throughout; label's printed
"10x Faster Eliminates Odors!" shown only as label artwork, never as a
tested site claim.

**Formula discrepancy (owner to confirm):** printed label = probiotics
0.25 / vinegar 8 / propanediol 0.25 / distilled water 85 / baking soda 6 /
citrus oil 0.5 (%); ingredients panel adds scent oil, castile soap,
xanthan gum; draft variant formulas are scent-direction percentages.
All three published side by side on products.html; not reconciled by
invention.

**Checkout:** no live checkout on record. `PayPal_Integration.json`
checked — Apps Script template, placeholder credentials, sandbox only, no
public merchant link; nothing copied. Buy buttons = honest slot
(`CHECKOUT_URL` in assets/app.js empty → "Ordering opening soon" +
domain@biothrone.com mailto). Schema offers = PreOrder.

## Assets (owner instruction: use all images)

193 image files found in Drive, all downloaded to
`source-assets/originals/drive/`; 162 unique by SHA-256 (31 exact
duplicates); **156 used** — every usable owner image is in gallery.html
(captioned with original filename) plus featured hero/logo/product/
variant/label derivatives; 6 excluded third-party/generic (4 SVGRepo
cyclone icons, penguin GIF, over-under cartoon). Label SVGs (50 ml/16 oz/
32 oz/art/ingredients) rendered via Chromium to WebP, originals kept.
Logo drives header, favicon, PWA icons; hero drives OG card. Google Sites
drafts (3) not recovered — no published URL/export via Drive API, listed
in ASSETS.md with IDs. Unrelated PDFs in the image folder not used.

## Build / test / QA

- `python3 build_v2.py` — reproducible; regenerates site/, repo/,
  deploy/ (.b64 binaries + .github/workflows/pages.yml + .nojekyll),
  ASSETS.md. Needs Pillow + source-assets/ (originals + rendered labels
  + inventory JSON).
- `python3 -m unittest discover -s tests` — **29 tests, all passing**
  (2026-12-13): pages/ancillary, links, no trackers/placeholders, images
  exist+alt+dimensions, draft prices, sizes/use, both ingredient records,
  not-a-disinfectant + 10x-only-as-artwork, honest checkout, PreOrder
  schema, FAQ schema=visible, gallery completeness (156) vs ASSETS.md,
  excluded/not-recovered listed, deploy .b64 count = binaries, repo root
  20 files, SW precache, manifest, sitemap, JS syntax, AA contrast
  (9 pairs), mobile CSS, initial weight <3 MB.
- Screenshot QA (real Chromium headless shell): index 320/360/390/768/1280,
  products/gallery/faq/how-it-works 390+1280 in `qa-v2/` — viewed; hero,
  variant, step and gallery images render undistorted at phone widths;
  sticky buy bar + safe-area OK. (Headless lazy-load left a few below-fold
  gallery thumbs blank in shots; files verified present + others paint.)
- Reverse audit: HTML tag balance clean all 9 pages; secret scan clean;
  site 199 files / 6.0 MB (gallery 4.17 MB, all lazy); deploy 178 .b64
  binaries + workflow + .nojekyll.

## Owner slots / blockers

1. Real public checkout URL → set `CHECKOUT_URL` in build_v2.py JS +
   rebuild; until then ordering-soon + email.
2. Final formula confirmation (label vs panel vs draft variants) and
   final prices/availability at launch.
3. domain@biothrone.com delivery verification (parent, Cloudflare Email
   Routing) before announcing.
4. Trademark clearance for BioThrone in its field (adjacent uses exist).
5. Google Sites draft content recovery needs owner access/publish.
