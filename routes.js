const copy = {
  ru: {
    back: "← К счётчику",
    title: "Маршруты высадки",
    eyebrow: "ПЛАНИРУЙ ПЕРЕД МАТЧЕМ",
    introTitle: "Выбери свой маршрут",
    introText: "Выбери актуальную локацию и посмотри несколько вариантов перемещения между точками.",
    mapEyebrow: "СХЕМА ТЕКУЩЕГО СЕЗОНА",
    mapTitle: "Локации и маршруты",
    activeRoute: "Выбранный путь",
    mapDescription: "Авторская схема с 14 локациями текущего сезона и выбранным маршрутом",
    mapNote: "Схема использует текущие названия точек, но не копирует официальное изображение карты.",
    mapSource: "Источник названий и координат POI",
    routesEyebrow: "ВАРИАНТЫ",
    routesTitle: "Маршруты",
    routesAria: "Выбери маршрут",
    routeSummary: "Старт: {start} · Финиш: {finish}",
    tipsLink: "Советы новичку →",
    statsLink: "Статистика матчей →",
    counterLink: "Счётчик сундуков →",
    languageLabel: "Switch to English",
    locations: {
      bluebell: "Колокольчиковые кручи",
      burdies: "У Бёрди",
      pitchers: "Кувшинная котловина",
      biters: "Зубастая заводь",
      ripe: "Спелое спа",
      flaming: "Пылающие поля",
      slurp: "Нектарная станция",
      peely: "Банановая бухта",
      signal: "Снежная станция",
      wallside: "Пристенный пост",
      weeping: "Рыдающие ручьи",
      hungry: "Голодный город",
      rifted: "Разломные реликвии",
      ruins: "Руинный риф",
    },
    routes: {
      ripeHungry: {
        difficulty: "Средний",
        difficultyClass: "medium",
        detail: "Маршрут через западную часть схемы. Следи за безопасной зоной.",
        distance: "Западный маршрут",
      },
      flamingPitcher: {
        difficulty: "Длинный",
        difficultyClass: "risky",
        detail: "Длинный переход с юго-запада к центру. Планируй путь заранее.",
        distance: "Южный маршрут",
      },
      signalWallside: {
        difficulty: "Короткий",
        difficultyClass: "easy",
        detail: "Короткий переход на восток. Подходит для быстрой ротации.",
        distance: "Северо-восток",
      },
      bitersWeeping: {
        difficulty: "Средний",
        difficultyClass: "medium",
        detail: "Пересечение северо-западной части схемы; проверь зону перед выходом.",
        distance: "Запад → центр",
      },
    },
  },
  en: {
    back: "← Chest counter",
    title: "Drop routes",
    eyebrow: "PLAN BEFORE THE MATCH",
    introTitle: "Choose your route",
    introText: "Choose a current location and explore a few movement options between points.",
    mapEyebrow: "CURRENT-SEASON SCHEMATIC",
    mapTitle: "Locations and routes",
    activeRoute: "Selected route",
    mapDescription: "Original schematic with 14 current-season locations and the selected route",
    mapNote: "This schematic uses current location names but does not copy the official map image.",
    mapSource: "POI names and coordinates source",
    routesEyebrow: "OPTIONS",
    routesTitle: "Routes",
    routesAria: "Choose a route",
    routeSummary: "Start: {start} · Finish: {finish}",
    tipsLink: "Beginner tips →",
    statsLink: "Match stats →",
    counterLink: "Chest counter →",
    languageLabel: "Переключить на русский",
    locations: {
      bluebell: "Bluebell Bluffs",
      burdies: "Burdies",
      pitchers: "Pitcher's Pit",
      biters: "Biters Bay",
      ripe: "Ripe Retreat",
      flaming: "Flaming Fields",
      slurp: "Slurp Station",
      peely: "Peely's Point",
      signal: "Signal Summit",
      wallside: "Wallside Watch",
      weeping: "Weeping Waters",
      hungry: "Hungry Heights",
      rifted: "Rifted Relics",
      ruins: "Ruins Reef",
    },
    routes: {
      ripeHungry: {
        difficulty: "Medium",
        difficultyClass: "easy",
        detail: "Cross the west side of the schematic and watch the safe zone.",
        distance: "Western route",
      },
      flamingPitcher: {
        difficulty: "Long",
        difficultyClass: "medium",
        detail: "A longer move from the southwest toward the center. Plan ahead.",
        distance: "Southern route",
      },
      signalWallside: {
        difficulty: "Short",
        difficultyClass: "easy",
        detail: "A short move east, suitable for a quick rotation.",
        distance: "Northeast",
      },
      bitersWeeping: {
        difficulty: "Medium",
        difficultyClass: "risky",
        detail: "Cross the northwest side of the schematic; check the zone first.",
        distance: "West to center",
      },
    },
  },
};

const locations = {
  bluebell: { x: 274, y: 445 },
  burdies: { x: 684, y: 342 },
  pitchers: { x: 522, y: 358 },
  biters: { x: 105, y: 118 },
  ripe: { x: 269, y: 73 },
  flaming: { x: 60, y: 290 },
  slurp: { x: 640, y: 111 },
  peely: { x: 301, y: 189 },
  signal: { x: 446, y: 35 },
  wallside: { x: 740, y: 241 },
  weeping: { x: 486, y: 124 },
  hungry: { x: 274, y: 318 },
  rifted: { x: 549, y: 245 },
  ruins: { x: 79, y: 198 },
};

const routes = [
  { id: "ripeHungry", start: "ripe", finish: "hungry", path: "M269 73 C245 135 300 166 248 220 S320 275 274 318" },
  { id: "flamingPitcher", start: "flaming", finish: "pitchers", path: "M60 290 C170 258 214 330 300 318 C390 306 430 358 522 358" },
  { id: "signalWallside", start: "signal", finish: "wallside", path: "M446 35 C535 50 550 95 620 120 S680 210 740 241" },
  { id: "bitersWeeping", start: "biters", finish: "weeping", path: "M105 118 C200 80 265 150 350 126 S430 105 486 124" },
];

let language = localStorage.getItem("chectcounter-language") === "en" ? "en" : "ru";
let selectedRoute = routes[0].id;

function renderRoutes() {
  const text = copy[language];
  const options = document.querySelector("#route-options");
  options.innerHTML = routes.map((route) => {
    const routeText = text.routes[route.id];
    return `<button class="route-option" type="button" data-route="${route.id}" aria-pressed="false">
      <strong>${text.locations[route.start]} → ${text.locations[route.finish]}</strong>
      <span class="route-option-meta">
        <span class="route-difficulty ${routeText.difficultyClass}">${routeText.difficulty}</span>
        <span>${routeText.distance}</span>
      </span>
      <p>${routeText.detail}</p>
    </button>`;
  }).join("");
}

function render() {
  const text = copy[language];
  document.documentElement.lang = language;
  document.title = language === "ru"
    ? "Маршруты высадки — ChestCounter"
    : "Drop routes — ChestCounter";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = text[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    element.setAttribute("aria-label", text[key]);
  });
  document.querySelector(".route-header .back-link").textContent = text.back;
  document.querySelector("#language-button").textContent = language === "ru" ? "EN" : "RU";
  document.querySelector("#language-button").setAttribute("aria-label", text.languageLabel);
  document.querySelectorAll("[data-location]").forEach((element) => {
    element.textContent = text.locations[element.dataset.location];
  });
  renderRoutes();
  renderSelectedRoute();
  localStorage.setItem("chectcounter-language", language);
}

function renderSelectedRoute() {
  const route = routes.find((item) => item.id === selectedRoute);
  const text = copy[language];
  const routeText = text.routes[route.id];
  const start = locations[route.start];
  const finish = locations[route.finish];

  document.querySelector("#route-path").setAttribute("d", route.path);
  document.querySelector("#route-origin").setAttribute("cx", String(start.x));
  document.querySelector("#route-origin").setAttribute("cy", String(start.y));
  document.querySelector("#route-destination").setAttribute("cx", String(finish.x));
  document.querySelector("#route-destination").setAttribute("cy", String(finish.y));
  document.querySelectorAll(".poi").forEach((point) => {
    point.classList.toggle("route-start", point.dataset.poi === route.start);
    point.classList.toggle("route-finish", point.dataset.poi === route.finish);
  });
  document.querySelectorAll("[data-route]").forEach((button) => {
    const selected = button.dataset.route === selectedRoute;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  document.querySelector("#route-summary").textContent = text.routeSummary
    .replace("{start}", text.locations[route.start])
    .replace("{finish}", text.locations[route.finish]);
  document.querySelector("#route-map").setAttribute("aria-label", text.mapDescription);
  document.querySelector(".map-legend span").textContent = text.activeRoute;
}

document.querySelector("#route-options").addEventListener("click", (event) => {
  const button = event.target.closest("[data-route]");
  if (!button || button.dataset.route === selectedRoute) return;

  selectedRoute = button.dataset.route;
  renderSelectedRoute();
});

document.querySelector("#language-button").addEventListener("click", () => {
  language = language === "ru" ? "en" : "ru";
  render();
});

render();
