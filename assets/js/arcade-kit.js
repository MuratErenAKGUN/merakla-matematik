// Merakla Matematik · hızlı sıralama (SortKit) ve kart eşleştirme (MatchKit) oyunları
// quiz-kit.js'ten sonra yüklenir.
(function () {
  "use strict";
  const R = window.QR;
  const sfx = window.QuizKit.sfx;
  const $ = (s) => document.querySelector(s);

  // Başlangıç ve bitiş ekranları ortak
  function shell(cfg, stats, body) {
    document.title = `${cfg.title} | Merakla Matematik`;
    document.getElementById("app").innerHTML = `
      <div class="qk">
        <div class="qk-top">
          <div>
            <div class="qk-unit">${cfg.unit}</div>
            <h1 class="qk-title">${cfg.title}</h1>
          </div>
          <div class="qk-stats">${stats}</div>
        </div>
        ${body}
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
          <div class="qk-unit" style="margin-bottom:6px">Oyun bitti</div>
          <h2 id="qk-end-title">Harika!</h2>
          <div id="qk-stars"></div>
          <div class="qk-summary" id="qk-summary"></div>
          <p class="qk-best" id="qk-best-end"></p>
          <button class="qk-start" id="qk-again">Yeniden oyna</button>
          <div class="qk-links">
            <a class="mm-back-link" href="../oyunlar.html">← Tüm oyunlar</a>
            ${cfg.note ? `<a class="mm-back-link" href="${cfg.note}">Konu anlatımını oku</a>` : ""}
          </div>
        </div>
      </div>`;
    const key = "mm-best-" + cfg.id;
    const best = () => +(localStorage.getItem(key) || 0);
    const showBest = () => {
      const b = best();
      const t = b ? `En iyi puanın: ${b}` : "";
      $("#qk-best-start").textContent = t;
      $("#qk-best-end").textContent = t;
    };
    showBest();
    return {
      end(score, stars, items) {
        if (window.MM) MM.setPlaying(false);
        sfx.end();
        $("#qk-end-title").textContent =
          stars === 3 ? "Kusursuza yakın!" : stars === 2 ? "Çok iyi!" : stars === 1 ? "İyi başlangıç!" : "Bir tur daha?";
        $("#qk-stars").innerHTML = window.MM ? MM.stars(stars, 3) : "";
        $("#qk-summary").innerHTML = items
          .map(([l, v], k) => `<div class="qk-stat${k === 0 ? " gold" : ""}"><small>${l}</small><b>${v}</b></div>`)
          .join("");
        if (score > best()) localStorage.setItem(key, score);
        showBest();
        $("#qk-end").hidden = false;
        $("#qk-again").focus({ preventScroll: true });
      },
      onStart(fn) {
        const go = () => {
          $("#qk-start").hidden = true;
          $("#qk-end").hidden = true;
          if (window.MM) MM.setPlaying(true);
          fn();
        };
        $("#qk-go").addEventListener("click", go);
        $("#qk-again").addEventListener("click", go);
      },
      playing: () => $("#qk-start").hidden && $("#qk-end").hidden,
    };
  }

  // ---------------------------------------------------------------- SortKit
  // cfg: { bins: [{ label, sub }], make(level) => { html, bin, explain, rule }, time = 60, lives = 3 }
  function SortKit(cfg) {
    const TIME = (cfg.time || 60) * 1000;
    const LIVES = cfg.lives || 3;
    const nb = cfg.bins.length;
    const keysFor = nb === 2 ? [["ArrowLeft", "1"], ["ArrowRight", "2"]] : [["ArrowLeft", "1"], ["ArrowDown", "2"], ["ArrowRight", "3"]];
    const ui = shell(
      cfg,
      `<div class="qk-stat"><small>Can</small><b class="sk-lives" id="sk-lives"></b></div>
       <div class="qk-stat"><small>Seri</small><b class="sk-combo" id="sk-combo">0</b></div>
       <div class="qk-stat gold"><small>Puan</small><b id="sk-score">0</b></div>`,
      `<div class="qk-timer" aria-hidden="true"><i id="sk-bar"></i></div>
       <p class="sk-rule" id="sk-rule"></p>
       <div class="sk-stage" aria-live="polite"><div class="sk-item" id="sk-item"></div></div>
       <div class="sk-bins" style="grid-template-columns:repeat(${nb},1fr)">
         ${cfg.bins.map((b, k) => `<button class="sk-bin" data-k="${k}" type="button">${b.label}<small>${b.sub || ""} · ${keysFor[k][1]}</small></button>`).join("")}
       </div>
       <div class="sk-note" id="sk-note"></div>`
    );
    let score, lives, combo, bestCombo, right, wrong, item, prev, locked, endAt, pausedAt, raf, running;

    const hearts = () => ($("#sk-lives").textContent = "♥".repeat(lives) + "♡".repeat(LIVES - lives));
    const level = () => (right < 6 ? 0 : right < 14 ? 1 : 2);

    function next() {
      let t = 0;
      do item = cfg.make(level());
      while (item.html === prev && ++t < 20);
      prev = item.html;
      const el = $("#sk-item");
      el.className = "sk-item";
      void el.offsetWidth;
      el.innerHTML = item.html;
      $("#sk-rule").innerHTML = item.rule || cfg.rule || "";
      locked = false;
    }

    function pick(k) {
      if (!running || locked) return;
      locked = true;
      const btn = document.querySelectorAll(".sk-bin")[k];
      const el = $("#sk-item");
      if (k === item.bin) {
        right++;
        combo++;
        bestCombo = Math.max(bestCombo, combo);
        score += 10 + Math.min(combo - 1, 10) * 2;
        sfx.right();
        btn.classList.add("flash-good");
        el.classList.add("go-" + (nb === 2 ? (k === 0 ? 0 : 2) : k));
        $("#sk-note").textContent = "";
        setTimeout(() => {
          btn.classList.remove("flash-good");
          if (running) next();
        }, 260);
      } else {
        wrong++;
        combo = 0;
        lives--;
        hearts();
        sfx.wrong();
        btn.classList.add("flash-bad");
        el.classList.add("bad");
        $("#sk-note").innerHTML = `<b>Doğrusu: ${cfg.bins[item.bin].label}.</b> ${item.explain || ""}`;
        pausedAt = performance.now();
        setTimeout(() => {
          btn.classList.remove("flash-bad");
          endAt += performance.now() - pausedAt;
          pausedAt = 0;
          if (lives <= 0) return finish();
          if (running) next();
        }, 1900);
      }
      $("#sk-combo").textContent = combo;
      $("#sk-score").textContent = score;
    }

    function tick() {
      if (!running) return;
      const now = pausedAt || performance.now();
      const left = Math.max(0, endAt - now);
      $("#sk-bar").style.transform = `scaleX(${left / TIME})`;
      if (left <= 0 && !locked) return finish();
      raf = requestAnimationFrame(tick);
    }

    function finish() {
      if (!running) return;
      running = false;
      cancelAnimationFrame(raf);
      const stars = right >= 22 ? 3 : right >= 14 ? 2 : right >= 7 ? 1 : 0;
      ui.end(score, stars, [["Puan", score], ["Doğru", right], ["En uzun seri", bestCombo]]);
    }

    ui.onStart(() => {
      score = 0;
      lives = LIVES;
      combo = 0;
      bestCombo = 0;
      right = 0;
      wrong = 0;
      prev = null;
      pausedAt = 0;
      running = true;
      hearts();
      $("#sk-combo").textContent = "0";
      $("#sk-score").textContent = "0";
      $("#sk-note").textContent = "";
      endAt = performance.now() + TIME;
      next();
      cancelAnimationFrame(raf);
      tick();
    });
    document.querySelectorAll(".sk-bin").forEach((b) => b.addEventListener("click", () => pick(+b.dataset.k)));
    document.addEventListener("keydown", (e) => {
      if (!ui.playing()) return;
      const k = keysFor.findIndex((ks) => ks.includes(e.key));
      if (k >= 0) {
        e.preventDefault();
        pick(k);
      }
    });
    window.__sk = { pick, get item() { return item; }, finish }; // testler için
  }

  // ---------------------------------------------------------------- MatchKit
  // cfg: { pairs(level) => [[a, b], ...], tags: [tagA, tagB], boards = 3 }
  function MatchKit(cfg) {
    const BOARDS = cfg.boards || 3;
    const ui = shell(
      cfg,
      `<div class="qk-stat"><small>Seviye</small><b id="mk-level">1/${BOARDS}</b></div>
       <div class="qk-stat"><small>Hamle</small><b id="mk-moves">0</b></div>
       <div class="qk-stat gold"><small>Puan</small><b id="mk-score">0</b></div>`,
      `<div class="mk-board" id="mk-board"></div><p class="mk-info" id="mk-info"></p>`
    );
    let board, open, done, moves, misses, score, level, t0, lock, totalMisses;

    function deal() {
      const pairs = cfg.pairs(level);
      const cards = [];
      pairs.forEach(([a, b], id) => {
        cards.push({ id, k: "a", html: a });
        cards.push({ id, k: "b", html: b });
      });
      board = R.shuffle(cards);
      open = [];
      done = 0;
      misses = 0;
      t0 = performance.now();
      lock = false;
      $("#mk-level").textContent = `${level + 1}/${BOARDS}`;
      $("#mk-board").innerHTML = board
        .map(
          (c, i) => `<button class="mk-card" type="button" data-i="${i}" aria-label="Kapalı kart">
            <span class="mk-inner"><span class="mk-face mk-back" aria-hidden="true">?</span>
            <span class="mk-face mk-front k-${c.k}"><span class="mk-tag">${cfg.tags[c.k === "a" ? 0 : 1]}</span>${c.html}</span></span></button>`
        )
        .join("");
      document.querySelectorAll(".mk-card").forEach((b) => b.addEventListener("click", () => flip(+b.dataset.i)));
      $("#mk-info").textContent = level === 0 ? "İki kart aç: birbirine eşit olanları bul." : `Seviye ${level + 1}. Kartlar biraz daha zor.`;
    }

    function flip(i) {
      if (lock) return;
      const el = document.querySelectorAll(".mk-card")[i];
      const c = board[i];
      if (c.done || open.includes(i)) return;
      el.classList.add("is-open");
      el.setAttribute("aria-label", el.querySelector(".mk-front").textContent.trim());
      open.push(i);
      if (open.length < 2) return;
      moves++;
      $("#mk-moves").textContent = moves;
      const [x, y] = open.map((j) => board[j]);
      const els = open.map((j) => document.querySelectorAll(".mk-card")[j]);
      if (x.id === y.id && x.k !== y.k) {
        x.done = y.done = true;
        els.forEach((e) => e.classList.add("is-done"));
        open = [];
        done++;
        score += 20;
        sfx.right();
        $("#mk-score").textContent = score;
        if (done === board.length / 2) boardDone();
      } else {
        misses++;
        totalMisses++;
        sfx.wrong();
        lock = true;
        els.forEach((e) => e.classList.add("is-miss"));
        setTimeout(() => {
          els.forEach((e) => {
            e.classList.remove("is-open", "is-miss");
            e.setAttribute("aria-label", "Kapalı kart");
          });
          open = [];
          lock = false;
        }, 950);
      }
    }

    function boardDone() {
      const secs = (performance.now() - t0) / 1000;
      const bonus = Math.max(0, Math.round(60 - secs)) + Math.max(0, 30 - misses * 5);
      score += bonus;
      $("#mk-score").textContent = score;
      $("#mk-info").textContent = `Tahta tamam! Hız ve dikkat bonusu +${bonus}`;
      level++;
      setTimeout(() => {
        if (level >= BOARDS) {
          const stars = totalMisses <= 6 ? 3 : totalMisses <= 14 ? 2 : 1;
          ui.end(score, stars, [["Puan", score], ["Hamle", moves], ["Hatalı deneme", totalMisses]]);
        } else deal();
      }, 1100);
    }

    ui.onStart(() => {
      moves = 0;
      score = 0;
      level = 0;
      totalMisses = 0;
      $("#mk-moves").textContent = "0";
      $("#mk-score").textContent = "0";
      deal();
    });
    window.__mk = { flip, get board() { return board; } }; // testler için
  }

  window.SortKit = SortKit;
  window.MatchKit = MatchKit;
})();
