---
name: Merakla Matematik
description: A mobile-game level map for LGS math, where 12 units are 12 worlds and 36 games are stops on the path.
colors:
  green-950: "#04190f"
  green-900: "#06271c"
  green-800: "#0a3a2a"
  green-700: "#0a4a34"
  green-600: "#136246"
  green-500: "#1f7d5a"
  green-100: "#d3e6da"
  mint: "#e9f3ec"
  paper: "#ffffff"
  ink: "#0b2a1f"
  muted: "#46614f"
  line: "#d3e6da"
  line-strong: "#b9d4c4"
  on-dark: "#ffffff"
  on-dark-muted: "#c9ded1"
  gold-500: "#f4b41a"
  gold-700: "#b37d05"
  gold-400: "#f7c84d"
  gold-100: "#fdf1d2"
  gold-ink: "#8a5a00"
  danger: "#c2412d"
  wrong-ink: "#8f2c1d"
  wrong-bg: "#fbe9e4"
  game-night: "#051710"
  game-panel: "#0a261c"
  game-line: "#1a4635"
  game-mint: "#4fd69c"
typography:
  display-hero:
    fontFamily: "Luckiest Guy, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5.6vw, 4.6rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "0.01em"
  display:
    fontFamily: "Luckiest Guy, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5.4vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Luckiest Guy, Arial Rounded MT Bold, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "0.01em"
  title:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  note-heading:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.45rem, 2.4vw, 1.75rem)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.06rem, 1.5vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.6
  note-body:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.72
  label:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.2
  math:
    fontFamily: "Cambria Math, STIX Two Math, Latin Modern Math, Georgia, serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  sm: "12px"
  btn: "16px"
  option: "18px"
  md: "20px"
  lg: "28px"
  try: "30px"
  portrait: "32px"
  pill: "999px"
spacing:
  gutter: "24px"
  grid-gap: "24px"
  section: "96px"
  section-mobile: "72px"
  header-h: "76px"
  container: "1160px"
  header-container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.gold-500}"
    textColor: "{colors.green-950}"
    typography: "{typography.label}"
    rounded: "{rounded.btn}"
    padding: "14px 24px"
  button-dark:
    backgroundColor: "{colors.green-700}"
    textColor: "{colors.on-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.btn}"
    padding: "14px 24px"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.green-800}"
    typography: "{typography.label}"
    rounded: "{rounded.btn}"
    padding: "14px 24px"
  button-sm:
    rounded: "{rounded.sm}"
    padding: "9px 15px"
  coin:
    backgroundColor: "{colors.green-700}"
    textColor: "{colors.gold-500}"
    rounded: "{rounded.pill}"
    size: "68px"
  try-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.try}"
    padding: "26px 26px 22px"
  try-option:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.green-800}"
    typography: "{typography.math}"
    rounded: "{rounded.option}"
    padding: "15px 12px"
  try-option-right:
    backgroundColor: "{colors.green-600}"
    textColor: "{colors.on-dark}"
  try-option-wrong:
    backgroundColor: "{colors.wrong-bg}"
    textColor: "{colors.wrong-ink}"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "28px"
  tool-row:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "22px 24px"
  game-glyph:
    backgroundColor: "{colors.gold-500}"
    textColor: "{colors.green-950}"
    rounded: "{rounded.pill}"
    height: "76px"
  chip:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.green-700}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
---

# Design System: Merakla Matematik

## Overview

**Creative North Star: "The Level Map"**

The site is the level-select screen of a mobile game. The 12 units of 8th-grade math are 12 worlds, the 36 games are stops along a dashed path, and stars fill in as a student plays. Dark brand-green fields carry the map (dotted like a game board), light mint fields carry reading, and gold appears only where a game would put it: on stars, on coins, and on the one button that matters. Everything that can be pressed has a physical lip and sinks when pressed.

The world is loud in its materials and calm in its layout. Display type is a chunky comic face that rhymes with the hand-lettered logo; body text is a plain, sturdy sans for 13 and 14 year olds reading on a phone. Proof is the tools themselves: a question that can be solved in the first viewport, the 36-game map, real notes. No testimonials, no invented numbers.

It rejects the default "private tutor brochure": cream paper, serif headlines, stock photos of desks.

**Key Characteristics:**
- Dark green map fields with a 28px dot grid; light mint reading fields; white paper panels between them.
- Gold reserved for stars, coins and the primary button.
- Lipped "coin" controls: a hard, same-family bottom edge that collapses on press.
- Round coin nodes joined by 3px dashed paths, as the map's only connective device.
- One authored motion moment (the staggered map reveal); everything else is short ease-out feedback.

## Colors

A two-field palette from the logo: deep brand greens for the map, a green-derived mint for reading, and one gold that means "reward".

### Primary
- **Map Green** (#0a3a2a, `green-800`): The world field. Hero, games hero, CTA band, note "Şimdi oyunla pekiştir" panel, game-card art. Always with the dot grid. Also the heading colour on light fields.
- **Night Green** (#06271c, `green-900`): Top bar and mobile menu sheet; `theme-color`.
- **Deep Green** (#04190f, `green-950`): Footer field, lip colour under dark coins and dark buttons, text on gold.
- **Coin Green** (#0a4a34, `green-700`): Coin faces, unit-jump coins, `btn-dark`, archive heads, hovered chips.
- **Path Green** (#136246, `green-600`): Text links, "Oyna" card links, icon strokes, correct-answer fill.
- **Wave Green** (#1f7d5a, `green-500`): Only the wavy underline under *anlayarak* in the hero.

### Secondary
- **Star Gold** (#f4b41a, `gold-500`): Stars, coin numerals, game glyph coins, path stop dots, the primary button, the wordmark. Also the focus ring.
- **Gold Lip** (#b37d05, `gold-700`): The lip under the primary button.
- **Gold Ink** (#8a5a00, `gold-ink`): Gold that must read as text on light fields (world star counts, quote highlight "sindirilmesi gerekir.", note unit labels, example labels).
- **Gold Wash** (#fdf1d2, `gold-100`): Note example question band, gold icon tile.

### Neutral
- **Mint** (#e9f3ec, `mint`, alias `green-50`): Page background and secondary surfaces (answer options, chips, rule boxes). Green-derived, never grey or cream.
- **Paper** (#ffffff): Cards, try-card, tool rows, `section.is-paper` bands, portrait frame.
- **Ink** (#0b2a1f): Body text. **Muted** (#46614f): leads, card copy, captions.
- **Line** (#d3e6da) and **Line Strong** (#b9d4c4): 2px borders, card lips, dashed map paths.
- **On Dark** (#ffffff) and **On Dark Muted** (#c9ded1): text on green fields.
- **Danger** (#c2412d), **Wrong Ink** (#8f2c1d), **Wrong Wash** (#fbe9e4): wrong answers and the "Sık yapılan hatalar" warning markers only.

### Game screens
The 36 game screens (`quiz-kit.css`, `game.css`) run a darker night variant of the same world: **Game Night** (#051710), **Game Panel** (#0a261c), **Game Line** (#1a4635), with **Game Mint** (#4fd69c) for correct feedback and the success button. Gold keeps its role there (score, primary button, stars).

### Named Rules
**The Gold Means Reward Rule.** Gold (#f4b41a) fills only stars, coins (numerals, glyph coins, stop dots) and the primary `btn-primary`. Its shipped exceptions are functional, not decorative: the wordmark, the 3px focus ring, and the 3px current-page bar in the top nav. A gold hover, gold border or gold gradient anywhere else is drift.

**The Two Fields Rule.** A section is either a map field (green-800/950 + dot grid, white text) or a reading field (mint or paper, ink text). Nothing in between: no grey panels, no cream.

## Typography

**Display Font:** Luckiest Guy (fallback Arial Rounded MT Bold, system-ui), weight 400 only. A chunky comic face, kin to the logo letters.
**Body Font:** Public Sans (variable 100 to 900, fallback system-ui stack). Plain and sturdy; carries every word students actually read.
**Math Font:** Cambria Math, STIX Two Math, Latin Modern Math, Georgia (`.m`). Used inline for expressions, answer options and game glyphs.

Both web fonts are self-hosted woff2 (`assets/fonts/`), each split into a `latin` and a `latin-ext` file with unicode ranges so Turkish ı, ş, ğ, İ render in the real face; `font-display: swap`; the two Luckiest Guy files and Public Sans latin are preloaded. The same `@font-face` set lives at the top of `site.css` and in `fonts.css` for game screens.

### Hierarchy
- **Display hero** (Luckiest Guy 400, clamp(2.6rem, 5.6vw, 4.6rem), 1.04, 0.01em, `text-shadow: 0 4px 0 rgba(0,0,0,.28)` on green): the home hero line "Matematiği ezberleme, *anlayarak* öğren."
- **Display** (Luckiest Guy 400, clamp(2.4rem, 5.4vw, 4.4rem), 1.04): page h1, balanced.
- **Headline** (Luckiest Guy 400, clamp(1.9rem, 3.6vw, 2.8rem), 1.04): section h2 ("12 ünite, 36 oyun", "Nasıl başlıyoruz?"); unit titles on the games page at clamp(1.6rem, 3vw, 2.2rem); the quote at clamp(1.5rem, 2.6vw, 2rem).
- **Title** (Public Sans 800, 1.2rem, 1.25, -0.01em): h3 and h4 in cards, rows, steps.
- **Note heading** (Public Sans 800, clamp(1.45rem, 2.4vw, 1.75rem)): h2 inside lesson notes. Notes switch headings to the body face because they are read, not played.
- **Body** (Public Sans 400, 17px, 1.6); **Note body** (1.05rem, 1.72, max 740px); **Lead** (clamp(1.06rem, 1.5vw, 1.2rem), muted, max 60ch).
- **Label** (Public Sans 800, 1rem, 1.2): buttons; nav links 700 at 0.95rem.

### Named Rules
**The One Weight Display Rule.** Luckiest Guy is set at weight 400 and nowhere else; never synthesised bold, never for body, labels or long headings inside notes.

## Layout

Content sits in a 1160px container with 24px gutters (the top bar widens to 1280px). Sections breathe at 96px vertical padding (72px under 640px). Grids use a 24px gap: 3 columns of cards, 2 under 1000px, 1 under 640px. Split layouts (tool list, about page) put a sticky heading column (0.8fr) beside content (1.2fr), stacking under 900px. Notes use a 220px sticky table of contents beside a 740px article.

Breakpoints observed: 1320px (nav tightens), 1180px (nav collapses to a menu sheet), 1000px, 900px, 760px, 640px (mobile CTA appears, single column), 520px, 420px.

The worlds map is a 6-column grid of coins (4 under 1000px, 3 under 640px) with dashed connectors that end at each row's last coin. Game stops are a 3-column path with the middle stop dropped 40px and the connectors tilted ±20°; under 1000px they become a vertical dashed rail with gold stop dots.

### Named Rules
**The One-Line Bar Rule.** On desktop the top bar is a single row: brand, six links (Ana Sayfa, Ben Kimim, Oyunlar, Çıkmış Sorular, Dersler & Notlar, Pomodoro) and the small "Özel ders" button, all `nowrap`. When it no longer fits (1180px), it collapses into the menu sheet; it never wraps to two lines.

## Elevation & Depth

Depth is physical, not ambient. Surfaces sit on a hard bottom lip of their own colour family, as game tiles do; soft shadow appears only under large floating objects on green.

**Shadow Vocabulary**
- **Button lip** (`0 5px 0 var(--lip-color)`; `0 4px 0` on small buttons): gold-700 under gold, green-950 under dark, line-strong under ghost.
- **Card lip** (`0 4px 0 var(--line)`, hover `0 7px 0 var(--line-strong)`): cards, tool rows, archive, note pager.
- **Coin lip** (`inset 0 0 0 4px rgba(255,255,255,.1), 0 5px 0 var(--green-950)`).
- **Try-card float** (`0 8px 0 var(--green-950), 0 30px 60px -28px rgba(4,25,15,.6)`): the one paper object resting on the green hero.
- **Frame lip** (`0 8px 0 var(--line-strong)` plus a soft drop): portrait and video frames, with a 6px paper border.
- **Header on scroll** (`0 12px 28px -18px rgba(0,0,0,.7)`), added after 8px of scroll.

### Named Rules
**The Same-Family Lip Rule.** A lip is always straight down (no x offset) and always a darker step of the surface's own family. Never a black diagonal offset; that belongs to neobrutalism, not to this world.

## Shapes

Everything is round and soft-cornered: 12px small buttons and note items, 16px buttons, 18px answer options, 20px rows and rule boxes, 28px cards, 30px try-card, 32px portrait, full pills for chips, coins, glyphs and progress. Borders are 2px solid line; the map's connective tissue is a 3px dashed line-strong path. The coin (a 68px circle, 60px and 56px on phones) is the system's signature form.

## Components

### Buttons ("coin" buttons)
Thick, lipped, and satisfying to press.
- **Shape:** 16px radius, 14px 24px padding, Public Sans 800 1rem, 20px icon with 10px gap, `nowrap`.
- **Primary** (`btn-primary`): gold-500 on green-950 text, gold-700 lip. Only for writing to Murat: "Özel ders için yaz", "Instagram'dan yaz", "Özel ders" in the bar, the fixed mobile CTA, and "Oyunla pekiştir" in notes.
- **Dark** (`btn-dark`): green-700, white text, green-950 lip ("Oyun haritasını aç", "Sonraki soru").
- **Ghost** (`btn-ghost`): paper with a 2px inset line-strong ring; on green fields it turns translucent white (8% fill, 28% ring, black 35% lip) ("Oyunlara başla").
- **Small** (`btn-sm`): 9px 15px, 12px radius, 4px lip.
- **States:** hover lifts 2px and grows the lip to 7px (hover-capable pointers only); active sinks 4px and the lip shrinks to 1px; 160ms `--ease-out`. Focus is the global 3px gold outline at 3px offset.
- **Mobile CTA:** under 640px a full-width primary button is fixed 16px from the bottom ("Özel ders için Instagram'dan yaz"), hidden while any `[data-hide-mobile-cta]` block (hero, CTA band) is on screen.

### Try-card (signature)
A real LGS-style question solved inside the hero. Paper, 30px radius, float shadow. Header "Hemen bir soru çöz" (Public Sans 800, green-600) with three stars; question at clamp(1.2rem, 2.1vw, 1.45rem) 800; a 2×2 grid of math-font answer coins (mint, 2px line ring, line-strong lip, same press physics as buttons). Right: green-600 fill, white text, and a star pops on. Wrong: wrong-wash fill, wrong-ink text, 360ms shake; other options dim to 45%. Feedback line is `aria-live`; footer is separated by a 2px dashed line and holds "Bu ünitenin oyunları" plus "Sonraki soru". Three questions rotate (`try.js`).

### Worlds map
The home page map: an ordered list of 12 coins labelled with unit names (Public Sans 800, 0.95rem), joined by dashed connectors, each linking to its unit on `oyunlar.html`. Once a unit's games have been played, a gold-ink star count appears under its coin ("n/9"), read from `localStorage` (`mm-stars-<id>`). Hovering a world tilts its coin up 4px and -6°.

### Stops path and game-card
On the games page each unit is a coin plus headline, followed by three stops on a dashed path. A **game-card** is a card with no padding: a 116px green-800 art band (22px dot grid) holding a **glyph coin** (gold pill, 76px tall, math font 1.7rem, green-950 lip) that names the game's math ("24÷6", "aᵐ·aⁿ", "EBOB"), then a body with title, one-line description, "Oyna" link and earned stars. Under 1000px the card turns horizontal with a 120px (88px on phones) art column. Above the map, the games hero holds a star progress pill and a row of 44px unit-jump coins.

### Unit coins
The `.coin` is the numbering device everywhere: worlds, unit titles, steps. Green-700 face, gold Luckiest Guy numeral (1.9rem), inner 4px white-10% ring, green-950 lip. Smaller cousins: unit-jump coins (44px), note try-numbers (30px), archive year badges (46px, mint face).

### Tool rows
A list of full-width paper rows (icon tile, title and description, arrow) for "Dersler & Notlar", "Çıkmış Sorular", "Pomodoro", beside a sticky heading "Dersin dışında da yanındayım". Hover lifts 2px and slides the arrow 4px. Under 520px the arrow drops.

### Steps
"Nasıl başlıyoruz?": three coins joined by a horizontal dashed path; under 760px they become a left-aligned vertical path.

### Cards and chips
Cards: paper, 2px line border, 28px radius, 28px padding, card lip; linked cards lift 3px. Chips: mint pills with a 2px line border, 800 at 0.84rem; hover inverts to green-700. "Yakında" chips are greyed and inert.

### Notes
Lesson notes are a reading surface: paper hero with a breadcrumb ("Dersler & Notlar / 2. ünite ders notu"), body-face h1, lead and two actions ("Oyunla pekiştir", "Yazdır ya da PDF olarak kaydet"). Inside: sticky TOC "Bu sayfada", **rule boxes** (mint, 2px line-strong, bold green-600 caption), **worked examples** (gold-wash "Örnek" band over a "Çözüm" body), **warnings** ("Sık yapılan hatalar", danger "!" markers on a pale red wash), **self-tests** ("Kendini dene", numbered mini coins, "Cevabı göster" disclosures), a green map-field panel "Şimdi oyunla pekiştir" with game chips, and a pager to neighbouring units. Fractions use `.nf`. Print styles hide chrome and show the answer key.

### Navigation and footer
Night-green sticky bar (76px) with logo, gold Luckiest Guy wordmark "Merakla Matematik" and "Murat Eren Akgün" beneath it. Links are on-dark-muted 700; current page is white with a 3px gold bar. Under 1180px a 46px menu toggle opens a sheet that unrolls with `clip-path` (240ms). Footer is a green-950 map field with brand, quote, social squares, and two link columns.

## Motion

UI feedback uses `--ease-out` (cubic-bezier(0.23, 1, 0.32, 1)) at 160 to 250ms. `--ease-pop` (cubic-bezier(0.34, 1.56, 0.64, 1)) is reserved for coins, glyphs and stars settling.

**The One Moment Rule.** The site has a single authored motion moment: the map reveal. When the worlds map or a unit's stops enter the viewport, each item rises 18px from 94% scale, staggered 50ms per item (capped at 8 steps), with a 350ms opacity fade and a 500ms pop transform. Other `[data-reveal]` blocks get a plain 14px, 450ms fade-up. Small rewards (star pop, wrong-answer shake) are feedback, not choreography.

Under `prefers-reduced-motion: reduce`, reveals keep only a 300ms opacity fade with no transform or delay; buttons, cards, coins, glyphs, rows and the nav lose their transitions; answer options and stars swap their pop and shake for an opacity fade. Smooth scrolling turns off. With no JS (`.no-js`), everything is visible.

## Do's and Don'ts

### Do:
- **Do** keep gold (#f4b41a) for stars, coins and `btn-primary`, with only the wordmark, focus ring and current-page bar as exceptions.
- **Do** put every map field on green-800 or green-950 with the 28px `--map-dots` grid.
- **Do** give every pressable control a straight-down same-family lip (5px, 4px small) that grows to 7px on hover and shrinks to 1px as it sinks 4px on press.
- **Do** connect sequences (worlds, stops, steps) with 3px dashed line-strong paths and number them with coins.
- **Do** set Luckiest Guy at weight 400 only, and keep both latin and latin-ext woff2 files so Turkish letters stay in face.
- **Do** keep the desktop top bar on one line; collapse to the menu sheet at 1180px instead of wrapping.
- **Do** keep a question solvable in the first viewport and every page one tap from the Instagram DM.

### Don't:
- **Don't** add a second authored motion moment; reveals other than the map stay plain fade-ups.
- **Don't** use gold for hovers, borders, gradients or decoration.
- **Don't** link from games (the games page or any game screen) to lesson notes. Notes may link to games; games never link back.
- **Don't** restyle or restructure the lesson-video section on `ders-notlari.html` (the video frame and the "Tüm videolar için" YouTube channel line above "Ünite notları"); it belongs to separate work.
- **Don't** use cream paper, serif headlines or grey panels; the light field is mint, derived from green.
- **Don't** use black diagonal offset shadows; lips are vertical and same-family.
- **Don't** add uppercase tracked labels above headings, testimonials, or invented statistics.
