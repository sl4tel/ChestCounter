const translations = {
  ru: {
    eyebrow: "FORTNITE",
    tipsPage: "Советы новичку",
    title: "Счётчик сундуков",
    counterLabel: "Найдено сундуков",
    decrement: "Уменьшить",
    increment: "Найден сундук",
    thisSession: "В этой сессии",
    allTime: "Всего",
    matchStatsTitle: "Статистика матчей",
    matchStatsHint: "Победы, топ-10 и устранения",
    routePlannerTitle: "Маршруты высадки",
    routePlannerHint: "Мини-карта и планы перемещения",
    editTotal: "Изменить",
    totalLabel: "Общее количество сундуков",
    saveTotal: "Сохранить",
    cancelEdit: "Отмена",
    totalUpdated: "Общее количество изменено",
    invalidTotal: "Введите целое число не меньше 0",
    reset: "Сбросить счёт",
    resetDone: "Счёт сброшен",
    languageLabel: "Switch to English",
    openOverlay: "Маленькое окно",
    autoTitle: "Автоподсчёт звука",
    audioStopped: "Прослушивание выключено",
    audioListening: "Микрофон включён",
    audioDenied: "Доступ к микрофону запрещён",
    audioError: "Микрофон недоступен",
    startListening: "Включить микрофон",
    stopListening: "Выключить микрофон",
    sensitivity: "Чувствительность",
    hotkeysTitle: "Горячие клавиши",
    hotkeysHint: "Работают, когда окно приложения активно",
    hotkeyIncrement: "Добавить сундук",
    hotkeyDecrement: "Уменьшить счёт",
    hotkeyReset: "Сбросить счёт",
    hotkeyLanguage: "Сменить язык",
    visualTitle: "Автоподсчёт по экрану",
    visualStopped: "Захват экрана выключен",
    visualListening: "Экран отслеживается",
    visualDenied: "Доступ к экрану запрещён",
    visualError: "Захват экрана недоступен",
    startCapture: "Начать захват экрана",
    stopCapture: "Остановить захват",
  },
  en: {
    eyebrow: "FORTNITE",
    tipsPage: "Beginner tips",
    title: "Chest counter",
    counterLabel: "Chests found",
    decrement: "Decrease",
    increment: "Chest found",
    thisSession: "This session",
    allTime: "All time",
    matchStatsTitle: "Match stats",
    matchStatsHint: "Wins, top 10s, and eliminations",
    routePlannerTitle: "Drop routes",
    routePlannerHint: "Mini map and movement plans",
    editTotal: "Edit",
    totalLabel: "Total chest count",
    saveTotal: "Save",
    cancelEdit: "Cancel",
    totalUpdated: "Total chest count updated",
    invalidTotal: "Enter a whole number of 0 or more",
    reset: "Reset counter",
    resetDone: "Counter reset",
    languageLabel: "Переключить на русский",
    openOverlay: "Small window",
    autoTitle: "Sound auto count",
    audioStopped: "Listening is off",
    audioListening: "Microphone is on",
    audioDenied: "Microphone access denied",
    audioError: "Microphone unavailable",
    startListening: "Enable microphone",
    stopListening: "Disable microphone",
    sensitivity: "Sensitivity",
    hotkeysTitle: "Keyboard shortcuts",
    hotkeysHint: "Work while the app window is active",
    hotkeyIncrement: "Add chest",
    hotkeyDecrement: "Decrease count",
    hotkeyReset: "Reset counter",
    hotkeyLanguage: "Change language",
    visualTitle: "Screen auto count",
    visualStopped: "Screen capture is off",
    visualListening: "Screen is being monitored",
    visualDenied: "Screen capture denied",
    visualError: "Screen capture unavailable",
    startCapture: "Start screen capture",
    stopCapture: "Stop capture",
  },
};

const storageKeys = {
  language: "chectcounter-language",
  current: "chectcounter-current",
  session: "chectcounter-session",
  total: "chectcounter-total",
};

let language = localStorage.getItem(storageKeys.language) === "en" ? "en" : "ru";
let current = parseStoredNumber(storageKeys.current);
let sessionCount = parseSessionNumber(storageKeys.session);
let totalCount = parseStoredNumber(storageKeys.total);
let toastTimer;

const counterElement = document.querySelector("#counter");
const sessionElement = document.querySelector("#session-count");
const totalElement = document.querySelector("#total-count");
const languageButton = document.querySelector("#language-button");
const languageCode = document.querySelector("#language-code");
const toast = document.querySelector("#toast");
const overlayButton = document.querySelector("#overlay-button");
const isOverlayMode = new URLSearchParams(window.location.search).get("overlay") === "1";
const audioButton = document.querySelector("#audio-button");
const audioStatus = document.querySelector("#audio-status");
const levelBar = document.querySelector("#level-bar");
const sensitivityInput = document.querySelector("#sensitivity");
const sensitivityValue = document.querySelector("#sensitivity-value");
const visualButton = document.querySelector("#visual-button");
const visualStatus = document.querySelector("#visual-status");
const visualLevelBar = document.querySelector("#visual-level-bar");
const screenVideo = document.querySelector("#screen-video");
const screenCanvas = document.querySelector("#screen-canvas");
const editTotalButton = document.querySelector("#edit-total-button");
const totalEditor = document.querySelector("#total-editor");
const totalInput = document.querySelector("#total-input");
const cancelTotalButton = document.querySelector("#cancel-total-button");

let audioContext;
let microphoneStream;
let analyser;
let audioFrame;
let listening = false;
let lastSoundCountTime = 0;
let screenStream;
let visualFrame;
let visualCaptureStarted = false;
let previousPixels;
let visualWarmSamples = [];
let baselineWarmRatio = 0;
let lastAutomaticCountTime = 0;

if (isOverlayMode) {
  document.body.classList.add("overlay-mode");
}

function parseStoredNumber(key) {
  const value = Number.parseInt(localStorage.getItem(key) || "0", 10);
  return Number.isFinite(value) && value >= 0 ? value : 0;
}

function parseSessionNumber(key) {
  const value = Number.parseInt(sessionStorage.getItem(key) || "0", 10);
  return Number.isFinite(value) && value >= 0 ? value : 0;
}

function saveState() {
  localStorage.setItem(storageKeys.language, language);
  localStorage.setItem(storageKeys.current, String(current));
  localStorage.setItem(storageKeys.total, String(totalCount));
  sessionStorage.setItem(storageKeys.session, String(sessionCount));
}

function render() {
  const text = translations[language];

  document.documentElement.lang = language;
  document.title =
    language === "ru"
      ? "ChestCounter — Счётчик сундуков Fortnite"
      : "ChestCounter — Fortnite Chest Counter";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = text[element.dataset.i18n];
  });
  languageCode.textContent = language === "ru" ? "EN" : "RU";
  languageButton.setAttribute("aria-label", text.languageLabel);
  audioButton.querySelector("span").textContent = listening
    ? text.stopListening
    : text.startListening;
  audioStatus.textContent = listening
    ? text.audioListening
    : text.audioStopped;
  visualButton.querySelector("span").textContent = visualCaptureStarted
    ? text.stopCapture
    : text.startCapture;
  visualStatus.textContent = visualCaptureStarted
    ? text.visualListening
    : text.visualStopped;
  counterElement.value = current;
  counterElement.textContent = String(current);
  sessionElement.textContent = String(sessionCount);
  totalElement.textContent = String(totalCount);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 1800);
}

function incrementChest() {
  current += 1;
  sessionCount += 1;
  totalCount += 1;
  saveState();
  render();
}

function registerAutomaticChest() {
  const now = performance.now();
  if (now - lastAutomaticCountTime < 3000) return;
  lastAutomaticCountTime = now;
  incrementChest();
}

document.querySelector("#increment-button").addEventListener("click", incrementChest);

document.querySelector("#decrement-button").addEventListener("click", () => {
  if (current === 0) return;
  current -= 1;
  sessionCount = Math.max(0, sessionCount - 1);
  totalCount = Math.max(0, totalCount - 1);
  saveState();
  render();
});

languageButton.addEventListener("click", () => {
  language = language === "ru" ? "en" : "ru";
  saveState();
  render();
});

overlayButton.addEventListener("click", () => {
  const overlayUrl = new URL("index.html", window.location.href);
  overlayUrl.searchParams.set("overlay", "1");

  window.open(
    overlayUrl.href,
    "ChestCounterOverlay",
    "popup=yes,width=280,height=220,left=0,top=0,resizable=yes",
  );
});

function updateSensitivity() {
  const value = Number(sensitivityInput.value);
  sensitivityValue.textContent = `${value}%`;
  localStorage.setItem("chectcounter-sensitivity", String(value));
}

sensitivityInput.value =
  localStorage.getItem("chectcounter-sensitivity") || "50";
updateSensitivity();
sensitivityInput.addEventListener("input", updateSensitivity);

function stopListening() {
  listening = false;
  window.cancelAnimationFrame(audioFrame);

  if (microphoneStream) {
    microphoneStream.getTracks().forEach((track) => track.stop());
  }
  if (audioContext && audioContext.state !== "closed") {
    audioContext.close();
  }

  microphoneStream = undefined;
  audioContext = undefined;
  analyser = undefined;
  levelBar.style.width = "0";
  audioButton.classList.remove("listening");
  audioButton.querySelector("span").textContent =
    translations[language].startListening;
  audioStatus.textContent = translations[language].audioStopped;
}

function detectSound() {
  if (!listening || !analyser) return;

  const samples = new Uint8Array(analyser.fftSize);
  analyser.getByteTimeDomainData(samples);

  let sumOfSquares = 0;
  for (const sample of samples) {
    const normalized = (sample - 128) / 128;
    sumOfSquares += normalized * normalized;
  }

  const rms = Math.sqrt(sumOfSquares / samples.length);
  levelBar.style.width = `${Math.min(100, rms * 600)}%`;

  const sensitivity = Number(sensitivityInput.value);
  const threshold = 0.12 - sensitivity * 0.0011;
  const now = performance.now();

  if (rms >= threshold && now - lastSoundCountTime >= 2500) {
    lastSoundCountTime = now;
    registerAutomaticChest();
  }

  audioFrame = window.requestAnimationFrame(detectSound);
}

async function startListening() {
  if (!navigator.mediaDevices?.getUserMedia) {
    audioStatus.textContent = translations[language].audioError;
    showToast(translations[language].audioError);
    return;
  }

  try {
    microphoneStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
      video: false,
    });

    audioContext = new AudioContext();
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 1024;
    const source = audioContext.createMediaStreamSource(microphoneStream);
    source.connect(analyser);
    listening = true;
    lastSoundCountTime = 0;

    audioButton.classList.add("listening");
    audioButton.querySelector("span").textContent =
      translations[language].stopListening;
    audioStatus.textContent = translations[language].audioListening;
    detectSound();
  } catch (error) {
    const denied = error?.name === "NotAllowedError";
    const message = denied
      ? translations[language].audioDenied
      : translations[language].audioError;
    audioStatus.textContent = message;
    showToast(message);
  }
}

audioButton.addEventListener("click", () => {
  if (listening) {
    stopListening();
  } else {
    startListening();
  }
});

function stopVisualCapture() {
  visualCaptureStarted = false;
  window.cancelAnimationFrame(visualFrame);

  if (screenStream) {
    screenStream.getTracks().forEach((track) => track.stop());
  }

  screenStream = undefined;
  screenVideo.srcObject = null;
  previousPixels = undefined;
  visualWarmSamples = [];
  baselineWarmRatio = 0;
  visualLevelBar.style.width = "0";
  visualButton.classList.remove("listening");
  visualButton.querySelector("span").textContent =
    translations[language].startCapture;
  visualStatus.textContent = translations[language].visualStopped;
}

function detectChestOnScreen() {
  if (!visualCaptureStarted) return;

  const context = screenCanvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(screenVideo, 0, 0, screenCanvas.width, screenCanvas.height);

  const pixels = context.getImageData(
    0,
    0,
    screenCanvas.width,
    screenCanvas.height,
  ).data;

  let warmPixels = 0;
  let changedPixels = 0;
  let luminance;

  for (let index = 0; index < pixels.length; index += 4) {
    const red = pixels[index];
    const green = pixels[index + 1];
    const blue = pixels[index + 2];
    luminance = (red * 299 + green * 587 + blue * 114) / 1000;

    if (red > 120 && green > 70 && red > blue * 1.35) {
      warmPixels += 1;
    }

    if (previousPixels) {
      const previousLuminance =
        (previousPixels[index] * 299 +
          previousPixels[index + 1] * 587 +
          previousPixels[index + 2] * 114) /
        1000;
      if (Math.abs(luminance - previousLuminance) > 28) {
        changedPixels += 1;
      }
    }
  }

  const sampleCount = pixels.length / 4;
  const warmRatio = warmPixels / sampleCount;
  const changedRatio = previousPixels ? changedPixels / sampleCount : 0;
  visualLevelBar.style.width =
    `${Math.min(100, Math.max(warmRatio, changedRatio) * 500)}%`;

  if (visualWarmSamples.length < 60) {
    visualWarmSamples.push(warmRatio);
  } else if (baselineWarmRatio === 0) {
    baselineWarmRatio =
      visualWarmSamples.reduce((sum, value) => sum + value, 0) /
      visualWarmSamples.length;
  }

  if (baselineWarmRatio > 0) {
    const warmAppeared = warmRatio - baselineWarmRatio > 0.012;
    const significantChange =
      changedRatio > 0.09 && warmRatio > baselineWarmRatio * 1.25;
    if (warmAppeared || significantChange) {
      registerAutomaticChest();
    }
  }

  previousPixels = pixels;
  visualFrame = window.requestAnimationFrame(detectChestOnScreen);
}

async function startVisualCapture() {
  if (!navigator.mediaDevices?.getDisplayMedia) {
    visualStatus.textContent = translations[language].visualError;
    showToast(translations[language].visualError);
    return;
  }

  try {
    screenStream = await navigator.mediaDevices.getDisplayMedia({
      video: {
        frameRate: { ideal: 12, max: 15 },
      },
      audio: false,
    });

    screenVideo.srcObject = screenStream;
    await screenVideo.play();
    visualCaptureStarted = true;
    previousPixels = undefined;
    visualWarmSamples = [];
    baselineWarmRatio = 0;

    const track = screenStream.getVideoTracks()[0];
    track.addEventListener("ended", stopVisualCapture);

    visualButton.classList.add("listening");
    visualButton.querySelector("span").textContent =
      translations[language].stopCapture;
    visualStatus.textContent = translations[language].visualListening;
    detectChestOnScreen();
  } catch (error) {
    const denied = error?.name === "NotAllowedError";
    const message = denied
      ? translations[language].visualDenied
      : translations[language].visualError;
    visualStatus.textContent = message;
    showToast(message);
  }
}

visualButton.addEventListener("click", () => {
  if (visualCaptureStarted) {
    stopVisualCapture();
  } else {
    startVisualCapture();
  }
});

function resetCounter() {
  current = 0;
  sessionCount = 0;
  saveState();
  render();
  showToast(translations[language].resetDone);
}

document.querySelector("#reset-button").addEventListener("click", resetCounter);

editTotalButton.addEventListener("click", () => {
  totalInput.value = String(totalCount);
  totalEditor.hidden = false;
  totalInput.focus();
  totalInput.select();
});

cancelTotalButton.addEventListener("click", () => {
  totalEditor.hidden = true;
  editTotalButton.focus();
});

totalEditor.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = Number(totalInput.value);

  if (
    !Number.isSafeInteger(value) ||
    value < 0 ||
    totalInput.value.trim() === ""
  ) {
    showToast(translations[language].invalidTotal);
    totalInput.focus();
    return;
  }

  totalCount = value;
  saveState();
  render();
  totalEditor.hidden = true;
  showToast(translations[language].totalUpdated);
  editTotalButton.focus();
});

window.addEventListener("keydown", (event) => {
  if (
    event.target instanceof HTMLInputElement &&
    event.target.type !== "range"
  ) {
    return;
  }

  if (event.ctrlKey && event.code === "KeyR") {
    event.preventDefault();
    resetCounter();
    return;
  }

  if (event.ctrlKey || event.metaKey || event.altKey) return;

  switch (event.code) {
    case "KeyN":
      event.preventDefault();
      incrementChest();
      break;
    case "KeyB":
      event.preventDefault();
      if (current > 0) {
        current -= 1;
        sessionCount = Math.max(0, sessionCount - 1);
        totalCount = Math.max(0, totalCount - 1);
        saveState();
        render();
      }
      break;
    case "KeyL":
      event.preventDefault();
      language = language === "ru" ? "en" : "ru";
      saveState();
      render();
      break;
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === storageKeys.current) {
    current = parseStoredNumber(storageKeys.current);
  }
  if (event.key === storageKeys.total) {
    totalCount = parseStoredNumber(storageKeys.total);
  }
  if (event.key === storageKeys.language) {
    language = localStorage.getItem(storageKeys.language) === "en" ? "en" : "ru";
  }  render();
});

render();
