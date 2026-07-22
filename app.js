const loginView = document.querySelector("#loginView");
const loginForm = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#usernameInput");
const passwordInput = document.querySelector("#passwordInput");
const loginFeedback = document.querySelector("#loginFeedback");
const appShell = document.querySelector("#appShell");
const tableSelect = document.querySelector("#tableSelect");
const questionText = document.querySelector("#questionText");
const hintText = document.querySelector("#hintText");
const answerForm = document.querySelector("#answerForm");
const answerInput = document.querySelector("#answerInput");
const feedbackText = document.querySelector("#feedbackText");
const correctCount = document.querySelector("#correctCount");
const attemptCount = document.querySelector("#attemptCount");
const streakCount = document.querySelector("#streakCount");
const bestStreak = document.querySelector("#bestStreak");
const todayCorrect = document.querySelector("#todayCorrect");
const dayStreak = document.querySelector("#dayStreak");
const badgeCount = document.querySelector("#badgeCount");
const badgeProgressText = document.querySelector("#badgeProgressText");
const newQuestionButton = document.querySelector("#newQuestionButton");
const resetButton = document.querySelector("#resetButton");
const quizView = document.querySelector("#quizView");
const tableView = document.querySelector("#tableView");
const badgesView = document.querySelector("#badgesView");
const tableGrid = document.querySelector("#tableGrid");
const badgeGrid = document.querySelector("#badgeGrid");
const tabButtons = document.querySelectorAll(".tab-button");
const rewardDialog = document.querySelector("#rewardDialog");
const rewardImage = document.querySelector("#rewardImage");
const rewardKind = document.querySelector("#rewardKind");
const rewardTitle = document.querySelector("#rewardTitle");
const rewardMessage = document.querySelector("#rewardMessage");
const sendMailButton = document.querySelector("#sendMailButton");
const closeRewardButton = document.querySelector("#closeRewardButton");

const LEGACY_STORAGE_KEY = "perinin-sayi-oyunu-progress-v2";
const STORAGE_KEY = "perinin-sayi-oyunu-progress-peri-v3";
const SESSION_KEY = "perinin-sayi-oyunu-authenticated";
const LOGIN_USER = "peri";
const LOGIN_PASSWORD = "1313";
const PARENT_EMAIL = "ohakoglu@gmail.com";
const todayKey = new Date().toISOString().slice(0, 10);
const encouragements = ["Harika!", "Çok iyi gidiyorsun!", "Süper cevap!", "İşte bu!", "Zihnin ışıldıyor!"];

const totalMilestones = [
  ["ilk-isik", "İlk Işık", 1],
  ["bes-adim", "Beş Adım", 5],
  ["on-cevap", "On Cevap", 10],
  ["yirmi-bes", "25 Cevap", 25],
  ["elli-cevap", "50 Cevap", 50],
  ["yuz-cevap", "100 Cevap", 100],
  ["iki-yuz", "200 Cevap", 200],
  ["bes-yuz", "500 Cevap", 500],
  ["bin-cevap", "1000 Cevap", 1000]
];
const dailyMilestones = [
  ["gunluk-10", "Günün Isınması", 10],
  ["gunluk-25", "Günün Ritmi", 25],
  ["gunluk-50", "Günün Gücü", 50],
  ["gunluk-75", "Günün Cesareti", 75],
  ["gunluk-100", "Günün Yıldızı", 100]
];
const streakMilestones = [
  ["seri-5", "5'li Seri", 5],
  ["seri-10", "10'lu Seri", 10],
  ["seri-20", "20'li Seri", 20],
  ["seri-30", "30'lu Seri", 30],
  ["seri-50", "50'li Seri", 50]
];
const dayMilestones = [
  ["gun-seri-3", "3 Günlük Ritim", 3],
  ["gun-seri-7", "Bir Haftalık Emek", 7],
  ["gun-seri-10", "10 Günlük Yol", 10],
  ["gun-seri-20", "20 Günlük Yol", 20],
  ["gun-seri-30", "30 Günlük Yol", 30],
  ["gun-seri-40", "40 Günlük Yol", 40],
  ["gun-seri-50", "50 Günlük Yol", 50]
];
const tableMilestones = Array.from({ length: 9 }, (_, index) => {
  const table = index + 2;
  return [`tablo-${table}`, `${table}'ler Dostu`, table];
});
const explorerMilestones = [
  ["karisik-10", "Karışık Kaşif", 10],
  ["karisik-30", "Karışık Usta", 30],
  ["karisik-60", "Karışık Kaptan", 60],
  ["deneme-50", "50 Denemelik Emek", 50],
  ["deneme-100", "100 Denemelik Emek", 100],
  ["sayi-dostu-150", "Sayı Dostu", 150],
  ["yanlis-sonra-dogru", "Yeniden Denedim", 1],
  ["tum-tablolar-5", "Her Tablodan 5", 5],
  ["tum-tablolar-15", "Her Tablodan 15", 15],
  ["sabah-calisani", "Sabah Çalışanı", 1],
  ["aksam-calisani", "Akşam Çalışanı", 1],
  ["hatasiz-10", "Dikkatli 10", 10],
  ["hatasiz-25", "Dikkatli 25", 25],
  ["tablo-albumu", "Tablo Albümü", 1],
  ["elli-rozet", "Rozet Koleksiyoncusu", 1]
];

const BADGES = [
  ...totalMilestones.map(([id, title, target]) => ({ id, title, target, type: "total", description: `${target} doğru cevaba ulaştın.` })),
  ...dailyMilestones.map(([id, title, target]) => ({ id, title, target, type: "daily", description: `Bir günde ${target} doğru cevap çözdün.` })),
  ...streakMilestones.map(([id, title, target]) => ({ id, title, target, type: "streak", description: `${target} soruluk doğru seri yaptın.` })),
  ...dayMilestones.map(([id, title, target]) => ({ id, title, target, type: "dayStreak", description: `${target} gün düzenli çalıştın.` })),
  ...tableMilestones.map(([id, title, table]) => ({ id, title, table, target: 20, type: "table", description: `${table}'ler tablosunda 20 doğru yaptın.` })),
  ...explorerMilestones.map(([id, title, target]) => ({ id, title, target, type: "special", description: specialDescription(id, target) }))
].slice(0, 50).map((badge, index) => ({ ...badge, image: `assets/badges/badge-${String(index + 1).padStart(2, "0")}.svg` }));

let state = defaultState();
let rewardQueue = [];
let activeReward = null;
let hadMissOnCurrentQuestion = false;
let currentMode = "quiz";

function defaultState() {
  return {
    a: 2,
    b: 2,
    correct: 0,
    attempts: 0,
    streak: 0,
    best: 0,
    today: todayKey,
    todayCorrect: 0,
    dayStreak: 0,
    lastPracticeDay: "",
    tableCorrect: {},
    mixedCorrect: 0,
    earnedBadges: [],
    giftRequests: [],
    grandGiftRequested: false,
    correctedAfterMiss: false,
    morningCorrect: 0,
    eveningCorrect: 0,
    perfectRun: 0,
    bestPerfectRun: 0,
    tableViewOpened: false
  };
}

function migrateLegacyProgress() {
  if (localStorage.getItem(STORAGE_KEY) || !localStorage.getItem(LEGACY_STORAGE_KEY)) {
    return;
  }

  localStorage.setItem(STORAGE_KEY, localStorage.getItem(LEGACY_STORAGE_KEY));
}

function loadProgress() {
  migrateLegacyProgress();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) {
      state = { ...defaultState(), ...saved };
      state.tableCorrect = saved.tableCorrect || {};
      state.earnedBadges = saved.earnedBadges || [];
      state.giftRequests = saved.giftRequests || [];
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
  rolloverToday();
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function rolloverToday() {
  if (state.today !== todayKey) {
    state.today = todayKey;
    state.todayCorrect = 0;
    state.perfectRun = 0;
  }
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function selectedTableValue() {
  return tableSelect.value === "mix" ? randomBetween(2, 10) : Number(tableSelect.value);
}

function makeQuestion() {
  state.a = selectedTableValue();
  state.b = randomBetween(2, 10);
  questionText.textContent = `${state.a} × ${state.b}`;
  hintText.textContent = `${state.a}, ${state.b} kez toplanır.`;
  feedbackText.textContent = "Hazırsan cevabı yaz.";
  feedbackText.classList.remove("miss");
  answerInput.value = "";
  hadMissOnCurrentQuestion = false;
  answerInput.focus();
}

function updateStats() {
  const earned = state.earnedBadges.length;
  correctCount.textContent = state.correct;
  attemptCount.textContent = state.attempts;
  streakCount.textContent = state.streak;
  bestStreak.textContent = state.best;
  todayCorrect.textContent = state.todayCorrect;
  dayStreak.textContent = state.dayStreak;
  badgeCount.textContent = `${earned}/50`;
  badgeProgressText.textContent = `${earned}/50`;
}

function updatePracticeDay() {
  if (state.lastPracticeDay === todayKey) return;
  state.dayStreak = isYesterday(state.lastPracticeDay) ? state.dayStreak + 1 : 1;
  state.lastPracticeDay = todayKey;
}

function isYesterday(dateText) {
  if (!dateText) return false;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return dateText === yesterday.toISOString().slice(0, 10);
}

function checkAnswer(event) {
  event.preventDefault();
  rolloverToday();
  const guess = Number(answerInput.value);
  const answer = state.a * state.b;

  if (!Number.isInteger(guess) || answerInput.value.trim() === "") {
    feedbackText.textContent = "Önce bir sayı yazalım.";
    feedbackText.classList.add("miss");
    return;
  }

  state.attempts += 1;

  if (guess === answer) {
    updatePracticeDay();
    state.correct += 1;
    state.todayCorrect += 1;
    state.streak += 1;
    state.best = Math.max(state.best, state.streak);
    state.perfectRun += 1;
    state.bestPerfectRun = Math.max(state.bestPerfectRun, state.perfectRun);
    state.tableCorrect[state.a] = (state.tableCorrect[state.a] || 0) + 1;
    if (tableSelect.value === "mix") state.mixedCorrect += 1;
    if (hadMissOnCurrentQuestion) state.correctedAfterMiss = true;

    const hour = new Date().getHours();
    if (hour < 12) state.morningCorrect += 1;
    if (hour >= 18) state.eveningCorrect += 1;

    feedbackText.textContent = `${pick(encouragements)} ${state.a} × ${state.b} = ${answer}`;
    feedbackText.classList.remove("miss");
    evaluateRewards();
    saveProgress();
    updateStats();
    renderBadges();
    window.setTimeout(makeQuestion, 850);
    return;
  }

  state.streak = 0;
  state.perfectRun = 0;
  hadMissOnCurrentQuestion = true;
  feedbackText.textContent = `Yaklaştın. ${state.a} × ${state.b}, ${state.a}'den ${state.b} tane demek.`;
  feedbackText.classList.add("miss");
  saveProgress();
  updateStats();
  answerInput.select();
}

function evaluateRewards() {
  BADGES.forEach((badge) => {
    if (!state.earnedBadges.includes(badge.id) && badgeEarned(badge)) {
      state.earnedBadges.push(badge.id);
      rewardQueue.push({ kind: "badge", badge });
    }
  });

  if (state.dayStreak > 0 && state.dayStreak % 10 === 0 && !state.giftRequests.includes(state.dayStreak)) {
    state.giftRequests.push(state.dayStreak);
    rewardQueue.push({ kind: "gift", dayCount: state.dayStreak });
  }

  if (state.earnedBadges.length >= 50 && !state.grandGiftRequested) {
    state.grandGiftRequested = true;
    rewardQueue.push({ kind: "grand" });
  }

  showNextReward();
}

function badgeEarned(badge) {
  if (badge.type === "total") return state.correct >= badge.target;
  if (badge.type === "daily") return state.todayCorrect >= badge.target;
  if (badge.type === "streak") return state.best >= badge.target;
  if (badge.type === "dayStreak") return state.dayStreak >= badge.target;
  if (badge.type === "table") return (state.tableCorrect[badge.table] || 0) >= badge.target;
  if (badge.id === "karisik-10") return state.mixedCorrect >= 10;
  if (badge.id === "karisik-30") return state.mixedCorrect >= 30;
  if (badge.id === "karisik-60") return state.mixedCorrect >= 60;
  if (badge.id === "deneme-50") return state.attempts >= 50;
  if (badge.id === "deneme-100") return state.attempts >= 100;
  if (badge.id === "sayi-dostu-150") return state.correct >= 150;
  if (badge.id === "yanlis-sonra-dogru") return state.correctedAfterMiss;
  if (badge.id === "tum-tablolar-5") return tablesAtLeast(5);
  if (badge.id === "tum-tablolar-15") return tablesAtLeast(15);
  if (badge.id === "sabah-calisani") return state.morningCorrect >= 1;
  if (badge.id === "aksam-calisani") return state.eveningCorrect >= 1;
  if (badge.id === "hatasiz-10") return state.bestPerfectRun >= 10;
  if (badge.id === "hatasiz-25") return state.bestPerfectRun >= 25;
  if (badge.id === "tablo-albumu") return state.tableViewOpened;
  if (badge.id === "elli-rozet") return state.earnedBadges.length >= 49;
  return false;
}

function tablesAtLeast(target) {
  for (let table = 2; table <= 10; table += 1) {
    if ((state.tableCorrect[table] || 0) < target) return false;
  }
  return true;
}

function specialDescription(id, target) {
  const descriptions = {
    "karisik-10": "Karışık modda 10 doğru yaptın.",
    "karisik-30": "Karışık modda 30 doğru yaptın.",
    "karisik-60": "Karışık modda 60 doğru yaptın.",
    "deneme-50": "50 soruda emek verdin.",
    "deneme-100": "100 soruda emek verdin.",
    "sayi-dostu-150": "150 doğru cevapla sayılarla dost oldun.",
    "yanlis-sonra-dogru": "Yanlıştan sonra sakin kalıp doğruya ulaştın.",
    "tum-tablolar-5": "Her tablodan en az 5 doğru yaptın.",
    "tum-tablolar-15": "Her tablodan en az 15 doğru yaptın.",
    "sabah-calisani": "Sabah bir doğru cevap verdin.",
    "aksam-calisani": "Akşam bir doğru cevap verdin.",
    "hatasiz-10": "Arka arkaya 10 soruyu hatasız çözdün.",
    "hatasiz-25": "Arka arkaya 25 soruyu hatasız çözdün.",
    "tablo-albumu": "Tablo albümünü açıp çalıştın.",
    "elli-rozet": "50 rozet koleksiyonunu tamamladın."
  };
  return descriptions[id] || `${target} hedefini tamamladın.`;
}

function showNextReward() {
  if (activeReward || rewardQueue.length === 0) return;
  activeReward = rewardQueue.shift();

  if (activeReward.kind === "badge") {
    const badge = activeReward.badge;
    rewardImage.src = badge.image;
    rewardImage.alt = `${badge.title} rozeti`;
    rewardKind.textContent = "Yeni rozet";
    rewardTitle.textContent = badge.title;
    rewardMessage.textContent = `${badge.description} Bu rozet, emeğini ve sabrını gösteriyor.`;
  }
  if (activeReward.kind === "gift") {
    rewardImage.src = "assets/badges/gift.svg";
    rewardImage.alt = "Hediye isteği";
    rewardKind.textContent = "Hediye zamanı";
    rewardTitle.textContent = `${activeReward.dayCount} günlük seri`;
    rewardMessage.textContent = "Düzenli çalıştığın için küçük bir hediye isteyebilirsin. Hediye, öğrenme emeğini kutlamak için.";
  }
  if (activeReward.kind === "grand") {
    rewardImage.src = "assets/badges/grand-gift.svg";
    rewardImage.alt = "Büyük hediye isteği";
    rewardKind.textContent = "Büyük kutlama";
    rewardTitle.textContent = "50 rozet tamamlandı";
    rewardMessage.textContent = "Bütün rozetleri topladın. Bu büyük ve sabırlı bir çalışmanın sonucu; artık büyük bir hediye isteği gönderebilirsin.";
  }

  rewardDialog.hidden = false;
}

function sendRewardMail() {
  if (!activeReward) return;
  const subject = activeReward.kind === "badge"
    ? `Peri yeni rozet kazandı: ${activeReward.badge.title}`
    : activeReward.kind === "gift"
      ? `Peri ${activeReward.dayCount} günlük seri için hediye istiyor`
      : "Peri tüm rozetleri tamamladı";
  const body = activeReward.kind === "badge"
    ? `Merhaba baba,\n\nPeri bugün "${activeReward.badge.title}" rozetini kazandı.\n\nAçıklama: ${activeReward.badge.description}\n\nToplam doğru: ${state.correct}\nBugünkü doğru: ${state.todayCorrect}\nGünlük seri: ${state.dayStreak}\nKazanılan rozet: ${state.earnedBadges.length}/50\n\nBu mesaj Peri'nin Sayı Oyunu tarafından hazırlandı.`
    : activeReward.kind === "gift"
      ? `Merhaba baba,\n\nPeri ${activeReward.dayCount} günlük düzenli çalışma serisini tamamladı. Küçük bir hediye istemek istiyor.\n\nBu hediye, sonucu değil düzenli emeği kutlamak için.\n\nPeri'nin Sayı Oyunu`
      : `Merhaba baba,\n\nPeri 50 rozetin tamamını kazandı. Büyük bir hediye isteyebilir.\n\nBu, uzun süreli emek, sabır ve düzenli çalışmanın kutlamasıdır.\n\nPeri'nin Sayı Oyunu`;

  window.location.href = `mailto:${PARENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function closeReward() {
  activeReward = null;
  rewardDialog.hidden = true;
  showNextReward();
}

function renderBadges() {
  badgeGrid.innerHTML = "";
  BADGES.forEach((badge) => {
    const earned = state.earnedBadges.includes(badge.id);
    const card = document.createElement("article");
    card.className = `badge-card${earned ? "" : " locked"}`;

    const image = document.createElement("img");
    image.src = badge.image;
    image.alt = `${badge.title} rozeti`;

    const title = document.createElement("strong");
    title.textContent = badge.title;

    const description = document.createElement("span");
    description.textContent = badge.description;

    const status = document.createElement("em");
    status.textContent = earned ? "Kazanıldı" : "Henüz değil";

    card.append(image, title, description, status);
    badgeGrid.appendChild(card);
  });
}

function renderTable() {
  const selected = tableSelect.value === "mix" ? 2 : Number(tableSelect.value);
  tableGrid.innerHTML = "";
  for (let multiplier = 1; multiplier <= 10; multiplier += 1) {
    const card = document.createElement("div");
    card.className = "fact-card";
    card.textContent = `${selected} × ${multiplier} = ${selected * multiplier}`;
    tableGrid.appendChild(card);
  }
}

function setMode(mode) {
  currentMode = mode;
  quizView.hidden = mode !== "quiz";
  tableView.hidden = mode !== "table";
  badgesView.hidden = mode !== "badges";

  tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });

  if (mode === "quiz") makeQuestion();
  if (mode === "table") {
    state.tableViewOpened = true;
    evaluateRewards();
    saveProgress();
    renderTable();
    renderBadges();
    updateStats();
  }
  if (mode === "badges") renderBadges();
}

function showApp() {
  loginView.hidden = true;
  appShell.hidden = false;
  loadProgress();
  updateStats();
  renderBadges();
  makeQuestion();
}

function handleLogin(event) {
  event.preventDefault();
  const user = usernameInput.value.trim().toLocaleLowerCase("tr-TR");
  const password = passwordInput.value.trim();

  if (user === LOGIN_USER && password === LOGIN_PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, "yes");
    loginFeedback.textContent = "";
    showApp();
    return;
  }

  loginFeedback.textContent = "Kullanıcı adı veya şifreyi tekrar deneyelim.";
  passwordInput.select();
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

loginForm.addEventListener("submit", handleLogin);
answerForm.addEventListener("submit", checkAnswer);
newQuestionButton.addEventListener("click", makeQuestion);
resetButton.addEventListener("click", () => {
  state = defaultState();
  saveProgress();
  updateStats();
  renderBadges();
  makeQuestion();
});
sendMailButton.addEventListener("click", sendRewardMail);
closeRewardButton.addEventListener("click", closeReward);

tableSelect.addEventListener("change", () => {
  if (currentMode === "quiz") makeQuestion();
  if (currentMode === "table") renderTable();
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}

if (sessionStorage.getItem(SESSION_KEY) === "yes") {
  showApp();
} else {
  appShell.hidden = true;
  loginView.hidden = false;
  usernameInput.focus();
}
