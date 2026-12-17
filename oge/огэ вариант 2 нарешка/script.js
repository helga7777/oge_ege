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
    condition: `Статья, набранная на компьютере, содержит 8 страниц, на каждой странице 40 строк, в каждой строке 64 символа. Информационный объём статьи составляет 25 Кбайт. Определите, сколько бит памяти используется для кодирования каждого символа, если известно, что для представления каждого символа в ЭВМ отводится одинаковый объём памяти.`,
    image: "",
    answer: "10"
  },
  {
    condition: `Вася шифрует русские слова, записывая вместо каждой буквы её номер в алфавите (без пробелов). Номера букв даны в таблице:

А 1	Й 11	У 21	Э 31
Б 2	К 12	Ф 22	Ю 32
В 3	Л 13	Х 23	Я 33
Г 4	М 14	Ц 24	
Д 5	Н 15	Ч 25	
Е 6	О 16	Ш 26	
Ё 7	П 17	Щ 27	
Ж 8	Р 18	Ъ 28	
З 9	С 19	Ы 29	
И 10	Т 20	Ь 30	
 
Некоторые шифровки можно расшифровать не одним способом. Например, 12112 может означать «АБАК», может — «КАК», а может — «АБААБ». Даны четыре шифровки:
 
112233
135793
203014
412030

Только одна из них расшифровывается единственным способом. Найдите её и расшифруйте. То, что получилось, запишите в качестве ответа.
`,
    image: "",
    answer: "ГАТЬ"
  },
  {
    condition: `Для какого числа тождественно ЛОЖНО высказывание:
НЕ(НЕ(X > 30) и НЕ(Х – нечетное))
`,
    image: "",
    answer: "30"
  },
  {
    condition: "",
    image: "images/1.jpg",
    answer: "15"
  },
  {
    condition: `У исполнителя Вычислитель две команды, которым присвоены номера:
1. умножь на b
2. прибавь 1
(b — неизвестное натуральное число)
Первая из них увеличивает число на экране в b раз, вторая увеличивает его на 1.
Известно, что программа 21212 переводит число 1 в число 56. Определите значение b.
`,
    image: "",
    answer: "5"
  },
  {
    condition: "",
    image: "images/2.jpg",
    answer: "13"
  },
  {
    condition: `Файл pig.pdf был выложен в Интернете по адресу http://mypigs.ru/pig.pdf. Потом его переместили в каталог work на сайте presentation.edu, доступ к которому осуществляется по протоколу ftp. Имя файла не изменилось.
Фрагменты нового и старого адресов файла закодированы цифрами от 1 до 9. Запишите последовательность этих цифр, кодирующую адрес файла в сети Интернет после перемещения.
1) http:/
2) pig
3) work
4) presentation
5) .edu
6) ftp:/
7) /
8).pdf
9) mypigs
`,
    image: "",
    answer: "64573728"
  },
  {
    condition: `В языке запросов поискового сервера для обозначения логической операции «ИЛИ» используется символ «|», а для логической операции «И» — символ «&».
В таблице приведены запросы и количество найденных по ним страниц некоторого сегмента сети Интернет.
 



Запрос	Найдено страниц (в тысячах)
(Испания & Америка) | (Испания & Индия)	800
Испания & Америка	600
Испания & Индия & Америка	50
 
Какое количество страниц (в тыс.) будет найдено по запросу Испания & Индия?
Считается, что все запросы выполнялись практически одновременно, так что набор страниц, содержащих все искомые слова, не изменялся за время выполнения запросов.
`,
    image: "",
    answer: "250"
  },
  {
    condition: ``,
    image: "images/3.jpg",
    answer: "18"
  },
  {
    condition: ``,
    image: "images/4.jpg",
    answer: "2"
  },
  {
    condition: `<a href="files/11.zip" download>📎 Скачать файл задания</a>`,
    image: "images/5.jpg",
    answer: "Дубровский"
  },
  {
    condition: `<a href="files/12.zip" download>📎 Скачать файл задания</a>`,
    image: "images/6.jpg",
    answer: "5"
  },
  {
    condition: `<a href="files/task14.ods" download>📎 Скачать файл задания</a>
	покажите учителю и напишите после проверки сдано`,
    image: "images/7.jpg",
    answer: "сдано"
  },
  {
    condition: `покажите учителю и напишите после проверки сдано`,
    image: "images/8.jpg",
    answer: "сдано"
  }
  ,
  {
    condition: ``,
    image: "images/9.jpg",
    answer: "170"
  }
  ,
  {
    condition: ``,
    image: "images/10.jpg",
    answer: "104"
  }
  ,
  {
    condition: ``,
    image: "images/11.jpg",
    answer: "20"
  }
  ,
  {
    condition: ``,
    image: "images/12.jpg",
    answer: "900"
  }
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