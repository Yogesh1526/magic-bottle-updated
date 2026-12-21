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

## Fill in before going live (all in `script.js` → `SITE`)
- [ ] `whatsapp`: digits only, e.g. 919876543210 (the enquiry form sends to this number)
- [ ] `phone`, `email`
- [ ] `instagram`, `facebook`, `youtube` (hidden until set)
- [ ] `reviews`: real partner/customer reviews for the sliding review section (placeholders until set)
- [ ] `videos`: 3 YouTube links + owner name and kitchen location (placeholders until set)
- [ ] `photos`: KitKat Crunch Shake, Garlic Melt Burger, Garlic Loaded Fries photos, e.g. `assets/food/burger.jpg` (illustrations until set)

## Delivery platform logos
Save the official logo files in `assets/platforms/` with these names (`.svg`, `.png`, `.webp` or `.jpg`):
`swiggy`, `zomato`, `toing`, `ownly`, `magicpin`. Example: `assets/platforms/swiggy.svg`.
They appear automatically; a missing file shows the platform name instead.
Use each platform's official logo from its brand/press kit or restaurant partner portal, and follow its brand guidelines.

## Deploy (cPanel / Sitepex)
1. cPanel → File Manager → the domain's `public_html`.
2. Upload `index.html`, `styles.css`, `script.js` and the `assets` folder.
3. Run AutoSSL and turn on Force HTTPS for the domain.
