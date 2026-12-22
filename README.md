# The Magic Bottle: franchise website

Static website (HTML + CSS + JS). No build step and no server needed. Content is from "Home Page - TMB Website.docx".

## Files
- `index.html`: all page text
- `styles.css`: design (brand colours at the top under `:root`)
- `script.js`: **edit the top of this file** (`SITE`): WhatsApp, phone, email, social links, owner videos, food photos
- `assets/logo.png`, `assets/favicon.png`: logo
- `assets/fonts/`: Bricolage Grotesque (headings) and Plus Jakarta Sans (text), self-hosted, SIL Open Font License. Same pairing as bharatevent.com

## Preview
Double-click `index.html`.

## Images (`assets/img/`)
Your supplied banners and photos, converted to WebP for fast loading.
- Home banners: `hero-1-wide.webp` + `hero-1-tall.webp` (yellow), `hero-2-wide.webp` + `hero-2-tall.webp` (peach). Wide = desktop (1920×1080), tall = mobile/tablet (1080×1350). To change a banner, replace the file with the same name.
- Section images: `served-800000.webp`, `start-food-business.webp`, `focus-on-kitchen.webp`, `taste-quality.webp`, `why-choose.webp`, `faq.webp`
- Hero products: `kitkat-crunch-shake.webp`, `garlic-melt-burger.webp`, `garlic-loaded-fries.webp`
- "What you get" icons: `features/*.webp`

## Fill in before going live (all in `script.js` → `SITE`)
- [ ] `whatsapp`: digits only, e.g. 919876543210 (the enquiry form sends to this number)
- [ ] `phone`, `email`
- [ ] `instagram`, `facebook`, `youtube` (hidden until set)
- [ ] `reviews`: real partner/customer reviews for the sliding review section (placeholders until set)
- [ ] `videos`: 3 YouTube links + owner name and kitchen location (placeholders until set)

## Delivery platform logos
Save the official logo files in `assets/platforms/` with these names (`.svg`, `.png`, `.webp` or `.jpg`):
`swiggy`, `zomato`, `toing`, `ownly`, `magicpin`. Example: `assets/platforms/swiggy.svg`.
They appear automatically; a missing file shows the platform name instead.
Use each platform's official logo from its brand/press kit or restaurant partner portal, and follow its brand guidelines.

## Deploy (cPanel / Sitepex)
1. cPanel → File Manager → the domain's `public_html`.
2. Upload `index.html`, `styles.css`, `script.js` and the `assets` folder.
3. Run AutoSSL and turn on Force HTTPS for the domain.
