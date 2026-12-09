const data = {
  ru: {
    categories: ["Все", "Посадка", "Лут", "Сражения", "Стройка", "Зона"],
    back: "← Счётчик",
    another: "Другой совет",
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
  },
  en: {
    categories: ["All", "Landing", "Loot", "Combat", "Building", "Zone"],
    back: "← Counter",
    another: "Another tip",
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
  },
};

let language = localStorage.getItem("chectcounter-language") === "en" ? "en" : "ru";
let activeCategory = data[language].categories[0];
let featuredIndex = 0;
let completed = new Set(JSON.parse(localStorage.getItem("fortnite-plan-completed") || "[]"));

const filters = document.querySelector("#filters");
const tipsGrid = document.querySelector("#tips-grid");
const planList = document.querySelector("#plan-list");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
  })[character]);
}

function renderFilters() {
  filters.innerHTML = data[language].categories.map((category) =>
    `<button class="filter ${category === activeCategory ? "active" : ""}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`
  ).join("");
  filters.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderFilters();
      renderTips();
    });
  });
}

function renderTips() {
  const all = data[language].categories[0];
  const tips = data[language].tips.filter((tip) => activeCategory === all || tip[0] === activeCategory);
  tipsGrid.innerHTML = tips.map((tip) =>
    `<article class="tip-card">
      <span class="tip-icon">${escapeHtml(tip[3])}</span>
      <h3>${escapeHtml(tip[1])}</h3>
      <p>${escapeHtml(tip[2])}</p>
    </article>`
  ).join("");
}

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
  document.title = language === "ru" ? "Советы для новичков — Fortnite" : "Beginner tips — Fortnite";
  activeCategory = page.categories[0];
  featuredIndex = 0;
  renderFeatured();
  renderFilters();
  renderTips();
  renderPlan();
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
