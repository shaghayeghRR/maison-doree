/* ============================================================
   MDPages — shared renderers + the landing page.
   ============================================================ */
window.MDPages = (function () {
  "use strict";

  const UI = () => window.MDUI;
  const D = () => window.MDData;
  const S = () => window.MDStore;

  /* ---------- shared product card ---------- */
  function productCard(p, i) {
    const fav = S().isFavorite(p.id);
    return `
    <article class="card" data-reveal="up" style="transition-delay:${(i % 4) * 90}ms" data-product="${p.id}">
      <div class="card__media" data-quickview="${p.id}" role="button" tabindex="0" aria-label="Quick view ${p.name}">
        ${p.badge ? `<span class="card__tag ${p.badge === "Signature" || p.badge === "New" ? "card__tag--gold" : ""}">${p.badge}</span>` : ""}
        <button class="card__fav ${fav ? "active" : ""}" data-fav="${p.id}" aria-label="Save ${p.name} to favourites" aria-pressed="${fav}">
          ${UI().ICONS.heart}
        </button>
        ${window.MDArt.render(p.art, p.variant)}
        <button class="card__quick" data-quickview="${p.id}">Quick View</button>
      </div>
      <div class="card__body">
        <span class="card__cat">${UI().catName(p.category)}</span>
        <h3 class="card__name"><a href="#/product/${p.id}">${p.name}</a></h3>
        <p class="card__desc">${p.short}</p>
        <div class="card__rating">${UI().stars(p.rating)}<span>${p.rating} (${p.reviews})</span></div>
        <div class="card__foot">
          <span class="card__price">${UI().money(p.price)}${p.compareAt ? `<s>${UI().money(p.compareAt)}</s>` : ""}</span>
          <button class="card__add" data-add="${p.id}" aria-label="Add ${p.name} to basket">
            ${UI().ICONS.plus} Add
          </button>
        </div>
      </div>
    </article>`;
  }

  function bindCards(root) {
    UI().$$("[data-add]", root).forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.add;
        const p = D().find(id);
        S().add({ productId: id, sizeId: (D().SIZES[p.sizes] || [{}])[0].id, qty: 1 });
        UI().flyToCart(btn);
        UI().toast(`${p.name} added to your basket`);
      });
    });
    UI().$$("[data-fav]", root).forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const active = S().toggleFavorite(btn.dataset.fav);
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
        if (active) UI().toast("Saved to your favourites", UI().ICONS.heart);
      });
    });
    UI().$$("[data-quickview]", root).forEach(el => {
      const open = () => UI().openQuickview(D().find(el.dataset.quickview));
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  }

  /* ---------- HERO ---------- */
  function heroHTML() {
    const title = [
      [{ t: "Where" }, { t: "pastry" }],
      [{ t: "becomes", em: true }, { t: "poetry" }]
    ];
    const words = title.map((line, li) =>
      `<span class="line">${line.map((w, wi) =>
        `<span class="word-wrap w-inner"><span class="word${w.em ? " em" : ""}" data-hero-word>${w.t}${w.em ? "" : ""}</span></span>${wi < line.length - 1 ? " " : ""}`
      ).join("")}</span>`).join("");

    return `
    <section class="hero" id="top" aria-label="Welcome to Maison Dorée">
      <div class="hero__aura"></div>
      <div class="hero__aura hero__aura--2"></div>
      <div class="hero__grain"></div>
      <div class="hero__inner">
        <div class="hero__copy">
          <span class="eyebrow" data-hero-fade>Maison Dorée · Pâtisserie Fine · Est. 1987</span>
          <h1 class="hero__title" id="heroTitle" aria-label="Where pastry becomes poetry">${words}</h1>
          <p class="hero__sub" data-hero-fade>Laminated over 72 hours, torched to order, and finished with gold leaf.
            Every piece leaves our atelier as if it were the only one.</p>
          <div class="hero__ctas" data-hero-fade>
            <a class="btn btn--gold" href="#/shop">Explore Collections ${UI().ICONS.arrow}</a>
            <a class="btn btn--ghost" href="#/shop?category=custom-cakes">Design a Custom Cake</a>
          </div>
          <div class="hero__meta" data-hero-fade>
            <div class="hero__stat"><b data-count="38">0</b><span>Years of craft</span></div>
            <div class="hero__stat"><b data-count="27">0</b><span>Croissant layers</span></div>
            <div class="hero__stat"><b data-count="120" data-suffix="+">0</b><span>Recipes perfected</span></div>
          </div>
        </div>
        <div class="hero__visual" id="heroVisual" aria-hidden="true">
          <span class="hero__ring"></span>
          <span class="hero__ring hero__ring--2"></span>
          <div class="hero__plate" id="heroPlate">
            <div class="hero__art" id="heroArt">${window.MDArt.render("cake", "choco")}</div>
          </div>
          <div class="hero__orbit">
            <div class="hero__chip" style="transform:translate(-160px,-260px)">
              <b>4.9★</b>2,400+ reviews
            </div>
          </div>
          <div class="hero__orbit hero__orbit--slow">
            <div class="hero__chip" style="transform:translate(190px,-180px)">
              ${UI().ICONS.leaf}Baked at dawn
            </div>
          </div>
          <div class="hero__chip" style="right:2%;bottom:14%">
            ${UI().ICONS.truck}Same-day delivery
          </div>
        </div>
      </div>
      <div class="hero__scroll">Scroll</div>
    </section>`;
  }

  /* ---------- HOME ---------- */
  function home() {
    const featured = D().featured().slice(0, 4);
    const best = D().bestsellers().slice(0, 4);
    const reviews = D().REVIEWS;

    return heroHTML() + `

    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">
        ${[0, 1].map(() => `<span class="marquee__item">Croissants au beurre <i>✦</i> Opéra Royale <i>✦</i> Basque Cheesecake <i>✦</i> Macaron Atelier <i>✦</i> Lemon Meringue <i>✦</i> Salted Caramel Cloud <i>✦</i></span>`).join("")}
      </div>
    </div>

    <section class="section" id="featured">
      <div class="container">
        <div class="section-head section-head--row">
          <div>
            <span class="eyebrow">The Collection</span>
            <h2 class="h2" data-split>Featured creations of the season</h2>
          </div>
          <a class="link-arrow" href="#/shop">View all ${UI().ICONS.arrow}</a>
        </div>
        <div class="grid grid--4">${featured.map((p, i) => productCard(p, i)).join("")}</div>
      </div>
    </section>

    <section class="section" id="categories" style="background:var(--white)">
      <div class="container">
        <div class="section-head section-head--center">
          <span class="eyebrow eyebrow--center">Browse the Maison</span>
          <h2 class="h2" data-split>Our six houses of sweetness</h2>
        </div>
        <div class="cats">
          ${D().CATEGORIES.map((c, i) => `
          <a class="cat-tile" href="#/shop?category=${c.slug}" data-reveal="zoom" style="transition-delay:${i * 80}ms">
            ${window.MDArt.render(c.art)}
            <span class="cat-tile__body">
              <span>
                <span class="cat-tile__name">${c.name}</span><br/>
                <span class="cat-tile__count">${D().byCategory(c.slug).length} creations</span>
              </span>
              <span class="cat-tile__go">${UI().ICONS.arrow}</span>
            </span>
          </a>`).join("")}
        </div>
      </div>
    </section>

    <section class="section" id="bestsellers">
      <div class="container">
        <div class="section-head section-head--row">
          <div>
            <span class="eyebrow">Loved by New York</span>
            <h2 class="h2" data-split>The best sellers</h2>
          </div>
          <a class="link-arrow" href="#/shop">Shop best sellers ${UI().ICONS.arrow}</a>
        </div>
        <div class="grid grid--4">${best.map((p, i) => productCard(p, i)).join("")}</div>
      </div>
    </section>

    <section class="section story" id="story">
      <div class="container">
        <div class="story__grid">
          <div class="story__collage" data-parallax-container>
            <div class="story__frame story__frame--a" data-parallax="0.06">${window.MDArt.render("croissant", "gold")}</div>
            <div class="story__frame story__frame--b" data-parallax="-0.05">${window.MDArt.render("tart", "vanilla")}</div>
            <div class="story__frame story__frame--c" data-parallax="0.09">${window.MDArt.render("macaron", "pistachio")}</div>
            <div class="story__badge" data-parallax="-0.12"><span><b>38</b>years of pâtisserie</span></div>
          </div>
          <div class="story__copy">
            <span class="eyebrow">About our bakery</span>
            <h2 class="h2" data-split>Three generations, one obsession</h2>
            <p class="lead" data-reveal="up">In 1987, Élise Doré arrived from Lyon with a suitcase of copper pans
              and her grandmother's Opéra recipe. Today her grandchildren laminate, torch and glaze in the same
              kitchen — still by hand, still in small batches, still at dawn.</p>
            <p class="lead" data-reveal="up" style="transition-delay:.1s">We believe luxury is not gold leaf (though we
              use that too) — it is butter from a named farm, a 72-hour fermentation, and a pastry chef who
              refuses to let anything leave the counter unless it is perfect.</p>
            <div class="story__stats" data-reveal="up" style="transition-delay:.15s">
              <div class="story__stat"><b data-count="38">0</b><span>Years of craft</span></div>
              <div class="story__stat"><b data-count="14">0</b><span>Master pastry chefs</span></div>
              <div class="story__stat"><b data-count="96" data-suffix="%">0</b><span>Return customers</span></div>
            </div>
            <a class="btn" href="#/shop" data-reveal="up" style="transition-delay:.2s;margin-top:12px">Taste the difference ${UI().ICONS.arrow}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section offers" id="offers">
      <div class="container">
        <div class="section-head section-head--row">
          <div>
            <span class="eyebrow">Special offers</span>
            <h2 class="h2" data-split>This month's indulgences</h2>
          </div>
        </div>
        <div class="offer-grid">
          <article class="offer-card offer-card--big" data-reveal="right">
            <div class="offer-card__art">${window.MDArt.render("macaron", "pistachio")}</div>
            <span class="offer-card__kicker">Limited time</span>
            <h3>Macaron Week — 12 for the price of 10</h3>
            <p>Our atelier box, six flavours, gold-embossed. Use the code at checkout before Sunday midnight.</p>
            <span class="promo-pill" data-copy="MACARONX">${UI().ICONS.tag}MACARONX</span>
            <a class="btn" href="#/product/macaron-atelier">Claim the offer</a>
          </article>
          <article class="offer-card" data-reveal="left">
            <div class="offer-card__art" style="width:40%">${window.MDArt.render("croissant", "gold")}</div>
            <span class="offer-card__kicker">Mornings</span>
            <h3>$5 off dawn orders</h3>
            <p>Order before 9am, save with code below. Fresh from the 7am oven.</p>
            <span class="promo-pill" data-copy="DAWN5">${UI().ICONS.tag}DAWN5</span>
          </article>
          <article class="offer-card" data-reveal="left" style="transition-delay:.12s">
            <div class="offer-card__art" style="width:40%">${window.MDArt.render("wedding", "vanilla")}</div>
            <span class="offer-card__kicker">Celebrations</span>
            <h3>Free tasting with every wedding cake</h3>
            <p>Book a consultation this month and the tasting box for two is on the house.</p>
            <a class="btn" href="#/product/wedding-signature">Book a tasting</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section" id="reviews">
      <div class="container">
        <div class="section-head section-head--row">
          <div>
            <span class="eyebrow">Customer reviews</span>
            <h2 class="h2" data-split>Words sweeter than sugar</h2>
          </div>
          <span class="card__rating">${UI().stars(4.9)}<span>4.9 average · 2,400+ reviews</span></span>
        </div>
        <div class="reviews-track">
          ${reviews.map((r, i) => `
          <article class="review-card" data-reveal="up" style="transition-delay:${i * 70}ms">
            ${UI().stars(r.rating)}
            <p class="review-card__quote">${r.text}</p>
            <div class="review-card__who">
              <span class="review-card__avatar" style="background:${r.color}">${r.name.split(" ").map(w => w[0]).join("")}</span>
              <span><b>${r.name}</b><span>${r.role}</span></span>
              <span class="review-card__stars">${UI().ICONS.leaf}</span>
            </div>
          </article>`).join("")}
        </div>
      </div>
    </section>

    <section class="section insta" id="gallery">
      <div class="container">
        <div class="insta__head">
          <div>
            <span class="eyebrow">@maisondoree on Instagram</span>
            <h2 class="h2" data-split>Fresh from the atelier</h2>
          </div>
          <a class="insta__handle" href="#/" aria-label="Follow Maison Dorée on Instagram">
            ${UI().ICONS.instagram} @maisondoree · Follow
          </a>
        </div>
        <div class="insta-grid">
          ${[["croissant", "gold"], ["macaron", "pistachio"], ["tart", "vanilla"],
             ["cupcake", "rose"], ["eclair", "choco"], ["wedding", "vanilla"]].map(([a, v], i) => `
          <a class="insta-tile" href="#gallery" data-reveal="zoom" style="transition-delay:${i * 60}ms" aria-label="Instagram post ${i + 1}">
            ${window.MDArt.render(a, v)}
            <span class="ig-icon">${UI().ICONS.instagram}</span>
          </a>`).join("")}
        </div>
      </div>
    </section>

    <section class="section newsletter" style="padding-top:0">
      <div class="container">
        <div class="newsletter__box" data-reveal="zoom">
          <span class="eyebrow eyebrow--center">La lettre dorée</span>
          <h2 class="h2">First taste of everything</h2>
          <p class="lead" style="max-width:44ch">New creations, private tastings and members-only offers — one elegant letter a month. No crumbs of spam.</p>
          <form id="newsletterForm" novalidate>
            <input type="email" name="email" placeholder="your@email.com" aria-label="Email address" required />
            <button class="btn" type="submit">Subscribe</button>
          </form>
          <p class="newsletter__note">By subscribing you agree to our privacy policy. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>`;
  }

  function bindHome(root) {
    bindCards(root);

    const form = UI().$("#newsletterForm", root);
    if (form) form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        UI().toast("Please enter a valid email address", UI().ICONS.mail);
        form.email.focus();
        return;
      }
      S().subscribeNewsletter(email);
      form.reset();
      UI().toast("Welcome to La Lettre Dorée — check your inbox");
    });

    UI().$$("[data-copy]", root).forEach(el => {
      el.style.cursor = "pointer";
      el.addEventListener("click", () => {
        const code = el.dataset.copy;
        if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
        UI().toast(`Code ${code} copied — apply it at checkout`, UI().ICONS.tag);
      });
    });
  }

  return { productCard, bindCards, home, bindHome };
})();
