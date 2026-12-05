// LUGHOVERSE - Latihan Shorf (MTs & MA) — langsung berlatih, tanpa menu

const toast = document.getElementById("toast");
const lobbyScreen = document.getElementById("lobby-screen");
const playScreen = document.getElementById("play-screen");
const resultScreen = document.getElementById("result-screen");
const profileLevel = document.getElementById("profile-level");
const xpCountNav = document.getElementById("xp-count-nav");
const playXpCount = document.getElementById("play-xp-count");
const gameCard = document.getElementById("game-card");
const gameFeedback = document.getElementById("game-feedback");
const gameActions = document.getElementById("game-actions");
const gameTitle = document.getElementById("game-title");
const questionCounter = document.getElementById("question-counter");
const kalixaText = document.getElementById("kalixa-text");

const savedLevel = localStorage.getItem("lughoverse-level") || "MTs";
if (profileLevel) profileLevel.textContent = savedLevel;

// XP per level
function xpKey(level) { return "lughoverse-xp-" + (level || "MTs"); }
function getXP(level) {
  const v = Number(localStorage.getItem(xpKey(level)));
  return Number.isFinite(v) && v >= 0 ? v : 0;
}
function setXP(level, value) {
  localStorage.setItem(xpKey(level), String(Math.max(0, value)));
}
function updateXP() {
  const xp = getXP(savedLevel);
  if (xpCountNav) xpCountNav.textContent = xp;
  if (playXpCount) playXpCount.textContent = xp;
}
updateXP();
function addXP(amount) {
  if (!Number.isFinite(amount) || amount <= 0) return;
  setXP(savedLevel, getXP(savedLevel) + amount);
  updateXP();
  showToast(`+${amount} XP (${savedLevel})`);
}

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}
function kalixaSay(msg) { if (kalixaText) kalixaText.textContent = msg; }
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Daily mufradat
(function () {
  if (typeof getDailyMufradat !== "function") return;
  const d = getDailyMufradat(savedLevel);
  const ar = document.getElementById("daily-arabic");
  const mean = document.getElementById("daily-meaning");
  if (ar) ar.textContent = d.arabic;
  if (mean) mean.textContent = `${d.translit} — ${d.meaning}`;
})();

// Media helpers (shared style with Nahwu)
function speakArabic(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ar-SA";
  u.rate = 0.85;
  const voices = window.speechSynthesis.getVoices();
  const ar = voices.find((v) => v.lang && v.lang.startsWith("ar"));
  if (ar) u.voice = ar;
  window.speechSynthesis.speak(u);
}
function renderMedia(media) {
  if (!media) return "";
  if (media.type === "image" && media.src) {
    const cap = media.caption ? `<div class="media-caption">${esc(media.caption)}</div>` : "";
    return `<div class="media-box"><img class="media-image" src="${esc(media.src)}" alt="Ilustrasi" onerror="this.parentElement.style.display='none'">${cap}</div>`;
  }
  if (media.type === "audio") {
    const label = media.text || "Dengarkan";
    return `<div class="media-box media-audio">
      <button type="button" class="media-audio-btn" id="btn-play-audio" aria-label="Putar">▶</button>
      <div class="media-audio-label">Dengarkan<small>${esc(label)}</small></div>
    </div>`;
  }
  if (media.type === "video") {
    return `<div class="media-box media-video"><div><div class="play-icon">▶</div><strong>Video</strong><span>${esc(media.caption || "Placeholder")}</span></div></div>`;
  }
  return "";
}
function bindMediaEvents(media) {
  if (media && media.type === "audio") {
    const btn = document.getElementById("btn-play-audio");
    if (btn) btn.onclick = () => speakArabic(media.text || "");
  }
}

function showLobby() {
  lobbyScreen.style.display = "block";
  playScreen.style.display = "none";
  resultScreen.style.display = "none";
}
function showPlay() {
  lobbyScreen.style.display = "none";
  playScreen.style.display = "flex";
  resultScreen.style.display = "none";
}
function showResult() {
  lobbyScreen.style.display = "none";
  playScreen.style.display = "none";
  resultScreen.style.display = "flex";
}

// Sesi: 5 soal sesuai tingkat (MTs / MA)
const SESSION_SIZE = 5;
const XP_CORRECT = savedLevel === "MA" ? 20 : 15;
const XP_BONUS = savedLevel === "MA" ? 35 : 25;
let questions = [];
let qIndex = 0;
let score = 0;
let answered = false;
let usedShorf = JSON.parse(localStorage.getItem("lughoverse-used-shorf") || "[]");

const CORRECT_MSG = [
  "Bagus! Pola kata ini sudah kamu kenali.",
  "Tepat! Kamu semakin paham pembentukan kata.",
  "Mantap! Terus asah kepekaan wazanmu.",
  "Benar sekali. Shorf mulai terasa masuk akal."
];
const WRONG_MSG = [
  "Belum tepat. Perhatikan penjelasannya ya.",
  "Hampir. Mari lihat lagi pola katanya.",
  "Tidak apa-apa — setiap kesalahan membantu pemahaman."
];

function startShorfSession() {
  const pool = (typeof SHORF_QUESTIONS !== "undefined" ? SHORF_QUESTIONS : []).filter((q) => q.level === savedLevel);
  const source = pool.length ? pool : SHORF_QUESTIONS;
  let available = source.filter((q) => !usedShorf.includes(q.level + "-" + q.id));
  if (available.length < SESSION_SIZE) { usedShorf = []; available = source; }
  questions = shuffle(available).slice(0, SESSION_SIZE);
  questions.forEach((q) => usedShorf.push(q.level + "-" + q.id));
  localStorage.setItem("lughoverse-used-shorf", JSON.stringify(usedShorf.slice(-30)));

  qIndex = 0;
  score = 0;
  answered = false;
  if (gameTitle) gameTitle.textContent = "Latihan Shorf";
  showPlay();
  kalixaSay(savedLevel === "MA"
    ? "Tingkat MA: kita masuk ke fi'il mazid, masdar, dan jamak taksir. Teliti ya!"
    : "Mari berlatih Shorf. Ada 5 soal tentang pola dan akar kata.");
  showQuiz();
}

function showQuiz() {
  answered = false;
  gameFeedback.style.display = "none";
  gameActions.innerHTML = "";
  const q = questions[qIndex];
  questionCounter.textContent = `Soal ${qIndex + 1} / ${questions.length}`;
  const mediaHtml = renderMedia(q.media);

  gameCard.innerHTML = `
    ${mediaHtml}
    <div class="question-sentence" style="text-align:center;font-size:2rem;">${esc(q.word)}</div>
    <p class="question-prompt">${esc(q.prompt)}</p>
    <div class="options-list" id="options-list"></div>
  `;
  bindMediaEvents(q.media);

  const list = document.getElementById("options-list");
  q.options.forEach((opt) => {
    const b = document.createElement("button");
    b.className = "option-btn";
    b.style.direction = /[\u0600-\u06FF]/.test(opt.text) ? "rtl" : "ltr";
    b.style.textAlign = /[\u0600-\u06FF]/.test(opt.text) ? "right" : "left";
    b.textContent = opt.text;
    b.onclick = () => handleAnswer(b, opt.correct, q.explanation);
    list.appendChild(b);
  });
}

function handleAnswer(btn, correct, explanation) {
  if (answered) return;
  answered = true;
  document.querySelectorAll(".option-btn").forEach((b) => (b.disabled = true));
  if (correct) {
    btn.classList.add("correct");
    score++;
    addXP(XP_CORRECT);
    kalixaSay(randomFrom(CORRECT_MSG));
  } else {
    btn.classList.add("wrong");
    kalixaSay(randomFrom(WRONG_MSG));
  }
  gameFeedback.style.display = "block";
  gameFeedback.className = "game-feedback " + (correct ? "correct" : "wrong");
  gameFeedback.innerHTML = `<strong>${correct ? "✓ Benar!" : "✗ Belum tepat"}</strong>${esc(explanation)}`;

  const next = document.createElement("button");
  next.className = "btn btn-primary";
  if (qIndex < questions.length - 1) {
    next.textContent = "Soal Berikutnya →";
    next.onclick = () => { qIndex++; showQuiz(); };
  } else {
    next.textContent = "Lihat Hasil";
    next.onclick = finishShorf;
  }
  gameActions.innerHTML = "";
  gameActions.appendChild(next);
}

function finishShorf() {
  showResult();
  document.getElementById("score-correct").textContent = score;
  document.getElementById("score-total").textContent = questions.length;
  const pct = Math.round((score / questions.length) * 100);
  let msg;
  if (pct === 100) msg = "Sempurna! Kamu memahami pola kata dengan sangat baik.";
  else if (pct >= 75) msg = "Kerja bagus! Pemahaman wazanmu sudah kuat.";
  else if (pct >= 50) msg = "Bagus. Ulangi lagi agar pola katanya makin hafal.";
  else msg = "Terus semangat. Ulangi latihannya agar pola kata makin hafal.";
  document.getElementById("result-message").textContent = msg;
  kalixaSay(msg);
  if (pct >= 50) addXP(XP_BONUS);
}

// Events
(function levelNote() {
  const p = document.querySelector(".game-hero p");
  if (!p) return;
  const note = document.createElement("p");
  note.className = "level-note";
  note.textContent = savedLevel === "MA"
    ? "Tingkat MA — soal lebih sulit: fi'il mazid (أَفْعَلَ، فَعَّلَ، تَفَاعَلَ، اِسْتَفْعَلَ), masdar, isim fa'il/maf'ul mazid, dan jamak taksir. Poin XP lebih besar."
    : "Tingkat MTs — dasar Shorf: wazan فَعَلَ/فَاعِلٌ/مَفْعُولٌ, jenis fi'il, akar kata, dan isim makan/alat.";
  p.after(note);
})();
document.getElementById("btn-start-shorf")?.addEventListener("click", startShorfSession);
document.getElementById("btn-exit-game")?.addEventListener("click", showLobby);
document.getElementById("btn-play-again")?.addEventListener("click", startShorfSession);
document.getElementById("btn-back-to-lobby")?.addEventListener("click", showLobby);

console.log("Shorf siap — tingkat:", savedLevel);
