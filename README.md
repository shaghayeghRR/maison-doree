# Maison Dorée — Luxury Pâtisserie E-Commerce

A premium, fully functional e-commerce experience for a luxury bakery brand.
Zero build step, zero runtime dependencies — pure HTML/CSS/JS with hand-crafted
SVG product art and a custom GSAP-style motion engine.

## Run

```bash
npm start          # serves on http://localhost:8080 (python3 http.server)
# or any static server, e.g.:
npx serve .
```

Open `http://localhost:8080`.

## Test

```bash
npm test           # 63 headless assertions: pricing, promos, cart, orders
```

## What's inside

| Path | Purpose |
|---|---|
| `index.html` | App shell: nav, cart drawer, search, preloader, SEO + JSON-LD |
| `css/styles.css` | Full design system (tokens, components, responsive, reduced-motion) |
| `js/art.js` | SVG pâtisserie illustration engine (13 hand-drawn pieces, 6 palettes) |
| `js/data.js` | Catalog: 18 products, 6 categories, sizes/flavours/toppings, promos |
| `js/store.js` | Cart state, pricing engine, favourites, orders — localStorage-persisted |
| `js/ui.js` | Chrome: toasts, header, cart drawer, quickview, search, footer |
| `js/pages.js` | Landing page + shared product cards |
| `js/pages-shop.js` | Shop grid, product detail (customisation), order confirmation |
| `js/checkout.js` | 3-step checkout, validation, promos, payment gateway |
| `js/motion.js` | Animation engine: reveals, word splits, parallax, counters, cursor |
| `js/app.js` | Hash router (`#/`, `#/shop`, `#/product/:id`, `#/checkout`, `#/confirmation/:id`) |

## Features

- **Landing page**: animated hero (split-text reveal, floating 3D plate, orbiting
  chips, mouse parallax, counters), marquee, featured products, categories,
  best sellers, story collage with scroll parallax, offers with copyable promo
  codes, review track, Instagram grid, newsletter.
- **Commerce**: quickview, product detail with size/flavour/toppings/message
  customisation and live price recalculation, cart drawer with quantity controls,
  promo codes (`DOREE10`, `SWEET20`, `FREESHIP`, `DAWN5`), favourites.
- **Checkout**: contact → delivery (date + time window) → payment; validated
  forms, live order summary, order confirmation with status timeline.
- **Payments**: works out of the box against a sandbox gateway. To go live with
  Stripe, load Stripe.js and set, before `js/app.js`:

  ```js
  window.MD_PAYMENT_GATEWAYS = { stripe: { publishableKey: "pk_live_…" } };
  ```

  The card step then creates a Stripe PaymentMethod with the customer's card.
  PayPal / Apple Pay options are included in the method picker.
- **Motion**: preloader, page-transition curtain, scroll-triggered reveals with
  stagger, magnetic buttons, card tilt, animated cart badge, fly-to-cart,
  custom cursor — all honouring `prefers-reduced-motion`.
- **Quality**: semantic HTML, ARIA roles, focus management, keyboard support
  (Esc closes overlays, Ctrl/⌘+K opens search), SEO meta + JSON-LD
  (Bakery + per-product), responsive at 360/768/1024/1440px.

## Payments note

No card data is ever stored. The sandbox gateway simulates authorization only
(cards ending `0000` decline, for demo purposes).
