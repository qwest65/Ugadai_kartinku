"use strict";

const $ = (id) => document.getElementById(id);
const screens = ["menu", "game", "end"];

let mode = null;      // ключ раздела или "mix"
let slides = [];      // все слайды текущей игры по порядку
let total = 0;        // сколько в игре загадок
let pos = 0;          // текущий слайд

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
    img.src = slide.image;
    stage.append(img);
  } else {
    const box = document.createElement("div");
    const text = document.createElement("div");
    box.className = "text-answer";
    text.className = "festive" + (slide.text.length > 20 ? " long" : "");
    text.textContent = slide.text;
    box.append(text);
    stage.append(box);
  }

  if (slide.badge) {
    const badge = document.createElement("div");
    badge.className = "badge";
    badge.textContent = slide.badge;
    stage.append(badge);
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
  showScreen("end");
  $("again").focus({ preventScroll: true });
}

function toMenu() {
  showScreen("menu");
}

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.().catch(() => {});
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
if (!document.documentElement.requestFullscreen) $("full").hidden = true;
document.addEventListener("fullscreenchange", () => {
  $("full").textContent = document.fullscreenElement ? "Свернуть" : "На весь экран";
});

/* После клика мышью снимаем фокус, чтобы пробел всегда листал вперёд */
$("bar").addEventListener("click", (e) => { if (e.detail > 0) document.activeElement?.blur(); });

/* PageUp / PageDown — кнопки пульта для презентаций */
document.addEventListener("keydown", (e) => {
  if ($("game").hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  const onButton = e.target.closest?.("button");
  if ((e.key === " " || e.key === "Enter") && onButton) return; // сработает сама кнопка
  if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); if (!e.repeat) next(); }
  else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); if (!e.repeat) prev(); }
  else if (e.key === "Escape") toMenu();
  else if (e.code === "KeyF") toggleFullscreen();
});
