/* ============================================================
   MDMotion — the animation engine (GSAP-style, zero deps).
   Entrance choreography, scroll-triggered reveals, word
   splitting, parallax, counters, magnetic buttons, cursor.
   ============================================================ */
window.MDMotion = (function () {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let revealObserver = null;
  const parallaxItems = [];
  let rafId = null;
  let heroCleanup = null;

  /* ---------- custom cursor ---------- */
  function initCursor() {
    const cursor = $("#cursor");
    if (!cursor || reduced()) return;
    const dot = $(".cursor__dot", cursor);
    const ring = $(".cursor__ring", cursor);
    let x = -100, y = -100, rx = -100, ry = -100;

    document.addEventListener("mousemove", (e) => {
      x = e.clientX; y = e.clientY;
      cursor.classList.remove("is-hidden");
    }, { passive: true });
    document.addEventListener("mouseleave", () => cursor.classList.add("is-hidden"));

    document.addEventListener("mousedown", () => cursor.classList.add("is-press"));
    document.addEventListener("mouseup", () => cursor.classList.remove("is-press"));

    document.addEventListener("mouseover", (e) => {
      const interactive = e.target.closest("a, button, [role='button'], input, select, textarea, .card__media, .chip");
      cursor.classList.toggle("is-hover", !!interactive);
      const labelled = e.target.closest("[data-cursor-label]");
      if (labelled) {
        cursor.classList.add("is-label");
        ring.dataset.label = labelled.dataset.cursorLabel;
      } else {
        cursor.classList.remove("is-label");
      }
    });

    (function loop() {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%,-50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- split text ---------- */
  function splitWords(el) {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = "1";
    const text = el.innerHTML;
    el.classList.add("word-split");
    // split on spaces but keep inline tags (<em>) intact
    const parts = text.split(/(\s+)/);
    el.innerHTML = parts.map(part => {
      if (!part.trim()) return part;
      return `<span class="w-inner"><span>${part}</span></span>`;
    }).join("");
  }

  /* ---------- counters ---------- */
  function animateCount(el) {
    if (el.dataset.countDone) return;
    el.dataset.countDone = "1";
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || "";
    const dur = 1600;
    const t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  /* ---------- hero choreography ---------- */
  function heroIntro(root) {
    const hero = $("#top", root) || $(".hero", root);
    if (!hero || reduced()) return;

    $$(".hero .eyebrow, .hero__sub, .hero__ctas, .hero__meta", hero).forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(26px)";
      el.style.transition = "opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1)";
      setTimeout(() => { el.style.opacity = "1"; el.style.transform = "none"; }, 500 + i * 130);
    });

    const words = $$("[data-hero-word]", hero);
    words.forEach((w, i) => {
      w.style.transform = "translateY(115%)";
      w.style.transition = "transform 1.1s cubic-bezier(.22,1,.36,1)";
      setTimeout(() => { w.style.transform = "translateY(0)"; }, 260 + i * 110);
    });

    const title = $(".hero__title", hero);
    if (title) {
      title.querySelectorAll(".w-inner > span").forEach(() => {});
    }

    const plate = $("#heroPlate", hero);
    const visual = $("#heroVisual", hero);
    if (plate && visual) {
      plate.style.opacity = "0";
      plate.style.transform = "scale(.72) rotate(-14deg)";
      plate.style.transition = "opacity 1.4s cubic-bezier(.22,1,.36,1), transform 1.4s cubic-bezier(.22,1,.36,1)";
      setTimeout(() => { plate.style.opacity = "1"; plate.style.transform = "scale(1) rotate(0)"; }, 340);

      const chips = $$(".hero__chip", hero);
      chips.forEach((c, i) => {
        c.style.opacity = "0";
        c.style.transform += " scale(.6)";
        c.style.transition = "opacity .8s cubic-bezier(.34,1.56,.64,1), scale .8s cubic-bezier(.34,1.56,.64,1)";
        setTimeout(() => { c.style.opacity = "1"; c.style.transform = c.style.transform.replace(" scale(.6)", ""); }, 1100 + i * 160);
      });

      let mx = 0, my = 0, cx = 0, cy = 0, raf = null;
      const onMove = (e) => {
        const r = visual.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      const loop = () => {
        cx += (mx - cx) * 0.06;
        cy += (my - cy) * 0.06;
        plate.style.marginLeft = (cx * 18) + "px";
        plate.style.marginTop = (cy * 14) + "px";
        raf = requestAnimationFrame(loop);
      };
      if (window.matchMedia("(hover:hover)").matches) {
        visual.addEventListener("mousemove", onMove, { passive: true });
        loop();
      }
      heroCleanup = () => {
        if (raf) cancelAnimationFrame(raf);
        visual.removeEventListener("mousemove", onMove);
      };
    }
  }

  /* ---------- scroll reveals ---------- */
  function scan(root) {
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("revealed");
          if (el.hasAttribute("data-split")) el.classList.add("split-in");
          revealObserver.unobserve(el);
        });
      }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    }

    $$("[data-reveal]", root).forEach(el => revealObserver.observe(el));
    $$("[data-split]", root).forEach(el => {
      splitWords(el);
      revealObserver.observe(el);
    });

    const co = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    $$("[data-count]", root).forEach(el => co.observe(el));

    /* magnetic buttons */
    if (window.matchMedia("(hover:hover)").matches && !reduced()) {
      $$(".btn", root).forEach(btn => {
        if (btn.dataset.magnetic) return;
        btn.dataset.magnetic = "1";
        btn.addEventListener("mousemove", (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - r.left - r.width / 2) * 0.18;
          const dy = (e.clientY - r.top - r.height / 2) * 0.3;
          btn.style.setProperty("--mx", dx + "px");
          btn.style.transform = `translateY(-3px) translate(${dx}px, ${dy}px)`;
        });
        btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
      });
    }

    /* card tilt */
    if (window.matchMedia("(hover:hover)").matches && !reduced()) {
      $$(".card .card__media", root).forEach(media => {
        if (media.dataset.tilt) return;
        media.dataset.tilt = "1";
        const card = media.closest(".card");
        card.style.transformStyle = "preserve-3d";
        media.addEventListener("mousemove", (e) => {
          const r = media.getBoundingClientRect();
          const dx = (e.clientX - r.left) / r.width - 0.5;
          const dy = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `translateY(-10px) rotateX(${(-dy * 5).toFixed(2)}deg) rotateY(${(dx * 6).toFixed(2)}deg)`;
        });
        media.addEventListener("mouseleave", () => { card.style.transform = ""; });
      });
    }

    /* parallax registry */
    $$("[data-parallax]", root).forEach(el => {
      if (el.dataset.parallaxBound) return;
      el.dataset.parallaxBound = "1";
      parallaxItems.push({ el, speed: parseFloat(el.dataset.parallax) || 0.1 });
    });

    startParallax();
  }

  /* ---------- parallax loop ---------- */
  function startParallax() {
    if (rafId || reduced() || !parallaxItems.length) return;
    (function frame() {
      const vh = window.innerHeight;
      parallaxItems.forEach(({ el, speed }) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.transform = `translateY(${(-offset).toFixed(1)}px)`;
      });
      rafId = requestAnimationFrame(frame);
    })();
    window.addEventListener("beforeunload", () => cancelAnimationFrame(rafId));
  }

  /* ---------- preloader ---------- */
  function runPreloader() {
    const pre = $("#preloader");
    if (!pre) return Promise.resolve();
    return new Promise((resolve) => {
      const done = () => {
        pre.classList.add("done");
        setTimeout(() => pre.remove(), 1100);
        resolve();
      };
      if (reduced()) { done(); return; }
      window.addEventListener("load", () => setTimeout(done, 1150), { once: true });
      setTimeout(done, 2600);
    });
  }

  /* ---------- page transition curtain ---------- */
  function curtainTransition(renderCb) {
    const curtain = $("#pageCurtain");
    if (!curtain || reduced()) { renderCb(); return; }
    curtain.classList.remove("leaving");
    curtain.classList.add("active");
    setTimeout(() => {
      renderCb();
      curtain.classList.remove("active");
      curtain.classList.add("leaving");
      setTimeout(() => curtain.classList.remove("leaving"), 550);
    }, 420);
  }

  function init() {
    document.documentElement.classList.add("js");
    if (reduced()) document.body.classList.add("reduced-motion");
    initCursor();
  }

  function routeIn(root) {
    if (heroCleanup) { heroCleanup(); heroCleanup = null; }
    heroIntro(root);
    scan(root);
  }

  return { init, scan, routeIn, runPreloader, curtainTransition };
})();
