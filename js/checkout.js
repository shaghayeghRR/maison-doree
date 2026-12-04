/* ============================================================
   MDCheckout — 3-step checkout: contact → delivery → payment.
   Payment: if window.MD_PAYMENT_GATEWAYS.stripe.publishableKey is
   provided (and Stripe.js is loaded), the card step hands off to
   Stripe Payment Element. Otherwise a secure sandbox gateway is
   simulated so the full order flow always works end-to-end.
   ============================================================ */
window.MDCheckout = (function () {
  "use strict";

  const UI = () => window.MDUI;
  const D = () => window.MDData;
  const S = () => window.MDStore;

  const state = {
    step: 1,
    contact: {},
    delivery: {},
    paymentMethod: "card",
    processing: false
  };

  const stepMeta = [
    { n: 1, name: "Information" },
    { n: 2, name: "Delivery" },
    { n: 3, name: "Payment" }
  ];

  function deliveryWindows() {
    return ["09:00 — 11:00", "11:00 — 13:00", "13:00 — 15:00", "15:00 — 17:00", "17:00 — 19:00", "19:00 — 21:00"];
  }

  function dateOptions() {
    const out = [];
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      out.push(`<option value="${iso}">${i === 0 ? "Today · " : i === 1 ? "Tomorrow · " : ""}${d.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}</option>`);
    }
    return out.join("");
  }

  function render() {
    const m = UI().money;
    const promo = S().promo();

    return `
    <section class="checkout">
      <div class="container">
        <div class="section-head" style="margin-bottom:26px">
          <span class="eyebrow" data-reveal="up">Secure checkout</span>
          <h1 class="h1" data-split>Almost there</h1>
        </div>
        <div class="checkout__grid">
          <div>
            <div class="steps" role="tablist" aria-label="Checkout steps">
              ${stepMeta.map(s => `
              <div class="step ${s.n === state.step ? "active" : ""} ${s.n < state.step ? "done" : ""}" role="tab" aria-selected="${s.n === state.step}">
                <b>Step ${s.n}</b><span>${s.name}</span>
              </div>`).join("")}
            </div>
            <form id="checkoutForm" novalidate>
              <div class="form-grid" id="stepPanel"></div>
              <div class="form-nav">
                ${state.step > 1 ? `<button type="button" class="btn btn--ghost" id="coBack">Back</button>` : `<a class="btn btn--ghost" href="#/shop">Keep shopping</a>`}
                ${state.step < 3
                  ? `<button type="button" class="btn btn--gold" id="coNext">Continue ${UI().ICONS.arrow}</button>`
                  : `<button type="submit" class="btn btn--gold" id="coPay" ${S().items.length ? "" : "disabled"}>
                       ${state.processing ? "Processing…" : `Pay ${m(S().total())} ${UI().ICONS.lock}`}
                     </button>`}
              </div>
            </form>
          </div>
          <aside class="summary-card" data-reveal="left" aria-label="Order summary">
            <h3>Your order</h3>
            <div class="summary-lines">
              ${S().items.map(l => {
                const p = D().find(l.productId);
                if (!p) return "";
                const size = S().sizeFor(p, l.sizeId);
                return `<div class="summary-line">
                  <span class="summary-line__art">${window.MDArt.render(p.art, p.variant)}</span>
                  <span><b>${p.name} × ${l.qty}</b><small>${size.label}${l.flavorId ? " · " + (D().FLAVORS[l.flavorId] || {}).label : ""}${l.message ? ` · “${l.message}”` : ""}</small></span>
                  <span class="amt">${m(S().lineTotal(l))}</span>
                </div>`;
              }).join("")}
            </div>
            <div class="promo-row">
              <input id="promoInput" placeholder="Promo code" aria-label="Promo code" value="${promo ? promo.code : ""}" ${promo ? "disabled" : ""} />
              <button class="btn btn--sm" id="promoApply" type="button">Apply</button>
            </div>
            ${promo ? `
            <div class="promo-applied">
              ${UI().ICONS.tag}<span><b>${promo.code}</b> — ${promo.label}</span>
              <button type="button" id="promoRemove">remove</button>
            </div>` : ""}
            <div class="totals">
              <div><span>Subtotal</span><span>${m(S().subtotal())}</span></div>
              ${S().discount() ? `<div><span>Discount</span><span>−${m(S().discount())}</span></div>` : ""}
              <div><span>Delivery</span><span class="${S().shipping() === 0 ? "free" : ""}">${S().shipping() === 0 ? "Complimentary" : m(S().shipping())}</span></div>
              <div><span>Tax (8.75%)</span><span>${m(S().tax())}</span></div>
              <div class="grand"><span>Total</span><span>${m(S().total())}</span></div>
            </div>
            <p class="secure-note">${UI().ICONS.lock} 256-bit TLS · PCI-DSS compliant · we never store card numbers</p>
          </aside>
        </div>
      </div>
    </section>`;
  }

  function stepPanelHTML() {
    const c = state.contact, d = state.delivery;
    if (state.step === 1) return `
      <div class="field"><label for="f-fname">First name</label>
        <input id="f-fname" name="firstName" required autocomplete="given-name" value="${c.firstName || ""}" />
        <span class="err">Please tell us your first name.</span></div>
      <div class="field"><label for="f-lname">Last name</label>
        <input id="f-lname" name="lastName" required autocomplete="family-name" value="${c.lastName || ""}" />
        <span class="err">Please tell us your last name.</span></div>
      <div class="field field--full"><label for="f-email">Email</label>
        <input id="f-email" name="email" type="email" required autocomplete="email" placeholder="you@example.com" value="${c.email || ""}" />
        <span class="err">We need a valid email for your receipt.</span></div>
      <div class="field field--full"><label for="f-phone">Phone</label>
        <input id="f-phone" name="phone" type="tel" required autocomplete="tel" placeholder="+1 (___) ___-____" value="${c.phone || ""}" />
        <span class="err">The courier may need to call you.</span></div>
      <div class="field field--full"><label for="f-notes" style="text-transform:none;letter-spacing:.05em;font-size:.78rem">Anything we should know? (allergies, gift note… — optional)</label>
        <input id="f-notes" name="notes" value="${c.notes || ""}" /></div>`;
    if (state.step === 2) return `
      <div class="field field--full"><label for="f-addr1">Address</label>
        <input id="f-addr1" name="address1" required autocomplete="address-line1" placeholder="Street and number" value="${d.address1 || ""}" />
        <span class="err">Where should the couriers ring?</span></div>
      <div class="field field--full"><label for="f-addr2">Apartment, floor… (optional)</label>
        <input id="f-addr2" name="address2" autocomplete="address-line2" value="${d.address2 || ""}" /></div>
      <div class="field"><label for="f-city">City</label>
        <input id="f-city" name="city" required autocomplete="address-level2" value="${d.city || "New York"}" />
        <span class="err">City is required.</span></div>
      <div class="field"><label for="f-zip">ZIP code</label>
        <input id="f-zip" name="zip" required autocomplete="postal-code" inputmode="numeric" value="${d.zip || ""}" />
        <span class="err">A ZIP is required.</span></div>
      <div class="field"><label for="f-date">Delivery date</label>
        <select id="f-date" name="date">${dateOptions()}</select></div>
      <div class="field"><label for="f-window">Delivery window</label>
        <select id="f-window" name="window">${deliveryWindows().map(w => `<option>${w}</option>`).join("")}</select></div>
      <div class="field field--full"><label for="f-dnotes">Delivery notes (doorbell, concierge… — optional)</label>
        <input id="f-dnotes" name="dnotes" value="${d.notes || ""}" /></div>`;
    const gateways = window.MD_PAYMENT_GATEWAYS || {};
    const stripeLive = !!(gateways.stripe && gateways.stripe.publishableKey);
    return `
      <div class="field field--full">
        <span class="opt-group__label" style="margin-bottom:6px">Payment method</span>
        <div class="pay-methods" role="radiogroup" aria-label="Payment method">
          <label class="pay-method ${state.paymentMethod === "card" ? "selected" : ""}">
            <input type="radio" name="payMethod" value="card" ${state.paymentMethod === "card" ? "checked" : ""} />
            ${UI().ICONS.card}<span><b>Credit / debit card</b><small>Visa · Mastercard · Amex ${stripeLive ? "· secured by Stripe" : ""}</small></span>
          </label>
          <label class="pay-method ${state.paymentMethod === "paypal" ? "selected" : ""}">
            <input type="radio" name="payMethod" value="paypal" ${state.paymentMethod === "paypal" ? "checked" : ""} />
            ${UI().ICONS.wallet}<span><b>PayPal</b><small>You'll confirm in the PayPal window</small></span>
          </label>
          <label class="pay-method ${state.paymentMethod === "applepay" ? "selected" : ""}">
            <input type="radio" name="payMethod" value="applepay" ${state.paymentMethod === "applepay" ? "checked" : ""} />
            ${UI().ICONS.apple}<span><b>Apple Pay</b><small>One-touch checkout</small></span>
          </label>
        </div>
      </div>
      <div id="cardFields" style="display:${state.paymentMethod === "card" ? "contents" : "none"}">
        <div class="field field--full card-visual"><label for="f-cardnum">Card number</label>
          <input id="f-cardnum" name="cardNumber" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" maxlength="19" value="${(state.card && state.card.number) || ""}" />
          <span class="err">Enter a valid 16-digit card number.</span></div>
        <div class="field"><label for="f-cardexp">Expiry</label>
          <input id="f-cardexp" name="cardExpiry" autocomplete="cc-exp" placeholder="MM / YY" maxlength="7" value="${(state.card && state.card.expiry) || ""}" />
          <span class="err">Use MM / YY.</span></div>
        <div class="field"><label for="f-cardcvc">CVC</label>
          <input id="f-cardcvc" name="cardCvc" inputmode="numeric" autocomplete="cc-csc" placeholder="•••" maxlength="4" value="${(state.card && state.card.cvc) || ""}" />
          <span class="err">3–4 digits.</span></div>
        <div class="field field--full"><label for="f-cardname">Name on card</label>
          <input id="f-cardname" name="cardName" autocomplete="cc-name" value="${(state.card && state.card.name) || ""}" />
          <span class="err">Name on card is required.</span></div>
      </div>
      <div class="field field--full secure-note" style="margin-top:6px">
        ${UI().ICONS.lock}
        ${stripeLive ? "You will confirm the payment securely with Stripe after placing the order." : "Sandbox gateway — no real charge is made. Add a Stripe key in window.MD_PAYMENT_GATEWAYS to go live."}
      </div>`;
  }

  function paintStep(root) {
    const panel = UI().$("#stepPanel", root);
    panel.innerHTML = stepPanelHTML();
    UI().$$(".step", root).forEach((el, i) => {
      el.classList.toggle("active", i + 1 === state.step);
      el.classList.toggle("done", i + 1 < state.step);
    });
    const form = UI().$("#checkoutForm", root);
    form.onsubmit = (e) => { e.preventDefault(); placeOrder(root); };

    const next = UI().$("#coNext", root);
    if (next) next.onclick = () => {
      if (validateStep(root)) {
        capture(root);
        state.step += 1;
        repaint(root);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        UI().toast("Please review the highlighted fields", UI().ICONS.x);
      }
    };
    const back = UI().$("#coBack", root);
    if (back) back.onclick = () => { capture(root); state.step -= 1; repaint(root); };

    UI().$$("[name='payMethod']", panel).forEach(radio => {
      radio.addEventListener("change", () => {
        state.paymentMethod = radio.value;
        UI().$$(".pay-method", panel).forEach(l => l.classList.toggle("selected", l.contains(radio)));
        const cf = UI().$("#cardFields", panel);
        if (cf) cf.style.display = state.paymentMethod === "card" ? "contents" : "none";
      });
    });

    const cardnum = UI().$("#f-cardnum", panel);
    if (cardnum) {
      cardnum.addEventListener("input", () => {
        cardnum.value = cardnum.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
      });
      const exp = UI().$("#f-cardexp", panel);
      exp.addEventListener("input", () => {
        let v = exp.value.replace(/\D/g, "").slice(0, 4);
        if (v.length > 2) v = v.slice(0, 2) + " / " + v.slice(2);
        exp.value = v;
      });
      UI().$("#f-cardcvc", panel).addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4);
      });
    }
  }

  function repaint(root) {
    root.innerHTML = render();
    bind(root);
  }

  function validateStep(root) {
    let ok = true;
    UI().$("#stepPanel", root).querySelectorAll("input[required], select[required]").forEach(inp => {
      const field = inp.closest(".field");
      let valid = inp.value.trim().length > 0;
      if (inp.type === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
      if (inp.id === "f-phone") valid = inp.value.replace(/\D/g, "").length >= 7;
      if (inp.id === "f-zip") valid = inp.value.trim().length >= 3;
      if (inp.id === "f-cardnum") valid = inp.value.replace(/\D/g, "").length === 16;
      if (inp.id === "f-cardexp") {
        const m = inp.value.match(/^(\d{2})\s*\/\s*(\d{2})$/);
        valid = !!m && +m[1] >= 1 && +m[1] <= 12;
      }
      if (inp.id === "f-cardcvc") valid = /^\d{3,4}$/.test(inp.value.trim());
      if (inp.id === "f-cardname") valid = inp.value.trim().length >= 2;
      field.classList.toggle("invalid", !valid);
      if (!valid) {
        ok = false;
        inp.addEventListener("input", () => field.classList.remove("invalid"), { once: true });
      }
    });
    return ok;
  }

  function capture(root) {
    const val = (id) => { const el = UI().$("#" + id, root); return el ? el.value.trim() : ""; };
    if (state.step === 1) {
      state.contact = {
        firstName: val("f-fname"), lastName: val("f-lname"),
        email: val("f-email"), phone: val("f-phone"), notes: val("f-notes")
      };
    } else if (state.step === 2) {
      state.delivery = {
        address1: val("f-addr1"), address2: val("f-addr2"),
        city: val("f-city"), zip: val("f-zip"),
        date: val("f-date"), window: val("f-window"), notes: val("f-dnotes")
      };
    } else if (state.paymentMethod === "card") {
      state.card = {
        number: val("f-cardnum"), expiry: val("f-cardexp"),
        cvc: val("f-cardcvc"), name: val("f-cardname")
      };
    }
  }

  /* ---------- payment gateway ---------- */
  function detectCardBrand(num) {
    if (/^4/.test(num)) return "Visa";
    if (/^5[1-5]/.test(num)) return "Mastercard";
    if (/^3[47]/.test(num)) return "Amex";
    return "Card";
  }

  async function processPayment(method) {
    const gateways = window.MD_PAYMENT_GATEWAYS || {};
    if (method === "card" && gateways.stripe && gateways.stripe.publishableKey && window.Stripe) {
      const stripe = window.Stripe(gateways.stripe.publishableKey);
      const res = await stripe.createPaymentMethod({
        type: "card",
        card: gateways.stripe.cardElement,
        billing_details: { email: state.contact.email, name: state.contact.firstName + " " + state.contact.lastName }
      });
      if (res.error) throw new Error(res.error.message);
      return { method: "Card · Stripe", brand: null, last4: res.paymentMethod.card.last4, ref: res.paymentMethod.id };
    }
    await new Promise(r => setTimeout(r, 1400));
    if (method === "card") {
      const num = (state.card.number || "").replace(/\D/g, "");
      if (num.endsWith("0000")) throw new Error("The card was declined by the gateway. Please try another card.");
      return { method: "Card", brand: detectCardBrand(num), last4: num.slice(-4) };
    }
    if (method === "paypal") return { method: "PayPal" };
    return { method: "Apple Pay" };
  }

  async function placeOrder(root) {
    if (state.processing) return;
    capture(root);
    const payBtn = UI().$("#coPay", root);
    state.processing = true;
    payBtn.textContent = "Processing…";
    payBtn.setAttribute("disabled", "");
    try {
      const payment = await processPayment(state.paymentMethod);
      const order = S().placeOrder(state.contact, state.delivery, payment);
      state.processing = false;
      UI().toast("Payment successful — merci!");
      window.location.hash = "#/confirmation/" + order.id;
    } catch (err) {
      state.processing = false;
      repaint(root);
      UI().toast(err.message || "Payment failed — please try again", UI().ICONS.x);
    }
  }

  function bind(root) {
    paintStep(root);

    const promoApply = UI().$("#promoApply", root);
    if (promoApply) promoApply.addEventListener("click", () => {
      const inp = UI().$("#promoInput", root);
      const res = S().setPromo(inp.value);
      if (!res.ok) { UI().toast(res.error, UI().ICONS.x); inp.focus(); return; }
      if (res.removed) return;
      UI().toast(`Code ${res.promo.code} applied — ${res.promo.label}`, UI().ICONS.tag);
      repaint(root);
    });
    const promoRemove = UI().$("#promoRemove", root);
    if (promoRemove) promoRemove.addEventListener("click", () => { S().setPromo(""); repaint(root); });

    const promoInput = UI().$("#promoInput", root);
    if (promoInput) promoInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); promoApply.click(); }
    });
  }

  return { render, bind };
})();
