/* Headless smoke test: art + data + store with DOM stubs. */
const storage = {};
global.window = global;
global.localStorage = {
  getItem: (k) => (k in storage ? storage[k] : null),
  setItem: (k, v) => { storage[k] = String(v); },
  removeItem: (k) => { delete storage[k]; }
};
global.navigator = {};

require("../js/art.js");
require("../js/data.js");
require("../js/store.js");

const assert = (cond, msg) => { if (!cond) { console.error("FAIL:", msg); process.exitCode = 1; } else console.log("ok —", msg); };

/* art */
const svg = window.MDArt.render("cake", "choco");
assert(svg.startsWith("<svg") && svg.includes("</svg>"), "art render returns svg");
assert(!window.MDArt.render("cupcake").includes('id="g1-'), "gradient ids are unique across renders");
assert(window.MDArt.render("nonexistent", "x").includes("<svg"), "unknown art falls back to cake");

/* data */
const D = window.MDData;
assert(D.PRODUCTS.length >= 14, `catalog has ${D.PRODUCTS.length} products`);
const cats = new Set(D.PRODUCTS.map(p => p.category));
assert(["cakes","cupcakes","cookies","croissants","pastries","custom-cakes"].every(c => cats.has(c)), "all six categories stocked");
D.PRODUCTS.forEach(p => {
  assert(D.SIZES[p.sizes], `product ${p.id} has a valid size group`);
  assert(typeof p.price === "number" && p.price > 0, `product ${p.id} price set`);
});
assert(D.featured().length >= 4, "enough featured products");
assert(D.bestsellers().length >= 4, "enough bestsellers");

/* store */
const S = window.MDStore;
S.add({ productId: "opera-royale", sizeId: "grande", flavorId: "coffee", toppingIds: ["gold-leaf"], message: "Joyeux anniversaire", qty: 2 });
const unit = S.unitPrice(S.items[0]);
const expected = Math.round((68 * 1.45 + 3 + 12) * 100) / 100;
assert(unit === expected, `unit price computed (${unit} === ${expected})`);
assert(S.lineTotal(S.items[0]) === unit * 2, "line total = unit × qty");
S.add({ productId: "brown-butter-cookie", sizeId: "single", qty: 1 });
assert(S.count() === 3, "cart count");
const sub = S.subtotal();
assert(sub === Math.round((expected * 2 + 4) * 100) / 100, "subtotal accumulates");

/* promo */
let r = S.setPromo("NOPE");
assert(!r.ok, "unknown promo rejected");
S.clear();
S.add({ productId: "brown-butter-cookie", sizeId: "single", qty: 1 });
r = S.setPromo("SWEET20");
assert(!r.ok, "SWEET20 below minimum rejected");
r = S.setPromo("DOREE10");
assert(r.ok && S.discount() === 0.4, "DOREE10 gives 10% off");

/* totals */
const total = S.total();
assert(total > S.subtotal() - S.discount(), "total includes tax/shipping");
assert(S.shipping() === 9.5, "delivery fee applied under threshold");
S.setPromo("FREESHIP");
assert(S.shipping() === 9.5, "FREESHIP below minimum keeps delivery fee");
S.clear();
S.add({ productId: "opera-royale", sizeId: "petite", qty: 1 });
S.setPromo("FREESHIP");
assert(S.shipping() === 0, "FREESHIP waives delivery above minimum");
S.clear();
S.add({ productId: "opera-royale", sizeId: "grande", flavorId: "coffee", toppingIds: ["gold-leaf"], message: "Joyeux anniversaire", qty: 2 });
S.add({ productId: "brown-butter-cookie", sizeId: "single", qty: 1 });

/* qty / remove */
S.updateQty(S.items[1].key, 6);
assert(S.count() === 8, "qty update works");
S.remove(S.items[1].key);
assert(S.count() === 2, "remove works");

/* favorites */
assert(S.toggleFavorite("opera-royale") === true, "favorite on");
assert(S.isFavorite("opera-royale"), "favorite persisted in memory");
assert(S.toggleFavorite("opera-royale") === false, "favorite off");

/* order */
S.clear();
S.add({ productId: "macaron-atelier", sizeId: "single", qty: 1 });
S.setPromo("FREESHIP");
const order = S.placeOrder(
  { firstName: "Ada", lastName: "Lovelace", email: "ada@example.com", phone: "+1 212 555 0100" },
  { address1: "1 Analytical Rd", city: "New York", zip: "10001", date: "2030-01-01", window: "11:00 — 13:00" },
  { method: "Card", brand: "Visa", last4: "4242" }
);
assert(order.id.startsWith("MD-"), "order id generated");
assert(order.items.length === 1 && order.items[0].name === "Macaron Atelier — Box of 12", "order line mapped");
assert(order.totals.shipping === 0, "FREESHIP waived delivery");
assert(S.items.length === 0, "cart emptied after order");
assert(S.getOrder(order.id) && S.getOrder(order.id).status === "confirmed", "order retrievable");

console.log("\nSmoke tests complete.");
