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
const newQuestionButton = document.querySelector("#newQuestionButton");
const resetButton = document.querySelector("#resetButton");
const quizView = document.querySelector("#quizView");
const tableView = document.querySelector("#tableView");
const tableGrid = document.querySelector("#tableGrid");
const tabButtons = document.querySelectorAll(".tab-button");

const STORAGE_KEY = "perinin-sayi-oyunu-progress";
const encouragements = [
  "Harika!",
  "Çok iyi gidiyorsun!",
  "Süper cevap!",
  "İşte bu!",
  "Zihnin ışıldıyor!"
];

let state = {
  a: 2,
  b: 2,
  correct: 0,
  attempts: 0,
  streak: 0,
  best: 0
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) {
      state.correct = Number(saved.correct) || 0;
      state.attempts = Number(saved.attempts) || 0;
      state.streak = Number(saved.streak) || 0;
      state.best = Number(saved.best) || 0;
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    correct: state.correct,
    attempts: state.attempts,
    streak: state.streak,
    best: state.best
  }));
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
  answerInput.focus();
}

function updateStats() {
  correctCount.textContent = state.correct;
  attemptCount.textContent = state.attempts;
  streakCount.textContent = state.streak;
  bestStreak.textContent = state.best;
}

function checkAnswer(event) {
  event.preventDefault();
  const guess = Number(answerInput.value);
  const answer = state.a * state.b;

  if (!Number.isInteger(guess) || answerInput.value.trim() === "") {
    feedbackText.textContent = "Önce bir sayı yazalım.";
    feedbackText.classList.add("miss");
    return;
  }

  state.attempts += 1;

  if (guess === answer) {
    state.correct += 1;
    state.streak += 1;
    state.best = Math.max(state.best, state.streak);
    feedbackText.textContent = `${pick(encouragements)} ${state.a} × ${state.b} = ${answer}`;
    feedbackText.classList.remove("miss");
    saveProgress();
    updateStats();
    window.setTimeout(makeQuestion, 850);
    return;
  }

  state.streak = 0;
  feedbackText.textContent = `Yaklaştın. ${state.a} × ${state.b}, ${state.a}'den ${state.b} tane demek.`;
  feedbackText.classList.add("miss");
  saveProgress();
  updateStats();
  answerInput.select();
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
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
  const isQuiz = mode === "quiz";
  quizView.hidden = !isQuiz;
  tableView.hidden = isQuiz;

  tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });

  if (isQuiz) {
    makeQuestion();
  } else {
    renderTable();
  }
}

answerForm.addEventListener("submit", checkAnswer);
newQuestionButton.addEventListener("click", makeQuestion);
resetButton.addEventListener("click", () => {
  state.correct = 0;
  state.attempts = 0;
  state.streak = 0;
  state.best = 0;
  saveProgress();
  updateStats();
  makeQuestion();
});

tableSelect.addEventListener("change", () => {
  if (tableView.hidden) {
    makeQuestion();
  } else {
    renderTable();
  }
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}

loadProgress();
updateStats();
makeQuestion();
