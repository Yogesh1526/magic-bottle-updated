// ═════════════════════════════════════════════════════════════
//  MAGIC BOTTLE MILKSHAKES — edit your details here
// ═════════════════════════════════════════════════════════════
const SITE = {
  whatsapp:  '910000000000',            // country code + number, digits only (e.g. 919876543210)
  phone:     '+91 00000 00000',         // shown on the page
  email:     'hello@example.com',
  swiggy:    '',                        // your Swiggy restaurant link
  zomato:    '',                        // your Zomato restaurant link
  instagram: '',
  facebook:  '',

  // Offer strip at the very top. Set to '' to hide it.
  offer:     '[Your offer here, e.g. Flat 20% off your first order on Swiggy with code MAGIC20]',

  // Link to your franchise brochure PDF (e.g. 'assets/franchise-brochure.pdf').
  // While empty, the button asks visitors to request it through the contact form.
  brochure:  '',

  // Your real ratings, e.g. '4.5'. Empty ones show a placeholder; set show: false to hide the row.
  ratings:   { show: true, swiggy: '', zomato: '', google: '' },
};

// Real customer reviews only (copy them from Google / Zomato / Swiggy).
// While this list is empty, the page shows 3 placeholder slots.
// Example: { text: 'Thickest shake I have ever had!', name: 'Priya S.', source: 'Zomato' },
const REVIEWS = [
];

// Menu — add, remove or rename shakes here. price: '' shows "[₹]" until you fill it.
// tag:   optional label ('Bestseller', 'New', 'Seasonal')
// best:  true shows the shake in the "Most ordered" row (up to 4)
// color: colour of the drawn bottle, used until you add a photo
// photo: optional photo file, e.g. 'assets/shakes/chocolate.jpg' (square works best)
const MENU = [
  { cat: 'Classic', name: 'Vanilla',            desc: 'Creamy vanilla ice cream blended with chilled milk.', price: '', color: '#F7EBC9' },
  { cat: 'Classic', name: 'Chocolate',          desc: 'Rich cocoa and chocolate ice cream.',                 price: '', color: '#6B3A26', best: true, tag: 'Bestseller' },
  { cat: 'Classic', name: 'Strawberry',         desc: 'Strawberry crush with strawberry ice cream.',         price: '', color: '#F49AB0' },
  { cat: 'Classic', name: 'Butterscotch',       desc: 'Butterscotch ice cream with crunchy praline bits.',   price: '', color: '#E2A24C' },
  { cat: 'Classic', name: 'Kesar pista',        desc: 'Saffron milk with pistachio and a hint of cardamom.', price: '', color: '#F2C14E', best: true },
  { cat: 'Classic', name: 'Cold coffee',        desc: 'Strong coffee blended thick with vanilla ice cream.', price: '', color: '#A0704F' },

  { cat: 'Premium', name: 'Belgian chocolate',  desc: 'Dark Belgian chocolate, extra thick.',                price: '', color: '#4A2418', best: true, tag: 'Bestseller' },
  { cat: 'Premium', name: 'Oreo crunch',        desc: 'Oreo cookies blended in, more crumbled on top.',      price: '', color: '#7A7470', best: true },
  { cat: 'Premium', name: 'KitKat',             desc: 'Chocolate shake loaded with KitKat pieces.',          price: '', color: '#8A5234' },
  { cat: 'Premium', name: 'Biscoff',            desc: 'Lotus Biscoff spread and caramel cookie crumbs.',     price: '', color: '#C8874A', tag: 'New' },
  { cat: 'Premium', name: 'Nutella hazelnut',   desc: 'Nutella blended with chocolate ice cream.',           price: '', color: '#7B4A2E' },
  { cat: 'Premium', name: 'Red velvet',         desc: 'Red velvet cake pieces with cream cheese ice cream.', price: '', color: '#B8323F' },

  { cat: 'Fruit',   name: 'Alphonso mango',     desc: 'Ratnagiri Alphonso mango pulp, in season.',           price: '', color: '#FFB627', tag: 'Seasonal' },
  { cat: 'Fruit',   name: 'Banana caramel',     desc: 'Ripe banana with salted caramel.',                    price: '', color: '#EBCB7A' },
  { cat: 'Fruit',   name: 'Blueberry',          desc: 'Blueberry compote with vanilla ice cream.',           price: '', color: '#7D6BB0' },
  { cat: 'Fruit',   name: 'Chikoo',             desc: 'Fresh chikoo blended thick and naturally sweet.',     price: '', color: '#B98B62' },

  { cat: 'Add-ons', name: 'Extra scoop of ice cream', desc: 'Make any shake thicker.',                       price: '' },
  { cat: 'Add-ons', name: 'Whipped cream topping',    desc: 'Fresh whipped cream on top.',                   price: '' },
  { cat: 'Add-ons', name: 'Brownie chunks',           desc: 'Fudgy brownie pieces in your bottle.',          price: '' },
];

// ═════════════════════════════════════════════════════════════
//  You don't need to edit below this line
// ═════════════════════════════════════════════════════════════
const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const isSet = v => v && !/0{5}|example\.com/.test(v);

// Contact links
$$('[data-contact="phone"]').forEach(a => {
  a.href = 'tel:' + SITE.phone.replace(/\s/g, '');
  if (isSet(SITE.phone)) a.textContent = SITE.phone;
});
$$('[data-contact="email"]').forEach(a => {
  a.href = 'mailto:' + SITE.email;
  if (isSet(SITE.email)) a.textContent = SITE.email;
});
$$('[data-contact="whatsapp"]').forEach(a => {
  a.href = 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent('Hi Magic Bottle!');
  a.target = '_blank'; a.rel = 'noopener';
});
// Order and social links: until a link is set, the button scrolls to the contact section
$$('[data-order]').forEach(a => {
  const url = SITE[a.dataset.order];
  if (url) a.href = url; else { a.href = '#contact'; a.removeAttribute('target'); }
});
$$('[data-social]').forEach(a => {
  const url = SITE[a.dataset.social];
  if (url) a.href = url; else a.closest('li').remove();
});

$('#year').textContent = new Date().getFullYear();

// Mobile navigation
const toggle = $('.nav-toggle');
const list = $('#nav-list');
function setMenu(open) {
  list.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.addEventListener('click', () => setMenu(!list.classList.contains('open')));
list.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Menu with category tabs
const tabsEl = $('#menu-tabs');
const gridEl = $('#menu-grid');
const cats = [...new Set(MENU.map(m => m.cat))];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function renderMenu(cat) {
  gridEl.innerHTML = MENU.filter(m => m.cat === cat).map(m => `
    <li class="menu-item">
      <span class="veg" role="img" aria-label="Vegetarian"></span>
      <h3>${esc(m.name)}${m.tag ? `<span class="tag">${esc(m.tag)}</span>` : ''}</h3>
      <span class="price">${m.price ? '₹' + esc(m.price) : '[₹]'}</span>
      <p>${esc(m.desc)}</p>
    </li>`).join('');
  $$('.tab', tabsEl).forEach(t => {
    const on = t.dataset.cat === cat;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
  });
}
tabsEl.innerHTML = cats.map(c =>
  `<button class="tab" role="tab" data-cat="${esc(c)}" aria-controls="menu-grid">${esc(c)}</button>`).join('');
tabsEl.addEventListener('click', e => {
  const t = e.target.closest('.tab'); if (t) renderMenu(t.dataset.cat);
});
tabsEl.addEventListener('keydown', e => {
  if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  const tabs = $$('.tab', tabsEl);
  const i = tabs.indexOf(document.activeElement);
  const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
  next.focus(); renderMenu(next.dataset.cat);
});
renderMenu(cats[0]);


// Offer strip
if (SITE.offer) { $('#offer-text').textContent = SITE.offer; $('#offer').hidden = false; }

// Ratings
const ratingsEl = $('#ratings');
if (SITE.ratings && SITE.ratings.show) {
  ratingsEl.innerHTML = [['swiggy', 'Swiggy'], ['zomato', 'Zomato'], ['google', 'Google']].map(([k, label]) =>
    `<li><strong>${SITE.ratings[k] ? esc(SITE.ratings[k]) : '[4.x]'} ★</strong><span>on ${label}</span></li>`).join('');
} else ratingsEl.remove();

// Bottle illustration used until a real photo is added
function bottleArt(color) {
  return `<svg viewBox="0 0 120 160" aria-hidden="true" class="bottle-art">
    <rect x="44" y="6" width="32" height="14" rx="3" fill="#E00503"/>
    <path d="M46 20h28v12c14 6 22 18 22 32v70a18 18 0 0 1-18 18H42a18 18 0 0 1-18-18V64c0-14 8-26 22-32z" fill="#fff" stroke="#3A1C12" stroke-width="3"/>
    <path d="M27 74h66v60a15 15 0 0 1-15 15H42a15 15 0 0 1-15-15z" fill="${color}"/>
    <path d="M27 74c8 6 14 0 22 4s14 6 22 0 14-6 22 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <rect x="36" y="96" width="48" height="26" rx="4" fill="#E00503"/>
    <text x="60" y="113" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="11" fill="#fff">MAGIC</text>
  </svg>`;
}

// Most ordered
const best = MENU.filter(m => m.best).slice(0, 4);
$('#best-grid').innerHTML = best.map(m => `
  <li class="best-card">
    <div class="best-media" style="--tint:${esc(m.color || '#FCE6E8')}">
      ${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)} milkshake" loading="lazy" />` : bottleArt(m.color || '#F49AB0')}
    </div>
    <div class="best-body">
      <h3>${esc(m.name)}</h3>
      <p>${esc(m.desc)}</p>
      <div class="best-foot">
        <span class="price">${m.price ? '₹' + esc(m.price) : '[₹]'}</span>
        <a class="btn btn-small" href="#order">Order</a>
      </div>
    </div>
  </li>`).join('');
if (!best.length) $('#bestsellers').remove();

// Reviews
const reviews = REVIEWS.length ? REVIEWS : [1, 2, 3].map(() => ({ placeholder: true }));
$('#reviews-list').innerHTML = reviews.map(r => r.placeholder
  ? `<li class="review review-empty"><p>[Paste a real customer review here]</p><span>[Name], [Zomato / Swiggy / Google]</span></li>`
  : `<li class="review"><p>“${esc(r.text)}”</p><span>${esc(r.name)}${r.source ? ', ' + esc(r.source) : ''}</span></li>`).join('');

// Franchise brochure
const brochureBtn = $('#brochure-btn');
if (SITE.brochure) {
  brochureBtn.href = SITE.brochure;
  brochureBtn.setAttribute('download', '');
  brochureBtn.removeAttribute('data-interest');
  brochureBtn.textContent = 'Download franchise brochure (PDF)';
}

// Buttons that pre-select the enquiry topic
const interest = $('#f-interest');
$$('[data-interest]').forEach(b => b.addEventListener('click', () => { interest.value = b.dataset.interest; }));

// Enquiry form → WhatsApp
const form = $('#enquiry-form');
const errorBox = $('#form-error');
form.addEventListener('submit', e => {
  e.preventDefault();
  let firstBad = null;
  $$('[required]', form).forEach(f => {
    const ok = f.checkValidity();
    f.setAttribute('aria-invalid', String(!ok));
    if (!ok && !firstBad) firstBad = f;
  });
  if (firstBad) {
    const label = $(`label[for="${firstBad.id}"]`).childNodes[0].textContent.trim();
    errorBox.textContent = firstBad.id === 'f-phone' && firstBad.value
      ? 'Enter a 10-digit phone number.'
      : `Fill in "${label}" to continue.`;
    errorBox.hidden = false;
    firstBad.focus();
    return;
  }
  errorBox.hidden = true;
  const d = Object.fromEntries(new FormData(form));
  const text = [
    `Magic Bottle website: ${d.interest}`,
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `City: ${d.city}`,
    d.message ? `Message: ${d.message}` : null,
  ].filter(Boolean).join('\n');
  window.open('https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
});
