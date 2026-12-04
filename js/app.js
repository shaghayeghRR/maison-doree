/* ============================================================
   MDApp — hash router + bootstrap.
   Routes: #/ · #/shop · #/shop?category=x · #/product/:id
           #/checkout · #/confirmation/:orderId
   ============================================================ */
(function () {
  "use strict";

  const UI = window.MDUI;
  const app = () => document.getElementById("app");

  const TITLES = {
    home: "Maison Dorée — Luxury Pâtisserie & Bakery",
    shop: "Collections · Maison Dorée",
    product: "Maison Dorée",
    checkout: "Secure Checkout · Maison Dorée",
    confirmation: "Order Confirmed · Maison Dorée",
    notfound: "Not Found · Maison Dorée"
  };

  function parse() {
    const raw = window.location.hash || "#/";
    const [path, query] = raw.slice(1).split("?");
    const parts = path.split("/").filter(Boolean);
    const params = {};
    new URLSearchParams(query || "").forEach((v, k) => { params[k] = v; });
    return { name: parts[0] || "home", arg: parts[1] || null, params };
  }

  function setActiveNav(name) {
    UI.$$(".nav__link[data-nav], .mobile-menu__link[data-nav]").forEach(a => {
      a.classList.toggle("active", a.dataset.nav === name);
    });
  }

  function lightNav(route) {
    const nav = document.getElementById("navbar");
    const darkPages = route.name === "home" && !window.scrollY;
    nav.classList.toggle("on-light", route.name !== "home");
    nav.style.color = darkPages ? "" : "";
  }

  function renderRoute(route, animate) {
    const D = window.MDData;
    const S = window.MDStore;
    const paint = () => {
      const root = app();
      window.scrollTo(0, 0);

      if (route.name === "home") {
        root.innerHTML = window.MDPages.home();
        window.MDPages.bindHome(root);
        document.title = TITLES.home;
      } else if (route.name === "shop") {
        root.innerHTML = window.MDPagesShop.shop(route.params);
        window.MDPagesShop.bindShop(root);
        document.title = TITLES.shop;
      } else if (route.name === "product" && route.arg) {
        const p = D.find(route.arg);
        if (!p) { root.innerHTML = notFound(); document.title = TITLES.notfound; }
        else {
          root.innerHTML = window.MDPagesShop.product(p);
          window.MDPagesShop.bindProduct(root, p);
          document.title = `${p.name} · Maison Dorée`;
          injectProductLD(p);
        }
      } else if (route.name === "checkout") {
        if (!S.items.length) {
          root.innerHTML = emptyBasket();
          document.title = TITLES.checkout;
        } else {
          root.innerHTML = window.MDCheckout.render();
          window.MDCheckout.bind(root);
          document.title = TITLES.checkout;
        }
      } else if (route.name === "confirmation") {
        const order = S.getOrder(route.arg);
        root.innerHTML = window.MDPagesShop.confirmation(order);
        document.title = TITLES.confirmation;
      } else {
        root.innerHTML = notFound();
        document.title = TITLES.notfound;
      }

      setActiveNav(route.name === "product" ? "shop" : route.name === "checkout" || route.name === "confirmation" ? "" : route.name);
      lightNav(route);
      window.MDMotion.routeIn(root);
      app().focus({ preventScroll: true });
    };

    if (animate) window.MDMotion.curtainTransition(paint);
    else paint();
  }

  function notFound() {
    return `<section class="section" style="padding-top:calc(var(--nav-h) + 90px);text-align:center">
      <div class="container" style="display:grid;justify-items:center;gap:18px">
        <span class="eyebrow eyebrow--center">404 · crumb not found</span>
        <h1 class="h1">This page seems to have been <em>eaten</em></h1>
        <p class="lead" style="max-width:44ch">The link may be stale — but the ovens are always warm. Let's get you back to something delicious.</p>
        <a class="btn btn--gold" href="#/">Return to the maison</a>
      </div>
    </section>`;
  }

  function emptyBasket() {
    return `<section class="section" style="padding-top:calc(var(--nav-h) + 90px);text-align:center">
      <div class="container" style="display:grid;justify-items:center;gap:18px">
        <span class="eyebrow eyebrow--center">Checkout</span>
        <h1 class="h1">Your basket is <em>empty</em></h1>
        <p class="lead" style="max-width:46ch">Add a croissant or two — or perhaps the Opéra Royale — and we'll be right here to check you out.</p>
        <a class="btn btn--gold" href="#/shop">Browse the collections</a>
      </div>
    </section>`;
  }

  function injectProductLD(p) {
    const id = "ld-product";
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement("script");
      el.type = "application/ld+json";
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.name,
      description: p.short,
      category: UI.catName(p.category),
      offers: {
        "@type": "Offer",
        price: p.price,
        priceCurrency: "USD",
        availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
      },
      aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews }
    });
  }

  function boot() {
    window.MDMotion.init();
    UI.renderFooter();
    UI.initChrome();

    window.MDStore.onChange(() => {
      if (window.location.hash.startsWith("#/checkout") && !window.MDStore.items.length
          && !window.location.hash.startsWith("#/confirmation")) {
        renderRoute(parse(), false);
      }
    });

    window.addEventListener("hashchange", () => {
      UI.closeCart(); UI.closeQuickview(); UI.closeSearch();
      const burger = document.getElementById("navBurger");
      if (burger.getAttribute("aria-expanded") === "true") burger.click();
      renderRoute(parse(), true);
    });

    window.MDMotion.runPreloader().then(() => renderRoute(parse(), false));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
