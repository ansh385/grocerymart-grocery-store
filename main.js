'use strict';
/* ══════════════════════════════════════════════════
   GroceryMart — main.js
   All animations + cart. Requires images.js loaded first.
══════════════════════════════════════════════════ */

/* ── Cart state ──────────────────────────────────── */
let cart = JSON.parse(localStorage.getItem('gm_cart') || '[]');
const saveCart = () => localStorage.setItem('gm_cart', JSON.stringify(cart));

/* ── ① PAGE TRANSITIONS ──────────────────────────── */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  const h = a.getAttribute('href');
  if (!h || h.startsWith('#') || h.startsWith('http') || h.startsWith('javascript') || h.startsWith('mailto') || h.startsWith('tel')) return;
  if (a.target === '_blank') return;
  e.preventDefault();
  document.body.classList.add('page-exit');
  setTimeout(() => { location.href = h; }, 300);
});

/* ── ② NAVBAR SCROLL ─────────────────────────────── */
const gNavbar = document.querySelector('.gm-nav');
if (gNavbar) {
  window.addEventListener('scroll', () => {
    gNavbar.style.boxShadow = scrollY > 30
      ? '0 4px 24px rgba(0,0,0,.22)'
      : '0 1px 0 rgba(255,255,255,.07)';
  }, { passive: true });
}

/* ── ④ HAMBURGER / ⑤ MOBILE MENU ──────────────────── */
const toggler = document.querySelector('.gm-toggler');
const mobMenu = document.querySelector('.gm-mobile-menu');
if (toggler && mobMenu) {
  toggler.addEventListener('click', () => {
    toggler.classList.toggle('open');
    mobMenu.classList.toggle('open');
    document.body.style.overflow = mobMenu.classList.contains('open') ? 'hidden' : '';
  });
  mobMenu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      toggler.classList.remove('open');
      mobMenu.classList.remove('open');
      document.body.style.overflow = '';
    })
  );
}

/* ── ⑧ PARALLAX ──────────────────────────────────── */
const heroParallax = document.querySelector('.hero-parallax');
if (heroParallax) {
  window.addEventListener('scroll', () => {
    heroParallax.style.transform = `translateY(${scrollY * 0.26}px)`;
  }, { passive: true });
}

/* ── ⑩⑱ SCROLL REVEAL + STAGGER ─────────────────── */
const srObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    srObs.unobserve(e.target);
  });
}, { threshold: 0.08 });

function initReveal() {
  document.querySelectorAll('.sr,.sr-left,.sr-right').forEach(el => srObs.observe(el));
  document.querySelectorAll('.stagger').forEach(grid => {
    Array.from(grid.children).forEach(c => srObs.observe(c));
  });
}

/* ── ⑬ 3-D CARD TILT ─────────────────────────────── */
function initTilt() {
  document.querySelectorAll('.gm-prod-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -5;
      const ry = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 5;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px) scale(1.01)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ── ⑭ ADD TO CART + ⑮ FLY + ⑬ SHAKE ──────────────── */
function flyToCart(btn, imgSrc) {
  const cartBtn = document.querySelector('[data-cartbtn]');
  if (!cartBtn) return;
  const br = btn.getBoundingClientRect();
  const cr = cartBtn.getBoundingClientRect();
  const bubble = document.createElement('div');
  bubble.className = 'fly-bubble';
  if (imgSrc) { const img = document.createElement('img'); img.src = imgSrc; bubble.appendChild(img); }
  bubble.style.cssText = `left:${br.left + br.width / 2 - 17}px;top:${br.top + scrollY + br.height / 2 - 17}px`;
  document.body.appendChild(bubble);
  bubble.animate([
    { transform: 'translate(0,0) scale(1)', opacity: 1 },
    { transform: `translate(${cr.left - br.left}px,${cr.top - br.top}px) scale(.15)`, opacity: .35 }
  ], { duration: 680, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => {
    bubble.remove();
    const cb = document.querySelector('[data-cartbtn]');
    if (cb) {
      cb.classList.remove('cart-shake');
      void cb.offsetWidth;
      cb.classList.add('cart-shake');
      cb.addEventListener('animationend', () => cb.classList.remove('cart-shake'), { once: true });
    }
  };
}

window.addToCart = function (id, name, price, imgSrc, unit, btn) {
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, name, price, imgSrc, unit, qty: 1 });
  saveCart();
  updateBadge();
  showToast(`${name} added to cart`);
  if (btn) {
    btn.classList.remove('bounce');
    void btn.offsetWidth;
    btn.classList.add('bounce');
    flyToCart(btn, imgSrc);
  }
};

window.removeItem = function (id) {
  const idx = cart.findIndex(i => i.id === id);
  if (idx > -1) cart.splice(idx, 1);
  saveCart(); updateBadge(); renderCart();
};

window.changeQty = function (id, delta, btn) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeItem(id); return; }
  saveCart(); renderCart();
  if (btn) {
    btn.classList.add('qty-pop');
    btn.addEventListener('animationend', () => btn.classList.remove('qty-pop'), { once: true });
  }
};

function updateBadge() {
  const n = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = n || '';
    el.classList.toggle('on', n > 0);
  });
}

/* ── CART PAGE RENDER ────────────────────────────── */
function renderCart() {
  const tbody = document.getElementById('cartBody');
  const empty = document.getElementById('cartEmpty');
  if (!tbody) return;
  if (!cart.length) {
    tbody.innerHTML = '';
    if (empty) empty.style.display = 'block';
    calcSummary(); return;
  }
  if (empty) empty.style.display = 'none';
  tbody.innerHTML = cart.map(it => `
    <tr>
      <td>
        <div class="d-flex align-items-center gap-3">
          <img class="cart-img" src="${it.imgSrc}" alt="${it.name}"
            onerror="this.src='${IMAGES.fallback}'">
          <div>
            <div class="cart-prod-name">${it.name}</div>
            <div class="cart-prod-unit">${it.unit}</div>
          </div>
        </div>
      </td>
      <td class="fw-500">₹${it.price}</td>
      <td>
        <div class="qty-ctrl">
          <button onclick="changeQty('${it.id}',-1,this)">−</button>
          <span>${it.qty}</span>
          <button onclick="changeQty('${it.id}',1,this)">+</button>
        </div>
      </td>
      <td class="fw-bold text-forest">₹${(it.price * it.qty).toFixed(2)}</td>
      <td><button class="rm-btn" onclick="removeItem('${it.id}')"><i class="bi bi-x"></i></button></td>
    </tr>`).join('');
  calcSummary();
}

function calcSummary() {
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const del = sub >= 500 ? 0 : 49;
  const dis = sub > 999 ? 100 : 0;
  const tot = sub + del - dis;
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('sSub', `₹${sub.toFixed(2)}`);
  set('sDel', del ? `₹${del}` : 'FREE');
  set('sDis', dis ? `-₹${dis}` : '—');
  set('sTot', `₹${tot.toFixed(2)}`);
}

/* ── TOAST ───────────────────────────────────────── */
function showToast(msg) {
  let t = document.querySelector('.gm-toast');
  if (!t) { t = document.createElement('div'); t.className = 'gm-toast'; document.body.appendChild(t); }
  t.innerHTML = `<span style="color:var(--gm-amber);font-size:1rem">✓</span> ${msg}`;
  t.classList.add('show');
  clearTimeout(t._tm);
  t._tm = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ── ⑰ SKELETON ──────────────────────────────────── */
function showSkeletons(containerId, n = 8) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = Array.from({ length: n }).map(() => `
    <div class="col">
      <div class="skel-card">
        <div class="skel" style="height:200px"></div>
        <div class="p-3">
          <div class="skel rounded mb-2" style="height:10px;width:42%"></div>
          <div class="skel rounded mb-2" style="height:13px;width:80%"></div>
          <div class="skel rounded"      style="height:13px;width:58%"></div>
        </div>
      </div>
    </div>`).join('');
}

/* ── ⑳ SLIDER ────────────────────────────────────── */
function initSlider(trackSel, dotSel, prevId, nextId, ms = 5500) {
  const track = document.querySelector(trackSel);
  const dots = [...document.querySelectorAll(dotSel)];
  if (!track || !dots.length) return;
  let cur = 0, timer;
  const go = i => {
    cur = ((i % dots.length) + dots.length) % dots.length;
    track.style.transform = `translateX(-${cur * 100}%)`;
    dots.forEach((d, j) => d.classList.toggle('on', j === cur));
  };
  dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(timer); go(i); timer = setInterval(() => go(cur + 1), ms); }));
  const prev = document.getElementById(prevId);
  const next = document.getElementById(nextId);
  if (prev) prev.addEventListener('click', () => { clearInterval(timer); go(cur - 1); timer = setInterval(() => go(cur + 1), ms); });
  if (next) next.addEventListener('click', () => { clearInterval(timer); go(cur + 1); timer = setInterval(() => go(cur + 1), ms); });
  go(0);
  timer = setInterval(() => go(cur + 1), ms);
}

/* ── ㉕ BACK TO TOP ──────────────────────────────── */
function initBTT() {
  const btt = document.getElementById('btt');
  if (!btt) return;
  window.addEventListener('scroll', () => btt.classList.toggle('show', scrollY > 400), { passive: true });
  btt.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── ③ NAV SEARCH KEYDOWN ────────────────────────── */
function initSearch() {
  document.querySelectorAll('.gm-search input, .hero-search input').forEach(inp => {
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter' && inp.value.trim())
        location.href = `shop.html?q=${encodeURIComponent(inp.value.trim())}`;
    });
  });
}

/* ── PAYMENT OPTION SELECT ───────────────────────── */
function initPayOpts() {
  document.querySelectorAll('.pay-opt').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.pay-opt').forEach(x => x.classList.remove('on'));
      el.classList.add('on');
    });
  });
}

/* ── PRODUCT DETAIL THUMBS ───────────────────────── */
function initThumbs() {
  document.querySelectorAll('.det-thumb').forEach(t => {
    t.addEventListener('click', () => {
      document.querySelectorAll('.det-thumb').forEach(x => x.classList.remove('on'));
      t.classList.add('on');
      const main = document.querySelector('.detail-main');
      if (main) {
        main.style.opacity = '0';
        setTimeout(() => { main.src = t.dataset.full || t.src; main.style.opacity = '1'; }, 200);
      }
    });
  });
}

/* ── FORMS ───────────────────────────────────────── */
function initForms() {
  const nlForm = document.getElementById('nlForm');
  if (nlForm) nlForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Subscribed! 10% off code coming to your inbox');
    nlForm.reset();
  });
  const cfForm = document.getElementById('contactForm');
  if (cfForm) cfForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Message received! We\'ll reply within 24 hours');
    cfForm.reset();
  });
  const ckForm = document.getElementById('checkoutForm');
  if (ckForm) ckForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Order confirmed! Arriving in ~30 minutes 🚀');
    setTimeout(() => { cart.length = 0; saveCart(); location.href = 'index.html'; }, 2500);
  });
}

/* ── PRODUCT CARD BUILDER (shared) ──────────────── */
function buildProductCards(products) {
  return products.map(p => `
    <div class="col">
      <div class="gm-prod-card">
        <div class="prod-img-wrap">
          <img src="${p.img}" alt="${p.name}" loading="lazy"
            onerror="this.src='${IMAGES.fallback}'">
          ${p.tag ? `<span class="prod-tag ${p.tag}">${{ organic: 'Organic', sale: 'Sale', fresh: 'Fresh', new: 'New' }[p.tag]}</span>` : ''}
          <button class="prod-fav" onclick="this.classList.toggle('active')" title="Wishlist">
            <i class="bi bi-heart"></i>
          </button>
        </div>
        <div class="prod-body">
          <div class="prod-cat">${p.cat}</div>
          <div class="prod-name">${p.name}</div>
          <div class="prod-stars">
            ${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}
            <span>(${p.reviews})</span>
          </div>
          <div class="prod-footer">
            <div class="prod-price">
              ₹${p.price}<sub>/${p.unit}</sub>
              ${p.orig ? `<del>₹${p.orig}</del>` : ''}
            </div>
            <button class="atc-btn"
              onclick="addToCart('${p.id}','${p.name}',${p.price},'${p.img}','${p.unit}',this)"
              title="Add to cart">
              <i class="bi bi-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </div>`).join('');
}

/* ── PRICE RANGE FILTER ──────────────────────────── */
function initRangeFilter() {
  const range = document.getElementById('priceRange');
  const label = document.getElementById('priceVal');
  if (range && label) range.addEventListener('input', () => { label.textContent = `₹${range.value}`; });
}

/* ── CHECKOUT CART PREVIEW ───────────────────────── */
function renderCheckoutPreview() {
  const el = document.getElementById('ckCartItems');
  if (!el || !cart.length) return;
  el.innerHTML = cart.map(it => `
    <div class="d-flex align-items-center gap-2 mb-2">
      <img src="${it.imgSrc}" style="width:46px;height:46px;border-radius:7px;object-fit:cover"
        onerror="this.src='${IMAGES.fallback}'">
      <div class="flex-grow-1">
        <div style="font-size:.82rem;font-weight:600">${it.name}</div>
        <div style="font-size:.7rem;color:var(--gm-stone)">×${it.qty}</div>
      </div>
      <div style="font-weight:700;font-size:.85rem">₹${(it.price * it.qty).toFixed(0)}</div>
    </div>`).join('');
}

/* ── INIT ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  updateBadge();
  renderCart();
  renderCheckoutPreview();
  initReveal();
  initTilt();
  initBTT();
  initSearch();
  initPayOpts();
  initThumbs();
  initForms();
  initRangeFilter();
  initSlider('.testi-track', '.s-dot', 'sPrev', 'sNext');
});
