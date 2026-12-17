// Merakla Matematik · ana sayfadaki "Hemen bir soru çöz" kartı
(function () {
  const card = document.getElementById("try");
  if (!card) return;

  const SORULAR = [
    {
      soru: '<span class="m">√48</span> sayısı <span class="m">a√b</span> biçiminde en sade hâliyle yazılırsa <span class="m">a + b</span> kaçtır?',
      secenekler: ["7", "14", "12", "19"],
      dogru: 0,
      ipucu: "48'in içindeki en büyük tam kare çarpanı ara.",
      cozum: "48 = 16 · 3, yani √48 = 4√3. Buradan a + b = 4 + 3 = 7.",
      unite: 3,
    },
    {
      soru: '<span class="m">EBOB(12, 18)</span> kaçtır?',
      secenekler: ["2", "3", "6", "36"],
      dogru: 2,
      ipucu: "İki sayıyı da tam bölen en büyük sayıyı ara.",
      cozum: "12 = 2² · 3 ve 18 = 2 · 3². Ortak asal çarpanların en küçük kuvvetleri 2 · 3 = 6.",
      unite: 1,
    },
    {
      soru: '<span class="m">2<sup>5</sup> · 2<sup>3</sup></span> işleminin sonucu hangisidir?',
      secenekler: ["2<sup>8</sup>", "2<sup>15</sup>", "4<sup>8</sup>", "2<sup>2</sup>"],
      dogru: 0,
      ipucu: "Tabanları aynı olan kuvvetler çarpılırken üslere ne olduğunu düşün.",
      cozum: "Tabanlar aynı olduğu için üsler toplanır: 5 + 3 = 8.",
      unite: 2,
    },
  ];

  const $ = (id) => document.getElementById(id);
  const qEl = $("try-q");
  const optsEl = $("try-options");
  const fb = $("try-feedback");
  const next = $("try-next");
  const link = $("try-link");
  const stars = [...$("try-stars").children];

  let sira = 0;
  let ilkDeneme = true;
  let ilkteBilinen = 0;

  function goster() {
    const s = SORULAR[sira];
    qEl.innerHTML = s.soru;
    optsEl.innerHTML = s.secenekler
      .map((t, i) => `<button class="try-opt" type="button" data-i="${i}">${t}</button>`)
      .join("");
    fb.className = "try-feedback";
    fb.textContent = `Soru ${sira + 1} / ${SORULAR.length}. Doğru bildiğin cevaba dokun.`;
    link.href = `oyunlar.html#unite-${s.unite}`;
    next.hidden = true;
    ilkDeneme = true;
  }

  optsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".try-opt");
    if (!btn || btn.disabled) return;
    const s = SORULAR[sira];
    const i = +btn.dataset.i;
    if (i === s.dogru) {
      btn.classList.add("is-right");
      optsEl.querySelectorAll(".try-opt").forEach((b) => {
        b.disabled = true;
        if (b !== btn && !b.classList.contains("is-wrong")) b.classList.add("is-dim");
      });
      if (ilkDeneme) {
        stars[ilkteBilinen].classList.remove("is-off");
        stars[ilkteBilinen].classList.add("is-on");
        ilkteBilinen++;
      }
      fb.className = "try-feedback";
      fb.innerHTML = `<strong>${ilkDeneme ? "Doğru, bir yıldız kazandın!" : "Doğru!"}</strong> ${s.cozum}`;
      const son = sira === SORULAR.length - 1;
      if (son) {
        fb.innerHTML += ` <strong>${SORULAR.length} sorudan ${ilkteBilinen} tanesini ilk denemede bildin.</strong>`;
        next.innerHTML = next.innerHTML.replace(/Sonraki soru|Baştan başla/, "Baştan başla");
      } else {
        next.innerHTML = next.innerHTML.replace(/Sonraki soru|Baştan başla/, "Sonraki soru");
      }
      next.hidden = false;
      next.focus({ preventScroll: true });
    } else {
      ilkDeneme = false;
      btn.disabled = true;
      btn.classList.remove("is-wrong");
      void btn.offsetWidth;
      btn.classList.add("is-wrong");
      fb.className = "try-feedback is-wrong";
      fb.innerHTML = `<strong>Bir daha dene.</strong> ${s.ipucu}`;
    }
  });

  next.addEventListener("click", () => {
    if (sira === SORULAR.length - 1) {
      sira = 0;
      ilkteBilinen = 0;
      stars.forEach((st) => {
        st.classList.add("is-off");
        st.classList.remove("is-on");
      });
    } else {
      sira++;
    }
    goster();
    optsEl.querySelector(".try-opt").focus({ preventScroll: true });
  });

  goster();
})();
