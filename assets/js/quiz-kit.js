// Merakla Matematik · 10 soruluk tur oyunları için ortak altyapı
// Kullanım: QuizKit({ id, title, unit, glyph, intro, how: [...], note, make(level, i) })
// make() bir soru döndürür: { prompt, visual, choices: [html,...], answer: index, explain }
// Etkileşimli soru: { prompt, visual, mount(el, api) => { check() => bool, reveal(), solve() }, answerText, explain }
(function () {
  "use strict";

  // ---------- Yardımcılar ----------
  const R = {
    int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    gcd(a, b) {
      a = Math.abs(a);
      b = Math.abs(b);
      while (b) [a, b] = [b, a % b];
      return a;
    },
    // Tam sayıyı eksi işaretiyle yazar
    n(v) {
      return v < 0 ? "−" + Math.abs(v) : String(v);
    },
    // Sadeleştirilmiş kesir (HTML)
    frac(p, q) {
      if (q === 0) return "tanımsız";
      if (p === 0) return "0";
      const g = R.gcd(p, q);
      p /= g;
      q /= g;
      if (q < 0) {
        p = -p;
        q = -q;
      }
      if (q === 1) return R.n(p);
      const sign = p < 0 ? "−" : "";
      return `${sign}<span class="qk-frac"><span>${Math.abs(p)}</span><span>${q}</span></span>`;
    },
    fracKey(p, q) {
      if (p === 0) return "0";
      const g = R.gcd(p, q);
      return p / g + "/" + q / g;
    },
    // Katsayılardan polinom yazar: terms = [[katsayı, "x²"], [katsayı, "x"], [katsayı, ""]]
    poly(terms) {
      let s = "";
      terms.forEach(([c, v]) => {
        if (c === 0) return;
        const abs = Math.abs(c);
        const body = v ? (abs === 1 ? v : abs + v) : String(abs);
        if (!s) s = (c < 0 ? "−" : "") + body;
        else s += (c < 0 ? " − " : " + ") + body;
      });
      return s || "0";
    },
    // Doğru cevap ve çeldiricilerden 4 benzersiz seçenek kurar
    options(correct, distractors, count = 4) {
      const seen = new Set([String(correct)]);
      const list = [correct];
      for (const d of distractors) {
        if (list.length >= count) break;
        const k = String(d);
        if (!seen.has(k)) {
          seen.add(k);
          list.push(d);
        }
      }
      const out = R.shuffle(list);
      return { choices: out, answer: out.indexOf(correct) };
    },
  };

  // ---------- Ses ----------
  let ac = null;
  function tone(freq, dur, type = "sine", vol = 0.08, delay = 0) {
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      const t = ac.currentTime + delay;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + dur);
    } catch (e) {}
  }
  const sfx = {
    right() {
      tone(660, 0.12);
      tone(880, 0.18, "sine", 0.08, 0.09);
    },
    wrong() {
      tone(170, 0.32, "sawtooth", 0.06);
    },
    end() {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, "triangle", 0.06, i * 0.11));
    },
  };

  // ---------- Oyun ----------
  function QuizKit(cfg) {
    const ROUND = cfg.round || 10;
    const TIME = cfg.time || 30; // saniye
    const storeKey = "mm-best-" + cfg.id;
    const $ = (s) => document.querySelector(s);

    document.title = `${cfg.title} | Merakla Matematik`;
    const root = document.getElementById("app");
    root.innerHTML = `
      <div class="qk">
        <div class="qk-top">
          <div>
            <div class="qk-unit">${cfg.unit}</div>
            <h1 class="qk-title">${cfg.title}</h1>
          </div>
          <div class="qk-stats">
            <div class="qk-stat"><small>Soru</small><b id="qk-no">1/${ROUND}</b></div>
            <div class="qk-stat gold"><small>Puan</small><b id="qk-score">0</b></div>
          </div>
        </div>
        <div class="qk-timer" aria-hidden="true"><i id="qk-bar"></i></div>
        <div class="qk-card" aria-live="polite">
          <div class="qk-visual" id="qk-visual"></div>
          <p class="qk-prompt" id="qk-prompt"></p>
          <div class="qk-choices" id="qk-choices"></div>
          <div class="qk-feedback" id="qk-feedback"></div>
        </div>
      </div>
      <div class="qk-screen" id="qk-start">
        <div class="qk-panel">
          <div class="glyph" aria-hidden="true">${cfg.glyph}</div>
          <h1>${cfg.title}</h1>
          <p>${cfg.intro}</p>
          <ul>${(cfg.how || []).map((h) => `<li>${h}</li>`).join("")}</ul>
          <button class="qk-start" id="qk-go">Başla</button>
          <p class="qk-best" id="qk-best-start"></p>
          <div class="qk-links">
            <a class="mm-back-link" href="../oyunlar.html">← Tüm oyunlar</a>
            ${cfg.note ? `<a class="mm-back-link" href="${cfg.note}">Konu anlatımı</a>` : ""}
          </div>
        </div>
      </div>
      <div class="qk-screen" id="qk-end" hidden>
        <div class="qk-panel">
          <div class="qk-unit" style="margin-bottom:6px">Tur bitti</div>
          <h2 id="qk-end-title">Harika!</h2>
          <div id="qk-stars"></div>
          <div class="qk-summary">
            <div class="qk-stat gold"><small>Puan</small><b id="qk-end-score">0</b></div>
            <div class="qk-stat"><small>Doğru</small><b id="qk-end-right">0</b></div>
          </div>
          <p class="qk-best" id="qk-best-end"></p>
          <button class="qk-start" id="qk-again">Yeniden oyna</button>
          <div class="qk-links">
            <a class="mm-back-link" href="../oyunlar.html">← Tüm oyunlar</a>
            ${cfg.note ? `<a class="mm-back-link" href="${cfg.note}">Konu anlatımını oku</a>` : ""}
          </div>
        </div>
      </div>`;

    let i = 0,
      score = 0,
      right = 0,
      q = null,
      answered = false,
      deadline = 0,
      raf = 0,
      ctl = null,
      used = new Set();

    const best = () => +(localStorage.getItem(storeKey) || 0);
    const showBest = () => {
      const b = best();
      const t = b ? `En iyi puanın: ${b}` : "";
      $("#qk-best-start").textContent = t;
      $("#qk-best-end").textContent = t;
    };
    showBest();

    function newQuestion() {
      // Aynı soru turda iki kez gelmesin
      let tries = 0;
      do {
        q = cfg.make(Math.min(2, Math.floor(i / 4)), i);
        // Sayı olan seçenekleri eksi işaretiyle yaz
        if (q.choices) q.choices = q.choices.map((c) => (typeof c === "number" ? R.n(c) : String(c)));
        tries++;
      } while (used.has(q.prompt + "|" + (q.choices || []).join("|")) && tries < 20);
      used.add(q.prompt + "|" + (q.choices || []).join("|"));
    }

    function render() {
      answered = false;
      $("#qk-no").textContent = `${i + 1}/${ROUND}`;
      $("#qk-visual").innerHTML = q.visual || "";
      $("#qk-prompt").innerHTML = q.prompt;
      const fb = $("#qk-feedback");
      fb.className = "qk-feedback";
      fb.innerHTML = "";
      const box = $("#qk-choices");
      ctl = null;
      if (q.mount) {
        box.className = "qk-build";
        box.innerHTML = `<div class="qk-widget"></div><button class="qk-check" type="button">Kontrol et</button>`;
        ctl = q.mount(box.querySelector(".qk-widget"), { submit: () => choose(0) });
        box.querySelector(".qk-check").addEventListener("click", () => choose(0));
        window.__qkCtl = ctl; // testler için
      } else {
        box.className = "qk-choices";
        box.innerHTML = q.choices
          .map((c, k) => `<button class="qk-choice" data-k="${k}"><span class="key">${k + 1}</span>${c}</button>`)
          .join("");
        box.querySelectorAll(".qk-choice").forEach((b) => b.addEventListener("click", () => choose(+b.dataset.k)));
      }
      deadline = performance.now() + TIME * 1000;
      cancelAnimationFrame(raf);
      tick();
    }

    function tick() {
      const left = Math.max(0, deadline - performance.now());
      $("#qk-bar").style.transform = `scaleX(${left / (TIME * 1000)})`;
      if (answered) return;
      if (left <= 0) return choose(-1);
      raf = requestAnimationFrame(tick);
    }

    function choose(k) {
      if (answered) return;
      answered = true;
      cancelAnimationFrame(raf);
      let ok;
      if (ctl) {
        ok = k >= 0 && !!ctl.check();
        const box = $("#qk-choices");
        box.classList.add(ok ? "is-right" : "is-wrong", "is-locked");
        const cb = box.querySelector(".qk-check");
        if (cb) cb.remove();
        if (!ok && ctl.reveal) ctl.reveal();
      } else {
        ok = k === q.answer;
        const btns = $("#qk-choices").querySelectorAll(".qk-choice");
        btns.forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.answer) b.classList.add("is-right");
          else if (idx === k) b.classList.add("is-wrong");
        });
      }
      const rightText = ctl ? q.answerText || "" : q.choices[q.answer];
      const fb = $("#qk-feedback");
      if (ok) {
        const left = Math.max(0, deadline - performance.now()) / 1000;
        const pts = 10 + Math.round((left / TIME) * 10);
        score += pts;
        right++;
        $("#qk-score").textContent = score;
        sfx.right();
        fb.className = "qk-feedback show good";
        fb.innerHTML = `<strong>Doğru! +${pts}</strong>${q.explain || ""}`;
      } else {
        sfx.wrong();
        fb.className = "qk-feedback show bad";
        fb.innerHTML = `<strong>${k < 0 ? "Süre doldu." : "Bu sefer olmadı."} ${rightText ? "Doğru cevap: " + rightText : "Doğrusu şekilde gösterildi."}</strong>${
          q.explain || ""
        }`;
      }
      const next = document.createElement("button");
      next.className = "qk-next";
      next.textContent = i + 1 >= ROUND ? "Sonucu gör" : "Sıradaki soru";
      next.addEventListener("click", advance);
      fb.appendChild(next);
      next.focus({ preventScroll: true });
    }

    function advance() {
      i++;
      if (i >= ROUND) return finish();
      newQuestion();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function finish() {
      if (window.MM) MM.setPlaying(false);
      sfx.end();
      const stars = right >= 9 ? 3 : right >= 6 ? 2 : right >= 3 ? 1 : 0;
      $("#qk-end-title").textContent =
        stars === 3 ? "Kusursuza yakın!" : stars === 2 ? "Çok iyi!" : stars === 1 ? "İyi başlangıç!" : "Bir tur daha?";
      $("#qk-stars").innerHTML = window.MM ? MM.stars(stars, 3) : "";
      $("#qk-end-score").textContent = score;
      $("#qk-end-right").textContent = `${right}/${ROUND}`;
      if (score > best()) localStorage.setItem(storeKey, score);
      showBest();
      $("#qk-end").hidden = false;
      $("#qk-again").focus({ preventScroll: true });
    }

    function start() {
      i = 0;
      score = 0;
      right = 0;
      used = new Set();
      $("#qk-score").textContent = "0";
      $("#qk-start").hidden = true;
      $("#qk-end").hidden = true;
      if (window.MM) MM.setPlaying(true);
      newQuestion();
      render();
    }

    $("#qk-go").addEventListener("click", start);
    $("#qk-again").addEventListener("click", start);
    document.addEventListener("keydown", (e) => {
      if (!$("#qk-start").hidden || !$("#qk-end").hidden) return;
      if (ctl && !answered && e.key === "Enter" && !(e.target && e.target.closest && e.target.closest("button"))) {
        e.preventDefault();
        return choose(0);
      }
      if (!q || !q.choices) return;
      const n = parseInt(e.key, 10);
      if (!answered && n >= 1 && n <= q.choices.length) {
        e.preventDefault();
        choose(n - 1);
      }
    });

    return { R };
  }

  QuizKit.sfx = sfx;
  window.QuizKit = QuizKit;
  window.QR = R;
})();
