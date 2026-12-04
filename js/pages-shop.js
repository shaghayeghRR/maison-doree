/* ============================================================
   MDPagesShop — shop grid, product detail, order confirmation.
   ============================================================ */
window.MDPagesShop = (function () {
  "use strict";

  const UI = () => window.MDUI;
  const D = () => window.MDData;
  const S = () => window.MDStore;

  /* ---------- SHOP ---------- */
  function shop(params) {
    params = params || {};
    const cat = params.category || null;
    const sort = params.sort || "featured";
    let list = D().byCategory(cat);
    if (sort === "price-asc") list = list.slice().sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = list.slice().sort((a, b) => b.price - a.price);
    else if (sort === "rating") list = list.slice().sort((a, b) => b.rating - a.rating);
    else list = list.slice().sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

    const catName = cat ? (D().CATEGORIES.find(c => c.slug === cat) || {}).name : null;

    return `
    <section class="shop-hero">
      <div class="container">
        <span class="eyebrow" data-reveal="up">Boutique · baked fresh daily</span>
        <h1 class="h1" data-split>${catName ? catName : "The entire <em>collection</em>"}</h1>
        <p class="lead" data-reveal="up" style="margin-top:14px">${catName ? (D().CATEGORIES.find(c => c.slug === cat) || {}).blurb : "Every croissant, cake and cookie below leaves our atelier by hand. Order by 2pm for same-day courier delivery across the city."}</p>
      </div>
    </section>
    <div class="container">
      <div class="filter-bar" role="region" aria-label="Filters">
        <span class="shop-count" aria-live="polite">${list.length} creation${list.length !== 1 ? "s" : ""}</span>
        <a class="chip ${!cat ? "active" : ""}" href="#/shop">All</a>
        ${D().CATEGORIES.map(c => `<a class="chip ${cat === c.slug ? "active" : ""}" href="#/shop?category=${c.slug}">${c.name}</a>`).join("")}
        <select id="shopSort" aria-label="Sort products">
          <option value="featured" ${sort === "featured" ? "selected" : ""}>Sort · Featured</option>
          <option value="price-asc" ${sort === "price-asc" ? "selected" : ""}>Price · Low to high</option>
          <option value="price-desc" ${sort === "price-desc" ? "selected" : ""}>Price · High to low</option>
          <option value="rating" ${sort === "rating" ? "selected" : ""}>Highest rated</option>
        </select>
      </div>
      <div class="grid grid--4" id="shopGrid" style="padding-bottom:20px">
        ${list.map((p, i) => window.MDPages.productCard(p, i)).join("")}
      </div>
    </div>`;
  }

  function bindShop(root) {
    window.MDPages.bindCards(root);
    const sel = UI().$("#shopSort", root);
    if (sel) sel.addEventListener("change", () => {
      const p = new URLSearchParams(window.location.hash.split("?")[1] || "");
      p.set("sort", sel.value);
      window.location.hash = "#/shop?" + p.toString();
    });
  }

  /* ---------- PRODUCT DETAIL ---------- */
  function product(p) {
    const sizes = D().SIZES[p.sizes] || D().SIZES.viennoiserie;
    const flavors = (p.flavors || []).map(f => D().FLAVORS[f]).filter(Boolean);
    const related = D().PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
    const relatedAny = related.length ? related : D().featured().filter(x => x.id !== p.id).slice(0, 4);
    const stockState = p.stock === 0 ? "out" : p.stock <= 6 ? "low" : "";

    return `
    <section class="pdp">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">Home</a><span>/</span>
          <a href="#/shop">${UI().catName(p.category)}</a><span>/</span>
          <span aria-current="page">${p.name}</span>
        </nav>
        <div class="pdp__grid">
          <div class="pdp__gallery" data-reveal="right">
            <div class="pdp__stage" id="pdpStage">
              ${p.badge ? `<span class="card__tag card__tag--gold" style="top:18px;left:18px">${p.badge}</span>` : ""}
              ${window.MDArt.render(p.art, p.variant)}
            </div>
            <div class="pdp__thumbs" role="group" aria-label="Product views">
              ${[p.variant, "vanilla", "rose", "pistachio"].map((v, i) => `
                <button class="pdp__thumb ${i === 0 ? "active" : ""}" data-thumb="${v}" aria-label="View ${i + 1}">
                  ${window.MDArt.render(p.art, v)}
                </button>`).join("")}
            </div>
          </div>
          <div class="pdp__info" data-reveal="left">
            <div>
              <span class="card__cat">${UI().catName(p.category)}</span>
              <h1 class="pdp__title">${p.name}</h1>
            </div>
            <div class="pdp__priceRow">
              ${UI().stars(p.rating)}
              <span class="small">${p.rating} · ${p.reviews} reviews</span>
              <span class="avail ${stockState}"><i></i>${p.stock === 0 ? "Sold out today" : p.stock <= 6 ? `Only ${p.stock} left today` : "Available today"}</span>
            </div>
            <p class="pdp__price" id="pdpPrice">${UI().money(p.price)}</p>
            <p class="lead">${p.description}</p>

            <div class="opt-group">
              <span class="opt-group__label" id="sizeLabel">Size</span>
              <div class="opt-row" role="radiogroup" aria-labelledby="sizeLabel">
                ${sizes.map((s, i) => `
                <button class="opt ${i === 0 ? "selected" : ""}" role="radio" aria-checked="${i === 0}" data-size="${s.id}" data-mult="${s.mult}">
                  ${s.label}<small>${s.serves}</small>
                </button>`).join("")}
              </div>
            </div>

            ${flavors.length ? `
            <div class="opt-group">
              <span class="opt-group__label" id="flavorLabel">Flavour</span>
              <div class="opt-row" role="radiogroup" aria-labelledby="flavorLabel">
                ${flavors.map((f, i) => `
                <button class="opt ${i === 0 ? "selected" : ""}" role="radio" aria-checked="${i === 0}" data-flavor="${f.id}">
                  ${f.label}<small>${f.add ? "+ " + UI().money(f.add) : "included"}</small>
                </button>`).join("")}
              </div>
            </div>` : ""}

            <div class="opt-group">
              <span class="opt-group__label">Finishing touches</span>
              <div class="opt-row">
                ${D().TOPPINGS.map(t => `
                <button class="opt" role="checkbox" aria-checked="false" data-topping="${t.id}" data-price="${t.price}">
                  ${t.label}<small>+ ${UI().money(t.price)}</small>
                </button>`).join("")}
              </div>
            </div>

            <div class="opt-group pdp__msg">
              <span class="opt-group__label" id="msgLabel">Special message on the plaque</span>
              <textarea id="pdpMessage" maxlength="80" placeholder="e.g. Happy Birthday, Camille — À ta santé! (optional)" aria-labelledby="msgLabel"></textarea>
            </div>

            <div class="pdp__cta">
              <div class="qty" role="group" aria-label="Quantity">
                <button id="pdpMinus" aria-label="Decrease quantity">−</button>
                <output id="pdpQty">1</output>
                <button id="pdpPlus" aria-label="Increase quantity">+</button>
              </div>
              <button class="btn btn--gold" id="pdpAdd" ${p.stock === 0 ? "disabled" : ""}>
                ${p.stock === 0 ? "Sold out" : `Add to basket · <span id="pdpTotal">${UI().money(p.price)}</span>`}
              </button>
            </div>

            <ul class="pdp__meta">
              <li>${UI().ICONS.truck}<span>Same-day courier delivery when ordered before 2pm · free over $120</span></li>
              <li>${UI().ICONS.leaf}<span>Made fresh this morning — nothing is ever frozen, nothing sits overnight</span></li>
              <li>${UI().ICONS.gift}<span>Arrives in our signature gold-embossed box, tied by hand</span></li>
            </ul>

            <div class="accordion">
              <details>
                <summary>Ingredients &amp; allergens</summary>
                <div>${p.ingredients} Prepared in a kitchen that handles gluten, nuts, dairy and eggs.</div>
              </details>
              <details>
                <summary>Storage &amp; serving</summary>
                <div>Best enjoyed the day of delivery. Store at room temperature, never refrigerate croissants. Cakes rest beautifully for 48 hours in a cool room.</div>
              </details>
              <details>
                <summary>Delivery &amp; returns</summary>
                <div>Same-day delivery across Manhattan, Brooklyn and Queens. Choose your two-hour delivery window at checkout. If anything arrives less than perfect, we replace it — no questions, no forms.</div>
              </details>
            </div>
          </div>
        </div>

        <section class="section" style="padding-bottom:0">
          <div class="section-head section-head--row">
            <div>
              <span class="eyebrow">Pairs beautifully with</span>
              <h2 class="h2">You may also love</h2>
            </div>
          </div>
          <div class="grid grid--4">
            ${relatedAny.map((r, i) => window.MDPages.productCard(r, i)).join("")}
          </div>
        </section>
      </div>
    </section>`;
  }

  function bindProduct(root, p) {
    const sizes = D().SIZES[p.sizes] || D().SIZES.viennoiserie;
    const state = { sizeId: sizes[0].id, flavorId: (p.flavors || [])[0] || null, toppings: [], qty: 1 };

    function recompute() {
      let unit = p.price * (sizes.find(s => s.id === state.sizeId) || sizes[0]).mult;
      if (state.flavorId && D().FLAVORS[state.flavorId]) unit += D().FLAVORS[state.flavorId].add;
      state.toppings.forEach(tid => {
        const t = D().TOPPINGS.find(x => x.id === tid);
        if (t) unit += t.price;
      });
      unit = Math.round(unit * 100) / 100;
      const totalEl = UI().$("#pdpTotal", root);
      const priceEl = UI().$("#pdpPrice", root);
      if (totalEl) totalEl.textContent = UI().money(unit * state.qty);
      if (priceEl) priceEl.textContent = UI().money(unit) + (p.compareAt ? `<s class="small">${UI().money(p.compareAt)}</s>` : "");
      return unit;
    }

    UI().$$("[data-size]", root).forEach(btn => btn.addEventListener("click", () => {
      UI().$$("[data-size]", root).forEach(b => { b.classList.remove("selected"); b.setAttribute("aria-checked", "false"); });
      btn.classList.add("selected"); btn.setAttribute("aria-checked", "true");
      state.sizeId = btn.dataset.size;
      recompute();
    }));
    UI().$$("[data-flavor]", root).forEach(btn => btn.addEventListener("click", () => {
      UI().$$("[data-flavor]", root).forEach(b => { b.classList.remove("selected"); b.setAttribute("aria-checked", "false"); });
      btn.classList.add("selected"); btn.setAttribute("aria-checked", "true");
      state.flavorId = btn.dataset.flavor;
      recompute();
    }));
    UI().$$("[data-topping]", root).forEach(btn => btn.addEventListener("click", () => {
      const id = btn.dataset.topping;
      const on = state.toppings.includes(id);
      if (on) state.toppings = state.toppings.filter(t => t !== id);
      else state.toppings.push(id);
      btn.classList.toggle("selected", !on);
      btn.setAttribute("aria-checked", String(!on));
      recompute();
    }));
    UI().$$("[data-thumb]", root).forEach(btn => btn.addEventListener("click", () => {
      UI().$$("[data-thumb]", root).forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const stage = UI().$("#pdpStage .art", root);
      if (stage) {
        stage.style.opacity = "0";
        stage.style.transform = "scale(.9)";
        setTimeout(() => {
          const holder = btn.firstElementChild;
          if (holder) {
            stage.outerHTML = holder.outerHTML.replace('viewBox="0 0 400 400"', 'viewBox="0 0 400 400"').replace('class="art"', 'class="art"');
            const art = UI().$("#pdpStage .art", root);
            if (art) { art.style.transition = "opacity .5s, transform .5s"; art.style.opacity = "1"; art.style.transform = "scale(1)"; }
          }
        }, 180);
      }
    }));
    UI().$("#pdpMinus", root).addEventListener("click", () => {
      state.qty = Math.max(1, state.qty - 1);
      UI().$("#pdpQty", root).textContent = state.qty;
      recompute();
    });
    UI().$("#pdpPlus", root).addEventListener("click", () => {
      state.qty = Math.min(99, state.qty + 1);
      UI().$("#pdpQty", root).textContent = state.qty;
      recompute();
    });
    UI().$("#pdpAdd", root).addEventListener("click", (e) => {
      if (p.stock === 0) return;
      S().add({
        productId: p.id,
        sizeId: state.sizeId,
        flavorId: state.flavorId,
        toppingIds: state.toppings,
        message: UI().$("#pdpMessage", root).value,
        qty: state.qty
      });
      UI().flyToCart(e.currentTarget);
      UI().toast(`${p.name} ×${state.qty} added to your basket`);
    });

    window.MDPages.bindCards(root);
  }

  /* ---------- CONFIRMATION ---------- */
  function confirmation(order) {
    if (!order) {
      return `<section class="section" style="padding-top:calc(var(--nav-h) + 80px)">
        <div class="container" style="text-align:center">
          <h1 class="h1">Order not found</h1>
          <p class="lead" style="margin:14px auto 24px">We couldn't find that order on this device.</p>
          <a class="btn" href="#/shop">Back to the boutique</a>
        </div>
      </section>`;
    }
    const t = order.totals;
    const m = UI().money;
    const d = new Date(order.createdAt);
    return `
    <section class="confirm-hero">
      <div class="confirm-check">${UI().ICONS.check}</div>
      <span class="eyebrow eyebrow--center">Order confirmed</span>
      <h1 class="h1">Merci, <em>${order.customer.firstName}</em>!</h1>
      <p class="lead" style="max-width:52ch">Your order is with our atelier. A confirmation is on its way to
        <b>${order.customer.email}</b>, and our courier will message you when they're on their way.</p>
    </section>
    <div class="container">
      <article class="order-card" data-reveal="up">
        <div class="order-card__meta">
          <div><b>Order number</b><span>${order.id}</span></div>
          <div><b>Placed</b><span>${d.toLocaleDateString(undefined, { month: "short", day: "numeric" })}, ${d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}</span></div>
          <div><b>Delivery</b><span>${order.delivery.date}, ${order.delivery.window}</span></div>
          <div><b>Payment</b><span>${order.payment.method}${order.payment.last4 ? " ····" + order.payment.last4 : ""}</span></div>
        </div>
        <div class="order-timeline" aria-label="Order status">
          <div class="tl-step done"><i></i><span>Order confirmed</span><small>${d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}</small></div>
          <div class="tl-step"><i></i><span>In the atelier — your chefs have started</span><small>est. 45 min</small></div>
          <div class="tl-step"><i></i><span>Quality check &amp; gold-embossed packaging</span><small></small></div>
          <div class="tl-step"><i></i><span>Courier on the way to ${order.delivery.address1}, ${order.delivery.city}</span><small>${order.delivery.window}</small></div>
        </div>
        <div class="summary-lines">
          ${order.items.map(it => `
          <div class="summary-line">
            <span class="summary-line__art">${window.MDArt.render(it.art, it.variant)}</span>
            <span><b>${it.name} × ${it.qty}</b><small>${it.size}${it.flavor ? " · " + it.flavor : ""}${it.toppings.length ? " · " + it.toppings.join(", ") : ""}${it.message ? ` · “${it.message}”` : ""}</small></span>
            <span class="amt">${m(it.total)}</span>
          </div>`).join("")}
        </div>
        <div class="totals">
          <div><span>Subtotal</span><span>${m(t.subtotal)}</span></div>
          ${t.discount ? `<div><span>Discount ${order.promo ? "(" + order.promo + ")" : ""}</span><span>−${m(t.discount)}</span></div>` : ""}
          <div><span>Delivery</span><span class="${t.shipping === 0 ? "free" : ""}">${t.shipping === 0 ? "Complimentary" : m(t.shipping)}</span></div>
          <div><span>Tax</span><span>${m(t.tax)}</span></div>
          <div class="grand"><span>Total paid</span><span>${m(t.total)}</span></div>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:6px">
          <a class="btn" href="#/shop">Continue shopping</a>
          <a class="btn btn--ghost" href="#/">Back home</a>
        </div>
      </article>
    </div>`;
  }

  return { shop, bindShop, product, bindProduct, confirmation };
})();
