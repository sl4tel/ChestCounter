const translations = {
  ru: {
    backToCounter: "← К счётчику",
    pageTitle: "Статистика матчей",
    eyebrow: "ТВОЯ ИГРА В ЦИФРАХ",
    introTitle: "Отмечай каждый результат",
    introText: "Статистика сохраняется в этом браузере и доступна только тебе.",
    wins: "Победы",
    topTen: "Попадания в топ-10",
    eliminations: "Устранения",
    decreaseWins: "Уменьшить победы",
    increaseWins: "Добавить победу",
    decreaseTopTen: "Уменьшить попадания в топ-10",
    increaseTopTen: "Добавить попадание в топ-10",
    decreaseEliminations: "Уменьшить устранения",
    increaseEliminations: "Добавить устранение",
    tipsLink: "Советы новичку →",
    counterLink: "Счётчик сундуков →",
    languageLabel: "Switch to English",
  },
  en: {
    backToCounter: "← Back to counter",
    pageTitle: "Match stats",
    eyebrow: "YOUR GAME IN NUMBERS",
    introTitle: "Track every result",
    introText: "Your stats are saved in this browser and are only visible to you.",
    wins: "Wins",
    topTen: "Top 10 finishes",
    eliminations: "Eliminations",
    decreaseWins: "Decrease wins",
    increaseWins: "Add a win",
    decreaseTopTen: "Decrease top 10 finishes",
    increaseTopTen: "Add a top 10 finish",
    decreaseEliminations: "Decrease eliminations",
    increaseEliminations: "Add an elimination",
    tipsLink: "Beginner tips →",
    counterLink: "Chest counter →",
    languageLabel: "Переключить на русский",
  },
};

const stats = {
  wins: "chestcounter-match-wins",
  topTen: "chestcounter-match-top-ten",
  eliminations: "chestcounter-match-eliminations",
};

let language = localStorage.getItem("chectcounter-language") === "en" ? "en" : "ru";
let values = Object.fromEntries(
  Object.entries(stats).map(([name, key]) => {
    const stored = Number.parseInt(localStorage.getItem(key) || "0", 10);
    return [name, Number.isSafeInteger(stored) && stored >= 0 ? stored : 0];
  }),
);

function render() {
  const text = translations[language];
  document.documentElement.lang = language;
  document.title = language === "ru"
    ? "Статистика матчей — ChestCounter"
    : "Match stats — ChestCounter";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = text[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", text[element.dataset.i18nAria]);
  });

  document.querySelector("#language-button").textContent = language === "ru" ? "EN" : "RU";
  document.querySelector("#language-button").setAttribute("aria-label", text.languageLabel);
  document.querySelector("#match-wins").textContent = String(values.wins);
  document.querySelector("#match-top-ten").textContent = String(values.topTen);
  document.querySelector("#match-eliminations").textContent = String(values.eliminations);
}

document.querySelectorAll("[data-stat]").forEach((button) => {
  button.addEventListener("click", () => {
    const stat = button.dataset.stat;
    const next = values[stat] + Number(button.dataset.change);
    if (!Number.isSafeInteger(next) || next < 0) return;

    values[stat] = next;
    localStorage.setItem(stats[stat], String(next));
    render();
  });
});

document.querySelector("#language-button").addEventListener("click", () => {
  language = language === "ru" ? "en" : "ru";
  localStorage.setItem("chectcounter-language", language);
  render();
});

render();
