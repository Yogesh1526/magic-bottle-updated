# Magic Bottle Milkshakes website

Static website (HTML + CSS + JS). No build step and no server needed.

## Files
- `index.html`: page content
- `styles.css`: design. Brand colours are at the top under `:root`
- `script.js`: **edit the top of this file**: phone, WhatsApp, email, Swiggy/Zomato/Instagram/Facebook links, and the shake **menu**
- `assets/logo.png`: your logo (from TMBNEWLOGO PDF); `assets/favicon.png`: browser tab icon
- `assets/fonts/`: Barlow Condensed (headings, matches "MILKSHAKES" in the logo) and Figtree (body text), both self-hosted, free under the SIL Open Font License

## Preview
Double-click `index.html`.

## Fill in before going live
In `script.js` → `SITE`:
- [ ] `whatsapp` (digits only, e.g. 919876543210), `phone`, `email`
- [ ] `swiggy`, `zomato` restaurant links (until set, order buttons scroll to the contact form)
- [ ] `instagram`, `facebook` (links are hidden until set)

In `script.js` → `SITE`, also:
- [ ] `offer`: your current offer for the top strip ('' hides it)
- [ ] `ratings`: your Swiggy / Zomato / Google ratings (`show: false` hides the row)
- [ ] `brochure`: put your PDF in `assets/` and set e.g. `'assets/franchise-brochure.pdf'`

In `script.js` → `REVIEWS`:
- [ ] Paste 3 real customer reviews (until then, placeholder slots show)

In `script.js` → `MENU`:
- [ ] Your real shake list and prices (`price: '149'` shows ₹149). The current list is a sample.
- [ ] `best: true` on up to 4 shakes for the "Most ordered" row
- [ ] Product photos: save square photos in `assets/shakes/` and add `photo: 'assets/shakes/chocolate.jpg'` to the shake. Until then a drawn bottle in the shake's colour is shown.

In `index.html` (search for `[`):
- [ ] Bottle sizes, delivery hours
- [ ] Kitchen locations
- [ ] Franchise: space needed, time to open, investment
- [ ] FAQ answers marked with [ ]
- [ ] "Our story": your real founding story and founder name (the opening line is suggested copy, change it if it doesn't fit)
- [ ] Head office address, FSSAI licence number

## Deploy (cPanel / Sitepex)
1. cPanel → File Manager → the domain's `public_html`.
2. Upload `index.html`, `styles.css`, `script.js`, and the `assets` folder (with `logo.png`, `favicon.png`, `fonts/`).
3. Run AutoSSL and turn on Force HTTPS for the domain.
