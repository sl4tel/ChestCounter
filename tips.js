const data = {
  ru: {
    categories: ["Все", "Посадка", "Лут", "Сражения", "Стройка", "Зона", "Избранное"],
    back: "← Счётчик",
    another: "Другой совет",
    saveTip: "Сохранить совет",
    removeTip: "Убрать из избранного",
    emptyFavorites: "Пока нет избранных советов. Нажми на звёздочку в карточке совета, чтобы сохранить его.",
    tips: [
      ["Посадка", "Посмотри маршрут автобуса", "Выбирай место вдали от популярных точек и не приземляйся с толпой.", "◒"],
      ["Посадка", "Планируй несколько точек", "Во время полёта отмечай запасной домик или укрытие на случай долгого боя.", "↟"],
      ["Лут", "Собирай щиты", "Щиты дают больше времени на ошибку и должны идти в инвентарь раньше лишнего оружия.", "◇"],
      ["Лут", "Не бери всё подряд", "Оставляй место для щитов, патронов и лечебных предметов.", "≋"],
      ["Сражения", "Не спорь с противником за дистанцию", "Если враг сидит за укреплением и видит тебя первым, изменяй позицию.", "⌁"],
      ["Сражения", "Стреляй короткими очередями", "Точные выстрелы важнее длинной очереди из оружия среднего типа.", "◎"],
      ["Стройка", "Ставь стену первой", "В перестрелке сначала закрывайся стеной, затем восстанавливай щит или перезаряжайся.", "▦"],
      ["Стройка", "Строй мало, но быстро", "Для начала хватит стены, рампы и крыши: огромные башни опасны и требуют много ресурсов.", "△"],
      ["Зона", "Смотри на таймер шторма", "Двигайся к безопасной зоне заранее и выбирай дорогу через укрытия.", "◫"],
      ["Зона", "Запоминай рельеф", "Холмы, машины и здания у края зоны помогут добраться до следующей точки.", "⎈"],
    ],
    plan: [
      ["Освоить посадку", "Сыграй 3 матча вдали от центра карты."],
      ["Собрать стартовый лут", "Возьми щиты, дробовик и дальнее оружие."],
      ["Потренировать прицел", "Сделай 30 точных выстрелов по мишеням."],
      ["Научиться строить стену", "Поставь стену в движении и в перестрелке."],
      ["Контролировать дистанцию", "Избегай открытой местности в новом матче."],
      ["Следить за зоной", "Планируй каждый переход к следующей зоне."],
      ["Сыграть на выживание", "Добивайся места в финале вместо лишних боёв."],
    ],
    quiz: {
      kicker: "ПРОВЕРЬ СЕБЯ",
      title: "Мини-викторина",
      description: "Пять ситуаций, которые помогут подготовиться к матчу.",
      difficultyLabel: "Сложность",
      levels: [
        { id: "easy", label: "Лёгкая", questions: [
          {
            question: "Куда лучше приземлиться в начале матча?",
            options: ["В самую популярную точку", "В спокойное место рядом с укрытиями", "Следовать за всей толпой"],
            answer: 1,
            explanation: "В спокойном месте будет время собрать лут и подготовиться к бою.",
          },
          {
            question: "Что стоит подобрать в первую очередь?",
            options: ["Щиты и оружие", "Только боеприпасы", "Любые предметы подряд"],
            answer: 0,
            explanation: "Щиты и подходящее оружие дают хороший запас для первых сражений.",
          },
          {
            question: "Противник заметил тебя первым, а рядом есть укрытие. Что делать?",
            options: ["Бежать по открытому полю", "Спрятаться и сменить позицию", "Остановиться и перезарядить оружие"],
            answer: 1,
            explanation: "Укрытие помогает пережить первые выстрелы и выбрать безопасный момент для ответа.",
          },
          {
            question: "Когда начинать движение к безопасной зоне?",
            options: ["Заранее, до закрытия шторма", "Когда таймер уже закончился", "Не двигаться, пока не появится противник"],
            answer: 0,
            explanation: "Ранний переход оставляет время обойти опасные места и найти укрытие.",
          },
          {
            question: "Что лучше построить во время перестрелки?",
            options: ["Большую башню", "Стену для защиты", "Ничего — стоять на месте"],
            answer: 1,
            explanation: "Простая стена быстро закрывает от выстрелов и даёт секунду на решение.",
          },
        ] },
        { id: "medium", label: "Средняя", questions: [
          {
            question: "У тебя мало щита, а противник стреляет с возвышенности. Как лучше поступить?",
            options: ["Построить защиту и сменить позицию", "Подняться к нему по открытой рампе", "Остаться на месте и стрелять без укрытия"],
            answer: 0,
            explanation: "Сначала закройся, затем используй укрытие, чтобы изменить угол атаки.",
          },
          {
            question: "Рюкзак почти заполнен. Что лучше оставить?",
            options: ["Щиты и лечение", "Только редкие предметы", "Запас одинакового оружия"],
            answer: 0,
            explanation: "Лечение и щиты помогают восстановиться, а дублирующееся оружие занимает полезное место.",
          },
          {
            question: "До закрытия зоны осталось немного времени, а впереди открытое поле. Что делать?",
            options: ["Идти по краю через укрытия", "Бежать прямо через центр поля", "Ждать у шторма до последней секунды"],
            answer: 0,
            explanation: "Путь через укрытия снижает риск попасть под огонь во время перехода.",
          },
          {
            question: "Противник прячется за стеной, и ты не знаешь его запас здоровья. Как действовать?",
            options: ["Не атаковать вслепую, занять безопасную позицию", "Бежать вплотную без защиты", "Тратить все ресурсы на одну атаку"],
            answer: 0,
            explanation: "Без информации лучше сохранить укрытие и выбрать момент, а не отдавать преимущество.",
          },
          {
            question: "Когда полезно сменить оружие?",
            options: ["Когда дистанция боя не подходит твоему оружию", "Только после окончания матча", "Каждый раз после одного выстрела"],
            answer: 0,
            explanation: "Подбирай оружие под дистанцию: это повысит точность и не заставит навязывать неудобный бой.",
          },
        ] },
        { id: "hard", label: "Сложная", questions: [
          {
            question: "Ты близко к финальной зоне, но слышишь бой впереди. Как сохранить преимущество?",
            options: ["Обойти бой и занять укрытие в зоне", "Ворваться между противниками", "Стрелять по всем с открытой позиции"],
            answer: 0,
            explanation: "Необязательный бой раскрывает твою позицию. В финале важны укрытие и контроль зоны.",
          },
          {
            question: "Противник занял высокую позицию, а ресурсов мало. Что разумнее?",
            options: ["Отойти под прикрытие и переждать удобный момент", "Строить высокую башню до исчерпания ресурсов", "Подниматься по одной открытой рампе"],
            answer: 0,
            explanation: "Сохрани ресурсы и ищи безопасный угол. Высота полезна только если её можно взять без лишнего риска.",
          },
          {
            question: "Ты нанёс урон врагу, но сам потерял щит. Что оценить перед продолжением?",
            options: ["Укрытие, здоровье и возможный путь отхода", "Только редкость его оружия", "Сколько устранений у тебя уже есть"],
            answer: 0,
            explanation: "Перед повторной атакой оцени своё состояние и возможность отступить, иначе преимущество быстро исчезнет.",
          },
          {
            question: "Шторм закрывается, а короткий путь проходит через открытое место. Как выбрать маршрут?",
            options: ["Сравнить время и укрытия на обходном пути", "Всегда идти по прямой независимо от угроз", "Остаться вне зоны и продолжить бой"],
            answer: 0,
            explanation: "Маршрут выбирай по таймеру и доступным укрытиям, а не только по расстоянию.",
          },
          {
            question: "В финале осталось несколько соперников, и твоя позиция защищена. Что делать?",
            options: ["Сохранять укрытие и не раскрывать себя без причины", "Сразу выбежать на открытое место", "Строить высокую башню без оценки зоны"],
            answer: 0,
            explanation: "В финале терпение и безопасная позиция часто ценнее лишней перестрелки.",
          },
        ] },
      ],
      next: "Следующий вопрос",
      finish: "Узнать результат",
      restart: "Пройти ещё раз",
      correct: "Верно!",
      incorrect: "Не совсем.",
      result: "Твой результат",
    },
  },
  en: {
    categories: ["All", "Landing", "Loot", "Combat", "Building", "Zone", "Saved"],
    back: "← Counter",
    another: "Another tip",
    saveTip: "Save tip",
    removeTip: "Remove from saved",
    emptyFavorites: "No saved tips yet. Select the star on a tip card to save it.",
    tips: [
      ["Landing", "Check the battle bus route", "Choose a spot away from popular locations and avoid dropping with a crowd.", "◒"],
      ["Landing", "Plan backup landing points", "Mark an alternative house or cover spot in case the first route takes too long.", "↟"],
      ["Loot", "Collect shields first", "Shields give you more time to recover from mistakes.", "◇"],
      ["Loot", "Do not pick up everything", "Keep inventory space for shields, ammo, and healing items.", "≋"],
      ["Combat", "Do not fight at the wrong range", "If an enemy is protected and sees you first, change position.", "⌁"],
      ["Combat", "Fire in controlled bursts", "Accurate shots matter more than a long spray.", "◎"],
      ["Building", "Place a wall first", "In a fight, protect yourself before healing or reloading.", "▦"],
      ["Building", "Build small and fast", "Start with a wall, ramp, and roof instead of huge towers.", "△"],
      ["Zone", "Watch the storm timer", "Move toward the safe zone early and use cover along the route.", "◫"],
      ["Zone", "Remember terrain", "Hills, vehicles, and buildings near the zone edge can help you reach the next spot.", "⎈"],
    ],
    plan: [
      ["Master landing", "Play 3 matches away from the center of the map."],
      ["Collect starter loot", "Get shields, a shotgun, and a medium-range weapon."],
      ["Practice aim", "Make 30 accurate shots at training targets."],
      ["Learn to place walls", "Build a wall while moving and in combat."],
      ["Control distance", "Avoid open ground in the next match."],
      ["Watch the zone", "Plan every rotation toward the next safe zone."],
      ["Play for survival", "Reach the endgame instead of chasing extra fights."],
    ],
    quiz: {
      kicker: "TEST YOURSELF",
      title: "Quick quiz",
      description: "Five situations to help you prepare for a match.",
      difficultyLabel: "Difficulty",
      levels: [
        { id: "easy", label: "Easy", questions: [
          {
            question: "Where is a good place to land at the start?",
            options: ["The most popular spot", "A quiet place near cover", "Follow the biggest crowd"],
            answer: 1,
            explanation: "A quieter spot gives you time to loot and prepare before a fight.",
          },
          {
            question: "What should you pick up first?",
            options: ["Shields and a weapon", "Only ammunition", "Anything you see"],
            answer: 0,
            explanation: "Shields and a useful weapon give you a solid start for early fights.",
          },
          {
            question: "An enemy spotted you first and cover is nearby. What should you do?",
            options: ["Run across open ground", "Take cover and reposition", "Stop and reload"],
            answer: 1,
            explanation: "Cover helps you survive the first shots and choose a safer moment to respond.",
          },
          {
            question: "When should you move toward the safe zone?",
            options: ["Early, before the storm closes", "After the timer runs out", "Stay still until an enemy appears"],
            answer: 0,
            explanation: "Moving early gives you time to avoid danger and find cover.",
          },
          {
            question: "What is a useful first build during a firefight?",
            options: ["A huge tower", "A wall for cover", "Nothing — stand still"],
            answer: 1,
            explanation: "A simple wall blocks shots quickly and gives you a moment to decide what to do.",
          },
        ] },
        { id: "medium", label: "Medium", questions: [
          {
            question: "Your shield is low and an enemy is firing from high ground. What is a good response?",
            options: ["Build cover and reposition", "Rush up an exposed ramp", "Stand still and return fire"],
            answer: 0,
            explanation: "Get covered first, then use that cover to change your angle safely.",
          },
          {
            question: "Your inventory is almost full. What is worth keeping?",
            options: ["Shields and healing items", "Only rare items", "Extra copies of the same weapon"],
            answer: 0,
            explanation: "Healing and shields help you recover, while duplicate weapons use valuable space.",
          },
          {
            question: "The zone closes soon and the direct route crosses an open field. What should you do?",
            options: ["Rotate along cover", "Sprint straight across the field", "Wait by the storm until the last moment"],
            answer: 0,
            explanation: "A route with cover lowers your exposure while rotating.",
          },
          {
            question: "An enemy is behind a wall and you do not know their health. What is a smart move?",
            options: ["Avoid rushing blindly and take a safe position", "Charge in without cover", "Spend all your resources on one attack"],
            answer: 0,
            explanation: "Without information, keep your cover and choose a good moment instead of giving up your advantage.",
          },
          {
            question: "When should you switch weapons?",
            options: ["When the fight is at the wrong range for your weapon", "Only after the match", "After every single shot"],
            answer: 0,
            explanation: "Match your weapon to the distance so you can aim effectively instead of forcing a bad fight.",
          },
        ] },
        { id: "hard", label: "Hard", questions: [
          {
            question: "You are near the final zone and hear a fight ahead. How do you keep your advantage?",
            options: ["Avoid the fight and take cover inside the zone", "Push between the opponents", "Fire at everyone from open ground"],
            answer: 0,
            explanation: "An unnecessary fight reveals your position. Cover and zone control matter in the endgame.",
          },
          {
            question: "An enemy has high ground and you have few materials. What is the sensible choice?",
            options: ["Fall back to cover and wait for a safer opening", "Build upward until you run out", "Climb a single exposed ramp"],
            answer: 0,
            explanation: "Save materials and look for a safe angle. High ground only helps if you can take it without unnecessary risk.",
          },
          {
            question: "You damaged an enemy but lost shield too. What should you assess before re-engaging?",
            options: ["Your cover, health, and escape route", "Only their weapon rarity", "Your elimination count"],
            answer: 0,
            explanation: "Check your condition and exit options before attacking again, or your advantage may disappear.",
          },
          {
            question: "The storm is closing and the shortest route is exposed. How should you choose?",
            options: ["Compare the timing and cover on alternate routes", "Always take the straight line", "Stay outside the zone and keep fighting"],
            answer: 0,
            explanation: "Choose based on both the timer and available cover, not distance alone.",
          },
          {
            question: "Several opponents remain and your position is protected. What should you do?",
            options: ["Keep cover and avoid revealing yourself without a reason", "Run into the open immediately", "Build a tall tower without checking the zone"],
            answer: 0,
            explanation: "In the endgame, patience and a safe position can be more valuable than another fight.",
          },
        ] },
      ],
      next: "Next question",
      finish: "See my score",
      restart: "Play again",
      correct: "Correct!",
      incorrect: "Not quite.",
      result: "Your score",
    },
  },
};

let language = localStorage.getItem("chectcounter-language") === "en" ? "en" : "ru";
let activeCategory = data[language].categories[0];
let featuredIndex = 0;
let completed = new Set(JSON.parse(localStorage.getItem("fortnite-plan-completed") || "[]"));
let favoriteTipIds = new Set(JSON.parse(localStorage.getItem("fortnite-favorite-tips") || "[]"));
let selectedDifficulty = ["easy", "medium", "hard"].includes(localStorage.getItem("fortnite-quiz-difficulty"))
  ? localStorage.getItem("fortnite-quiz-difficulty")
  : "easy";
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizSelectedAnswer = null;

const filters = document.querySelector("#filters");
const tipsGrid = document.querySelector("#tips-grid");
const planList = document.querySelector("#plan-list");
const quizDifficulties = document.querySelector("#quiz-difficulties");
const quizContent = document.querySelector("#quiz-content");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
  })[character]);
}

function renderFilters() {
  const categories = data[language].categories;
  const savedCategory = categories[categories.length - 1];
  filters.setAttribute("aria-label", language === "ru" ? "Категории советов" : "Tip categories");
  filters.innerHTML = categories.map((category) => {
    const label = category === savedCategory && favoriteTipIds.size
      ? `${category} (${favoriteTipIds.size})`
      : category;
    return `<button class="filter ${category === activeCategory ? "active" : ""}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(label)}</button>`;
  }).join("");
  filters.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderFilters();
      renderTips();
    });
  });
}

function renderTips() {
  const categories = data[language].categories;
  const allCategory = categories[0];
  const savedCategory = categories[categories.length - 1];
  const tips = data[language].tips
    .map((tip, index) => ({ tip, index }))
    .filter(({ tip, index }) => {
      if (activeCategory === allCategory) return true;
      if (activeCategory === savedCategory) return favoriteTipIds.has(index);
      return tip[0] === activeCategory;
    });

  tipsGrid.innerHTML = tips.length
    ? tips.map(({ tip, index }) => {
      const isFavorite = favoriteTipIds.has(index);
      const label = isFavorite ? data[language].removeTip : data[language].saveTip;
      return `<article class="tip-card">
        <div class="tip-card-heading">
          <span class="tip-icon">${escapeHtml(tip[3])}</span>
          <button class="tip-save ${isFavorite ? "saved" : ""}" type="button" data-tip-id="${index}" aria-label="${escapeHtml(label)}" aria-pressed="${isFavorite}" title="${escapeHtml(label)}">
            <span aria-hidden="true">${isFavorite ? "★" : "☆"}</span>
          </button>
        </div>
        <h3>${escapeHtml(tip[1])}</h3>
        <p>${escapeHtml(tip[2])}</p>
      </article>`;
    }).join("")
    : `<p class="empty-favorites">${escapeHtml(data[language].emptyFavorites)}</p>`;
}

tipsGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tip-id]");
  if (!button) return;

  const tipId = Number(button.dataset.tipId);
  if (favoriteTipIds.has(tipId)) favoriteTipIds.delete(tipId);
  else favoriteTipIds.add(tipId);
  localStorage.setItem("fortnite-favorite-tips", JSON.stringify([...favoriteTipIds]));
  renderFilters();
  renderTips();
});

function renderFeatured() {
  const tips = data[language].tips;
  featuredIndex = (featuredIndex + tips.length) % tips.length;
  const tip = tips[featuredIndex];
  document.querySelector("#featured-title").textContent = tip[1];
  document.querySelector("#featured-text").textContent = tip[2];
}

function renderPlan() {
  const plan = data[language].plan;
  planList.innerHTML = plan.map((item, index) =>
    `<label class="plan-item ${completed.has(index) ? "completed" : ""}">
      <input type="checkbox" data-index="${index}" ${completed.has(index) ? "checked" : ""} />
      <span class="check"></span>
      <span class="day">${String(index + 1).padStart(2, "0")}</span>
      <span class="plan-copy">
        <strong>${escapeHtml(item[0])}</strong>
        <span>${escapeHtml(item[1])}</span>
      </span>
    </label>`
  ).join("");
  planList.querySelectorAll("input").forEach((input) => {
    input.addEventListener("change", () => {
      const index = Number(input.dataset.index);
      input.checked ? completed.add(index) : completed.delete(index);
      localStorage.setItem("fortnite-plan-completed", JSON.stringify([...completed]));
      renderPlan();
    });
  });
  document.querySelector("#plan-progress").textContent = `${completed.size} / 7`;
}

function renderQuiz() {
  const quiz = data[language].quiz;
  const level = quiz.levels.find((item) => item.id === selectedDifficulty) || quiz.levels[0];
  const questions = level.questions;
  document.querySelector("#quiz-kicker").textContent = quiz.kicker;
  document.querySelector("#quiz-title").textContent = quiz.title;
  document.querySelector("#quiz-description").textContent = quiz.description;
  quizDifficulties.setAttribute("aria-label", quiz.difficultyLabel);
  quizDifficulties.innerHTML = `
    <span class="difficulty-label">${escapeHtml(quiz.difficultyLabel)}:</span>
    ${quiz.levels.map((item) => `<button class="difficulty-button ${item.id === selectedDifficulty ? "active" : ""}" type="button" data-difficulty="${item.id}" aria-pressed="${item.id === selectedDifficulty}">${escapeHtml(item.label)}</button>`).join("")}
  `;

  if (quizIndex >= questions.length) {
    document.querySelector("#quiz-progress").textContent = `${questions.length} / ${questions.length}`;
    quizContent.innerHTML = `
      <div class="quiz-result">
        <span class="quiz-result-score">${quizScore} / ${questions.length}</span>
        <div>
          <strong>${escapeHtml(quiz.result)}</strong>
          <p>${escapeHtml(quizScore === questions.length
            ? language === "ru" ? "Отлично! Ты готов к матчу." : "Excellent! You are ready for a match."
            : language === "ru" ? "Хорошая практика — повтори советы и попробуй снова." : "Good practice — review the tips and try again.")}</p>
        </div>
        <button class="quiz-next" type="button" data-quiz-action="restart">${escapeHtml(quiz.restart)}</button>
      </div>
    `;
    return;
  }

  const question = questions[quizIndex];
  document.querySelector("#quiz-progress").textContent = `${quizIndex + 1} / ${questions.length}`;
  const options = question.options.map((option, index) => {
    let stateClass = "";
    if (quizAnswered && index === question.answer) stateClass = " correct";
    else if (quizAnswered && index === quizSelectedAnswer) stateClass = " incorrect";
    return `<button class="quiz-option${stateClass}" type="button" data-answer="${index}" ${quizAnswered ? "disabled" : ""}>
      <span class="quiz-option-letter">${String.fromCharCode(65 + index)}</span>
      <span>${escapeHtml(option)}</span>
    </button>`;
  }).join("");

  quizContent.innerHTML = `
    <article class="quiz-question-card">
      <h3>${escapeHtml(question.question)}</h3>
      <div class="quiz-options">${options}</div>
      ${quizAnswered ? `<div class="quiz-feedback ${quizSelectedAnswer === question.answer ? "correct" : "incorrect"}">
        <strong>${escapeHtml(quizSelectedAnswer === question.answer ? quiz.correct : quiz.incorrect)}</strong>
        <span>${escapeHtml(question.explanation)}</span>
      </div>
      <button class="quiz-next" type="button" data-quiz-action="next">${escapeHtml(quizIndex === questions.length - 1 ? quiz.finish : quiz.next)}</button>` : ""}
    </article>
  `;
}

quizDifficulties.addEventListener("click", (event) => {
  const button = event.target.closest("[data-difficulty]");
  if (!button || button.dataset.difficulty === selectedDifficulty) return;

  selectedDifficulty = button.dataset.difficulty;
  localStorage.setItem("fortnite-quiz-difficulty", selectedDifficulty);
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  quizSelectedAnswer = null;
  renderQuiz();
});

quizContent.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.answer !== undefined && !quizAnswered) {
    const level = data[language].quiz.levels.find((item) => item.id === selectedDifficulty);
    const question = level.questions[quizIndex];
    quizSelectedAnswer = Number(button.dataset.answer);
    if (quizSelectedAnswer === question.answer) quizScore += 1;
    quizAnswered = true;
    renderQuiz();
  } else if (button.dataset.quizAction === "next") {
    quizIndex += 1;
    quizAnswered = false;
    quizSelectedAnswer = null;
    renderQuiz();
  } else if (button.dataset.quizAction === "restart") {
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    quizSelectedAnswer = null;
    renderQuiz();
  }
});

function renderLanguage() {
  const page = data[language];
  document.documentElement.lang = language;
  document.querySelector(".back-link").textContent = page.back;
  document.querySelector("#another-tip").textContent = page.another;
  document.querySelector("#language-button").textContent = language === "ru" ? "EN" : "RU";
  document.querySelector(".hero-label").textContent = language === "ru" ? "СОВЕТ ДНЯ" : "TIP OF THE DAY";
  document.querySelector(".week-heading p").textContent = language === "ru" ? "СЕМЬ ДНЕЙ" : "SEVEN DAYS";
  document.querySelector(".week-heading h2").textContent = language === "ru" ? "План первого уровня" : "First-level plan";
  document.querySelector(".tips-header h1").textContent = language === "ru" ? "Советы новичку" : "Beginner tips";
  document.querySelector(".routes-page-link").textContent =
    language === "ru" ? "Маршруты высадки →" : "Drop routes →";
  document.title = language === "ru" ? "Советы для новичков — Fortnite" : "Beginner tips — Fortnite";
  activeCategory = page.categories[0];
  featuredIndex = 0;
  renderFeatured();
  renderFilters();
  renderTips();
  renderPlan();
  renderQuiz();
  localStorage.setItem("chectcounter-language", language);
}

document.querySelector("#another-tip").addEventListener("click", () => {
  featuredIndex = (featuredIndex + 1) % data[language].tips.length;
  renderFeatured();
});

document.querySelector("#language-button").addEventListener("click", () => {
  language = language === "ru" ? "en" : "ru";
  renderLanguage();
});

renderLanguage();
