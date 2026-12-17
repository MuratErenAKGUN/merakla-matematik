// Merakla Matematik · site geneli küçük etkileşimler
(function () {
  document.documentElement.classList.remove("no-js");

  // Mobil menü
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      const use = toggle.querySelector("use");
      if (use) use.setAttribute("href", use.getAttribute("href").replace(/#i-(menu|close)/, open ? "#i-close" : "#i-menu"));
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  // Kaydırınca üst menüye gölge
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Görünür olunca beliren öğeler
  const items = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-visible"));
  }

  // Haritadaki yıldızlar: oyunlar bitince kaydedilen en iyi yıldız sayısı
  const yildiz = (id) => {
    try {
      return Math.max(0, Math.min(3, +(localStorage.getItem("mm-stars-" + id) || 0)));
    } catch (e) {
      return 0;
    }
  };
  const oynandi = (id) => {
    try {
      return localStorage.getItem("mm-stars-" + id) !== null;
    } catch (e) {
      return false;
    }
  };
  const starSvg = (on) =>
    `<svg class="star${on ? "" : " is-off"}" aria-hidden="true"><use href="assets/img/icons.svg#i-star"/></svg>`;
  let toplam = 0;
  document.querySelectorAll(".game-stars[data-game]").forEach((el) => {
    const id = el.dataset.game;
    if (!oynandi(id)) return;
    const n = yildiz(id);
    toplam += n;
    el.innerHTML = starSvg(n > 0) + starSvg(n > 1) + starSvg(n > 2);
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", `En iyi sonucun: 3 yıldızdan ${n}`);
    el.hidden = false;
  });
  const progress = document.getElementById("map-progress-text");
  if (progress && toplam > 0) {
    progress.innerHTML = `<strong>${toplam}</strong> yıldız topladın. Eksik yıldızlar için oyunları tekrar oyna.`;
  }
  document.querySelectorAll(".world-stars[data-games]").forEach((el) => {
    const ids = el.dataset.games.split(",");
    if (!ids.some(oynandi)) return;
    const n = ids.reduce((t, id) => t + yildiz(id), 0);
    el.innerHTML = `${starSvg(true)} ${n}/${ids.length * 3}`;
    el.setAttribute("aria-label", `${ids.length * 3} yıldızdan ${n}`);
    el.hidden = false;
  });

  // Yıl
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Mobil iletişim düğmesi: sayfadaki büyük iletişim alanı görünürken gizlenir
  const mobileCta = document.querySelector(".mobile-cta");
  if (mobileCta) {
    document.body.classList.add("has-mobile-cta");
    const targets = document.querySelectorAll("[data-hide-mobile-cta]");
    if (targets.length && "IntersectionObserver" in window) {
      const seen = new Set();
      const io2 = new IntersectionObserver((entries) => {
        entries.forEach((en) => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target)));
        mobileCta.classList.toggle("is-hidden", seen.size > 0);
      });
      targets.forEach((t) => io2.observe(t));
    }
  }
})();
