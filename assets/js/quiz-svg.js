// Merakla Matematik · soru oyunları için çizim yardımcıları (SVG metni üretir)
(function () {
  "use strict";
  const f = (v) => Math.round(v * 10) / 10;
  const neg = (v) => (v < 0 ? "−" + Math.abs(v) : String(v));

  // Koordinat düzlemi. draw(api) içinden api.pt(x, y) ile piksel konumu alınır.
  function grid(opts, draw) {
    const min = opts.min ?? -6,
      max = opts.max ?? 6,
      size = opts.size ?? 340,
      pad = 22;
    const n = max - min;
    const step = (size - pad * 2) / n;
    const X = (x) => pad + (x - min) * step;
    const Y = (y) => size - pad - (y - min) * step;
    let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Koordinat düzlemi">`;
    for (let k = min; k <= max; k++) {
      s += `<line class="sv-grid" x1="${X(k)}" y1="${Y(min)}" x2="${X(k)}" y2="${Y(max)}"/>`;
      s += `<line class="sv-grid" x1="${X(min)}" y1="${Y(k)}" x2="${X(max)}" y2="${Y(k)}"/>`;
    }
    if (min <= 0 && max >= 0) {
      s += `<line class="sv-axis" x1="${X(min)}" y1="${Y(0)}" x2="${X(max)}" y2="${Y(0)}"/>`;
      s += `<line class="sv-axis" x1="${X(0)}" y1="${Y(min)}" x2="${X(0)}" y2="${Y(max)}"/>`;
      s += `<text class="sv-mut" x="${X(max) + 4}" y="${Y(0) + 4}">x</text>`;
      s += `<text class="sv-mut" x="${X(0) - 4}" y="${Y(max) - 8}">y</text>`;
      for (let k = min; k <= max; k += opts.labelEvery || 2) {
        if (k === 0) continue;
        s += `<text class="sv-mut" text-anchor="middle" x="${X(k)}" y="${Y(0) + 15}">${neg(k)}</text>`;
        s += `<text class="sv-mut" text-anchor="end" x="${X(0) - 5}" y="${Y(k) + 4}">${neg(k)}</text>`;
      }
      s += `<text class="sv-mut" text-anchor="end" x="${X(0) - 4}" y="${Y(0) + 14}">0</text>`;
    }
    const api = {
      X,
      Y,
      step,
      point(x, y, label, color = "#f4b41a") {
        let t = `<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="${color}" stroke="#051710" stroke-width="1.5"/>`;
        if (label) t += `<text class="sv-txt" x="${X(x) + 8}" y="${Y(y) - 8}">${label}</text>`;
        return t;
      },
      poly(pts, color = "#4fd69c", fill = "rgba(79,214,156,.18)", labels) {
        let t = `<polygon points="${pts.map(([x, y]) => X(x) + "," + Y(y)).join(" ")}" fill="${fill}" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
        if (labels)
          pts.forEach(([x, y], k) => {
            t += `<text class="sv-txt" x="${X(x) + 5}" y="${Y(y) - 6}">${labels[k]}</text>`;
          });
        return t;
      },
      // y = m·x + n doğrusu (ekran sınırlarında kesilir)
      line(m, n, color = "#f4b41a") {
        // Doğrunun karenin içinde kalan parçası
        let x1 = min,
          x2 = max;
        if (m !== 0) {
          const xa = (min - n) / m,
            xb = (max - n) / m;
          x1 = Math.max(min, Math.min(xa, xb));
          x2 = Math.min(max, Math.max(xa, xb));
        }
        return `<line x1="${X(x1)}" y1="${Y(m * x1 + n)}" x2="${X(x2)}" y2="${Y(m * x2 + n)}" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`;
      },
    };
    s += draw ? draw(api) : "";
    return s + "</svg>";
  }

  // Sayı doğrusu: a noktası, dolu/boş daire ve yön ("left" ya da "right")
  function numberLine(a, closed, dir, opts = {}) {
    const w = 440,
      h = 86,
      lo = opts.lo ?? a - 5,
      hi = opts.hi ?? a + 5;
    const X = (v) => 30 + ((v - lo) * (w - 60)) / (hi - lo);
    let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Sayı doğrusu">`;
    s += `<line class="sv-axis" x1="14" y1="44" x2="${w - 14}" y2="44"/>`;
    s += `<path d="M${w - 14} 44 l-9 -5 v10z" fill="#6f9a87"/><path d="M14 44 l9 -5 v10z" fill="#6f9a87"/>`;
    for (let v = lo; v <= hi; v++) {
      s += `<line class="sv-axis" x1="${X(v)}" y1="38" x2="${X(v)}" y2="50"/>`;
      s += `<text class="sv-mut" text-anchor="middle" x="${X(v)}" y="70">${neg(v)}</text>`;
    }
    if (dir) {
      const end = dir === "right" ? w - 22 : 22;
      s += `<line x1="${X(a)}" y1="44" x2="${end}" y2="44" stroke="#f4b41a" stroke-width="6" stroke-linecap="round"/>`;
    }
    if (opts.b !== undefined) {
      s += `<line x1="${X(a)}" y1="44" x2="${X(opts.b)}" y2="44" stroke="#f4b41a" stroke-width="6"/>`;
      s += `<circle cx="${X(opts.b)}" cy="44" r="8" fill="${opts.bClosed ? "#f4b41a" : "#0a261c"}" stroke="#f4b41a" stroke-width="3"/>`;
    }
    s += `<circle cx="${X(a)}" cy="44" r="8" fill="${closed ? "#f4b41a" : "#0a261c"}" stroke="#f4b41a" stroke-width="3"/>`;
    return s + "</svg>";
  }

  // Açıları verilen üçgen: A sol alt, B sağ alt, C üstte. labels: { A, B, C, a, b, c, angA, angB, angC }
  function triangle(angA, angB, L = {}, opts = {}) {
    const rad = (d) => (d * Math.PI) / 180;
    const angC = 180 - angA - angB;
    const base = 1;
    const b = (base * Math.sin(rad(angB))) / Math.sin(rad(angC)); // AC uzunluğu
    let A = [0, 0],
      B = [base, 0],
      C = [b * Math.cos(rad(angA)), b * Math.sin(rad(angA))];
    const xs = [A[0], B[0], C[0]],
      ys = [A[1], B[1], C[1]];
    const minX = Math.min(...xs),
      maxX = Math.max(...xs),
      maxY = Math.max(...ys);
    const W = 420,
      H = 250,
      pad = 44;
    const sc = Math.min((W - pad * 2) / (maxX - minX), (H - pad * 2) / maxY);
    const P = (p) => [pad + (p[0] - minX) * sc + ((W - pad * 2) - (maxX - minX) * sc) / 2, H - pad - p[1] * sc];
    [A, B, C] = [P(A), P(B), P(C)];
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const cen = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    const away = (p, d) => {
      const vx = p[0] - cen[0],
        vy = p[1] - cen[1],
        l = Math.hypot(vx, vy) || 1;
      return [p[0] + (vx / l) * d, p[1] + (vy / l) * d];
    };
    const toward = (p, d) => {
      const vx = cen[0] - p[0],
        vy = cen[1] - p[1],
        l = Math.hypot(vx, vy) || 1;
      return [p[0] + (vx / l) * d, p[1] + (vy / l) * d];
    };
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Üçgen">`;
    s += `<polygon points="${[A, B, C].map((p) => f(p[0]) + "," + f(p[1])).join(" ")}" fill="rgba(79,214,156,.14)" stroke="#4fd69c" stroke-width="3" stroke-linejoin="round"/>`;
    if (opts.right === "A") s += `<path d="M${A[0] + 16} ${A[1]} v-16 h-16" fill="none" stroke="#c6dbd0" stroke-width="2"/>`;
    if (opts.right === "B") s += `<path d="M${B[0] - 16} ${B[1]} v-16 h16" fill="none" stroke="#c6dbd0" stroke-width="2"/>`;
    if (opts.ext) s += `<line x1="${B[0]}" y1="${B[1]}" x2="${B[0] + 60}" y2="${B[1]}" stroke="#4fd69c" stroke-width="3" stroke-dasharray="6 5"/>`;
    const txt = (p, t, cls = "sv-big", anchor = "middle") =>
      t !== undefined && t !== ""
        ? `<text class="${cls}" text-anchor="${anchor}" x="${f(p[0])}" y="${f(p[1] + 6)}">${t}</text>`
        : "";
    s += txt(away(A, 18), L.A ?? "A", "sv-txt");
    s += txt(away(B, 18), L.B ?? "B", "sv-txt");
    s += txt(away(C, 18), L.C ?? "C", "sv-txt");
    s += txt(toward(A, 40), L.angA);
    s += txt(toward(B, 40), L.angB);
    s += txt(toward(C, 34), L.angC);
    if (opts.ext && L.ext) s += txt([B[0] + 36, B[1] - 16], L.ext);
    // kenar etiketleri: a = BC, b = AC, c = AB
    s += txt(away(mid(B, C), 18), L.a);
    s += txt(away(mid(A, C), 18), L.b);
    s += txt(away(mid(A, B), 18), L.c);
    return s + "</svg>";
  }

  // Artı/eksi düğmeli sayı seçiciler. defs: [{ key, label, dot, min, max, val, step }]
  function steppers(box, defs, onChange) {
    const vals = {};
    box.className = "qk-steps";
    box.innerHTML = defs
      .map((d) => {
        vals[d.key] = d.val ?? d.min ?? 0;
        return `<div class="qk-step" data-key="${d.key}">
          ${d.dot ? `<span class="dot" style="background:${d.dot}" aria-hidden="true"></span>` : ""}
          <label>${d.label}</label>
          <button type="button" data-d="-1" aria-label="${d.label} azalt">−</button>
          <b aria-live="polite">${vals[d.key]}</b>
          <button type="button" data-d="1" aria-label="${d.label} artır">+</button></div>`;
      })
      .join("");
    const def = (k) => defs.find((d) => d.key === k);
    const show = (k) => (box.querySelector(`[data-key="${k}"] b`).textContent = neg(vals[k]));
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-d]");
      if (!b) return;
      const k = b.closest(".qk-step").dataset.key;
      const d = def(k);
      const v = vals[k] + (+b.dataset.d) * (d.step || 1);
      if (v < (d.min ?? -Infinity) || v > (d.max ?? Infinity)) return;
      vals[k] = v;
      show(k);
      onChange && onChange(vals);
    });
    return {
      vals,
      set(k, v) {
        vals[k] = v;
        show(k);
      },
    };
  }

  window.QS = { grid, numberLine, triangle, neg, steppers };
})();
