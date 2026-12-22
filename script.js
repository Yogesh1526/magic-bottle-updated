// ═════════════════════════════════════════════════════════════
//  THE MAGIC BOTTLE — edit your details here
// ═════════════════════════════════════════════════════════════
const SITE = {
  whatsapp:  '917774814531',        // country code + number, digits only (e.g. 919876543210)
  phone:     '+91 00000 00000',     // shown on the page and used by "Call us"
  email:     'hello@example.com',
  instagram: '',                    // full links; empty ones are hidden
  facebook:  '',
  youtube:   '',

  // Franchise owner videos: YouTube links (e.g. 'https://youtu.be/AbCdEfGhIjk').
  // Empty slots show a placeholder.
  videos: [
    { url: '', name: '[Franchise owner name]', place: '[Kitchen location]' },
    { url: '', name: '[Franchise owner name]', place: '[Kitchen location]' },
    { url: '', name: '[Franchise owner name]', place: '[Kitchen location]' },
  ],

  // Reviews slider. Add REAL reviews only (franchise partners or customers).
  // type: 'Franchise partner' or 'Customer'. rating (1-5) is optional.
  // While this list is empty, the slider shows placeholder cards.
  // Example: { text: 'The team helped us at every step of the setup.', name: 'Rahul P.', type: 'Franchise partner', place: 'Pune', rating: 5 },
  reviews: [
  ],
};

// ═════════════════════════════════════════════════════════════
//  You don't need to edit below this line
// ═════════════════════════════════════════════════════════════
const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const isSet = v => v && !/0{5}|example\.com/.test(v);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Contact links
$$('[data-contact="phone"], [data-contact="phone-bar"]').forEach(a => {
  a.href = 'tel:' + SITE.phone.replace(/\s/g, '');
  if (a.dataset.contact === 'phone' && isSet(SITE.phone)) a.textContent = SITE.phone;
});
$$('[data-contact="email"]').forEach(a => {
  a.href = 'mailto:' + SITE.email;
  if (isSet(SITE.email)) a.textContent = SITE.email;
});
$$('[data-contact="whatsapp"]').forEach(a => {
  a.href = 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent('Hi The Magic Bottle, I would like to know about the franchise.');
  a.target = '_blank'; a.rel = 'noopener';
});
$$('[data-social]').forEach(a => {
  const url = SITE[a.dataset.social];
  if (url) a.href = url; else a.closest('li').remove();
});
// hide the social row until at least one link is set
const socialRow = $('#footer-social');
if (socialRow && !socialRow.children.length) socialRow.remove();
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

// Home page banner slider: fades every 6 seconds, progress bars show timing
(function () {
  const slides = $$('.hero-slide');
  const bar = $('#hero-dots');
  const hero = $('.hero');
  const DURATION = 6000;
  hero.style.setProperty('--slide-time', DURATION + 'ms');
  if (slides.length < 2) { bar.remove(); return; }
  bar.innerHTML = slides.map((_, i) => `<button type="button" class="hero-tab" role="tab" aria-label="Banner ${i + 1}"><span></span></button>`).join('');
  const tabs = $$('.hero-tab', bar);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer;
  const show = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
    hero.style.setProperty('--wash', getComputedStyle(slides[i]).getPropertyValue('--slide-bg'));
    tabs.forEach((t, k) => {
      t.setAttribute('aria-selected', String(k === i));
      t.classList.remove('run'); void t.offsetWidth;          // restart the fill animation
      if (k === i && !reduce) t.classList.add('run');
    });
    const next = slides[(i + 1) % slides.length].querySelector('img');
    if (next.loading === 'lazy') next.loading = 'eager';
  };
  const restart = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => { if (!document.hidden) show(i + 1); }, DURATION); };
  tabs.forEach((t, k) => t.addEventListener('click', () => { show(k); restart(); }));
  show(0); restart();
})();

// Header: transparent over the banner, solid once the page scrolls
(function () {
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24 || list.classList.contains('open'));
  window.addEventListener('scroll', onScroll, { passive: true });
  toggle.addEventListener('click', onScroll);
  onScroll();
})();

// Delivery platform logos: put official logo files in assets/platforms/
// named swiggy, zomato, toing, ownly, magicpin (.svg, .png, .webp or .jpg).
// If a file is missing, the platform name is shown instead.
$$('[data-logo]').forEach(li => {
  const name = li.textContent.trim();
  const tries = ['svg', 'png', 'webp', 'jpg', 'jpeg'].map(ext => `assets/platforms/${li.dataset.logo}.${ext}`);
  (function next() {
    const src = tries.shift(); if (!src) return;
    const img = new Image();
    img.onload = () => {
      li.classList.add('has-logo');
      // Square app icons are shown as a rounded icon with the name; wide logos are shown on their own
      if (img.naturalWidth / img.naturalHeight < 1.4) {
        img.alt = ''; img.className = 'platform-icon';
        const label = document.createElement('span'); label.textContent = name;
        li.replaceChildren(img, label); li.classList.add('is-icon');
      } else {
        img.alt = name; img.className = 'platform-logo'; li.replaceChildren(img);
      }
    };
    img.onerror = next;
    img.src = src;
  })();
});

// Franchise owner videos
function youtubeId(url) {
  const m = String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : '';
}
$('#videos').innerHTML = SITE.videos.map((v, i) => {
  const id = youtubeId(v.url);
  const media = id
    ? `<button class="video-thumb" type="button" data-yt="${id}" aria-label="Play video: ${esc(v.name)}">
         <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" /><span class="play" aria-hidden="true"></span>
       </button>`
    : `<div class="video-thumb video-empty"><span class="play" aria-hidden="true"></span><span>[Franchise owner video 0${i + 1}]</span></div>`;
  return `<li class="video">${media}<p class="video-name">${esc(v.name)}</p><p class="video-place">${esc(v.place)}</p></li>`;
}).join('');
// Load the YouTube player only when clicked (keeps the page fast)
$('#videos').addEventListener('click', e => {
  const b = e.target.closest('[data-yt]'); if (!b) return;
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;
  f.title = 'Franchise owner video';
  f.allow = 'autoplay; encrypted-media; picture-in-picture';
  f.allowFullscreen = true;
  f.className = 'video-frame';
  b.replaceWith(f);
});

// Reviews slider
(function () {
  const track = $('#rev-track'), slider = $('#rev-slider'), dotsEl = $('#rev-dots');
  const data = SITE.reviews.length ? SITE.reviews
    : Array.from({ length: 6 }, (_, i) => ({ placeholder: true, type: i % 2 ? 'Customer' : 'Franchise partner' }));
  const stars = n => n ? `<span class="stars" aria-label="${n} out of 5 stars">${'★'.repeat(n)}${'☆'.repeat(5 - n)}</span>` : '';
  const initials = n => String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const tones = ['tone-milk', 'tone-choc', 'tone-red'];
  track.innerHTML = data.map((r, i) => `
    <li class="slide ${tones[i % 3]}${r.placeholder ? ' slide-empty' : ''}" aria-roledescription="slide" aria-label="${i + 1} of ${data.length}">
      <svg class="quote-mark" viewBox="0 0 48 36" aria-hidden="true"><path d="M0 36V22C0 9 7 1 19 0l2 5c-7 2-10 6-10 12h9v19zm27 0V22c0-13 7-21 19-22l2 5c-7 2-10 6-10 12h9v19z"/></svg>
      <div class="slide-top">
        <span class="slide-type">${esc(r.type || '')}</span>
        <span class="stars" aria-label="${r.rating || 5} out of 5 stars">${'★'.repeat(r.rating || 5)}${'☆'.repeat(5 - (r.rating || 5))}</span>
      </div>
      <blockquote>${r.placeholder ? 'Your franchise partner or customer review will appear here.' : esc(r.text)}</blockquote>
      <div class="slide-person">
        <span class="avatar" aria-hidden="true">${r.placeholder ? 'TMB' : esc(initials(r.name))}</span>
        <span>
          <span class="slide-name">${r.placeholder ? '[Name]' : esc(r.name)}</span>
          <span class="slide-place">${r.placeholder ? '[City / platform]' : esc(r.place || '')}</span>
        </span>
      </div>
    </li>`).join('');
  const slides = $$('.slide', track);
  dotsEl.innerHTML = slides.map((_, i) => `<button type="button" class="dot" role="tab" aria-label="Review ${i + 1}"></button>`).join('');
  const dots = $$('.dot', dotsEl);

  const step = () => slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
  const current = () => Math.round(slider.scrollLeft / step());
  const maxIndex = () => Math.max(0, Math.round((slider.scrollWidth - slider.clientWidth) / step()));
  const go = i => {
    const n = maxIndex();
    if (i > n) i = 0; if (i < 0) i = n;
    slider.scrollTo({ left: i * step(), behavior: 'smooth' });
  };
  const sync = () => {
    const c = current();
    dots.forEach((d, i) => d.setAttribute('aria-selected', String(i === c)));
    dots.forEach((d, i) => d.hidden = i > maxIndex());
  };
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  slider.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  window.addEventListener('resize', sync);
  slider.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); go(current() - 1); }
  });

  // Drag with the mouse (touch screens swipe natively)
  let down = false, startX = 0, startLeft = 0, moved = false;
  slider.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    down = true; moved = false; startX = e.clientX; startLeft = slider.scrollLeft;
    slider.classList.add('dragging');
  });
  window.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX; if (Math.abs(dx) > 3) moved = true;
    slider.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!down) return; down = false; slider.classList.remove('dragging');
    if (moved) go(current());
  });

  // Moves on its own every 4 seconds; pauses while the visitor hovers, touches or focuses it
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = null, paused = false;
  const start = () => { if (!reduce && !timer) timer = setInterval(() => { if (!paused && !document.hidden) go(current() + 1); }, 4000); };
  ['pointerenter', 'focusin', 'touchstart'].forEach(ev => slider.addEventListener(ev, () => paused = true, { passive: true }));
  ['pointerleave', 'focusout'].forEach(ev => slider.addEventListener(ev, () => paused = false));
  sync(); start();
})();

// Buttons that pre-select what the visitor wants
const interest = $('#f-interest');
function choose(value) {
  interest.value = value;
  $$('.choice').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.interest === value)));
}
$$('[data-interest]').forEach(b => b.addEventListener('click', () => choose(b.dataset.interest)));
$$('.choice').forEach(b => b.addEventListener('click', () => {
  $('#enquiry-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => $('#f-name').focus({ preventScroll: true }), 400);
}));
interest.addEventListener('change', () => choose(interest.value));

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
    `Franchise enquiry (website): ${d.interest}`,
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Preferred city / area: ${d.city}`,
    d.profile ? `Profile: ${d.profile}` : null,
    d.message ? `Budget / questions: ${d.message}` : null,
  ].filter(Boolean).join('\n');
  window.open('https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
});
