/* ============================================================
   MDStore — cart state, pricing engine, favorites, orders.
   Persistent via localStorage; degrades gracefully if blocked.
   ============================================================ */
window.MDStore = (function () {
  "use strict";

  const { PRODUCTS, PROMOS, DELIVERY_FEE, TAX_RATE, SIZES, FLAVORS, TOPPINGS } = window.MDData;
  const D = window.MDData;

  const KEY = { cart: "md_cart_v1", promo: "md_promo_v1", favs: "md_favs_v1", orders: "md_orders_v1", newsletter: "md_news_v1" };

  const listeners = new Set();

  function read(k, fallback) {
    try {
      const raw = localStorage.getItem(k);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) { return fallback; }
  }
  function write(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* private mode */ }
  }

  let items = read(KEY.cart, []);
  let promoCode = read(KEY.promo, null);
  let favorites = read(KEY.favs, []);
  let orders = read(KEY.orders, []);

  if (!Array.isArray(items)) items = [];
  if (!Array.isArray(favorites)) favorites = [];
  if (!Array.isArray(orders)) orders = [];

  function emit() { listeners.forEach(fn => { try { fn(state); } catch (_) {} }); }
  function save() { write(KEY.cart, items); write(KEY.promo, promoCode); emit(); }

  /* ---------- pricing helpers ---------- */

  function sizeFor(product, sizeId) {
    const list = SIZES[product.sizes] || SIZES.viennoiserie;
    return list.find(s => s.id === sizeId) || list[0];
  }

  function unitPrice(line) {
    const p = D.find(line.productId);
    if (!p) return 0;
    let price = p.price * sizeFor(p, line.sizeId).mult;
    if (line.flavorId && FLAVORS[line.flavorId]) price += FLAVORS[line.flavorId].add;
    (line.toppingIds || []).forEach(tid => {
      const t = TOPPINGS.find(x => x.id === tid);
      if (t) price += t.price;
    });
    return Math.round(price * 100) / 100;
  }

  function lineTotal(line) { return Math.round(unitPrice(line) * line.qty * 100) / 100; }

  function subtotal() {
    return Math.round(items.reduce((s, l) => s + lineTotal(l), 0) * 100) / 100;
  }

  function discount() {
    const promo = promoCode && PROMOS[promoCode];
    if (!promo) return 0;
    const sub = subtotal();
    if (sub < promo.min) return 0;
    if (promo.type === "percent") return Math.round(sub * promo.value / 100 * 100) / 100;
    if (promo.type === "fixed") return Math.min(promo.value, sub);
    return 0;
  }

  function shippingFree() {
    const promo = promoCode && PROMOS[promoCode];
    return (promo && promo.type === "shipping" && subtotal() >= promo.min) || subtotal() >= 120;
  }

  function shipping() {
    if (!items.length) return 0;
    return shippingFree() ? 0 : DELIVERY_FEE;
  }

  function tax() {
    return Math.round(Math.max(subtotal() - discount(), 0) * TAX_RATE * 100) / 100;
  }

  function total() {
    return Math.round(Math.max(subtotal() - discount(), 0) + shipping() + tax()) / 1 * 100 / 100;
  }

  /* ---------- cart operations ---------- */

  function lineKey(payload) {
    return [payload.productId, payload.sizeId, payload.flavorId || "",
      (payload.toppingIds || []).slice().sort().join(","), (payload.message || "").trim()].join("|");
  }

  function add(payload) {
    const key = lineKey(payload);
    const existing = items.find(l => l.key === key);
    if (existing) existing.qty += payload.qty || 1;
    else items.push({
      key,
      productId: payload.productId,
      sizeId: payload.sizeId,
      flavorId: payload.flavorId || null,
      toppingIds: payload.toppingIds || [],
      message: (payload.message || "").trim(),
      qty: Math.max(1, payload.qty || 1),
      addedAt: Date.now()
    });
    save();
  }

  function updateQty(key, qty) {
    const line = items.find(l => l.key === key);
    if (!line) return;
    if (qty <= 0) return remove(key);
    line.qty = Math.min(qty, 99);
    save();
  }

  function remove(key) {
    items = items.filter(l => l.key !== key);
    save();
  }

  function clear() { items = []; promoCode = null; save(); }

  function setPromo(code) {
    code = (code || "").trim().toUpperCase();
    if (!code) { promoCode = null; save(); return { ok: true, removed: true }; }
    const promo = PROMOS[code];
    if (!promo) return { ok: false, error: "That code isn't on our list." };
    if (subtotal() < promo.min) return { ok: false, error: `Code “${code}” needs a subtotal of at least $${promo.min}.` };
    promoCode = code;
    save();
    return { ok: true, promo };
  }

  function promo() { return promoCode ? { code: promoCode, ...PROMOS[promoCode] } : null; }

  function toggleFavorite(id) {
    favorites = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id];
    write(KEY.favs, favorites);
    return favorites.includes(id);
  }
  function isFavorite(id) { return favorites.includes(id); }

  function count() { return items.reduce((s, l) => s + l.qty, 0); }

  /* ---------- orders ---------- */

  function placeOrder(customer, delivery, payment) {
    const id = "MD-" + Date.now().toString(36).toUpperCase().slice(-6) + "-" + Math.floor(Math.random() * 900 + 100);
    const order = {
      id,
      createdAt: new Date().toISOString(),
      items: items.map(l => ({
        name: D.find(l.productId)?.name || l.productId,
        art: D.find(l.productId)?.art || "cake",
        variant: D.find(l.productId)?.variant,
        size: sizeFor(D.find(l.productId) || {}, l.sizeId).label,
        flavor: l.flavorId ? (FLAVORS[l.flavorId] || {}).label : null,
        toppings: (l.toppingIds || []).map(t => (TOPPINGS.find(x => x.id === t) || {}).label).filter(Boolean),
        message: l.message,
        qty: l.qty,
        total: lineTotal(l)
      })),
      totals: { subtotal: subtotal(), discount: discount(), shipping: shipping(), tax: tax(), total: total() },
      promo: promoCode,
      customer: {
        firstName: customer.firstName, lastName: customer.lastName,
        email: customer.email, phone: customer.phone
      },
      delivery: {
        address1: delivery.address1, address2: delivery.address2 || "",
        city: delivery.city, zip: delivery.zip, notes: delivery.notes || "",
        date: delivery.date, window: delivery.window
      },
      payment: { method: payment.method, last4: payment.last4 || null, brand: payment.brand || null },
      status: "confirmed"
    };
    orders.unshift(order);
    orders = orders.slice(0, 20);
    write(KEY.orders, orders);
    items = [];
    promoCode = null;
    save();
    return order;
  }

  function getOrder(id) { return orders.find(o => o.id === id) || null; }

  function subscribeNewsletter(email) {
    const list = read(KEY.newsletter, []);
    if (!list.includes(email)) list.push(email);
    write(KEY.newsletter, list);
  }

  const state = { get items() { return items; } };

  return {
    get items() { return items; },
    add, updateQty, remove, clear,
    subtotal, discount, shipping, shippingFree, tax, total,
    unitPrice, lineTotal, sizeFor,
    setPromo, promo,
    toggleFavorite, isFavorite,
    count, placeOrder, getOrder,
    subscribeNewsletter,
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    products: PRODUCTS
  };
})();
