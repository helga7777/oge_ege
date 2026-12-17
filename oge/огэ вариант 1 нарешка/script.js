/* ============================================================
   ЗДЕСЬ ВЫ ДОБАВЛЯЕТЕ СВОИ ЗАДАНИЯ.
   Каждое задание — объект:
   {
     condition: "текст условия",        // можно использовать \n для переноса
     image: "путь/к/картинке.png",      // необязательно; можно null или ""
     answer: "правильный ответ"         // строка; сравнение без учёта регистра и пробелов
   }
   Примеры ниже — замените на свои.
   ============================================================ */

const tasks = [
  {
    condition: `В одной из кодировок Unicode каждый символ кодируется 16 битами. Мальчик написал текст (в нём нет лишних пробелов):

Ёж, лев, волк, кабан, куница, леопард, крокодил, аллигатор – дикие животные.

Далее мальчик вычеркнул из списка название одного из животных. Затем он вычеркнул ставшие лишними запятые и пробелы – два пробела не должны идти подряд. При этом размер нового предложения в указанной кодировке оказался на 16 байт меньше, чем размер исходного предложения. Напишите в ответе вычеркнутое название животного.`,
    image: "",
    answer: "куница"
  },
  {
    condition: `В кодировке КОИ-8 каждый символ кодируется 8 битами. Дима написал текст (в нём нет лишних пробелов):

«Диск, флешка, дискета, блокнот, папирус, пергамент, винчестер – носители информации».

Далее мальчик решил добавить в список еще один носитель информации - кассета. При этом он добавил в текст необходимую запятую и пробел. На сколько байт при этом увеличился размер нового предложения в данной кодировке? В ответе необходимо указать только одно число – количество байт.`,
    image: "",
    answer: "9"
  },
  {
    condition: `В одной из кодировок UTF-32 каждый символ кодируется 32 битами. Ученик  написал текст (в нём нет лишних пробелов):

«Бор, Вача, Саров, Кстово, Арзамас, Заволжье, Дзержинск, Первомайск — города Нижегородской области».

Далее ученик вычеркнул из списка название одного из городов. Заодно он вычеркнул ставшие лишними запятые и пробелы — два пробела не должны идти подряд.

При этом размер нового предложения в данной кодировке оказался на 40 байт меньше, чем размер исходного предложения. Напишите в ответе вычеркнутое название города с большой буквы`,
    image: "",
    answer: "Заволжье"
  },
  {
    condition: "",
    image: "images/4.jpg",
    answer: "8"
  },
  {
    condition: "ответ пишите заглавными буквами",
    image: "images/5.jpg",
    answer: "ЕАГ"
  },
  {
    condition: "",
    image: "images/6.jpg",
    answer: "УТИЛИТА"
  },
  {
    condition: "",
    image: "images/7.jpg",
    answer: "ЕДЕГ"
  },
  {
    condition: ``,
    image: "images/8.jpg",
    answer: "11"
  },
  {
    condition: ``,
    image: "images/9.jpg",
    answer: "30"
  },
  {
    condition: ``,
    image: "images/10.jpg",
    answer: "28"
  },
  {
    condition: ``,
    image: "images/11.jpg",
    answer: "8"
  },
  {
    condition: ``,
    image: "images/12.jpg",
    answer: "8"
  },
  {
    condition: ``,
    image: "images/13.jpg",
    answer: "8"
  },
  {
    condition: ``,
    image: "images/14.jpg",
    answer: "4"
  },
  {
    condition: ``,
    image: "images/15.jpg",
    answer: "3"
  },
  {
    condition: ``,
    image: "images/16.jpg",
    answer: "6"
  },
  {
    condition: ``,
    image: "images/17.jpg",
    answer: "3"
  },
  {
    condition: `

Доступ к файлу sport.doc, на­хо­дя­ще­му­ся на сер­ве­ре game.com, осу­ществ­ля­ет­ся по протоколу ftp. Фраг­мен­ты адреса файла за­ко­ди­ро­ва­ны буквами от А до Ж. За­пи­ши­те последовательность этих букв, ко­ди­ру­ю­щую адрес ука­зан­но­го файла в сети Интернет.

A) game

Б) /

B) .doc 

Г) ftp 

Д) ://  

Е) .com 

Ж) sport`,
    image: "",
    answer: "ГДАЕБЖВ"
  },
  {
    condition: `Доступ к файлу sam.txt, на­хо­дя­ще­му­ся на сер­ве­ре tests.edu, осу­ществ­ля­ет­ся по протоколу http. Фраг­мен­ты адреса файла за­ко­ди­ро­ва­ны буквами от А до Ж. За­пи­ши­те последовательность этих букв, ко­ди­ру­ю­щую адрес ука­зан­но­го файла в сети Интернет.

A) sam

Б) .edu

B) .txt 

Г) http 

Д) ://  

Е) tests

Ж) /`,
    image: "",
    answer: "ГДЕБЖАВ"
  },
    {
    condition: ``,
    image: "images/18.jpg",
    answer: "610"
  },
   {
    condition: ``,
    image: "images/19.jpg",
    answer: "255"
  },
  {
    condition: ``,
    image: "images/20.jpg",
    answer: "15"
  },
  {
    condition: ``,
    image: "images/21.jpg",
    answer: "6"
  },
  {
    condition: `

Среди приведённых ниже трёх чисел, записанных в различных системах счисления, найдите максимальное и запишите его в ответе в десятичной системе счисления. В ответе запишите только число, основание системы счисления указывать не нужно. 

 41₁₆, 74₈, 110111₂`,
    image: "",
    answer: "65"
  },
  {
    condition: `

Среди приведённых ниже трёх чисел, записанных в различных системах счисления, найдите минимальное и запишите его в ответе в десятичной системе счисления. В ответе запишите только число, основание системы счисления указывать не нужно. 

9F₁₆, 232₈, 10011101₂`,
    image: "",
    answer: "154"
  },
  {
    condition: `В электронную таблицу занесли данные о тестировании учеников по выбранным ими предметам. В столбце A записан код округа, в котором учится ученик; в столбце B – фамилия, в столбце C – выбранный учеником предмет; в столбце D – тестовый балл. Всего в электронную таблицу были занесены данные по 1000 учеников.


Выполните задание

Откройте файл с данной электронной таблицей (расположение файла Вам сообщат организаторы экзамена). На основании данных, содержащихся в этой таблице, выполните следующие задания.

Определите, сколько учеников, которые проходили тестирование по информатике, набрали более 600 баллов. Ответ запишите в ячейку H2 таблицы.

Найдите средний тестовый балл учеников, которые проходили тестирование по информатике. Ответ запишите в ячейку H3 таблицы с точностью не менее двух знаков после запятой.

Постройте круговую диаграмму, отображающую соотношение числа участников из округов с кодами «В», «Зел» и «З». Левый верхний угол диаграммы разместите вблизи ячейки G6.

Полученную таблицу необходимо сохранить под именем, указанным организаторами экзамена.

<a href="files/задание 14-1.xls" download>📎 Скачать файл задания</a>
ответ вводите через пробел, в том числе числа диаграммы, сначала В, потом Зел и З`,
    image: "",
    answer: `32
	546,82
	132 29 108`
  },
  {
    condition: `покажите учителю и напишите после проверки сдано`,
    image: "images/22.jpg",
    answer: "сдано"
  },
    {
    condition: `покажите учителю и напишите после проверки сдано`,
    image: "images/23.jpg",
    answer: "сдано"
  },
  {
    condition: `покажите учителю и напишите после проверки сдано`,
    image: "images/24.jpg",
    answer: "сдано"
  },
  {
    condition: `покажите учителю и напишите после проверки сдано`,
    image: "images/25.jpg",
    answer: "сдано"
  },
   {
    condition: `покажите учителю и напишите после проверки сдано`,
    image: "images/26.jpg",
    answer: "сдано"
  },
  ,
   {
    condition: `покажите учителю и напишите после проверки сдано`,
    image: "images/27.jpg",
    answer: "сдано"
  },
   {
    condition: `покажите учителю и напишите после проверки сдано`,
    image: "images/28.jpg",
    answer: "сдано"
  },
];

/* ============================================================
   ДАЛЬШЕ МОЖНО НЕ МЕНЯТЬ — это логика работы.
   ============================================================ */

const container = document.getElementById("tasks-container");
const statsBtn = document.getElementById("stats-btn");
const statsPanel = document.getElementById("stats-panel");
const statsList = document.getElementById("stats-list");

// Состояние по каждому заданию
const state = tasks.map(() => ({
  solved: false,      // задание решено верно
  attempts: 0,        // сколько раз нажимали «Проверить»
  correctAttempt: null // с какой попытки верно (1, 2, ...)
}));

// Нормализация ответа: без пробелов по краям, без учёта регистра
function normalize(str) {
  return String(str).trim().toLowerCase().replace(/\s+/g, " ");
}

// Создание карточек заданий
function renderTasks() {
  tasks.forEach((task, index) => {
    const card = document.createElement("div");
    card.className = "task-card";

    const number = document.createElement("span");
    number.className = "task-number";
    number.textContent = "Задание " + (index + 1);
    card.appendChild(number);

    const condition = document.createElement("div");
    condition.className = "task-condition";
    condition.innerHTML = task.condition;
    if (task.image) {
      const img = document.createElement("img");
      img.src = task.image;
      img.alt = "Условие задания " + (index + 1);
      condition.appendChild(document.createElement("br"));
      condition.appendChild(img);
    }
    card.appendChild(condition);

    const row = document.createElement("div");
    row.className = "answer-row";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "answer-input";
    input.placeholder = "Ваш ответ…";
    input.dataset.index = index;

    const btn = document.createElement("button");
    btn.className = "check-btn";
    btn.textContent = "Проверить";
    btn.dataset.index = index;

    row.appendChild(input);
    row.appendChild(btn);
    card.appendChild(row);

    const feedback = document.createElement("div");
    feedback.className = "feedback";
    feedback.id = "feedback-" + index;
    card.appendChild(feedback);

    container.appendChild(card);

    // Проверка по кнопке
    btn.addEventListener("click", () => checkAnswer(index, input, btn, feedback));

    // Проверка по Enter
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        checkAnswer(index, input, btn, feedback);
      }
    });
  });
}

// Проверка ответа
function checkAnswer(index, input, btn, feedback) {
  const task = tasks[index];
  const userAnswer = normalize(input.value);

  if (userAnswer === "") {
    feedback.className = "feedback show hint";
    feedback.textContent = "Сначала введите ответ.";
    return;
  }

  // Если уже решено верно — не даём менять
  if (state[index].solved) {
    return;
  }

  state[index].attempts += 1;

  if (userAnswer === normalize(task.answer)) {
    state[index].solved = true;
    state[index].correctAttempt = state[index].attempts;

    feedback.className = "feedback show correct";
    feedback.textContent =
      "Верно! С " + state[index].attempts + "-й попытки.";

    input.disabled = true;
    btn.disabled = true;
  } else {
    feedback.className = "feedback show wrong";
    feedback.textContent =
      "Пока неверно. Попытка №" + state[index].attempts + ". Попробуйте ещё раз.";
  }
}

// Показать статистику
function renderStats() {
  const total = tasks.length;
  const solved = state.filter(s => s.solved).length;
  const wrong = state.filter(s => !s.solved && s.attempts > 0).length;

  document.getElementById("stat-solved").textContent = solved + " / " + total;
  document.getElementById("stat-correct").textContent = solved;
  document.getElementById("stat-wrong").textContent = wrong;

  // Средняя попытка среди решённых
  const solvedAttempts = state
    .filter(s => s.solved)
    .map(s => s.correctAttempt);
  const avg = solvedAttempts.length
    ? (solvedAttempts.reduce((a, b) => a + b, 0) / solvedAttempts.length).toFixed(1)
    : "—";
  document.getElementById("stat-avg").textContent = avg;

  // Список по заданиям
  statsList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    const s = state[index];

    const left = document.createElement("span");
    left.textContent = "Задание " + (index + 1);

    const right = document.createElement("span");
    if (s.solved) {
      li.className = "ok";
      right.textContent = "Верно, с " + s.correctAttempt + "-й попытки";
    } else if (s.attempts > 0) {
      li.className = "fail";
      right.textContent = "Не решено, попыток: " + s.attempts;
    } else {
      li.className = "empty";
      right.textContent = "Не начато";
    }

    li.appendChild(left);
    li.appendChild(right);
    statsList.appendChild(li);
  });
}

// Кнопка статистики
statsBtn.addEventListener("click", () => {
  statsPanel.classList.toggle("show");
  if (statsPanel.classList.contains("show")) {
    renderStats();
    statsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

// Старт
renderTasks();