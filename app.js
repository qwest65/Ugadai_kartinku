"use strict";

const $ = (id) => document.getElementById(id);
const screens = ["menu", "game", "end"];

let mode = null;      // ключ раздела или "mix"
let slides = [];      // все слайды текущей игры по порядку
let total = 0;        // сколько в игре загадок
let pos = 0;          // текущий слайд
let chosen = 0;       // выбранный пункт меню
const MODES = [...Object.keys(GAME_DATA), "mix"];

/* Перемешивание Фишера — Йейтса (возвращает новый массив) */
function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(name) {
  screens.forEach((s) => { $(s).hidden = s !== name; });
}
const isOn = (name) => !$(name).hidden;

/* Раздел, который идёт после текущего (после последнего — null) */
function followingMode() {
  const i = MODES.indexOf(mode) + 1;
  return mode !== "mix" && MODES[i] !== "mix" ? MODES[i] : null;
}

function itemsOf(key) {
  return GAME_DATA[key].items.map((item) => ({ ...item, section: key }));
}

/* Слайды: заставка → загадка → ответ → загадка → ответ … */
function buildSlides(key) {
  const items = shuffle(key === "mix" ? Object.keys(GAME_DATA).flatMap(itemsOf) : itemsOf(key));
  const result = [];
  if (key !== "mix" && GAME_DATA[key].cover) {
    result.push({ type: "cover", image: GAME_DATA[key].cover, alt: GAME_DATA[key].title, number: 0 });
  }
  items.forEach((item, i) => {
    const number = i + 1;
    result.push({
      type: "riddle", image: item.image, alt: "Загадка " + number, number,
      badge: key === "mix" ? GAME_DATA[item.section].title : "",
    });
    if (item.answerImage || item.answer) {
      result.push({ type: "answer", image: item.answerImage, text: item.answer, alt: item.answer || "Ответ", number });
    }
  });
  total = items.length;
  return result;
}

function start(key) {
  mode = key;
  choose(MODES.indexOf(key));
  autoFullscreen();
  slides = buildSlides(key);
  pos = 0;
  showScreen("game");
  render();
}

function render() {
  const slide = slides[pos];
  const stage = $("stage");
  stage.replaceChildren();

  if (slide.image) {
    const img = new Image();
    img.alt = slide.alt;
    img.draggable = false;
    img.onerror = () => {
      const p = document.createElement("p");
      p.className = "missing";
      p.textContent = "Не найден файл: " + slide.image;
      img.replaceWith(p);
    };
    img.onload = () => img.style.setProperty("--ratio", img.naturalWidth / img.naturalHeight);
    img.src = slide.image;
    stage.append(img);
  } else {
    const box = document.createElement("div");
    const text = document.createElement("div");
    box.className = "text-answer";
    text.className = "festive" + (slide.text.length > 20 ? " long" : "");
    text.textContent = slide.text.replace(/ —/g, "\u00a0—"); // тире не переносится в начало строки
    box.append(text);
    stage.append(box);
  }

  if (slide.badge) {
    const badge = document.createElement("div");
    badge.className = "badge";
    badge.textContent = slide.badge;
    stage.append(badge);
  }

  if (slide.type === "answer") {
    const mark = document.createElement("div");
    mark.className = "answer-mark";
    mark.textContent = "Ответ";
    stage.append(mark);
  }

  $("backdrop").style.backgroundImage = `url("${slide.image || "assets/images/answer-bg.jpg"}")`;
  $("counter").textContent = slide.number ? `${slide.number} из ${total}` : "";
  $("progress").style.width = (slide.number / total) * 100 + "%";
  $("prev").disabled = pos === 0;

  const following = slides[pos + 1];
  $("next").textContent =
    slide.type === "cover" ? "Начать" :
    !following ? "Завершить" :
    following.type === "answer" ? "Показать ответ" : "Дальше";

  // заранее загружаем следующие картинки, чтобы не было задержки
  slides.slice(pos + 1, pos + 4).forEach((s) => { if (s.image) new Image().src = s.image; });
}

function next() {
  if (pos < slides.length - 1) { pos++; render(); }
  else finish();
}

function prev() {
  if (pos > 0) { pos--; render(); }
}

function finish() {
  $("endText").textContent = `Загадок сыграно: ${total}`;
  const key = followingMode();
  $("nextMode").hidden = !key;
  if (key) $("nextMode").textContent = "Дальше: " + GAME_DATA[key].title;
  showScreen("end");
}

function toMenu() {
  if (mode) choose(followingMode() && isOn("end") ? MODES.indexOf(followingMode()) : MODES.indexOf(mode));
  showScreen("menu");
}

function choose(i) {
  chosen = (i + MODES.length) % MODES.length;
  document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("chosen", b.dataset.mode === MODES[chosen]));
}

/* ---------- Пульт: одна логика «дальше» и «назад» для всех экранов ---------- */
let lastPress = -1e9;
function pressed() {           // защита от двойного срабатывания кнопки
  const now = performance.now();
  if (now - lastPress < 300) return false;
  lastPress = now;
  return true;
}
function goNext() {
  if (!pressed() || lightsOn()) return;
  autoFullscreen();
  if (isOn("game")) next();
  else if (isOn("menu")) start(MODES[chosen]);
  else if (followingMode()) start(followingMode());
  else toMenu();
}
function goPrev() {
  if (!pressed() || lightsOn()) return;
  if (isOn("game")) { if (pos > 0) prev(); else toMenu(); }
  else if (isOn("menu")) choose(chosen + 1);
  else { showScreen("game"); render(); }
}

/* Чёрный экран: любое нажатие сначала возвращает картинку */
function lightsOn() {
  const was = document.body.classList.contains("black");
  document.body.classList.remove("black");
  return was;
}

/* ---------- На весь экран ---------- */
let wantFull = matchMedia("(hover: hover)").matches; // на телефоне сами не разворачиваем
function autoFullscreen() {
  if (wantFull && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
}
function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else { wantFull = true; autoFullscreen(); }
}

/* ---------- Меню ---------- */
Object.entries(GAME_DATA).forEach(([key, section]) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "mode";
  btn.dataset.mode = key;
  const img = new Image();
  img.src = section.cover;
  img.alt = section.title;
  btn.append(img);
  btn.addEventListener("click", () => start(key));
  $("modes").append(btn);
});
$("mix").textContent = "Микс: всё вперемешку";
$("mix").addEventListener("click", () => start("mix"));
choose(0);

/* ---------- Управление ---------- */
let swiped = false;
let touchX = null;
$("stage").addEventListener("click", () => { if (!swiped) next(); swiped = false; });
$("stage").addEventListener("touchstart", (e) => { swiped = false; touchX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
$("stage").addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) < 60) return;
  swiped = true;
  if (dx < 0) next(); else prev();
}, { passive: true });

$("next").addEventListener("click", next);
$("prev").addEventListener("click", prev);
$("toMenu").addEventListener("click", toMenu);
$("full").addEventListener("click", toggleFullscreen);
$("again").addEventListener("click", () => start(mode));
$("endMenu").addEventListener("click", toMenu);
$("nextMode").addEventListener("click", () => start(followingMode()));
$("help").addEventListener("click", () => { $("help").hidden = true; });
$("curtain").addEventListener("click", lightsOn);
if (!document.documentElement.requestFullscreen) $("full").hidden = true;
document.addEventListener("fullscreenchange", () => {
  $("full").textContent = document.fullscreenElement ? "Свернуть" : "На весь экран";
  if (!document.fullscreenElement) wantFull = false; // вышли сами — больше не разворачиваем
});

/* После клика мышью снимаем фокус, чтобы пробел всегда листал вперёд */
document.addEventListener("click", (e) => { if (e.detail > 0) document.activeElement?.blur(); });

/* Кнопки и курсор прячутся, когда листают пультом, и возвращаются, если двинуть мышью */
let idle = 0;
const clean = (on) => document.body.classList.toggle("clean", on);
function wake() {
  clean(false);
  clearTimeout(idle);
  if (matchMedia("(hover: hover)").matches) idle = setTimeout(() => clean(true), 3000);
}
document.addEventListener("mousemove", (e) => { if (e.movementX || e.movementY) wake(); });
document.addEventListener("pointerdown", wake);

/* Кликер посылает PageDown (∨), PageUp (∧) и F5 (□) */
const NEXT_KEYS = ["PageDown", "ArrowDown", "ArrowRight", " ", "Enter", "MediaTrackNext"];
const PREV_KEYS = ["PageUp", "ArrowUp", "ArrowLeft", "Backspace", "MediaTrackPrevious"];
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if ((e.key === " " || e.key === "Enter") && e.target.closest?.("button")) return; // сработает сама кнопка
  if (e.key === "F5") { e.preventDefault(); if (!e.repeat) toggleFullscreen(); return; }
  if (NEXT_KEYS.includes(e.key) || PREV_KEYS.includes(e.key)) {
    e.preventDefault();
    if (e.repeat) return;
    clearTimeout(idle);
    clean(true);
    $("help").hidden = true;
    if (NEXT_KEYS.includes(e.key)) goNext(); else goPrev();
  }
  else if (e.key === "." || e.code === "KeyB") { e.preventDefault(); document.body.classList.toggle("black"); }
  else if (e.code === "KeyF") toggleFullscreen();
  else if (e.code === "KeyH") $("help").hidden = !$("help").hidden;
  else if (e.key === "Escape") { if (!$("help").hidden) $("help").hidden = true; else if (!isOn("menu")) toMenu(); }
});

/* Кликеры, которые притворяются кнопками плеера */
try {
  navigator.mediaSession.setActionHandler("nexttrack", goNext);
  navigator.mediaSession.setActionHandler("previoustrack", goPrev);
} catch { /* не поддерживается */ }

/* Экран не гаснет во время игры */
function keepAwake() {
  if (document.visibilityState === "visible") navigator.wakeLock?.request("screen").catch(() => {});
}
document.addEventListener("visibilitychange", keepAwake);
keepAwake();
