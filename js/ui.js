/* ============================================================
   MDUI — shared chrome: icons, toasts, nav, cart drawer,
   quickview, search, footer, micro-interactions.
   ============================================================ */
window.MDUI = (function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const ICONS = {
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    minus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1.2 11.2a1.8 1.8 0 0 1-1.8 1.6H9a1.8 1.8 0 0 1-1.8-1.6L6 8Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.6 5 8.1 5c1.6 0 3 .8 3.9 2.1C12.9 5.8 14.3 5 15.9 5c2.5 0 4.6 2 4.6 4.6 0 3.7-3.5 6.9-8.5 10.9Z"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5 10-11"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9Z"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15Z"/><path d="M5 19c3-5 7-8 11-10"/></svg>`,
    truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7h11v9H2zM13 10h4l3 3v3h-7z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke-linecap="round"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 12l9-9 9 9-9 9Z" transform="rotate(45 12 12)"/><circle cx="9" cy="9" r="1.4" fill="currentColor" stroke="none"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6" stroke-linecap="round"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 8h3V4.5h-3A4.5 4.5 0 0 0 9.5 9v2.5H7V15h2.5v6.5H13V15h3l.5-3.5H13V9a1 1 0 0 1 1-1Z" stroke-linejoin="round"/></svg>`,
    pinterest: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M9.5 20l3-8.5M9 10.5A3.2 3.2 0 1 1 14 13c-1 .8-2.3.9-3 .3" stroke-linecap="round"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>`,
    card: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18"/><path d="M7 15h4" stroke-linecap="round"/></svg>`,
    wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18a2 2 0 0 1 2 2v2"/><path d="M4 7.5V17a2 2 0 0 0 2 2h13a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 19 10H6a2 2 0 0 1-2-2.5Z"/><circle cx="16.5" cy="14.5" r="1.2" fill="currentColor" stroke="none"/></svg>`,
    apple: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.9c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.9-1.6 0-3.1 1-4 2.4-1.7 2.9-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.6-3.7ZM14 5.6c.7-.8 1.1-1.9 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4Z"/></svg>`,
    gift: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="1.5"/><path d="M4 10h16M12 10v10M12 10s-4.5.3-5.5-2C5.6 6 8 4.5 9.5 5.7 11 6.8 12 10 12 10Zm0 0s4.5.3 5.5-2C18.4 6 16 4.5 14.5 5.7 13 6.8 12 10 12 10Z"/></svg>`
  };

  const money = (n) => "$" + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, "");

  const stars = (rating) => {
    const full = Math.round(rating);
    let out = `<span class="stars" role="img" aria-label="Rated ${rating} out of 5">`;
    for (let i = 0; i < 5; i++) out += `<span style="opacity:${i < full ? 1 : .25}">${ICONS.star}</span>`;
    return out + "</span>";
  };

  /* ---------- toast ---------- */
  function toast(msg, icon) {
    const stack = $("#toastStack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `${icon || ICONS.check}<span>${msg}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add("leaving");
      setTimeout(() => el.remove(), 450);
    }, 2800);
  }

  /* ---------- fly-to-cart micro interaction ---------- */
  function flyToCart(fromEl) {
    const target = $("#cartButton");
    if (!fromEl || !target || !fromEl.getBoundingClientRect) return;
    const a = fromEl.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const dot = document.createElement("div");
    dot.style.cssText = `position:fixed;z-index:430;left:${a.left + a.width / 2}px;top:${a.top + a.height / 2}px;
      width:14px;height:14px;border-radius:50%;background:var(--gold);pointer-events:none;
      box-shadow:0 0 0 4px rgba(195,154,75,.35);transition:all .7s cubic-bezier(.5,-0.2,.7,1.4);`;
    document.body.appendChild(dot);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      dot.style.left = (b.left + b.width / 2) + "px";
      dot.style.top = (b.top + b.height / 2) + "px";
      dot.style.width = "8px";
      dot.style.height = "8px";
      dot.style.opacity = ".4";
    }));
    setTimeout(() => {
      dot.remove();
      const btn = target;
      btn.classList.remove("pop");
      void btn.offsetWidth;
      btn.classList.add("pop");
    }, 700);
  }

  /* ---------- cart drawer ---------- */
  function renderCart() {
    const S = window.MDStore;
    const body = $("#cartDrawerBody");
    const foot = $("#cartDrawerFoot");
    const countEl = $("#cartDrawerCount");
    const badge = $("#cartBadge");
    const n = S.count();

    if (badge) {
      badge.textContent = n;
      badge.classList.toggle("zero", n === 0);
      if (n > 0) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
    }
    if (!body) return;
    if (countEl) countEl.textContent = n ? `(${n} item${n > 1 ? "s" : ""})` : "";

    if (!S.items.length) {
      body.innerHTML = `<div class="cart-empty">
        ${ICONS.cart.replace('viewBox', 'width="74" height="74" viewBox')}
        <p>Your basket is empty — let's fix that.</p>
        <a class="btn btn--sm" href="#/shop" data-close-cart>Explore Collections</a>
      </div>`;
      foot.innerHTML = "";
      return;
    }

    body.innerHTML = S.items.map(l => {
      const p = window.MDData.find(l.productId);
      if (!p) return "";
      const size = S.sizeFor(p, l.sizeId);
      const opts = [size.label, l.flavorId ? (window.MDData.FLAVORS[l.flavorId] || {}).label : null]
        .filter(Boolean).join(" · ");
      const tops = (l.toppingIds || []).map(t => (window.MDData.TOPPINGS.find(x => x.id === t) || {}).label).filter(Boolean);
      return `<article class="cart-line" data-key="${l.key}">
        <a class="cart-line__art" href="#/product/${p.id}" data-close-cart aria-label="${p.name}">${window.MDArt.render(p.art, p.variant)}</a>
        <div>
          <h3 class="cart-line__name">${p.name}</h3>
          <p class="cart-line__opts">${opts}${tops.length ? " + " + tops.join(", ") : ""}</p>
          ${l.message ? `<p class="cart-line__opts">“${l.message}”</p>` : ""}
          <div class="cart-line__controls">
            <div class="qty" role="group" aria-label="Quantity for ${p.name}">
              <button data-qty="-1" aria-label="Decrease quantity">${ICONS.minus}</button>
              <output>${l.qty}</output>
              <button data-qty="1" aria-label="Increase quantity">${ICONS.plus}</button>
            </div>
            <button class="cart-line__remove" data-remove>Remove</button>
          </div>
        </div>
        <span class="cart-line__price">${money(S.lineTotal(l))}</span>
      </article>`;
    }).join("");

    const promo = S.promo();
    foot.innerHTML = `
      <div class="cart-subtotal"><span>Subtotal</span><b>${money(S.subtotal())}</b></div>
      ${promo ? `<div class="cart-subtotal small"><span>Code ${promo.code} applied</span><span>−${money(S.discount())}</span></div>` : ""}
      <a class="btn btn--wide" href="#/checkout" data-close-cart>Checkout ${ICONS.arrow}</a>
      <p class="cart-note">Complimentary delivery on orders over ${money(120)} · Taxes calculated at checkout</p>`;

    bindCartLines(body);
  }

  function bindCartLines(root) {
    const S = window.MDStore;
    $$("[data-qty]", root).forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const key = btn.closest(".cart-line").dataset.key;
        const line = S.items.find(l => l.key === key);
        if (!line) return;
        S.updateQty(key, line.qty + parseInt(btn.dataset.qty, 10));
        renderCart();
      });
    });
    $$("[data-remove]", root).forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const lineEl = btn.closest(".cart-line");
        lineEl.classList.add("removing");
        setTimeout(() => { S.remove(lineEl.dataset.key); renderCart(); }, 380);
      });
    });
  }

  function openCart() {
    renderCart();
    $("#cartDrawer").classList.add("open");
    $("#cartDrawer").setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    $$("#cartDrawer [data-close-cart]").forEach(el =>
      el.addEventListener("click", closeCart, { once: true }));
    const first = $("#cartDrawer .icon-btn");
    if (first) first.focus();
  }

  function closeCart() {
    $("#cartDrawer").classList.remove("open");
    $("#cartDrawer").setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  /* ---------- quickview ---------- */
  let lastFocus = null;

  function openQuickview(p) {
    const qv = $("#quickview");
    lastFocus = document.activeElement;
    const S = window.MDStore;
    qv.innerHTML = `
      <div class="quickview__scrim" data-close-qv></div>
      <article class="quickview__card" role="document">
        <button class="icon-btn quickview__close" data-close-qv aria-label="Close preview">${ICONS.x}</button>
        <div class="quickview__media">${window.MDArt.render(p.art, p.variant)}</div>
        <div class="quickview__body">
          <span class="card__cat">${catName(p.category)}</span>
          <h3 class="h2">${p.name}</h3>
          <div class="pdp__priceRow">${stars(p.rating)}<span class="small">${p.rating} · ${p.reviews} reviews</span></div>
          <p class="lead small">${p.short}</p>
          <p class="h3 gold">${money(p.price)}${p.compareAt ? ` <s class="small">${money(p.compareAt)}</s>` : ""}</p>
          <div class="pdp__cta">
            <button class="btn" id="qvAdd">Add to Basket ${ICONS.cart}</button>
            <a class="btn btn--ghost" href="#/product/${p.id}" data-close-qv>Full Details</a>
          </div>
        </div>
      </article>`;
    qv.classList.add("open");
    qv.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    $$("[data-close-qv]", qv).forEach(el => el.addEventListener("click", closeQuickview));
    $("#qvAdd", qv).addEventListener("click", (e) => {
      S.add({ productId: p.id, sizeId: (window.MDData.SIZES[p.sizes] || [{}])[0].id, qty: 1 });
      flyToCart(e.currentTarget);
      toast(`${p.name} added to your basket`);
      closeQuickview();
      setTimeout(openCart, 300);
    });
    $("#qvAdd", qv).focus();
  }

  function closeQuickview() {
    const qv = $("#quickview");
    qv.classList.remove("open");
    qv.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- search ---------- */
  function openSearch() {
    $("#searchOverlay").classList.add("open");
    $("#searchOverlay").setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    setTimeout(() => $("#searchInput").focus(), 60);
  }
  function closeSearch() {
    $("#searchOverlay").classList.remove("open");
    $("#searchOverlay").setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function runSearch(q) {
    const box = $("#searchResults");
    q = q.trim().toLowerCase();
    if (q.length < 2) { box.innerHTML = `<p class="search-empty">Type at least two letters…</p>`; return; }
    const hits = window.MDData.PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.includes(q) ||
      p.short.toLowerCase().includes(q)).slice(0, 7);
    if (!hits.length) {
      box.innerHTML = `<p class="search-empty">Nothing sweet matches “${q}”. Try “cake”, “croissant”…</p>`;
      return;
    }
    box.innerHTML = hits.map(p => `
      <a class="search-result" href="#/product/${p.id}" role="option" aria-label="${p.name}, ${money(p.price)}">
        <span class="sr-art">${window.MDArt.render(p.art, p.variant)}</span>
        <span class="sr-name">${p.name}</span>
        <span class="sr-price">${money(p.price)}</span>
      </a>`).join("");
    $$(".search-result", box).forEach(a => a.addEventListener("click", closeSearch));
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    const f = $("#contact");
    if (!f) return;
    f.innerHTML = `
      <div class="container">
        <div class="footer__main">
          <div class="footer__about">
            <a href="#/" class="footer__brand">${window.MDArt.monogram(42)}<span class="nav__brandText">Maison<em>Dorée</em></span></a>
            <p class="small">A luxury pâtisserie where French tradition meets New York nerve. Everything is baked in small batches, by hand, every single morning since 1987.</p>
            <div class="footer__socials">
              <a href="#/" aria-label="Instagram" title="Instagram">${ICONS.instagram}</a>
              <a href="#/" aria-label="Facebook" title="Facebook">${ICONS.facebook}</a>
              <a href="#/" aria-label="Pinterest" title="Pinterest">${ICONS.pinterest}</a>
            </div>
          </div>
          <nav aria-label="Collections">
            <h4>Collections</h4>
            <ul>
              ${window.MDData.CATEGORIES.map(c => `<li><a href="#/shop?category=${c.slug}">${c.name}</a></li>`).join("")}
              <li><a href="#/shop">All Products</a></li>
            </ul>
          </nav>
          <nav aria-label="Maison">
            <h4>The Maison</h4>
            <ul>
              <li><a href="#story" data-scroll>Our Story</a></li>
              <li><a href="#offers" data-scroll>Special Offers</a></li>
              <li><a href="#reviews" data-scroll>Reviews</a></li>
              <li><a href="#gallery" data-scroll>Instagram Gallery</a></li>
              <li><a href="#/shop?category=custom-cakes">Custom Cakes</a></li>
            </ul>
          </nav>
          <div>
            <h4>Visit &amp; Contact</h4>
            <ul class="footer__contact">
              <li>${ICONS.pin}<span>128 Rue des Délices, Fifth Avenue<br/>New York, NY 10028</span></li>
              <li>${ICONS.phone}<a href="tel:+12125550184">+1 (212) 555-0184</a></li>
              <li>${ICONS.mail}<a href="mailto:bonjour@maisondoree.example">bonjour@maisondoree.example</a></li>
              <li>${ICONS.clock}<span>Open daily · 7:00 — 21:00</span></li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} Maison Dorée Pâtisserie. Crafted with beurre and devotion.</span>
          <div class="footer__pay">
            <span>Visa</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>PayPal</span>
          </div>
        </div>
      </div>`;
  }

  const catName = (slug) => {
    const c = window.MDData.CATEGORIES.find(c => c.slug === slug);
    return c ? c.name : slug;
  };

  /* ---------- header behaviour ---------- */
  function initChrome() {
    const nav = $("#navbar");
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      nav.classList.toggle("scrolled", y > 40);
      if (Math.abs(y - lastY) > 6) {
        nav.classList.toggle("hidden", y > lastY && y > 320 && !$("#mobileMenu").classList.contains("open"));
        lastY = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const burger = $("#navBurger");
    const menu = $("#mobileMenu");
    burger.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("no-scroll", open);
    });
    $$("#mobileMenu a").forEach(a => a.addEventListener("click", () => {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
    }));

    $("#cartButton").addEventListener("click", openCart);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCart(); closeQuickview(); closeSearch();
        if (menu.classList.contains("open")) burger.click();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
    });

    document.body.addEventListener("click", (e) => {
      const el = e.target.closest("[data-scroll]");
      if (!el) return;
      const id = el.getAttribute("href");
      if (!id || !id.startsWith("#") || id.startsWith("#/")) return;
      e.preventDefault();
      const target = document.getElementById(id.slice(1));
      if (window.location.hash && window.location.hash.startsWith("#/")) {
        window.location.hash = "#/";
        setTimeout(() => smoothTo(target), 480);
      } else {
        smoothTo(target);
      }
    });

    const searchBtn = document.createElement("button");
    searchBtn.className = "nav__cart";
    searchBtn.setAttribute("aria-label", "Search products (Ctrl+K)");
    searchBtn.innerHTML = ICONS.search;
    searchBtn.addEventListener("click", openSearch);
    $("#navActionsWrap") || $(".nav__actions").prepend(searchBtn);

    $("#searchOverlay").addEventListener("click", (e) => {
      if (e.target === e.currentTarget) closeSearch();
    });
    $("#searchInput").addEventListener("input", (e) => runSearch(e.target.value));

    window.MDStore.onChange(() => { if ($("#cartDrawer").classList.contains("open")) renderCart(); });
  }

  function smoothTo(target) {
    if (!target) return;
    const y = target.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  return {
    $, $$, ICONS, money, stars, toast, flyToCart,
    openCart, closeCart, renderCart, openQuickview, closeQuickview,
    openSearch, closeSearch, renderFooter, initChrome, catName, smoothTo
  };
})();
