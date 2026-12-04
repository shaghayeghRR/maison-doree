/* ============================================================
   MDArt — hand-crafted SVG pâtisserie illustrations.
   Every render is unique (gradient ids are namespaced) so the
   site ships with zero external image dependencies.
   ============================================================ */
(function () {
  "use strict";

  let uid = 0;

  function defs(palette) {
    const id = "g" + (++uid);
    const [c1, c2, c3, accent, drk] = palette;
    return { id, c1, c2, c3, accent, drk, svg: `
      <linearGradient id="${id}-a" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
      </linearGradient>
      <linearGradient id="${id}-b" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/>
      </linearGradient>
      <radialGradient id="${id}-sh" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="${drk}" stop-opacity=".34"/>
        <stop offset=".7" stop-color="${drk}" stop-opacity=".12"/>
        <stop offset="1" stop-color="${drk}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${id}-ac" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${accent}"/>
        <stop offset="1" stop-color="${c2}"/>
      </linearGradient>` };
  }

  const PLATE = (d) => `
    <ellipse cx="200" cy="356" rx="150" ry="26" fill="url(#${d.id}-sh)"/>
    <ellipse cx="200" cy="342" rx="132" ry="20" fill="#FFFDF9"/>
    <ellipse cx="200" cy="338" rx="132" ry="20" fill="#F4ECDD"/>
    <ellipse cx="200" cy="336" rx="110" ry="14" fill="#FFFDF9"/>`;

  const SPARKLE = (x, y, s, o = 1) => `
    <path d="M${x} ${y - s} L${x + s * .28} ${y - s * .28} L${x + s} ${y} L${x + s * .28} ${y + s * .28} L${x} ${y + s} L${x - s * .28} ${y + s * .28} L${x - s} ${y} L${x - s * .28} ${y - s * .28} Z"
      fill="#E3C888" opacity="${o}"/>`;

  const CHERRY = (x, y, r, d, fill) => `
    <circle cx="${x}" cy="${y}" r="${r}" fill="${fill || `url(#${d.id}-ac)`}"/>
    <circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .28}" fill="#FFFDF9" opacity=".55"/>
    <path d="M${x} ${y - r} q3 -10 9 -13" stroke="#5C4633" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;

  const SPRINKLES = (d, pts, colors) => pts.map(([x, y, r], i) => `
    <rect x="${x}" y="${y}" width="${10 * r}" height="3.4" rx="1.7" fill="${colors[i % colors.length]}"
      transform="rotate(${(i * 47) % 360} ${x} ${y})"/>`).join("");

  const artists = {

    cake(d) {
      return `${PLATE(d)}
        <path d="M110 336 h180 v-56 a12 12 0 0 0 -12 -12 H122 a12 12 0 0 0 -12 12 Z" fill="url(#${d.id}-b)"/>
        <path d="M110 292 q20 22 40 0 t40 0 t40 0 t40 0 t20 0 v14 q-20 18 -40 0 t-40 0 t-40 0 t-40 0 t-40 0 Z" fill="url(#${d.id}-a)"/>
        <path d="M124 268 h152 v-46 a10 10 0 0 0 -10 -10 H134 a10 10 0 0 0 -10 10 Z" fill="url(#${d.id}-b)"/>
        <path d="M124 240 q17 18 34 0 t34 0 t34 0 t34 0 t16 0 v12 q-16 15 -33 0 t-34 0 t-34 0 t-34 0 t-17 0 Z" fill="url(#${d.id}-ac)"/>
        ${CHERRY(200, 218, 15, d)}
        ${CHERRY(160, 228, 11, d)}
        ${CHERRY(242, 227, 11, d)}
        ${SPARKLE(112, 210, 7, .9)}${SPARKLE(292, 196, 5, .7)}${SPARKLE(282, 260, 6, .55)}`;
    },

    cupcake(d) {
      return `${PLATE(d)}
        <path d="M136 336 L152 240 h96 l16 96 Z" fill="url(#${d.id}-b)"/>
        <path d="M166 246 l-8 84 M200 246 v84 M234 246 l8 84" stroke="${d.drk}" stroke-width="3" opacity=".25" stroke-linecap="round"/>
        <path d="M148 246 q52 -26 104 0 q-18 22 -52 22 t-52 -22 Z" fill="url(#${d.id}-a)"/>
        <path d="M148 246 q-24 -20 4 -34 q-4 -28 30 -26 q10 -26 40 -16 q28 -8 30 20 q26 6 12 34 q10 24 -18 22 Z" fill="url(#${d.id}-ac)"/>
        <path d="M170 200 q10 -14 26 -16 M214 178 q14 2 20 14" stroke="#FFFDF9" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
        ${CHERRY(200, 158, 12, d, "#B04A5A")}
        ${SPRINKLES(d, [[172, 226, 1], [212, 234, 1], [240, 222, 1], [190, 214, .8], [228, 206, .8]], ["#D8A79A", "#B9C4A5", "#E3C888", "#8E4A52"])}
        ${SPARKLE(120, 176, 6, .8)}${SPARKLE(288, 168, 8, .6)}`;
    },

    cookie(d) {
      return `${PLATE(d)}
        <circle cx="200" cy="238" r="102" fill="url(#${d.id}-b)"/>
        <circle cx="200" cy="238" r="102" fill="url(#${d.id}-sh)" opacity=".5"/>
        <circle cx="164" cy="212" r="13" fill="${d.drk}"/>
        <circle cx="234" cy="200" r="10" fill="${d.drk}"/>
        <circle cx="252" cy="266" r="12" fill="${d.drk}"/>
        <circle cx="172" cy="284" r="9" fill="${d.drk}"/>
        <circle cx="212" cy="252" r="7" fill="${d.drk}" opacity=".85"/>
        <circle cx="160" cy="200" r="4" fill="${d.drk}" opacity=".7"/>
        <circle cx="266" cy="230" r="4" fill="${d.drk}" opacity=".7"/>
        <circle cx="196" cy="300" r="4" fill="${d.drk}" opacity=".7"/>
        <path d="M118 196 q40 -34 86 -30" stroke="#FFFDF9" stroke-width="7" fill="none" stroke-linecap="round" opacity=".35"/>
        <circle cx="316" cy="164" r="9" fill="url(#${d.id}-b)"/>
        <circle cx="104" cy="292" r="6" fill="url(#${d.id}-b)"/>
        ${SPARKLE(300, 122, 7, .8)}${SPARKLE(96, 180, 5, .6)}`;
    },

    croissant(d) {
      return `${PLATE(d)}
        <path d="M78 268 q-24 -34 10 -62 q30 -24 74 -22 l76 0 q44 -2 74 22 q34 28 10 62 q-12 18 -34 12 l-40 -12 q-48 14 -96 0 l-40 12 q-22 6 -34 -12 Z" fill="url(#${d.id}-b)"/>
        <path d="M138 186 q62 -16 124 0 l-14 26 q-48 -12 -96 0 Z" fill="url(#${d.id}-a)"/>
        <path d="M96 216 q14 30 40 40 M304 216 q-14 30 -40 40" stroke="${d.drk}" stroke-width="4" fill="none" opacity=".3" stroke-linecap="round"/>
        <path d="M162 186 q-8 40 2 78 M200 184 v82 M238 186 q8 40 -2 78" stroke="${d.drk}" stroke-width="4" fill="none" opacity=".28" stroke-linecap="round"/>
        <path d="M120 206 q22 -14 44 -16 M236 190 q24 2 44 16" stroke="#FFFDF9" stroke-width="5" fill="none" stroke-linecap="round" opacity=".4"/>
        ${SPARKLE(96, 158, 6, .7)}${SPARKLE(312, 148, 8, .55)}${SPARKLE(200, 120, 5, .5)}`;
    },

    tart(d) {
      const scallops = Array.from({ length: 14 }, (_, i) => {
        const a = (Math.PI * 2 * i) / 14;
        const x = 200 + Math.cos(a) * 118, y = 238 + Math.sin(a) * 100;
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="url(#${d.id}-b)"/>`;
      }).join("");
      return `${PLATE(d)}
        ${scallops}
        <circle cx="200" cy="238" r="112" fill="url(#${d.id}-b)"/>
        <circle cx="200" cy="238" r="96" fill="url(#${d.id}-ac)"/>
        <ellipse cx="172" cy="210" rx="34" ry="22" fill="#FFFDF9" opacity=".28"/>
        <path d="M116 226 q20 -30 42 -6 q10 -26 38 -14 q16 -22 38 -4 q24 -12 34 12 q22 -4 24 20" stroke="#FFFDF9" stroke-width="14" fill="none" stroke-linecap="round" opacity=".9"/>
        <path d="M138 268 q30 18 62 6 q34 -12 62 4" stroke="#FFFDF9" stroke-width="10" fill="none" stroke-linecap="round" opacity=".65"/>
        ${CHERRY(200, 196, 12, d, "#B04A5A")}
        ${SPARKLE(120, 148, 6, .7)}${SPARKLE(298, 136, 5, .6)}`;
    },

    eclair(d) {
      return `${PLATE(d)}
        <path d="M76 268 q0 -36 44 -38 h160 q44 2 44 38 q0 30 -38 32 h-172 q-38 -2 -38 -32 Z" fill="url(#${d.id}-b)"/>
        <path d="M96 240 q50 -22 208 0 q-8 -26 -44 -28 h-120 q-36 2 -44 28 Z" fill="url(#${d.id}-a)" opacity=".9"/>
        <path d="M104 246 q30 22 58 2 q28 22 56 2 q28 22 56 2 q18 14 34 2" stroke="#FFFDF9" stroke-width="12" fill="none" stroke-linecap="round" opacity=".85"/>
        <path d="M120 258 q22 12 44 2 M210 260 q22 12 44 2" stroke="#FFFDF9" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>
        ${SPARKLE(118, 190, 6, .8)}${SPARKLE(296, 186, 7, .6)}${SPARKLE(206, 168, 5, .5)}`;
    },

    macaron(d) {
      const stack = (cy, c1, c2, ac) => `
        <path d="M126 ${cy - 12} a74 34 0 0 1 148 0 q0 12 -16 12 h-116 q-16 0 -16 -12 Z" fill="${c1}"/>
        <ellipse cx="200" cy="${cy + 8}" rx="74" ry="16" fill="${ac}"/>
        <path d="M126 ${cy + 26} a74 34 0 0 0 148 0 q0 -12 -16 -12 h-116 q-16 0 -16 12 Z" fill="${c2}"/>
        <path d="M150 ${cy - 26} q10 -10 22 -12 M228 ${cy - 30} q12 4 18 14" stroke="#FFFDF9" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>`;
      return `${PLATE(d)}
        ${stack(290, "#D8A79A", "#C88F80", "#EBC4BA")}
        ${stack(212, "#B9C4A5", "#A3AF8C", "#D4DCC5")}
        ${stack(136, "#C29A4B", "#A67C2E", "#E3C888")}
        ${SPARKLE(104, 120, 7, .8)}${SPARKLE(310, 130, 6, .6)}${SPARKLE(300, 250, 5, .5)}`;
    },

    wedding(d) {
      const tier = (y, w, h) => `
        <path d="M${200 - w} ${y} h${w * 2} v${h - 10} a10 10 0 0 0 -10 -10 h-${w * 2 - 20} a10 10 0 0 0 -10 10 Z" fill="#FFFDF9"/>
        <path d="M${200 - w} ${y + 14} q${w * .4} 14 ${w * .8} 0 q${w * .4} 14 ${w * .8} 0 q${w * .4} 14 ${w * .8} 0" stroke="#E3C888" stroke-width="3.5" fill="none"/>`;
      const flower = (x, y, r, c) => `
        <circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>
        <circle cx="${x}" cy="${y}" r="${r * .45}" fill="#FFFDF9" opacity=".85"/>`;
      return `${PLATE(d)}
        ${tier(336, 96, 60)}
        ${tier(272, 70, 54)}
        ${tier(216, 46, 48)}
        <rect x="168" y="316" width="64" height="5" rx="2.5" fill="#C29A4B"/>
        <rect x="180" y="254" width="40" height="4.5" rx="2.25" fill="#C29A4B"/>
        ${flower(200, 196, 13, "#D8A79A")}
        ${flower(182, 212, 9, "#B9C4A5")}
        ${flower(219, 211, 9, "#C29A4B")}
        <path d="M200 209 q-2 12 -8 18 M200 209 q4 10 10 16" stroke="#7da062" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        ${SPARKLE(120, 170, 7, .85)}${SPARKLE(288, 158, 6, .7)}${SPARKLE(206, 130, 5, .55)}`;
    },

    cheesecake(d) {
      return `${PLATE(d)}
        <path d="M120 336 L268 336 L268 232 L120 300 Z" fill="url(#${d.id}-b)"/>
        <path d="M120 300 L268 232 L268 220 Q210 200 150 244 L120 268 Z" fill="url(#${d.id}-a)"/>
        <path d="M112 306 L280 222 q10 -6 8 6 l-4 8 L128 320 q-12 4 -16 -6 Z" fill="#C29A4B" opacity=".85"/>
        <circle cx="196" cy="212" r="12" fill="#8E4A52"/>
        <circle cx="232" cy="200" r="9" fill="#8E4A52"/>
        <circle cx="164" cy="228" r="8" fill="#B04A5A"/>
        <path d="M196 200 q2 -12 10 -16 M232 190 q2 -10 9 -13" stroke="#5C4633" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M150 262 l60 -28 M170 280 l64 -30" stroke="#FFFDF9" stroke-width="3" opacity=".35" stroke-linecap="round"/>
        ${SPARKLE(286, 158, 7, .8)}${SPARKLE(112, 196, 5, .6)}`;
    },

    roll(d) {
      return `${PLATE(d)}
        <circle cx="200" cy="248" r="96" fill="url(#${d.id}-b)"/>
        <path d="M200 248 m-58 0 a58 58 0 1 1 116 0 a58 44 0 1 1 -116 0" fill="none" stroke="${d.drk}" stroke-width="9" opacity=".35" stroke-linecap="round"/>
        <path d="M200 248 m-34 0 a34 26 0 1 1 68 0 a34 26 0 1 1 -68 0" fill="none" stroke="${d.drk}" stroke-width="8" opacity=".3" stroke-linecap="round"/>
        <path d="M200 152 q66 8 82 66 q10 44 -28 74" stroke="url(#${d.id}-ac)" stroke-width="26" fill="none" stroke-linecap="round"/>
        <path d="M118 226 q30 -60 82 -74" stroke="url(#${d.id}-ac)" stroke-width="26" fill="none" stroke-linecap="round"/>
        <circle cx="200" cy="248" r="18" fill="url(#${d.id}-a)"/>
        ${SPRINKLES(d, [[160, 196, 1], [232, 188, 1], [262, 240, 1], [186, 300, 1], [244, 292, .8]], ["#8E4A52", "#E3C888", "#B9C4A5"])}
        ${SPARKLE(106, 168, 6, .7)}${SPARKLE(306, 172, 7, .55)}`;
    },

    donut(d) {
      return `${PLATE(d)}
        <circle cx="200" cy="240" r="102" fill="url(#${d.id}-b)"/>
        <circle cx="200" cy="240" r="102" fill="none" stroke="${d.drk}" stroke-width="3" opacity=".2"/>
        <path d="M200 138 a102 102 0 0 1 102 102 q-52 26 -102 14 t-102 -14 a102 102 0 0 1 102 -102 Z" fill="url(#${d.id}-ac)"/>
        <circle cx="200" cy="240" r="30" fill="#F4ECDD"/>
        <circle cx="200" cy="240" r="30" fill="none" stroke="${d.drk}" stroke-width="4" opacity=".35"/>
        ${SPRINKLES(d, [[152, 196, 1], [244, 184, 1], [272, 236, 1], [172, 286, 1], [232, 292, .9], [204, 172, .9], [136, 244, .9]], ["#D8A79A", "#B9C4A5", "#FFFDF9", "#8E4A52", "#E3C888"])}
        ${SPARKLE(104, 160, 6, .7)}${SPARKLE(312, 156, 7, .55)}`;
    },

    brownie(d) {
      const cube = (x, y, s) => `
        <path d="M${x} ${y} l${s} ${-s * .5} l${s} ${s * .5} v${s * .8} l-${s} ${s * .5} l-${s} -${s * .5} Z" fill="url(#${d.id}-b)"/>
        <path d="M${x} ${y} l${s} ${s * .5} l${s} -${s * .5} l-${s} -${s * .5} Z" fill="url(#${d.id}-a)"/>
        <path d="M${x + s} ${y + s * .5} v${s * .8}" stroke="${d.drk}" stroke-width="2" opacity=".4"/>`;
      return `${PLATE(d)}
        ${cube(140, 250, 70)}
        ${cube(206, 210, 70)}
        ${cube(172, 158, 62)}
        <circle cx="212" cy="140" r="10" fill="${d.drk}"/>
        <circle cx="188" cy="196" r="9" fill="${d.drk}"/>
        <circle cx="252" cy="238" r="9" fill="${d.drk}"/>
        <path d="M180 148 q20 -12 38 0" stroke="#FFFDF9" stroke-width="5" fill="none" stroke-linecap="round" opacity=".4"/>
        ${SPARKLE(118, 190, 6, .7)}${SPARKLE(296, 186, 6, .55)}`;
    },

    brioche(d) {
      return `${PLATE(d)}
        <path d="M96 292 q-20 -56 36 -76 q-10 -44 42 -50 q22 -28 56 -12 q40 -8 46 34 q50 16 34 68 q-8 30 -46 36 h-124 q-36 -4 -44 0 Z" fill="url(#${d.id}-b)"/>
        <circle cx="160" cy="238" r="26" fill="url(#${d.id}-a)"/>
        <circle cx="232" cy="222" r="30" fill="url(#${d.id}-a)"/>
        <circle cx="212" cy="278" r="22" fill="url(#${d.id}-a)"/>
        <path d="M140 210 q16 -18 34 -16 M258 200 q16 6 20 22 M186 262 q14 -10 30 -8" stroke="#FFFDF9" stroke-width="5" fill="none" stroke-linecap="round" opacity=".4"/>
        ${SPARKLE(112, 176, 6, .7)}${SPARKLE(300, 186, 7, .55)}`;
    }
  };

  const PALETTES = {
    choco:  ["#8A5A3B", "#5C3A24", "#3E2718", "#C29A4B", "#2B1B12"],
    gold:   ["#E3C888", "#C29A4B", "#8F6A2A", "#E3C888", "#4A3020"],
    berry:  ["#C96A75", "#8E4A52", "#63333B", "#D8A79A", "#4A2429"],
    pistachio: ["#C9D2B4", "#A3AF8C", "#77835E", "#E3C888", "#3E4430"],
    vanilla:["#FFF7E8", "#F0DCC0", "#D9BE97", "#C29A4B", "#8A745F"],
    rose:   ["#F2C9C0", "#E0A196", "#C97F72", "#F0DAD2", "#8E4A52"]
  };

  const DEFAULT_VARIANT = {
    cake: "choco", cupcake: "rose", cookie: "gold", croissant: "gold",
    tart: "vanilla", eclair: "choco", macaron: "pistachio", wedding: "vanilla",
    cheesecake: "berry", roll: "gold", donut: "rose", brownie: "choco", brioche: "gold"
  };

  window.MDArt = {
    render(type, variant) {
      const pal = PALETTES[variant] || PALETTES[DEFAULT_VARIANT[type] || "gold"];
      const d = defs(pal);
      const body = (artists[type] || artists.cake)(d);
      return `<svg class="art" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" focusable="false">
        <defs>${d.svg}</defs>
        <circle cx="200" cy="206" r="170" fill="#FFFDF9" opacity=".28"/>
        ${body}
      </svg>`;
    },
    monogram(size) {
      size = size || 44;
      return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width="2" opacity=".55"/>
        <path d="M38 80 V44 l22 24 22-24 v36" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
  };
})();
