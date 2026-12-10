const translations = {
  ru: {
    backToCounter: "← К счётчику",
    statsAria: "Статистика матчей",
    pagesAria: "Другие страницы",
    averagesAria: "Средние показатели",
    recordsAria: "Личные рекорды за всё время",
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
    routesLink: "Маршруты высадки →",
    counterLink: "Счётчик сундуков →",
    languageLabel: "Switch to English",
    totalsNote: "Общие показатели складываются из ручных изменений и записей матчей.",
    periodLabel: "Период статистики",
    last7Days: "7 дней",
    last30Days: "30 дней",
    allTime: "Всё время",
    periodMatches: "Матчей за период",
    averageEliminations: "Среднее устранений",
    averagePlacement: "Среднее место",
    winRate: "Процент побед",
    topTenRate: "Процент топ-10",
    analyticsNote: "Средние значения считаются по сохранённым матчам за выбранный период.",
    recordsEyebrow: "ЛИЧНОЕ ДОСТИЖЕНИЕ",
    recordsTitle: "Рекорды за всё время",
    recordEliminations: "Больше всего устранений",
    recordPlacement: "Лучшее место",
    noRecord: "Запиши матч, чтобы установить рекорд.",
    recordTopTenStreak: "Матчей подряд в топ-10",
    noTopTenStreak: "Запиши матч в топ-10, чтобы установить серию.",
    recordEyebrow: "НОВЫЙ РЕЗУЛЬТАТ",
    recordTitle: "Записать матч",
    matchDate: "Дата",
    matchPlacement: "Место",
    matchEliminations: "Устранения",
    saveMatch: "Сохранить матч",
    matchSaved: "Результат матча сохранён",
    progressEyebrow: "ПРОГРЕСС",
    progressTitle: "Устранения по матчам",
    chartCaption: "До 10 матчей за период",
    chartEmpty: "Запиши первый матч, чтобы увидеть график.",
    chartPeriodEmpty: "За этот период матчей нет.",
    chartLabel: "График устранений по последним матчам",
    historyEyebrow: "ЖУРНАЛ",
    historyTitle: "История матчей",
    historyEmpty: "Пока нет записей. Сохрани результат первого матча.",
    historyPeriodEmpty: "За этот период матчей нет.",
    exportHistory: "Экспорт CSV",
    matchWin: "Победа",
    matchTopTen: "Топ-10",
    matchPlayed: "Место",
    matchElimCount: "Устранений",
    removeMatch: "Удалить матч",
    chartDate: "Дата",
  },
  en: {
    backToCounter: "← Back to counter",
    statsAria: "Match statistics",
    pagesAria: "Other pages",
    averagesAria: "Average stats",
    recordsAria: "All-time personal records",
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
    routesLink: "Drop routes →",
    counterLink: "Chest counter →",
    languageLabel: "Переключить на русский",
    totalsNote: "Totals combine manual adjustments and saved match records.",
    periodLabel: "Stats period",
    last7Days: "7 days",
    last30Days: "30 days",
    allTime: "All time",
    periodMatches: "Matches in period",
    averageEliminations: "Avg. eliminations",
    averagePlacement: "Avg. placement",
    winRate: "Win rate",
    topTenRate: "Top 10 rate",
    analyticsNote: "Averages are based on saved matches within the selected period.",
    recordsEyebrow: "PERSONAL BEST",
    recordsTitle: "All-time records",
    recordEliminations: "Most eliminations",
    recordPlacement: "Best placement",
    noRecord: "Log a match to set a record.",
    recordTopTenStreak: "Consecutive top 10 finishes",
    noTopTenStreak: "Log a top 10 finish to set a streak.",
    recordEyebrow: "NEW RESULT",
    recordTitle: "Log a match",
    matchDate: "Date",
    matchPlacement: "Placement",
    matchEliminations: "Eliminations",
    saveMatch: "Save match",
    matchSaved: "Match result saved",
    progressEyebrow: "PROGRESS",
    progressTitle: "Eliminations by match",
    chartCaption: "Up to 10 matches in period",
    chartEmpty: "Log your first match to see the chart.",
    chartPeriodEmpty: "No matches in this period.",
    chartLabel: "Eliminations in recent matches",
    historyEyebrow: "LOG",
    historyTitle: "Match history",
    historyEmpty: "No matches yet. Save your first match result.",
    historyPeriodEmpty: "No matches in this period.",
    exportHistory: "Export CSV",
    matchWin: "Victory",
    matchTopTen: "Top 10",
    matchPlayed: "Place",
    matchElimCount: "Eliminations",
    removeMatch: "Delete match",
    chartDate: "Date",
  },
};

const statKeys = {
  wins: "chestcounter-match-wins",
  topTen: "chestcounter-match-top-ten",
  eliminations: "chestcounter-match-eliminations",
};
const historyKey = "chestcounter-match-history";
const baselineKey = "chestcounter-match-baseline";
const periodKey = "chestcounter-match-period";

let language = localStorage.getItem("chectcounter-language") === "en" ? "en" : "ru";
let selectedPeriod = ["7", "30", "all"].includes(localStorage.getItem(periodKey))
  ? localStorage.getItem(periodKey)
  : "all";
let matchHistory = loadMatchHistory();
let manualBase = loadManualBase();
let matchValues = calculateMatchValues();
let formStatusKey = "";

function isValidMatch(match) {
  return (
    match &&
    typeof match.id === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(match.date) &&
    Number.isSafeInteger(match.placement) &&
    match.placement > 0 &&
    Number.isSafeInteger(match.eliminations) &&
    match.eliminations >= 0 &&
    Number.isSafeInteger(match.createdAt)
  );
}

function loadMatchHistory() {
  const stored = JSON.parse(localStorage.getItem(historyKey) || "[]");
  if (!Array.isArray(stored) || !stored.every(isValidMatch)) {
    throw new Error("Saved match history is invalid.");
  }
  return stored;
}

function readStoredStat(key) {
  const value = Number.parseInt(localStorage.getItem(key) || "0", 10);
  return Number.isSafeInteger(value) && value >= 0 ? value : 0;
}

function loadManualBase() {
  const stored = localStorage.getItem(baselineKey);
  if (stored) {
    const parsed = JSON.parse(stored);
    if (
      !parsed ||
      !["wins", "topTen", "eliminations"].every(
        (key) => Number.isSafeInteger(parsed[key]) && parsed[key] >= 0,
      )
    ) {
      throw new Error("Saved match statistics baseline is invalid.");
    }
    return parsed;
  }

  const initial = {
    wins: readStoredStat(statKeys.wins),
    topTen: readStoredStat(statKeys.topTen),
    eliminations: readStoredStat(statKeys.eliminations),
  };
  localStorage.setItem(baselineKey, JSON.stringify(initial));
  return initial;
}

function saveHistory() {
  localStorage.setItem(historyKey, JSON.stringify(matchHistory));
}

function exportMatchHistory() {
  const text = translations[language];
  const matches = [...matchHistory].sort(
    (a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt,
  );
  const rows = [
    [text.matchDate, text.matchPlacement, text.matchEliminations],
    ...matches.map((match) => [match.date, match.placement, match.eliminations]),
  ];
  const csv = `\uFEFF${rows
    .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","))
    .join("\r\n")}`;
  const file = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = `chestcounter-matches-${getLocalDateString()}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function saveManualBase() {
  localStorage.setItem(baselineKey, JSON.stringify(manualBase));
}

function calculateMatchValues() {
  const values = { ...manualBase };
  for (const match of matchHistory) {
    if (match.placement === 1) values.wins += 1;
    if (match.placement <= 10) values.topTen += 1;
    values.eliminations += match.eliminations;
  }
  return values;
}

function getPeriodMatches() {
  if (selectedPeriod === "all") return [...matchHistory];

  const days = Number(selectedPeriod);
  const firstDay = new Date();
  firstDay.setHours(0, 0, 0, 0);
  firstDay.setDate(firstDay.getDate() - days + 1);
  const startDate = getLocalDateString(firstDay);
  const endDate = getLocalDateString();
  return matchHistory.filter((match) => match.date >= startDate && match.date <= endDate);
}

function formatAverage(value) {
  return value.toLocaleString(language === "ru" ? "ru-RU" : "en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

function renderPersonalRecords() {
  const eliminationsValue = document.querySelector("#record-eliminations");
  const eliminationsDate = document.querySelector("#record-eliminations-date");
  const placementValue = document.querySelector("#record-placement");
  const placementDate = document.querySelector("#record-placement-date");
  const streakValue = document.querySelector("#record-top-ten-streak");
  const streakDate = document.querySelector("#record-top-ten-streak-date");

  if (matchHistory.length === 0) {
    eliminationsValue.textContent = "—";
    placementValue.textContent = "—";
    streakValue.textContent = "—";
    eliminationsDate.textContent = translations[language].noRecord;
    placementDate.textContent = translations[language].noRecord;
    streakDate.textContent = translations[language].noRecord;
    eliminationsDate.removeAttribute("datetime");
    placementDate.removeAttribute("datetime");
    streakDate.removeAttribute("datetime");
    return;
  }

  const bestEliminations = matchHistory.reduce((best, match) =>
    match.eliminations > best.eliminations ? match : best,
  );
  const bestPlacement = matchHistory.reduce((best, match) =>
    match.placement < best.placement ? match : best,
  );
  const bestTopTenStreak = getBestTopTenStreak(matchHistory);
  eliminationsValue.textContent = String(bestEliminations.eliminations);
  placementValue.textContent = `#${bestPlacement.placement}`;
  eliminationsDate.textContent = formatDate(bestEliminations.date);
  placementDate.textContent = formatDate(bestPlacement.date);
  eliminationsDate.setAttribute("datetime", bestEliminations.date);
  placementDate.setAttribute("datetime", bestPlacement.date);
  streakValue.textContent = String(bestTopTenStreak.length);
  streakDate.textContent = bestTopTenStreak.length
    ? formatDate(bestTopTenStreak.endDate)
    : translations[language].noTopTenStreak;
  if (bestTopTenStreak.endDate) {
    streakDate.setAttribute("datetime", bestTopTenStreak.endDate);
  } else {
    streakDate.removeAttribute("datetime");
  }
}

function getBestTopTenStreak(matches) {
  const orderedMatches = [...matches].sort(
    (a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt,
  );
  let currentLength = 0;
  let bestStreak = { length: 0, endDate: null };

  for (const match of orderedMatches) {
    if (match.placement <= 10) {
      currentLength += 1;
      if (currentLength > bestStreak.length) {
        bestStreak = { length: currentLength, endDate: match.date };
      }
    } else {
      currentLength = 0;
    }
  }

  return bestStreak;
}

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(value, includeYear = true) {
  return new Date(`${value}T00:00:00`).toLocaleDateString(
    language === "ru" ? "ru-RU" : "en-US",
    includeYear
      ? { day: "numeric", month: "short", year: "numeric" }
      : { day: "numeric", month: "short" },
  );
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character]);
}

function renderChart(periodMatches) {
  const chart = document.querySelector("#stats-chart");
  const recentMatches = [...periodMatches]
    .sort((a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt)
    .slice(-10);

  if (recentMatches.length === 0) {
    const emptyMessage = selectedPeriod === "all"
      ? translations[language].chartEmpty
      : translations[language].chartPeriodEmpty;
    chart.innerHTML = `<p class="empty-state">${escapeHtml(emptyMessage)}</p>`;
    chart.setAttribute("aria-label", translations[language].chartLabel);
    return;
  }

  const width = 720;
  const height = 230;
  const left = 44;
  const right = 18;
  const top = 18;
  const bottom = 48;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const maxEliminations = Math.max(1, ...recentMatches.map((match) => match.eliminations));
  const points = recentMatches.map((match, index) => {
    const x = recentMatches.length === 1
      ? left + plotWidth / 2
      : left + (index / (recentMatches.length - 1)) * plotWidth;
    const y = top + plotHeight - (match.eliminations / maxEliminations) * plotHeight;
    return { x, y, match };
  });
  const path = points.map((point) => `${point.x},${point.y}`).join(" ");
  const gridLines = [0, 0.5, 1].map((ratio) => {
    const y = top + plotHeight * ratio;
    const value = Math.round(maxEliminations * (1 - ratio));
    return `<line class="chart-grid-line" x1="${left}" y1="${y}" x2="${width - right}" y2="${y}"></line>
      <text class="chart-axis-label" x="${left - 10}" y="${y + 4}" text-anchor="end">${value}</text>`;
  }).join("");
  const dots = points.map(({ x, y, match }) =>
    `<circle class="chart-dot" cx="${x}" cy="${y}" r="5">
      <title>${escapeHtml(formatDate(match.date))}: ${match.eliminations}</title>
    </circle>
    <text class="chart-value-label" x="${x}" y="${y - 10}" text-anchor="middle">${match.eliminations}</text>`
  ).join("");
  const dates = points.map(({ x, match }) =>
    `    <text class="chart-date-label" x="${x}" y="${height - 16}" text-anchor="middle">${escapeHtml(formatDate(match.date, false))}</text>`
  ).join("");

  chart.setAttribute("aria-label", translations[language].chartLabel);
  chart.innerHTML = `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="presentation" aria-hidden="true">
      ${gridLines}
      ${points.length > 1 ? `<polyline class="chart-line" points="${path}"></polyline>` : ""}
      ${dots}
      ${dates}
    </svg>
  `;
}

function renderHistory(periodMatches) {
  const list = document.querySelector("#match-history");
  const matches = [...periodMatches].sort(
    (a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt,
  );
  const text = translations[language];
  document.querySelector("#match-count").textContent = String(matches.length);
  document.querySelector("#export-history").disabled = matchHistory.length === 0;

  if (matches.length === 0) {
    const emptyMessage = selectedPeriod === "all"
      ? text.historyEmpty
      : text.historyPeriodEmpty;
    list.innerHTML = `<p class="empty-state">${escapeHtml(emptyMessage)}</p>`;
    return;
  }

  list.innerHTML = matches.map((match) => {
    const result = match.placement === 1
      ? text.matchWin
      : match.placement <= 10
        ? text.matchTopTen
        : `${text.matchPlayed} #${match.placement}`;
    return `<article class="history-row">
      <div class="history-date">${escapeHtml(formatDate(match.date))}</div>
      <div class="history-result">
        <strong>${escapeHtml(result)}</strong>
        <span>${text.matchPlayed} #${match.placement}</span>
      </div>
      <div class="history-eliminations">
        <strong>${match.eliminations}</strong>
        <span>${escapeHtml(text.matchElimCount)}</span>
      </div>
      <button class="delete-match" type="button" data-remove-match="${escapeHtml(match.id)}" aria-label="${escapeHtml(text.removeMatch)}: ${escapeHtml(formatDate(match.date))}" title="${escapeHtml(text.removeMatch)}">×</button>
    </article>`;
  }).join("");
}

function render() {
  const text = translations[language];
  matchValues = calculateMatchValues();
  const periodMatches = getPeriodMatches();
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

  document.querySelector("#form-status").textContent =
    formStatusKey ? text[formStatusKey] : "";
  document.querySelectorAll("[data-period]").forEach((button) => {
    const selected = button.dataset.period === selectedPeriod;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelector("#language-button").textContent = language === "ru" ? "EN" : "RU";
  document.querySelector("#language-button").setAttribute("aria-label", text.languageLabel);
  document.querySelector("#match-wins").textContent = String(matchValues.wins);
  document.querySelector("#match-top-ten").textContent = String(matchValues.topTen);
  document.querySelector("#match-eliminations").textContent = String(matchValues.eliminations);
  document.querySelectorAll("[data-stat]").forEach((button) => {
    button.disabled =
      button.dataset.change === "-1"
        ? manualBase[button.dataset.stat] === 0
        : matchValues[button.dataset.stat] === Number.MAX_SAFE_INTEGER;
  });
  document.querySelector("#period-match-count").textContent =
    String(periodMatches.length);
  const periodWins = periodMatches.filter((match) => match.placement === 1).length;
  const periodTopTens = periodMatches.filter((match) => match.placement <= 10).length;
  document.querySelector("#average-eliminations").textContent =
    periodMatches.length
      ? formatAverage(
          periodMatches.reduce((sum, match) => sum + match.eliminations, 0) /
            periodMatches.length,
        )
      : "—";
  document.querySelector("#average-placement").textContent =
    periodMatches.length
      ? formatAverage(
          periodMatches.reduce((sum, match) => sum + match.placement, 0) /
            periodMatches.length,
        )
      : "—";
  document.querySelector("#win-rate").textContent =
    periodMatches.length
        ? `${formatAverage((periodWins / periodMatches.length) * 100)}%`
        : "—";
  document.querySelector("#top-ten-rate").textContent =
    periodMatches.length
        ? `${formatAverage((periodTopTens / periodMatches.length) * 100)}%`
        : "—";
  renderPersonalRecords();
  renderChart(periodMatches);
  renderHistory(periodMatches);
  for (const [stat, key] of Object.entries(statKeys)) {
    localStorage.setItem(key, String(matchValues[stat]));
  }
}

document.querySelector("#period-filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-period]");
  if (!button || button.dataset.period === selectedPeriod) return;

  selectedPeriod = button.dataset.period;
  localStorage.setItem(periodKey, selectedPeriod);
  render();
});

document.querySelectorAll("[data-stat]").forEach((button) => {
  button.addEventListener("click", () => {
    const stat = button.dataset.stat;
    const next = manualBase[stat] + Number(button.dataset.change);
    if (!Number.isSafeInteger(next) || next < 0) return;

    manualBase[stat] = next;
    saveManualBase();
    render();
  });
});

document.querySelector("#match-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const date = document.querySelector("#match-date").value;
  const placement = Number(document.querySelector("#match-placement").value);
  const eliminations = Number(document.querySelector("#match-eliminations-input").value);
  if (
    !Number.isSafeInteger(placement) ||
    placement < 1 ||
    !Number.isSafeInteger(eliminations) ||
    eliminations < 0 ||
    date > getLocalDateString()
  ) {
    form.reportValidity();
    return;
  }

  matchHistory.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    date,
    placement,
    eliminations,
    createdAt: Date.now(),
  });
  saveHistory();
  form.reset();
  document.querySelector("#match-date").value = getLocalDateString();
  formStatusKey = "matchSaved";
  render();
});

document.querySelector("#match-history").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-match]");
  if (!button) return;

  matchHistory = matchHistory.filter((match) => match.id !== button.dataset.removeMatch);
  saveHistory();
  render();
});

document.querySelector("#export-history").addEventListener("click", exportMatchHistory);

document.querySelector("#language-button").addEventListener("click", () => {
  language = language === "ru" ? "en" : "ru";
  localStorage.setItem("chectcounter-language", language);
  render();
});

document.querySelector("#match-date").max = getLocalDateString();
document.querySelector("#match-date").value = getLocalDateString();
render();
