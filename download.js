"use strict";

/* Кнопка «Скачать на флешку»: собирает zip прямо в браузере из файлов сайта.
   Новые картинки из data.js попадают в архив автоматически. */
(() => {
  const FOLDER = "Угадай-по-картинке/";
  const FILES = [
    "index.html", "vedushchiy.html", "style.css", "app.js", "data.js", "download.js",
    "assets/images/answer-bg.jpg",
    "assets/fonts/yeseva-one-cyrillic-400-normal.woff2",
    "assets/fonts/yeseva-one-latin-400-normal.woff2",
    "assets/fonts/OFL-YesevaOne.txt",
  ];
  const HOWTO = `Угадай по картинке: как запустить

1. Скопируйте всю папку на флешку или на компьютер. Внутри: index.html, папка assets и другие файлы.
   Если открыли архив, сначала распакуйте его: из архива игра не заработает.
2. Откройте файл index.html в браузере Edge или Chrome.
3. Нажмите на пульте ∨. Игра сама развернётся на весь экран.

Пульт (кликер):
  ∨  (Page Down)  дальше; в меню начать выделенный раздел
  ∧  (Page Up)    назад; в меню выделить следующий раздел
  □  (F5)         на весь экран и обратно

Без пульта: пробел или Enter дальше, Backspace назад, нажатие мышью на картинку дальше.
B или точка: чёрный экран. Esc: в меню. H: все клавиши.

Ответы для ведущего: файл vedushchiy.html, его можно открыть отдельно или распечатать.

Интернет не нужен.
`;

  const button = document.getElementById("download");
  if (location.protocol === "file:") { button.hidden = true; return; } // уже скачано

  const TABLE = Uint32Array.from({ length: 256 }, (_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
    return n;
  });
  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = TABLE[(c ^ bytes[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  /* Zip без сжатия: картинки уже сжаты */
  function makeZip(files) {
    const encoder = new TextEncoder();
    const now = new Date();
    const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    const body = [], directory = [];
    let offset = 0, dirSize = 0;
    for (const { name, data } of files) {
      const path = encoder.encode(FOLDER + name);
      const common = new DataView(new ArrayBuffer(26));
      common.setUint16(0, 20, true);
      common.setUint16(2, 0x0800, true); // имена в UTF-8
      common.setUint16(6, time, true);
      common.setUint16(8, date, true);
      common.setUint32(10, crc32(data), true);
      common.setUint32(14, data.length, true);
      common.setUint32(18, data.length, true);
      common.setUint16(22, path.length, true);
      body.push(new Uint8Array([0x50, 0x4b, 3, 4]), common, path, data);

      const tail = new DataView(new ArrayBuffer(14));
      tail.setUint32(10, offset, true);
      directory.push(new Uint8Array([0x50, 0x4b, 1, 2, 20, 0]), common, tail, path);
      offset += 30 + path.length + data.length;
      dirSize += 46 + path.length;
    }
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, dirSize, true);
    end.setUint32(16, offset, true);
    return new Blob([...body, ...directory, end], { type: "application/zip" });
  }

  async function load(name) {
    const response = await fetch(name, { cache: "no-cache" }); // не брать старые копии из памяти браузера
    if (!response.ok) throw new Error(name);
    return { name, data: new Uint8Array(await response.arrayBuffer()) };
  }

  button.addEventListener("click", async () => {
    const label = button.textContent;
    button.disabled = true;
    try {
      const images = Object.values(GAME_DATA).flatMap((s) => [s.cover, ...s.items.flatMap((i) => [i.image, i.answerImage])]);
      const names = [...new Set([...FILES, ...images.filter(Boolean)])];
      const files = [{ name: "КАК-ЗАПУСТИТЬ.txt", data: new TextEncoder().encode("\uFEFF" + HOWTO.replace(/\n/g, "\r\n")) }];
      for (let i = 0; i < names.length; i += 6) {
        button.textContent = `Готовлю архив: ${Math.round((i / names.length) * 100)}%`;
        files.push(...await Promise.all(names.slice(i, i + 6).map(load)));
      }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(makeZip(files));
      link.download = "Ugadai-po-kartinke.zip";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      button.textContent = label;
    } catch (error) {
      console.error("Не удалось скачать файл:", error);
      button.textContent = "Не получилось, нажмите ещё раз";
    } finally {
      button.disabled = false;
    }
  });
})();
