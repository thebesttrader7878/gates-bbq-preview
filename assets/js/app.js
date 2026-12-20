/* Gates Bar-B-Q redesign: shared header, footer, cart drawer, product cards, product page, checkout. */
(function () {
  'use strict';
  var G = window.GATES;
  var KEY = 'gates_cart_v1';
  var ORDER_URL = 'https://ordering.chownow.com/order/17706/locations';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return '$' + Number(n).toFixed(2); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var ICON = {
    cart: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L5 3H2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    truck: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    flame: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 01-10 0c0-2 1-3.5 2-4.5.2 1.5 1 2.5 2 2.5C11 8 11 6 12 3z"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    g: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.3 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l4 3.1c.9-2.9 3.6-5 6.7-5z"/></svg>'
  };

  function stars(n, cls) {
    if (typeof n === 'number' && n % 1 !== 0 && n < 4.75 && n >= 4) {
      var pct = Math.round(n / 5 * 100);
      return '<span class="stars frac ' + (cls || '') + '" aria-label="' + n + ' out of 5 stars"><span class="stars-bg">★★★★★</span><span class="stars-fg" style="width:' + pct + '%">★★★★★</span></span>';
    }
    n = n == null ? 5 : n;
    var out = '<span class="stars ' + (cls || '') + '" aria-label="' + n + ' out of 5 stars">';
    for (var i = 1; i <= 5; i++) out += '<span class="' + (i <= Math.round(n) ? 'on' : '') + '">★</span>';
    return out + '</span>';
  }

  /* ---------- cart ---------- */
  function getCart() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function setCart(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} renderCart(); document.dispatchEvent(new CustomEvent('gates:cart')); }
  function cartCount() { return getCart().reduce(function (a, i) { return a + i.qty; }, 0); }
  function cartTotal() { return getCart().reduce(function (a, i) { return a + i.qty * i.price; }, 0); }
  function addToCart(item, open) {
    var c = getCart();
    var found = null;
    c.forEach(function (i) { if (i.key === item.key) found = i; });
    if (found) found.qty += item.qty; else c.push(item);
    setCart(c);
    if (open !== false) openDrawer();
    toast(item.name + ' added to cart');
  }
  function makeItem(p, qty, opts, price) {
    opts = opts || '';
    return { key: p.slug + (opts ? '|' + opts : ''), slug: p.slug, name: p.name, opts: opts, price: price == null ? p.price : price, qty: qty || 1, image: p.images[0], url: p.url };
  }

  /* ---------- layout ---------- */
  var NAV = [
    ['Shop', '/shop/'], ['Menu', '/menu/'], ['Locations', '/locations/'], ['Our Story', '/story/']
  ];
  function header() {
    var path = location.pathname;
    var links = NAV.map(function (n) { return '<a href="' + n[1] + '"' + (path.indexOf(n[1]) === 0 ? ' aria-current="page"' : '') + '>' + n[0] + '</a>'; }).join('');
    return '' +
      '<div class="announce"><div class="announce-track"><span><span class="ann-long">2 Pack of 18 oz Sauce only $20. Shipping included with code </span><span class="ann-short">2 Pack of 18 oz Sauce $20 · Code </span><b>2PackFreeShip</b></span><span class="dot">•</span><span>Kansas City Bar-B-Q since 1946</span><span class="dot">•</span><span>"Hi, May I Help You?"</span></div></div>' +
      '<header class="site-header"><div class="wrap header-in">' +
      '<button class="icon-btn menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">' + ICON.menu + '</button>' +
      '<a class="logo" href="/" aria-label="Gates Bar-B-Q home"><img src="/assets/images/logo.webp" alt="Gates Bar-B-Q" width="438" height="249"></a>' +
      '<nav class="main-nav" aria-label="Main">' + links + '<a class="nav-cta" href="/product/2-pack-18-oz-sauce/">Shop the 2 Pack</a></nav>' +
      '<button class="icon-btn cart-btn" aria-label="Open cart">' + ICON.cart + '<span class="cart-count" data-count>0</span></button>' +
      '</div>' +
      '<nav class="mobile-nav" id="mobile-nav" aria-label="Mobile" hidden>' + links + '<a href="/checkout/">Cart &amp; Checkout</a><a class="btn btn-primary" href="' + ORDER_URL + '" target="_blank" rel="noopener">Order Carry Out</a></nav>' +
      '</header>';
  }
  function footer() {
    return '' +
      '<section class="cta-band"><div class="wrap cta-band-in"><div><p class="eyebrow light">Hungry right now?</p><h2>Order carry out from your nearest Gates</h2></div><a class="btn btn-light" href="' + ORDER_URL + '" target="_blank" rel="noopener">Order Carry Out</a></div></section>' +
      '<footer class="site-footer"><div class="wrap footer-grid">' +
      '<div class="footer-brand"><img src="/assets/images/logo.webp" alt="Gates Bar-B-Q" width="438" height="249"><p>Family owned Kansas City Bar-B-Q since 1946. Known for the red roof, the Struttin\u2019 Man, and the greeting "Hi, May I Help You?"</p>' +
      '<div class="socials"><a href="https://www.facebook.com/GatesBBQ/" target="_blank" rel="noopener">Facebook</a><a href="https://www.instagram.com/gatesbbqkc/" target="_blank" rel="noopener">Instagram</a></div></div>' +
      '<div><h3>Shop</h3><a href="/shop/">All products</a><a href="/shop/?cat=sauces">Bar-B-Q Sauces</a><a href="/shop/?cat=rubs">Seasonings</a><a href="/shop/?cat=gifts">Gift Packs</a><a href="/shop/?cat=merch">Apparel</a></div>' +
      '<div><h3>Visit</h3><a href="/menu/">Menu</a><a href="/locations/">Locations</a><a href="/story/">Gates History</a><a href="' + ORDER_URL + '" target="_blank" rel="noopener">Order Carry Out</a></div>' +
      '<div><h3>Help</h3><p>Order today: <a href="tel:18006627427">(800) 662-RIBS (7427)</a></p><p>Ships by UPS. No P.O. Boxes.</p><p>Returns accepted in good condition.</p></div>' +
      '</div><div class="wrap footer-bottom"><span>© 2026 Gates and Sons Bar B.Q. Redesign preview.</span><span>Preview site. Not the live gatesbbq.com.</span></div></footer>';
  }
  function drawer() {
    return '<div class="drawer-overlay" data-close-drawer hidden></div>' +
      '<aside class="drawer" id="cart-drawer" aria-label="Shopping cart" aria-hidden="true" role="dialog">' +
      '<div class="drawer-head"><h2>Your Cart <span data-count-label></span></h2><button class="icon-btn" data-close-drawer aria-label="Close cart">' + ICON.close + '</button></div>' +
      '<div class="ship-note" data-shipnote></div>' +
      '<div class="drawer-body" data-cart-body></div>' +
      '<div class="drawer-foot" data-cart-foot></div>' +
      '</aside><div class="toast" role="status" aria-live="polite"></div>' +
      '<div class="video-modal" id="video-modal" hidden role="dialog" aria-modal="true" aria-label="Video player"><button class="icon-btn video-close" data-close-video aria-label="Close video">' + ICON.close + '</button><div class="video-frame" data-video-frame></div></div>';
  }

  var UPSELLS = ['gates-seasoning-original', '18-oz-bbq-sauce-original', 'gates-seasoning-hot-spicy', 'gates-bar-b-q-hat'];

  function renderCart() {
    var c = getCart();
    var n = cartCount();
    $$('[data-count]').forEach(function (el) { el.textContent = n; el.classList.toggle('has', n > 0); });
    $$('[data-count-label]').forEach(function (el) { el.textContent = n ? '(' + n + ')' : ''; });
    var body = $('[data-cart-body]'); if (!body) return;
    var foot = $('[data-cart-foot]'); var note = $('[data-shipnote]');
    if (!c.length) {
      body.innerHTML = '<div class="cart-empty"><p>Your cart is empty.</p><a class="btn btn-primary" href="/shop/">Shop sauces &amp; rubs</a></div>';
      foot.innerHTML = '';
      note.innerHTML = '';
      return;
    }
    body.innerHTML = c.map(function (i, idx) {
      return '<div class="cart-line" data-idx="' + idx + '"><a href="' + i.url + '" class="cart-thumb"><img src="' + i.image + '" alt="' + esc(i.name) + '" width="750" height="500"></a>' +
        '<div class="cart-info"><a href="' + i.url + '" class="cart-name">' + esc(i.name) + '</a>' + (i.opts ? '<div class="cart-opts">' + esc(i.opts) + '</div>' : '') +
        '<div class="cart-row"><div class="qty qty-sm"><button data-dec aria-label="Decrease quantity">−</button><span>' + i.qty + '</span><button data-inc aria-label="Increase quantity">+</button></div>' +
        '<button class="link-btn" data-remove>Remove</button></div></div>' +
        '<div class="cart-price">' + money(i.price * i.qty) + '</div></div>';
    }).join('') + upsellHtml(c);
    var codes = [];
    c.forEach(function (i) { var p = G.bySlug(i.slug); if (p && p.code && codes.indexOf(p.code) < 0) codes.push(p.code); });
    note.innerHTML = codes.length ? ICON.truck + '<span>Shipping included on eligible packs with code <b>' + codes.join('</b> or <b>') + '</b> at checkout.</span>' : ICON.truck + '<span>Ships by UPS in about 7 to 10 business days.</span>';
    foot.innerHTML = '<div class="subtotal"><span>Subtotal</span><b>' + money(cartTotal()) + '</b></div><p class="fine">Shipping and taxes calculated at checkout.</p>' +
      '<a class="btn btn-primary btn-block" href="/checkout/" data-checkout>Proceed to Checkout</a><button class="link-btn center" data-close-drawer>Continue shopping</button>';
  }
  function upsellHtml(c) {
    var inCart = c.map(function (i) { return i.slug; });
    var ups = UPSELLS.map(G.bySlug).filter(function (p) { return p && inCart.indexOf(p.slug) < 0; }).slice(0, 2);
    if (!ups.length) return '';
    return '<div class="upsell"><h3>Pair it with</h3>' + ups.map(function (p) {
      return '<div class="upsell-item"><a href="' + p.url + '"><img src="' + p.images[0] + '" alt="' + esc(p.name) + '" width="750" height="500"></a><div><a href="' + p.url + '">' + esc(p.name) + '</a><div class="price">' + money(p.price) + '</div></div><button class="btn btn-outline btn-sm" data-upsell="' + p.slug + '">+ Add</button></div>';
    }).join('') + '</div>';
  }

  function openDrawer() { var d = $('#cart-drawer'); if (!d) return; d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); var o = $('.drawer-overlay'); o.hidden = false; requestAnimationFrame(function () { o.classList.add('show'); }); document.body.classList.add('no-scroll'); }
  function closeDrawer() { var d = $('#cart-drawer'); if (!d) return; d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); var o = $('.drawer-overlay'); o.classList.remove('show'); setTimeout(function () { o.hidden = true; }, 250); document.body.classList.remove('no-scroll'); }
  var toastT;
  function toast(msg) { var t = $('.toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2200); }

  /* ---------- product cards ---------- */
  function needsChoice(p) { return !!(p.mix || p.variants); }
  function card(p) {
    var price = p.priceLabel ? p.priceLabel : money(p.price);
    var action = needsChoice(p)
      ? '<a class="btn btn-dark btn-sm btn-block" href="' + p.url + '">Choose options</a>'
      : '<button class="btn btn-dark btn-sm btn-block" data-quick-add="' + p.slug + '">Add to cart</button>';
    return '<article class="card" data-slug="' + p.slug + '">' +
      '<a class="card-media" href="' + p.url + '">' + (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') + '<img src="' + p.images[0] + '" alt="' + esc(p.name) + '" loading="lazy" width="750" height="500"></a>' +
      '<div class="card-body"><a class="card-title" href="' + p.url + '">' + esc(p.name) + '</a><div class="card-price">' + price + (p.code ? ' <span class="code-note">with code ' + p.code + '</span>' : '') + '</div>' + action + '</div></article>';
  }
  function renderLists() {
    $$('[data-products]').forEach(function (el) {
      var slugs = (el.getAttribute('data-products') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      var list = slugs.length ? slugs.map(G.bySlug).filter(Boolean) : G.products;
      var limit = parseInt(el.getAttribute('data-limit') || '0', 10);
      if (limit) list = list.slice(0, limit);
      el.innerHTML = list.map(card).join('');
    });
  }

  /* ---------- reviews / videos / locations ---------- */
  function reviewCard(r) {
    return '<article class="review"><div class="review-top">' + stars(r.stars) + '<span class="gsrc">' + ICON.g + ' Google review</span></div>' +
      '<p class="review-text">"' + esc(r.text) + '"</p><div class="review-by"><span class="avatar">' + esc(r.name.charAt(0).toUpperCase()) + '</span><div><b>' + esc(r.name) + '</b><span>' + esc(r.when) + ' · ' + esc(r.loc) + '</span></div></div></article>';
  }
  function ugcCard(r) {
    return '<article class="review ugc"><div class="review-top"><span class="gsrc yt">▶ YouTube</span></div><p class="review-text">"' + esc(r.text) + '"</p><div class="review-by"><span class="avatar dark">' + esc(r.name.charAt(1).toUpperCase()) + '</span><div><b>' + esc(r.name) + '</b><span>' + esc(r.src) + '</span></div></div></article>';
  }
  function videoCard(v) {
    return '<button class="video-card ' + v.kind + '" data-video="' + v.id + '" data-kind="' + v.kind + '" aria-label="Play video: ' + esc(v.title) + '"><img src="' + v.thumb + '" alt="' + esc(v.title) + '" loading="lazy"><span class="play">' + ICON.play + '</span><span class="video-meta"><b>' + esc(v.title) + '</b><span>' + esc(v.channel) + ' · ' + esc(v.meta) + '</span></span></button>';
  }
  function renderDynamic() {
    $$('[data-reviews]').forEach(function (el) { var n = parseInt(el.getAttribute('data-reviews') || '6', 10); el.innerHTML = G.reviews.slice(0, n).map(reviewCard).join(''); });
    $$('[data-ugc]').forEach(function (el) { el.innerHTML = G.ugc.map(ugcCard).join(''); });
    $$('[data-videos]').forEach(function (el) { el.innerHTML = G.videos.map(videoCard).join(''); });
    $$('[data-locations]').forEach(function (el) {
      var n = parseInt(el.getAttribute('data-locations') || '5', 10);
      var full = el.hasAttribute('data-full');
      el.innerHTML = G.locations.slice(0, n).map(function (l) {
        var map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Gates Bar-B-Q ' + l.addr);
        return '<article class="loc"><a href="' + map + '" target="_blank" rel="noopener" class="loc-img"><img src="' + l.img + '" alt="' + esc(l.name) + ' building" loading="lazy" width="834" height="500"></a><div class="loc-body"><h3>' + esc(l.name) + '</h3>' +
          (l.rating ? '<div class="loc-rating">' + stars(l.rating) + ' <b>' + l.rating.toFixed(1) + '</b> <span>(' + l.count + ' Google ratings)</span></div>' : '') +
          '<p class="loc-addr">' + ICON.pin + esc(l.addr) + '</p><p><a href="tel:' + l.phone.replace(/\D/g, '') + '">' + l.phone + '</a></p>' +
          (full ? '<ul class="hours">' + l.hours.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : '<p class="hours-short">' + esc(l.hours[0]) + '</p>') +
          (full && l.note ? '<p class="fine">' + esc(l.note) + '</p>' : '') +
          '<div class="loc-actions"><a class="btn btn-outline btn-sm" href="' + map + '" target="_blank" rel="noopener">Get directions</a><a class="btn btn-dark btn-sm" href="' + ORDER_URL + '" target="_blank" rel="noopener">Order carry out</a></div></div></article>';
      }).join('');
    });
  }

  function openVideo(id, kind) {
    var m = $('#video-modal'); var f = $('[data-video-frame]', m);
    f.className = 'video-frame ' + kind;
    f.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&playsinline=1" title="Gates Bar-B-Q video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    m.hidden = false; document.body.classList.add('no-scroll');
  }
  function closeVideo() { var m = $('#video-modal'); if (!m) return; m.hidden = true; $('[data-video-frame]', m).innerHTML = ''; document.body.classList.remove('no-scroll'); }

  /* ---------- shop ---------- */
  function initShop() {
    var grid = $('#shop-grid'); if (!grid) return;
    var params = new URLSearchParams(location.search);
    var cat = params.get('cat') || 'all';
    function draw() {
      var list = G.products.filter(function (p) { return cat === 'all' || p.cats.indexOf(cat) >= 0; });
      grid.innerHTML = list.map(card).join('');
      $('#shop-count').textContent = list.length + (list.length === 1 ? ' product' : ' products');
      $$('.filter').forEach(function (b) { var on = b.getAttribute('data-cat') === cat; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    }
    $$('.filter').forEach(function (b) { b.addEventListener('click', function () { cat = b.getAttribute('data-cat'); history.replaceState(null, '', cat === 'all' ? location.pathname : '?cat=' + cat); draw(); }); });
    draw();
  }

  /* ---------- product page ---------- */
  function initProduct() {
    var root = $('#pdp'); if (!root) return;
    var slug = root.getAttribute('data-slug') || new URLSearchParams(location.search).get('slug') || '2-pack-18-oz-sauce';
    var p = G.bySlug(slug);
    if (!p) {
      root.innerHTML = '<div class="wrap section center"><h1>Product not found</h1><p>That product is not in the shop.</p><a class="btn btn-primary" href="/shop/">Back to shop</a></div>';
      return;
    }
    document.title = p.name + ' | Gates Bar-B-Q';
    var flagship = p.slug === '2-pack-18-oz-sauce';
    var state = { qty: 1, mix: {}, variants: {} };
    if (p.variants) p.variants.forEach(function (v) { if (v.options.length === 1) state.variants[v.name] = v.options[0]; });

    var gallery = '<div class="gallery"><div class="gallery-main" data-gallery-main>' + p.images.map(function (im, i) { return '<div class="g-slide"><img src="' + im + '" alt="' + esc(p.name) + (p.images.length > 1 ? ', photo ' + (i + 1) : '') + '" width="750" height="500"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + '></div>'; }).join('') + '</div>' +
      (p.badge ? '<span class="badge big">' + esc(p.badge) + '</span>' : '') +
      (p.images.length > 1 ? '<div class="thumbs">' + p.images.map(function (im, i) { return '<button class="thumb' + (i === 0 ? ' active' : '') + '" data-thumb="' + i + '" aria-label="Show photo ' + (i + 1) + '"><img src="' + im + '" alt="" width="750" height="500"></button>'; }).join('') + '</div>' : '') + '</div>';

    var priceHtml = '<div class="pdp-price"><span data-price>' + (p.priceLabel || money(p.price)) + '</span>' + (p.code ? '<span class="pill-deal">Shipping included with code ' + p.code + '</span>' : '') + '</div>';

    var opts = '';
    if (p.mix) {
      opts = '<div class="opt-block" data-mix><div class="opt-head"><span class="opt-label">Choose your flavors</span><span class="opt-status" data-mix-status>0 of ' + p.mix.total + ' picked</span></div>' +
        p.mix.groups.map(function (g) {
          return '<div class="mix-group"><div class="mix-label">' + esc(g.label) + '</div>' + g.options.map(function (o) {
            var k = g.label + ': ' + o;
            return '<div class="mix-row"><span class="fl-dot fl-' + o.toLowerCase().replace(/[^a-z]/g, '') + '"></span><span class="mix-name">' + esc(o) + '</span><div class="qty qty-sm"><button data-mix-dec="' + esc(k) + '" aria-label="Fewer ' + esc(o) + '">−</button><span data-mix-n="' + esc(k) + '">0</span><button data-mix-inc="' + esc(k) + '" aria-label="More ' + esc(o) + '">+</button></div></div>';
          }).join('') + '</div>';
        }).join('') + '<button class="link-btn" data-mix-reset>Reset flavors</button></div>';
    } else if (p.variants) {
      opts = p.variants.map(function (v) {
        return '<div class="opt-block"><div class="opt-head"><span class="opt-label">' + esc(v.name) + '</span><span class="opt-status" data-var-label="' + esc(v.name) + '">' + esc(state.variants[v.name] || 'Pick one') + '</span></div><div class="chips' + (v.swatch ? ' swatches' : '') + '">' +
          v.options.map(function (o) { return '<button class="chip' + (state.variants[v.name] === o ? ' active' : '') + '" data-var="' + esc(v.name) + '" data-val="' + esc(o) + '"' + (v.swatch ? ' data-swatch="' + o.toLowerCase() + '"' : '') + '>' + (v.swatch ? '<span class="sw sw-' + o.toLowerCase() + '"></span>' : '') + esc(o) + '</button>'; }).join('') + '</div></div>';
      }).join('');
    }

    var bullets = flagship ? [
      'Two 18 oz bottles, mix or match your flavors',
      'Shipping included with code 2PackFreeShip',
      'The same Gates sauce served in our KC restaurants since 1946',
      'Great on ribs, burnt ends, beef, chicken and fries'
    ] : (p.cats.indexOf('merch') >= 0 ? ['Official Gates Bar-B-Q gear', 'Show off your KC BBQ pride'] : (p.cats.indexOf('rubs') >= 0 && p.cats.indexOf('sauces') < 0 ? ['Gates Seasoning, straight from Kansas City', 'For ribs, chicken, beef and more'] : ['Real Gates Bar-B-Q, straight from Kansas City', 'Kansas City Bar-B-Q since 1946']));

    var info = '<div class="pdp-info">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/shop/">Shop</a> / <span>' + esc(p.name) + '</span></nav>' +
      '<h1>' + esc(p.name) + '</h1>' +
      '<a class="rating-anchor" href="#reviews">' + stars(4.1) + '<b>4.1</b><span>17,282 Google ratings across 4 KC locations</span></a>' +
      priceHtml +
      '<p class="tagline">' + esc(p.tagline || '') + '</p>' +
      opts +
      '<div class="buy-row"><div class="qty"><button data-qty-dec aria-label="Decrease quantity">−</button><span data-qty>1</span><button data-qty-inc aria-label="Increase quantity">+</button></div>' +
      '<button class="btn btn-primary btn-lg" data-add>Add to cart · <span data-line-price>' + money(p.price) + '</span></button></div>' +
      '<button class="btn btn-dark btn-lg btn-block" data-buy>Buy it now</button>' +
      '<p class="form-msg" data-msg role="alert"></p>' +
      '<ul class="bullets">' + bullets.map(function (b) { return '<li>' + ICON.check + '<span>' + esc(b) + '</span></li>'; }).join('') + '</ul>' +
      '<div class="trust-badges"><div>' + ICON.flame + '<span>KC original<br>since 1946</span></div><div>' + ICON.shield + '<span>Backed 100%<br>by Gates</span></div><div>' + ICON.truck + '<span>Ships by UPS<br>7 to 10 days</span></div><div>' + ICON.star + '<span>17,282<br>Google ratings</span></div></div>' +
      '<div class="accordions">' +
      '<details open><summary>Details</summary><div class="acc-body"><p>' + esc(p.desc) + '</p>' + (Object.keys(p.details || {}).length ? '<table class="specs">' + Object.keys(p.details).map(function (k) { return '<tr><th>' + esc(k) + '</th><td>' + esc(p.details[k]) + '</td></tr>'; }).join('') + '</table>' : '') + '</div></details>' +
      '<details><summary>Shipping &amp; Returns</summary><div class="acc-body"><p>Gates Bar-B-Q stands behind their product 100%. If at any time you order something you are not happy with, you can return it and we will refund your money. The product you return must be in good condition.</p><p>All orders should arrive in approximately 7 to 10 business days. We use UPS to ship our products and they do not ship to a P.O. Box, Army Post Office (APO), or a Fleet Post Office (FPO).</p>' + (p.code ? '<p>This pack ships with shipping included when you use code <b>' + p.code + '</b>.</p>' : '') + '</div></details>' +
      '<details><summary>About Gates</summary><div class="acc-body"><p>Gates Bar-B-Q is a family owned company and a Kansas City original with our unique red roof design and "Struttin\u2019 Man" in full tuxedo and top hat. <a href="/story/">Read our story since 1946</a>.</p></div></details>' +
      '</div></div>';

    root.innerHTML = '<section class="pdp wrap">' + gallery + info + '</section>' +
      '<div class="sticky-atc" data-sticky><img src="' + p.images[0] + '" alt="" width="750" height="500"><div class="sticky-info"><b>' + esc(p.name) + '</b><span data-sticky-price>' + (p.priceLabel || money(p.price)) + '</span></div><button class="btn btn-primary" data-sticky-add>Add to cart</button></div>';

    // gallery thumbs + swipe sync
    var main = $('[data-gallery-main]', root);
    $$('[data-thumb]', root).forEach(function (t) { t.addEventListener('click', function () { var i = +t.getAttribute('data-thumb'); main.scrollTo({ left: i * main.clientWidth, behavior: 'smooth' }); }); });
    main.addEventListener('scroll', function () { var i = Math.round(main.scrollLeft / main.clientWidth); $$('[data-thumb]', root).forEach(function (t, k) { t.classList.toggle('active', k === i); }); });

    function unitPrice() {
      if (p.variants) { var pv = p.variants.filter(function (v) { return v.priceFromOption; })[0]; if (pv && state.variants[pv.name]) return parseFloat(state.variants[pv.name].replace('$', '')); }
      return p.price;
    }
    function mixCount() { return Object.keys(state.mix).reduce(function (a, k) { return a + state.mix[k]; }, 0); }
    function refresh() {
      $('[data-qty]', root).textContent = state.qty;
      var up = unitPrice();
      var lp = money(up * state.qty);
      $('[data-line-price]', root).textContent = lp;
      var sp = $('[data-sticky-price]'); if (sp) sp.textContent = money(up);
      if (p.mix) {
        var n = mixCount(); var st = $('[data-mix-status]', root);
        st.textContent = n + ' of ' + p.mix.total + ' picked';
        st.classList.toggle('done', n === p.mix.total);
        $$('[data-mix-n]', root).forEach(function (el) { el.textContent = state.mix[el.getAttribute('data-mix-n')] || 0; });
        $$('[data-mix-inc]', root).forEach(function (b) { b.disabled = n >= p.mix.total; });
      }
      if (p.variants && p.variants.some(function (v) { return v.priceFromOption; })) { $('[data-price]', root).textContent = p.variants.some(function (v) { return v.priceFromOption && state.variants[v.name]; }) ? money(up) : p.priceLabel; }
    }
    function selectionText() {
      if (p.mix) return Object.keys(state.mix).filter(function (k) { return state.mix[k] > 0; }).map(function (k) { return state.mix[k] + 'x ' + k; }).join(', ');
      if (p.variants) return p.variants.map(function (v) { return v.name + ': ' + state.variants[v.name]; }).join(', ');
      return '';
    }
    function valid() {
      var msg = $('[data-msg]', root);
      if (p.mix && mixCount() !== p.mix.total) { msg.textContent = 'Please pick ' + p.mix.total + ' items to continue. You have ' + mixCount() + '.'; $('[data-mix]', root).classList.add('attention'); $('[data-mix]', root).scrollIntoView({ behavior: 'smooth', block: 'center' }); return false; }
      if (p.variants) { for (var i = 0; i < p.variants.length; i++) { if (!state.variants[p.variants[i].name]) { msg.textContent = 'Please pick a ' + p.variants[i].name.toLowerCase() + '.'; return false; } } }
      msg.textContent = ''; return true;
    }
    function add(goCheckout) {
      if (!valid()) { if (goCheckout && p.mix) return; if (!goCheckout) return; return; }
      addToCart(makeItem(p, state.qty, selectionText(), unitPrice()), !goCheckout);
      if (goCheckout) location.href = '/checkout/';
    }

    root.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.hasAttribute('data-qty-inc')) state.qty++;
      else if (t.hasAttribute('data-qty-dec')) state.qty = Math.max(1, state.qty - 1);
      else if (t.hasAttribute('data-mix-inc')) { var k = t.getAttribute('data-mix-inc'); if (mixCount() < p.mix.total) state.mix[k] = (state.mix[k] || 0) + 1; $('[data-mix]', root).classList.remove('attention'); }
      else if (t.hasAttribute('data-mix-dec')) { var k2 = t.getAttribute('data-mix-dec'); if (state.mix[k2]) state.mix[k2]--; }
      else if (t.hasAttribute('data-mix-reset')) state.mix = {};
      else if (t.hasAttribute('data-var')) { var vn = t.getAttribute('data-var'); state.variants[vn] = t.getAttribute('data-val'); $$('[data-var="' + vn + '"]', root).forEach(function (b) { b.classList.toggle('active', b === t); }); $('[data-var-label="' + vn + '"]', root).textContent = state.variants[vn]; }
      else if (t.hasAttribute('data-add')) add(false);
      else if (t.hasAttribute('data-buy')) add(true);
      else return;
      refresh();
    });
    $('[data-sticky-add]').addEventListener('click', function () { add(false); });

    // sticky bar visibility: show after the main add button scrolls out of view (mobile)
    var buyRow = $('.buy-row', root); var sticky = $('[data-sticky]');
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { var e = en[0]; sticky.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0); }, { threshold: 0 }).observe(buyRow);
    }
    refresh();

    // related
    var rel = $('#related');
    if (rel) {
      var relSlugs = flagship ? ['2-pack-18-oz-sauce-seasoning', 'combo-pack-2-18oz-bbq-sauce-1-seasoning-flavor-of-choice-custom-select', 'gates-seasoning-original', 'gift-pack-3-18oz-bbq-sauce']
        : G.products.filter(function (x) { return x.slug !== p.slug && x.cats.some(function (c) { return p.cats.indexOf(c) >= 0; }); }).slice(0, 4).map(function (x) { return x.slug; });
      rel.innerHTML = relSlugs.map(G.bySlug).filter(Boolean).map(card).join('');
    }
  }

  /* ---------- checkout ---------- */
  function initCheckout() {
    var root = $('#checkout'); if (!root) return;
    function draw() {
      var c = getCart();
      var items = $('#co-items');
      if (!c.length) {
        items.innerHTML = '<div class="cart-empty"><p>Your cart is empty.</p><a class="btn btn-primary" href="/shop/">Shop sauces &amp; rubs</a></div>';
        $('#co-summary').innerHTML = '';
        $('#co-form-wrap').hidden = true;
        return;
      }
      $('#co-form-wrap').hidden = false;
      items.innerHTML = c.map(function (i, idx) {
        return '<div class="cart-line" data-idx="' + idx + '"><a href="' + i.url + '" class="cart-thumb"><img src="' + i.image + '" alt="' + esc(i.name) + '" width="750" height="500"><span class="thumb-qty">' + i.qty + '</span></a>' +
          '<div class="cart-info"><a href="' + i.url + '" class="cart-name">' + esc(i.name) + '</a>' + (i.opts ? '<div class="cart-opts">' + esc(i.opts) + '</div>' : '') + '<div class="cart-row"><div class="qty qty-sm"><button data-dec aria-label="Decrease quantity">−</button><span>' + i.qty + '</span><button data-inc aria-label="Increase quantity">+</button></div><button class="link-btn" data-remove>Remove</button></div></div>' +
          '<div class="cart-price">' + money(i.price * i.qty) + '</div></div>';
      }).join('');
      var codes = [];
      c.forEach(function (i) { var p = G.bySlug(i.slug); if (p && p.code && codes.indexOf(p.code) < 0) codes.push(p.code); });
      $('#co-summary').innerHTML = '<div class="sum-row"><span>Subtotal</span><b>' + money(cartTotal()) + '</b></div><div class="sum-row"><span>Shipping</span><span>' + (codes.length ? 'Included with code ' + codes.join(' or ') : 'Calculated by Gates') + '</span></div><div class="sum-row total"><span>Total</span><b>' + money(cartTotal()) + '</b></div>' + (codes.length ? '' : '<p class="fine">Shipping is calculated by Gates at checkout on the live store.</p>');
    }
    draw();
    document.addEventListener('gates:cart', draw);
    var form = $('#co-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      $$('[required]', form).forEach(function (f) { var bad = !f.value.trim() || (f.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value)); f.classList.toggle('invalid', bad); if (bad) ok = false; });
      var msg = $('#co-msg');
      if (!ok) { msg.textContent = 'Please fill in the highlighted fields.'; return; }
      msg.textContent = '';
      var c = getCart();
      $('#co-done').hidden = false;
      $('#co-done').innerHTML = '<h2>Thanks, ' + esc($('#co-first').value.trim()) + '! This is a preview demo.</h2><p>No payment was processed and no order was placed. Your demo order had ' + c.reduce(function (a, i) { return a + i.qty; }, 0) + ' item(s) totaling ' + money(cartTotal()) + '.</p><a class="btn btn-primary" href="/shop/">Keep shopping</a>';
      $('#co-done').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- email ---------- */
  function initEmail() {
    $$('form[data-email]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var inp = $('input', f); var msg = f.parentNode.querySelector('.email-msg');
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value)) { msg.textContent = 'Please enter a valid email.'; return; }
        msg.textContent = 'Thanks! This preview does not send emails yet. On the live site this will sign you up for Gates deals.';
        inp.value = '';
      });
    });
  }

  /* ---------- global events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('.cart-btn')) { openDrawer(); return; }
    if (t.closest('[data-close-drawer]')) { closeDrawer(); return; }
    if (t.closest('.menu-btn')) { var b = t.closest('.menu-btn'); var nav = $('#mobile-nav'); var open = nav.hidden; nav.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false'); return; }
    if (t.closest('[data-close-video]') || t.id === 'video-modal') { closeVideo(); return; }
    var v = t.closest('[data-video]'); if (v) { openVideo(v.getAttribute('data-video'), v.getAttribute('data-kind')); return; }
    var q = t.closest('[data-quick-add]'); if (q) { var p = G.bySlug(q.getAttribute('data-quick-add')); if (p) addToCart(makeItem(p, 1)); return; }
    var u = t.closest('[data-upsell]'); if (u) { var p2 = G.bySlug(u.getAttribute('data-upsell')); if (p2) addToCart(makeItem(p2, 1), false); return; }
    var line = t.closest('.cart-line');
    if (line && (t.closest('[data-inc]') || t.closest('[data-dec]') || t.closest('[data-remove]'))) {
      var c = getCart(); var idx = +line.getAttribute('data-idx');
      if (!c[idx]) return;
      if (t.closest('[data-inc]')) c[idx].qty++;
      else if (t.closest('[data-dec]')) { c[idx].qty--; if (c[idx].qty <= 0) c.splice(idx, 1); }
      else c.splice(idx, 1);
      setCart(c);
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDrawer(); closeVideo(); } });

  function boot() {
    var h = $('#site-header'); if (h) h.outerHTML = header();
    var f = $('#site-footer'); if (f) f.outerHTML = footer();
    document.body.insertAdjacentHTML('beforeend', drawer());
    renderLists(); renderDynamic(); renderCart();
    initShop(); initProduct(); initCheckout(); initEmail();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
