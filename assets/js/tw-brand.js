// Oyunlar Tailwind (CDN) kullanıyor. Bu ayar, oyunlardaki mavi/mor/gri tonları
// Merakla Matematik'in yeşil-altın paletine çevirir; böylece tüm oyunlar aynı görünür.
(function () {
  var pine = { 50: "#f3f8f5", 100: "#e3eee8", 200: "#c6dbd0", 300: "#9fbfb0", 400: "#77a08e", 500: "#4f7d6a", 600: "#2f5e4c", 700: "#1a4635", 800: "#0f3327", 900: "#0a261c", 950: "#051710" };
  var mint = { 50: "#ecfdf5", 100: "#d1fae5", 200: "#a7f3d0", 300: "#86e5bb", 400: "#4fd69c", 500: "#22b87a", 600: "#14935f", 700: "#0f744c", 800: "#0d5a3c", 900: "#0a4a34", 950: "#052b1e" };
  var gold = { 50: "#fffbeb", 100: "#fdf1d2", 200: "#fbe3a3", 300: "#f9d16b", 400: "#f7c84d", 500: "#f4b41a", 600: "#d99a06", 700: "#b07a05", 800: "#8a5e08", 900: "#6f4b0b", 950: "#402a03" };
  window.tailwind = window.tailwind || {};
  window.tailwind.config = {
    theme: {
      extend: {
        colors: { slate: pine, gray: pine, blue: mint, cyan: mint, sky: mint, indigo: mint, purple: gold, fuchsia: gold, violet: gold },
        fontFamily: { sans: ["Nunito", "system-ui", "sans-serif"] },
      },
    },
  };
})();
