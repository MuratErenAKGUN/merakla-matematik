// Merakla Matematik · oyunların ortak yardımcıları
(function () {
  // Dokunmatik cihaz mı?
  var touch = "ontouchstart" in window || (navigator.maxTouchPoints || 0) > 0;
  if (touch) document.documentElement.classList.add("mm-touch");

  // Oyunlara dön düğmesi
  function addHome() {
    if (document.querySelector(".mm-home")) return;
    var a = document.createElement("a");
    a.className = "mm-home";
    a.href = "../oyunlar.html";
    a.setAttribute("aria-label", "Oyunlar sayfasına dön");
    a.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg><span>Oyunlar</span>';
    document.body.appendChild(a);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addHome);
  else addHome();

  var MM = (window.MM = {
    isTouch: touch,
    setPlaying: function (on) {
      document.body.classList.toggle("mm-playing", !!on);
    },
    // Sabit adımlı oyun döngüsü: 60 Hz ve 120 Hz ekranlarda oyun aynı hızda akar.
    loop: function (update, draw) {
      var STEP = 1000 / 60, acc = 0, last = 0, running = false, raf = 0;
      function frame(t) {
        if (!running) return;
        if (!last) last = t;
        acc += Math.min(250, t - last);
        last = t;
        while (acc >= STEP && running) {
          update(STEP);
          acc -= STEP;
        }
        if (draw) draw();
        if (running) raf = requestAnimationFrame(frame);
      }
      return {
        start: function () {
          if (running) return;
          running = true;
          last = 0;
          acc = 0;
          raf = requestAnimationFrame(frame);
        },
        stop: function () {
          running = false;
          cancelAnimationFrame(raf);
        },
        get running() {
          return running;
        },
      };
    },
    // Basılı tutulan dokunmatik düğmeleri bir tuş nesnesine bağlar
    bindHold: function (el, keys, code) {
      var down = function (e) {
        e.preventDefault();
        keys[code] = true;
        el.classList.add("is-down");
      };
      var up = function (e) {
        e.preventDefault();
        keys[code] = false;
        el.classList.remove("is-down");
      };
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      el.addEventListener("pointerleave", up);
    },
    stars: function (n, max) {
      var s = "";
      for (var i = 0; i < max; i++) s += '<span class="' + (i < n ? "" : "off") + '">⭐</span>';
      return '<div class="mm-result">' + s + "</div>";
    },
  });
})();
