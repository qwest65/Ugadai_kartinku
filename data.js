/* ==========================================================================
   БАЗА ИГРЫ. Чтобы изменить игру, редактируйте только этот файл.

   Раздел:
     title  — название раздела
     cover  — заставка раздела (она же кнопка в меню)
     items  — список загадок

   Загадка:
     image        — картинка-загадка (обязательно)
     answerImage  — картинка с ответом (следующий слайд)
     answer       — ответ текстом. Если answerImage не указан, игра сама
                    нарисует новогодний слайд с этим текстом.
   Если нет ни answer, ни answerImage, ответ не показывается, и после
   загадки сразу идёт следующая.

   Файлы кладите в assets/images/<раздел>/. Большие и маленькие буквы в
   именах файлов на GitHub Pages различаются: 1.jpg и 1.JPG — разные файлы.
   ========================================================================== */

const GAME_DATA = {
  film: {
    title: "Угадай фильм",
    cover: "assets/images/film/cover.jpg",
    items: [
      { image: "assets/images/film/1.jpg", answer: "Гринч" },
      { image: "assets/images/film/2.jpg", answer: "Плохой Санта" },
      { image: "assets/images/film/3.jpg", answer: "Снежная королева" },
      { image: "assets/images/film/4.jpg", answer: "Двенадцать месяцев" },
      { image: "assets/images/film/5.jpg", answer: "Один дома" },
      { image: "assets/images/film/6.jpg", answer: "Морозко" },
      { image: "assets/images/film/7.jpg", answer: "Щелкунчик" },
      { image: "assets/images/film/8.jpg", answer: "Вечера на хуторе близ Диканьки" },
    ],
  },

  song: {
    title: "Угадай песню",
    cover: "assets/images/song/cover.jpg",
    items: [
      { image: "assets/images/song/1.jpg", answer: "Пять минут" },
      { image: "assets/images/song/2.jpg", answer: "Снегири — не гири" },
      { image: "assets/images/song/3.jpg", answer: "Синий иней" },
      { image: "assets/images/song/4.jpg", answer: "Яблоки на снегу" },
      { image: "assets/images/song/5.jpg", answer: "Звенит январская вьюга" },
      { image: "assets/images/song/6.jpg", answer: "Зимний сад" },
      { image: "assets/images/song/7.jpg", answer: "Снегири" },
      { image: "assets/images/song/8.jpg", answer: "Снег кружится" },
      { image: "assets/images/song/9.jpg", answer: "Потолок ледяной, дверь скрипучая" },
      { image: "assets/images/song/10.jpg", answer: "Почему так жесток снег?" },
      { image: "assets/images/song/11.jpg", answer: "Зимняя вишня" },
      { image: "assets/images/song/12.jpg", answer: "Маленькой ёлочке холодно зимой" },
      { image: "assets/images/song/13.jpg", answer: "В лесу родилась ёлочка" },
      { image: "assets/images/song/14.jpg", answer: "Зима в сердце" },
    ],
  },

  phrase: {
    title: "Угадай фразу",
    cover: "assets/images/phrase/cover.jpg",
    items: [
      { image: "assets/images/phrase/1.jpg", answerImage: "assets/images/phrase/1-answer.jpg", answer: "Скрутить в бараний рог" },
      { image: "assets/images/phrase/2.jpg", answerImage: "assets/images/phrase/2-answer.jpg", answer: "Как от козла молока" },
      { image: "assets/images/phrase/3.jpg", answerImage: "assets/images/phrase/3-answer.jpg", answer: "Жил-был у бабушки серенький козлик" },
      { image: "assets/images/phrase/4.jpg", answerImage: "assets/images/phrase/4-answer.jpg", answer: "Смотрит как баран на новые ворота" },
      { image: "assets/images/phrase/5.jpg", answerImage: "assets/images/phrase/5-answer.jpg", answer: "Не пей — козлёночком станешь!" },
      { image: "assets/images/phrase/6.jpg", answerImage: "assets/images/phrase/6-answer.jpg", answer: "Волк в овечьей шкуре" },
      { image: "assets/images/phrase/7.jpg", answerImage: "assets/images/phrase/7-answer.jpg", answer: "Заблудшая овца" },
      { image: "assets/images/phrase/8.jpg", answerImage: "assets/images/phrase/8-answer.jpg", answer: "Любовь зла — полюбишь и козла!" },
      { image: "assets/images/phrase/9.jpg", answerImage: "assets/images/phrase/9-answer.jpg", answer: "Паршивая овца" },
      { image: "assets/images/phrase/10.jpg", answerImage: "assets/images/phrase/10-answer.jpg", answer: "Идёт коза рогатая" },
      { image: "assets/images/phrase/11.jpg", answerImage: "assets/images/phrase/11-answer.jpg", answer: "Вернуться к своим баранам" },
      { image: "assets/images/phrase/12.jpg", answerImage: "assets/images/phrase/12-answer.jpg", answer: "Козёл отпущения" },
      { image: "assets/images/phrase/13.jpg", answerImage: "assets/images/phrase/13-answer.jpg", answer: "Пустить козла в огород" },
      { image: "assets/images/phrase/14.jpg", answerImage: "assets/images/phrase/14-answer.jpg", answer: "Считать овец" },
      { image: "assets/images/phrase/15.jpg", answerImage: "assets/images/phrase/15-answer.jpg", answer: "Рожки да ножки" },
    ],
  },

  dish: {
    title: "Угадай блюдо",
    cover: "assets/images/dish/cover.jpg",
    items: [
      { image: "assets/images/dish/1.jpg", answerImage: "assets/images/dish/1-answer.jpg", answer: "Греческий салат" },
      { image: "assets/images/dish/2.jpg", answerImage: "assets/images/dish/2-answer.jpg", answer: "Макароны по-флотски" },
      { image: "assets/images/dish/3.jpg", answerImage: "assets/images/dish/3-answer.jpg", answer: "Мясо по-французски" },
      { image: "assets/images/dish/4.jpg", answerImage: "assets/images/dish/4-answer.jpg", answer: "Венские вафли" },
      { image: "assets/images/dish/5.jpg", answerImage: "assets/images/dish/5-answer.jpg", answer: "Ленивые вареники" },
      { image: "assets/images/dish/6.jpg", answerImage: "assets/images/dish/6-answer.jpg", answer: "Котлета" },
      { image: "assets/images/dish/7.jpg", answerImage: "assets/images/dish/7-answer.jpg", answer: "Стейк миньон" },
      { image: "assets/images/dish/8.jpg", answerImage: "assets/images/dish/8-answer.jpg", answer: "Ленивые голубцы" },
      { image: "assets/images/dish/9.jpg", answerImage: "assets/images/dish/9-answer.jpg", answer: "Рыбные палочки" },
      { image: "assets/images/dish/10.jpg", answerImage: "assets/images/dish/10-answer.jpg", answer: "Королевская креветка" },
      { image: "assets/images/dish/11.jpg", answerImage: "assets/images/dish/11-answer.jpg", answer: "Селёдка под шубой" },
      { image: "assets/images/dish/12.jpg", answerImage: "assets/images/dish/12-answer.jpg", answer: "Паста с морепродуктами" },
      { image: "assets/images/dish/13.jpg", answerImage: "assets/images/dish/13-answer.jpg", answer: "Бычки в томате" },
      { image: "assets/images/dish/14.jpg", answerImage: "assets/images/dish/14-answer.jpg", answer: "Суши" },
      { image: "assets/images/dish/15.jpg", answerImage: "assets/images/dish/15-answer.jpg", answer: "Яйца вкрутую" },
      { image: "assets/images/dish/16.jpg", answerImage: "assets/images/dish/16-answer.jpg", answer: "Шоколадная колбаса" },
      { image: "assets/images/dish/17.jpg", answerImage: "assets/images/dish/17-answer.jpg", answer: "Цыплёнок табака" },
      { image: "assets/images/dish/18.jpg", answerImage: "assets/images/dish/18-answer.jpg", answer: "Утка по-пекински" },
      { image: "assets/images/dish/19.jpg", answerImage: "assets/images/dish/19-answer.jpg", answer: "Утка с яблоками" },
      { image: "assets/images/dish/20.jpg", answerImage: "assets/images/dish/20-answer.jpg", answer: "Глазунья" },
      { image: "assets/images/dish/21.jpg", answerImage: "assets/images/dish/21-answer.jpg", answer: "Картофель в мундире" },
      { image: "assets/images/dish/22.jpg", answerImage: "assets/images/dish/22-answer.jpg", answer: "Тёщин язык" },
      { image: "assets/images/dish/23.jpg", answerImage: "assets/images/dish/23-answer.jpg", answer: "Морковка по-корейски" },
      { image: "assets/images/dish/24.jpg", answerImage: "assets/images/dish/24-answer.jpg", answer: "Картошка фри" },
      { image: "assets/images/dish/25.jpg", answerImage: "assets/images/dish/25-answer.jpg", answer: "Битые огурцы" },
      { image: "assets/images/dish/26.jpg", answerImage: "assets/images/dish/26-answer.jpg", answer: "Кабачковая икра" },
      { image: "assets/images/dish/27.jpg", answerImage: "assets/images/dish/27-answer.jpg", answer: "Конверт с сыром" },
      { image: "assets/images/dish/28.jpg", answerImage: "assets/images/dish/28-answer.jpg", answer: "Пастуший пирог" },
      { image: "assets/images/dish/29.jpg", answerImage: "assets/images/dish/29-answer.jpg", answer: "Булочка с маком" },
      { image: "assets/images/dish/30.jpg", answerImage: "assets/images/dish/30-answer.jpg", answer: "Сосиска в тесте" },
      { image: "assets/images/dish/31.jpg", answerImage: "assets/images/dish/31-answer.jpg", answer: "Пирожок с капустой" },
      { image: "assets/images/dish/32.jpg", answerImage: "assets/images/dish/32-answer.jpg", answer: "Салат Цезарь" },
    ],
  },

  cipher: {
    title: "Разгадай шифр",
    cover: "assets/images/cipher/cover.jpg",
    items: [
      { image: "assets/images/cipher/1.jpg", answerImage: "assets/images/cipher/1-answer.jpg", answer: "Шар" },
      { image: "assets/images/cipher/2.jpg", answerImage: "assets/images/cipher/2-answer.jpg", answer: "Иней" },
      { image: "assets/images/cipher/3.jpg", answerImage: "assets/images/cipher/3-answer.jpg", answer: "Мешок" },
      { image: "assets/images/cipher/4.jpg", answerImage: "assets/images/cipher/4-answer.jpg", answer: "Чудо" },
      { image: "assets/images/cipher/5.jpg", answerImage: "assets/images/cipher/5-answer.jpg", answer: "Ель" },
      { image: "assets/images/cipher/6.jpg", answerImage: "assets/images/cipher/6-answer.jpg", answer: "Свеча" },
      { image: "assets/images/cipher/7.jpg", answerImage: "assets/images/cipher/7-answer.jpg", answer: "Санки" },
      { image: "assets/images/cipher/8.jpg", answerImage: "assets/images/cipher/8-answer.jpg", answer: "Год" },
    ],
  },
};
