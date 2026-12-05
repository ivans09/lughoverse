// LUGHOVERSE - Nahwu Games (No voice for now + Varied feedback + 5 questions)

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

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;
let usedQuestionIds = JSON.parse(localStorage.getItem("lughoverse-used-nahwu") || "[]");

// ---------- Varied messages ----------
const CORRECT_MESSAGES = [
  "Bagus sekali! Jawabanmu tepat.",
  "Mantap! Kamu memahaminya dengan baik.",
  "Tepat! Teruskan kerja bagus ini.",
  "Hebat! Kaidahnya sudah kamu kuasai.",
  "Jawaban yang benar. KALIXA senang melihatnya!",
  "Sempurna! Terus pertahankan.",
  "Kerja bagus! Kamu belajar dengan cepat."
];

const WRONG_MESSAGES = [
  "Belum tepat. Perhatikan penjelasannya ya.",
  "Hampir benar. Mari kita pelajari bersama.",
  "Jangan khawatir, kesalahan adalah bagian dari belajar.",
  "Coba pahami penjelasannya, nanti pasti bisa.",
  "Belum sesuai. Baca baik-baik penjelasannya.",
  "Hampir! Perhatikan lagi kaidahnya."
];

const RESULT_MESSAGES = {
  perfect: [
    "Sempurna! 5 dari 5 benar. KALIXA sangat bangga padamu!",
    "Luar biasa! Kamu menjawab semua soal dengan tepat.",
    "Nilai sempurna! Kamu menguasai materi ini dengan sangat baik."
  ],
  great: [
    "Kerja bagus! Hampir sempurna.",
    "Usaha yang luar biasa! Tinggal sedikit lagi untuk sempurna.",
    "Hasil yang sangat baik. Terus pertahankan semangatmu!"
  ],
  good: [
    "Bagus! Kamu sudah di jalan yang benar.",
    "Hasil yang baik. Mari tingkatkan lagi di kesempatan berikutnya.",
    "Kerja bagus! Latihan sedikit lagi dan kamu akan lebih mahir."
  ],
  encourage: [
    "Terus semangat belajar Nahwu! Kamu pasti bisa.",
    "Jangan menyerah. Setiap latihan membuatmu lebih baik.",
    "Masih perlu latihan, tapi KALIXA percaya kamu bisa meningkat!"
  ]
};

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function kalixaSay(message) {
  if (kalixaText) kalixaText.textContent = message;
}

// ---------- Helpers ----------
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

const savedLevel = localStorage.getItem("lughoverse-level") || "MTs";
if (profileLevel) profileLevel.textContent = savedLevel;
// MA: soal lebih sulit, hadiah XP lebih besar
const XP_CORRECT = savedLevel === "MA" ? 20 : 15;
const XP_BONUS = savedLevel === "MA" ? 40 : 30;

// XP terpisah per level
function xpKey(level) {
  return "lughoverse-xp-" + (level || "MTs");
}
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
  const next = getXP(savedLevel) + amount;
  setXP(savedLevel, next);
  updateXP();
  showToast(`+${amount} XP (${savedLevel})`);
}

function renderDailyMufradat() {
  if (typeof getDailyMufradat !== "function") return;
  const d = getDailyMufradat(savedLevel);
  const ar = document.getElementById("daily-arabic");
  const mean = document.getElementById("daily-meaning");
  if (ar) ar.textContent = d.arabic;
  if (mean) mean.textContent = `${d.translit} — ${d.meaning}`;
}
renderDailyMufradat();

// ---------- Screens ----------
const groupSetupScreen = document.getElementById("group-setup-screen");
const groupResultScreen = document.getElementById("group-result-screen");
const groupMenuScreen = document.getElementById("group-menu-screen");
const groupVocabScreen = document.getElementById("group-vocab-screen");

function showScreen(name) {
  const map = {
    lobby: [lobbyScreen, "block"],
    play: [playScreen, "flex"],
    result: [resultScreen, "flex"],
    "group-setup": [groupSetupScreen, "flex"],
    "group-result": [groupResultScreen, "flex"],
    "group-menu": [groupMenuScreen, "flex"],
    "group-vocab": [groupVocabScreen, "flex"]
  };
  Object.entries(map).forEach(([key, [el, display]]) => {
    if (el) el.style.display = key === name ? display : "none";
  });
  window.scrollTo(0, 0);
}
function showLobby() { clearConfetti(); showScreen("lobby"); }
function showPlay() { showScreen("play"); }
function showResult() { showScreen("result"); }

// ---------- Shuffle ----------
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildSessionQuestions(n = 5) {
  const level = savedLevel;
  let pool = (typeof ALL_NAHWU_QUESTIONS !== "undefined" ? ALL_NAHWU_QUESTIONS : [])
    .filter(q => q.level === level);

  if (pool.length === 0) {
    // fallback
    pool = [...NAHWU_PILIH_IRAB, ...NAHWU_BENAR_SALAH];
  }

  let available = pool.filter(q => !usedQuestionIds.includes(q.id + "-" + q.type));
  if (available.length < n) {
    usedQuestionIds = [];
    available = pool;
  }

  const selected = shuffle(available).slice(0, n);
  selected.forEach(q => usedQuestionIds.push(q.id + "-" + q.type));
  localStorage.setItem("lughoverse-used-nahwu", JSON.stringify(usedQuestionIds.slice(-40)));

  return selected;
}

// ---------- Start ----------
function startMixedGame() {
  currentIndex = 0;
  score = 0;
  answered = false;
  currentQuestions = buildSessionQuestions();

  if (gameTitle) gameTitle.textContent = "Latihan Nahwu";
  setGroupUI(false);
  showPlay();
  kalixaSay("Mari kita mulai latihan Nahwu. Ada 5 soal untukmu hari ini. Semangat!");
  showQuestion();
}

// ---------- Render Question ----------

// ---------- Media (audio / image / video) ----------
function speakArabic(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ar-SA";
  u.rate = 0.85;
  // prefer Arabic voice if available
  const voices = window.speechSynthesis.getVoices();
  const ar = voices.find(v => v.lang.startsWith("ar"));
  if (ar) u.voice = ar;
  window.speechSynthesis.speak(u);
}

function renderMedia(media) {
  if (!media) return "";
  if (media.type === "image" && media.src) {
    const cap = media.caption ? `<div class="media-caption">${esc(media.caption)}</div>` : "";
    return `<div class="media-box"><img class="media-image" src="${esc(media.src)}" alt="Ilustrasi soal" onerror="this.parentElement.style.display='none'">${cap}</div>`;
  }
  if (media.type === "audio") {
    const label = media.text || "Dengarkan pelafalan";
    return `<div class="media-box media-audio">
      <button type="button" class="media-audio-btn" id="btn-play-audio" aria-label="Putar audio">▶</button>
      <div class="media-audio-label">Dengarkan kalimat<small>${esc(label)}</small></div>
    </div>`;
  }
  if (media.type === "video") {
    const cap = media.caption || "Video pembelajaran (placeholder)";
    return `<div class="media-box media-video">
      <div>
        <div class="play-icon">▶</div>
        <strong>Video</strong>
        <span>${esc(cap)}</span>
      </div>
    </div>`;
  }
  return "";
}

function bindMediaEvents(media) {
  if (!media) return;
  if (media.type === "audio") {
    const btn = document.getElementById("btn-play-audio");
    if (btn) btn.onclick = () => speakArabic(media.text || "");
  }
}


function showQuestion() {
  answered = false;
  gameFeedback.style.display = "none";
  gameActions.innerHTML = "";

  const q = currentQuestions[currentIndex];
  questionCounter.textContent = `${currentIndex + 1} / 5`;
  const mediaHtml = renderMedia(q.media);

  if (q.type === "pilih-irab" || q.type === "identifikasi-jumlah") {
    const sentenceHTML = q.sentence
      ? `<div class="question-sentence">${q.word ? q.sentence.replaceAll(q.word, `<span class="highlight">${q.word}</span>`) : q.sentence}</div>`
      : "";
    const prompt = q.type === "pilih-irab"
      ? "Apa hukum i’rab dari kata yang ditandai?"
      : "Jenis jumlah apakah kalimat di atas?";

    gameCard.innerHTML = `
      ${mediaHtml}
      ${sentenceHTML}
      <p class="question-prompt">${prompt}</p>
      <div class="options-list" id="options-list"></div>
    `;
    bindMediaEvents(q.media);
    const list = document.getElementById("options-list");
    q.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt.text;
      btn.onclick = () => handleChoice(btn, opt.correct, q.explanation);
      list.appendChild(btn);
    });
  }
  else if (q.type === "benar-salah") {
    gameCard.innerHTML = `
      ${mediaHtml}
      <div class="question-sentence" style="font-size:1.3rem;">${q.statement}</div>
      <p class="question-prompt">Apakah pernyataan di atas benar atau salah?</p>
      <div class="tf-buttons">
        <button class="tf-btn tf-benar" id="btn-benar">BENAR</button>
        <button class="tf-btn tf-salah" id="btn-salah">SALAH</button>
      </div>
    `;
    bindMediaEvents(q.media);
    document.getElementById("btn-benar").onclick = () => handleTF(true, q.correct, q.explanation);
    document.getElementById("btn-salah").onclick = () => handleTF(false, q.correct, q.explanation);
  }
  else if (q.type === "tandai-fungsi") {
    gameCard.innerHTML = `
      ${mediaHtml}
      <div class="question-sentence" style="font-size:1.5rem;" id="word-choices"></div>
      <p class="question-prompt">Klik kata yang berfungsi sebagai <strong>${q.targetLabel}</strong></p>
    `;
    bindMediaEvents(q.media);
    const container = document.getElementById("word-choices");
    q.words.forEach(w => {
      const span = document.createElement("button");
      span.className = "option-btn";
      span.style.display = "inline-block";
      span.style.margin = "6px";
      span.style.fontFamily = '"Noto Sans Arabic", serif';
      span.style.fontSize = "1.4rem";
      span.textContent = w;
      span.onclick = () => {
        if (answered) return;
        handleChoice(span, w === q.target, q.explanation);
      };
      container.appendChild(span);
    });
  }
}

// ---------- Answer handlers ----------
function handleChoice(btn, isCorrect, explanation) {
  if (answered) return;
  answered = true;
  document.querySelectorAll(".option-btn").forEach(b => b.disabled = true);

  if (isCorrect) {
    btn.classList.add("correct");
    score++;
    addXP(XP_CORRECT);
    showFeedback(true, explanation);
    kalixaSay(randomFrom(CORRECT_MESSAGES));
  } else {
    btn.classList.add("wrong");
    showFeedback(false, explanation);
    kalixaSay(randomFrom(WRONG_MESSAGES));
  }
  showNextBtn();
}

function handleTF(userTrue, actualTrue, explanation) {
  if (answered) return;
  answered = true;

  const btnB = document.getElementById("btn-benar");
  const btnS = document.getElementById("btn-salah");
  btnB.disabled = true;
  btnS.disabled = true;

  const correct = userTrue === actualTrue;
  if (correct) {
    score++;
    addXP(XP_CORRECT);
    (userTrue ? btnB : btnS).classList.add("selected-correct");
    showFeedback(true, explanation);
    kalixaSay(randomFrom(CORRECT_MESSAGES));
  } else {
    (userTrue ? btnB : btnS).classList.add("selected-wrong");
    (actualTrue ? btnB : btnS).classList.add("selected-correct");
    showFeedback(false, explanation);
    kalixaSay(randomFrom(WRONG_MESSAGES));
  }
  showNextBtn();
}

function showFeedback(correct, explanation) {
  gameFeedback.style.display = "block";
  gameFeedback.className = "game-feedback " + (correct ? "correct" : "wrong");
  gameFeedback.innerHTML = `<strong>${correct ? "✓ Benar!" : "✗ Belum tepat"}</strong>${explanation}`;
}

function showNextBtn() {
  gameActions.innerHTML = "";
  const btn = document.createElement("button");
  btn.className = "btn btn-primary";
  if (currentIndex < 4) {
    btn.textContent = "Soal Berikutnya →";
    btn.onclick = () => {
      currentIndex++;
      showQuestion();
    };
  } else {
    btn.textContent = "Lihat Hasil";
    btn.onclick = finishGame;
  }
  gameActions.appendChild(btn);
}

// ---------- Finish ----------
function finishGame() {
  showResult();
  document.getElementById("score-correct").textContent = score;
  document.getElementById("score-total").textContent = 5;

  const percent = Math.round((score / 5) * 100);
  let msg;
  if (percent === 100) msg = randomFrom(RESULT_MESSAGES.perfect);
  else if (percent >= 80) msg = randomFrom(RESULT_MESSAGES.great);
  else if (percent >= 60) msg = randomFrom(RESULT_MESSAGES.good);
  else msg = randomFrom(RESULT_MESSAGES.encourage);

  document.getElementById("result-message").textContent = msg;
  kalixaSay(msg);

  if (percent >= 60) addXP(XP_BONUS);
}

// =====================================================
// GROUP LEARN (same device, turn-based, 2–4 players)
// =====================================================
const urlMode = new URLSearchParams(window.location.search).get("mode");
const currentMode = urlMode === "group" || urlMode === "solo"
  ? urlMode
  : (localStorage.getItem("lughoverse-mode") || "solo");
const isGroupMode = currentMode === "group";

const groupScorebar = document.getElementById("group-scorebar");
const playXpBox = document.querySelector(".play-xp");

let groupPlayers = [];          // [{ name, score }]
let groupNames = ["", "", "", ""];
let groupCount = 2;
let gQuestions = [];
let gQ = 0;                     // current question index
let gTurn = 0;                  // current player index
let gAnswers = [];              // gAnswers[q][player] = option index
let gLocked = false;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const G_ALL_CORRECT = [
  "Luar biasa! Semua pemain menjawab dengan benar.",
  "Kompak sekali! Semua jawabannya tepat.",
  "Hebat semuanya! Kaidah ini sudah kalian kuasai."
];
const G_NONE_CORRECT = [
  "Belum ada yang tepat. Yuk baca penjelasannya bersama-sama.",
  "Soal ini lumayan menantang. Pahami penjelasannya, ya.",
  "Tidak apa-apa, ini kesempatan belajar bersama."
];
const G_SOME_CORRECT = [
  (n) => `${n} menjawab dengan tepat. Selamat!`,
  (n) => `Bagus, ${n}! Yang lain, perhatikan penjelasannya ya.`,
  (n) => `Jawaban tepat dari ${n}. Pertahankan!`
];

function setGroupUI(on) {
  if (groupScorebar) groupScorebar.style.display = on ? "flex" : "none";
  if (playXpBox) playXpBox.style.display = on ? "none" : "";
}

// ---------- Normalize question for group play ----------
function gNormalize(q) {
  if (q.type === "benar-salah")
    return { kind: "benar-salah", text: q.statement, prompt: "Apakah pernyataan di atas benar atau salah?", options: ["BENAR", "SALAH"], correct: q.correct ? 0 : 1, explanation: q.explanation };
  if (q.type === "tandai-fungsi")
    return { kind: "tandai-fungsi", text: q.sentence, prompt: `Pilih kata yang berfungsi sebagai ${q.targetLabel}`, options: q.words, correct: q.words.indexOf(q.target), explanation: q.explanation };
  if (q.type === "identifikasi-jumlah")
    return { kind: "identifikasi-jumlah", text: q.sentence, prompt: "Jenis jumlah apakah kalimat di atas?", options: q.options.map((o) => o.text), correct: q.options.findIndex((o) => o.correct), explanation: q.explanation };
  return { kind: "pilih-irab", text: q.sentence, word: q.word, prompt: "Apa hukum i’rab dari kata yang ditandai?", options: q.options.map((o) => o.text), correct: q.options.findIndex((o) => o.correct), explanation: q.explanation };
}

function questionBlock(q) {
  let html = esc(q.text);
  if (q.word) html = html.replaceAll(esc(q.word), `<span class="highlight">${esc(q.word)}</span>`);
  const size = q.kind === "benar-salah" ? "font-size:1.3rem;" : "";
  return `<div class="question-sentence" style="${size}">${html}</div><p class="question-prompt">${esc(q.prompt)}</p>`;
}

// ---------- Setup ----------
function renderNameInputs() {
  const box = document.getElementById("name-inputs");
  if (!box) return;
  box.innerHTML = "";
  for (let i = 0; i < groupCount; i++) {
    const input = document.createElement("input");
    input.className = "name-input";
    input.type = "text";
    input.maxLength = 14;
    input.placeholder = `Nama Pemain ${i + 1}`;
    input.value = groupNames[i];
    input.setAttribute("aria-label", `Nama Pemain ${i + 1}`);
    input.addEventListener("input", () => { groupNames[i] = input.value; });
    box.appendChild(input);
  }
}

function showGroupSetup() {
  showScreen("group-setup");
  renderNameInputs();
}

document.querySelectorAll(".count-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    groupCount = Number(btn.dataset.count);
    document.querySelectorAll(".count-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderNameInputs();
  });
});

function collectPlayers() {
  const used = new Set();
  groupPlayers = [];
  for (let i = 0; i < groupCount; i++) {
    let name = (groupNames[i] || "").trim().slice(0, 14) || `Pemain ${i + 1}`;
    let unique = name, n = 2;
    while (used.has(unique.toLowerCase())) unique = `${name} (${n++})`;
    used.add(unique.toLowerCase());
    groupPlayers.push({ name: unique, score: 0 });
  }
}

// ---------- Game flow ----------
function startQuizRound() {
  gQuestions = buildSessionQuestions(3).map(gNormalize);
  gAnswers = gQuestions.map(() => []);
  gQ = 0;
  gTurn = 0;
  gLocked = false;
  showGroupTurn();
}

function renderScorebar(activeIdx) {
  groupScorebar.innerHTML = groupPlayers
    .map((p, i) => `<div class="score-chip ${i === activeIdx ? "active" : ""}"><span>${esc(p.name)}</span><strong>${p.score}</strong></div>`)
    .join("");
}

function showGroupTurn() {
  gLocked = false;
  const q = gQuestions[gQ];
  const p = groupPlayers[gTurn];
  questionCounter.textContent = `${roundLabel()} · Soal ${gQ + 1}/${gQuestions.length}`;
  gameFeedback.style.display = "none";
  gameActions.innerHTML = "";
  renderScorebar(gTurn);

  gameCard.innerHTML = `
    <div class="turn-banner">Giliran <strong>${esc(p.name)}</strong> <span>(${gTurn + 1}/${groupPlayers.length})</span></div>
    ${questionBlock(q)}
    <div class="options-list" id="options-list"></div>`;

  const list = document.getElementById("options-list");
  q.options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    if (q.kind === "benar-salah") { btn.style.direction = "ltr"; btn.style.textAlign = "center"; btn.style.fontWeight = "700"; }
    btn.textContent = text;
    btn.onclick = () => groupAnswer(i, btn);
    list.appendChild(btn);
  });

  kalixaSay(gTurn === 0 && gQ === 0
    ? `Mari mulai! Giliran ${p.name}. Pemain lain jangan mengintip ya.`
    : `Giliran ${p.name}. Jawabanmu rahasia sampai semua pemain selesai.`);
}

function groupAnswer(i, btn) {
  if (gLocked) return;
  gLocked = true;
  gAnswers[gQ][gTurn] = i;
  document.querySelectorAll("#options-list .option-btn").forEach((b) => (b.disabled = true));
  btn.classList.add("selected");

  setTimeout(() => {
    if (gTurn < groupPlayers.length - 1) showPassScreen();
    else revealGroup();
  }, 450);
}

function showPassScreen() {
  const prev = groupPlayers[gTurn];
  const next = groupPlayers[gTurn + 1];
  gameFeedback.style.display = "none";
  renderScorebar(gTurn + 1);
  gameCard.innerHTML = `
    <div class="pass-screen">
      <div class="pass-icon">📱</div>
      <p>Jawaban <strong>${esc(prev.name)}</strong> tersimpan.</p>
      <h3>Oper perangkat ke ${esc(next.name)}</h3>
      <p class="pass-hint">Jawaban belum ditampilkan sampai semua pemain selesai.</p>
    </div>`;
  gameActions.innerHTML = "";
  const btn = document.createElement("button");
  btn.className = "btn btn-primary";
  btn.textContent = `Saya ${next.name}, siap!`;
  btn.onclick = () => { gTurn++; showGroupTurn(); };
  gameActions.appendChild(btn);
  kalixaSay(`Silakan oper ke ${next.name}. Yang lain, tutup matamu sebentar!`);
}

function revealGroup() {
  const q = gQuestions[gQ];
  const correctNames = [];
  const rows = groupPlayers.map((p, i) => {
    const ans = gAnswers[gQ][i];
    const ok = ans === q.correct;
    if (ok) { p.score++; correctNames.push(p.name); }
    return `<li class="${ok ? "ok" : "no"}"><span class="rv-name">${esc(p.name)}</span><span class="rv-ans" dir="auto">${esc(q.options[ans] ?? "-")}</span><span class="rv-mark">${ok ? "✓ +1" : "✗"}</span></li>`;
  }).join("");

  renderScorebar(-1);
  const opts = q.options.map((o, i) => `<div class="option-btn ${i === q.correct ? "correct" : ""}" style="cursor:default;${q.kind === "benar-salah" ? "direction:ltr;text-align:center;font-weight:700;" : ""}">${esc(o)}</div>`).join("");
  gameCard.innerHTML = `${questionBlock(q)}<div class="options-list">${opts}</div><ul class="reveal-list">${rows}</ul>`;

  gameFeedback.style.display = "block";
  gameFeedback.className = "game-feedback correct";
  gameFeedback.innerHTML = `<strong>Penjelasan</strong>${esc(q.explanation)}`;

  gameActions.innerHTML = "";
  const btn = document.createElement("button");
  btn.className = "btn btn-primary";
  if (gQ < gQuestions.length - 1) {
    btn.textContent = "Soal Berikutnya →";
    btn.onclick = () => { gQ++; gTurn = 0; showGroupTurn(); };
  } else {
    btn.textContent = "Lanjut →";
    btn.onclick = roundDone;
  }
  gameActions.appendChild(btn);

  if (correctNames.length === groupPlayers.length) kalixaSay(randomFrom(G_ALL_CORRECT));
  else if (correctNames.length === 0) kalixaSay(randomFrom(G_NONE_CORRECT));
  else kalixaSay(randomFrom(G_SOME_CORRECT)(correctNames.join(" & ")));
}

// ---------- Final scoreboard ----------
function finishGroupGame() {
  const sorted = [...groupPlayers].sort((a, b) => b.score - a.score);
  const max = sorted[0].score;
  const winners = sorted.filter((p) => p.score === max).map((p) => p.name);

  const banner = document.getElementById("winner-banner");
  let comment;
  if (max === 0) {
    banner.innerHTML = `<div class="winner-emoji">📚</div><h2>Belum ada skor</h2>`;
    comment = "Belum ada yang mencetak skor kali ini. Tenang, ulangi lagi dan pasti lebih baik!";
  } else if (winners.length === 1) {
    banner.innerHTML = `<div class="winner-emoji">🏆</div><h2>${esc(winners[0])} menang!</h2><p>${max} poin</p>`;
    comment = randomFrom([
      `Selamat ${winners[0]}! Kamu juara hari ini. Yang lain, jangan menyerah, balas di ronde berikutnya!`,
      `Hebat, ${winners[0]}! Penguasaan Nahwu-mu paling tajam di antara semuanya.`,
      `${winners[0]} keluar sebagai juara! Permainan yang seru untuk kalian semua.`
    ]);
  } else {
    banner.innerHTML = `<div class="winner-emoji">🤝</div><h2>Seri!</h2><p>${esc(winners.join(" & "))} · ${max} poin</p>`;
    comment = `Wah, seri antara ${winners.join(" dan ")}! Sama-sama hebat. Mau tanding ulang untuk menentukan juara?`;
  }

  let lastScore = null, lastRank = 0;
  const medals = ["🥇", "🥈", "🥉"];
  document.getElementById("scoreboard").innerHTML = sorted.map((p, i) => {
    if (p.score !== lastScore) { lastRank = i; lastScore = p.score; }
    const mark = max > 0 && lastRank < 3 ? medals[lastRank] : String(lastRank + 1);
    return `<li class="${max > 0 && p.score === max ? "winner" : ""}"><span class="rank">${mark}</span><span class="pname">${esc(p.name)}</span><span class="pscore">${p.score}<small> poin</small></span></li>`;
  }).join("");

  document.getElementById("group-kalixa-text").textContent = comment;
  showScreen("group-result");
  if (max > 0) launchConfetti();
}

// ---------- Confetti ----------
function clearConfetti() {
  const layer = document.getElementById("confetti-layer");
  if (layer) layer.innerHTML = "";
}
function launchConfetti() {
  const layer = document.getElementById("confetti-layer");
  if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  layer.innerHTML = "";
  const colors = ["#E9B85B", "#39C994", "#176B50", "#F3EBD9", "#8D7CF6"];
  for (let i = 0; i < 70; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = (Math.random() * 1.6).toFixed(2) + "s";
    piece.style.animationDuration = (2.8 + Math.random() * 2.2).toFixed(2) + "s";
    piece.style.transform = `rotate(${Math.floor(Math.random() * 360)}deg)`;
    layer.appendChild(piece);
  }
  setTimeout(clearConfetti, 7000);
}

// ---------- Group session: shuffled rounds, no activity picker ----------
const hasArabic = (s) => /[\u0600-\u06FF]/.test(s);
let session = null, introToken = 0;
const roundLabel = () => (session ? `Ronde ${session.r + 1}/${session.rounds.length}` : "");

const ROUND_INFO = {
  quiz:    { icon: "⚡", name: "Kuis Kilat", rule: "3 soal. Jawab bergiliran, jawaban rahasia sampai semua pemain selesai." },
  mission: { icon: "🕵️", name: "Misi Tata Bahasa", rule: "Satu tim mencari kesalahan i’rab tersembunyi di sebuah paragraf. Ketuk kata bergiliran." },
  vocab:   { icon: "📖", name: "Tukar Kosakata", rule: "Setiap pemain menyumbang satu kata Arab beserta artinya ke koleksi bersama." }
};

function startGroupSession() {
  groupPlayers.forEach((p) => (p.score = 0));
  session = { rounds: shuffle(["quiz", "mission", "vocab"]), r: 0 };
  introToken++;
  if (gameTitle) gameTitle.textContent = "Belajar Kelompok";
  setGroupUI(true);
  showPlay();
  showRoundIntro();
}

function showRoundIntro() {
  const info = ROUND_INFO[session.rounds[session.r]];
  const token = ++introToken;
  questionCounter.textContent = roundLabel();
  gameFeedback.style.display = "none";
  gameActions.innerHTML = "";
  renderScorebar(-1);
  gameCard.innerHTML = `<div class="pass-screen"><div class="pass-icon dice">🎲</div><h3>Ronde ${session.r + 1} dari ${session.rounds.length}</h3><p>Mengacak aktivitas…</p></div>`;
  kalixaSay(session.r === 0 ? "Siap-siap! Aktivitas diacak, jadi buka pikiranmu lebar-lebar." : "Ronde berikutnya diacak lagi. Apa ya yang muncul?");
  setTimeout(() => {
    if (token !== introToken) return;
    gameCard.innerHTML = `<div class="pass-screen"><div class="pass-icon">${info.icon}</div><h3>${info.name}</h3><p>${info.rule}</p></div>`;
    const btn = document.createElement("button");
    btn.className = "btn btn-primary";
    btn.textContent = "Mulai Ronde →";
    btn.onclick = startRound;
    gameActions.innerHTML = "";
    gameActions.appendChild(btn);
  }, 1100);
}

function startRound() {
  gameActions.innerHTML = "";
  const type = session.rounds[session.r];
  if (type === "quiz") startQuizRound();
  else if (type === "mission") startMissionRound();
  else startVocabRound();
}

function roundDone() {
  session.r++;
  if (session.r < session.rounds.length) showRoundIntro();
  else finishGroupGame();
}

function addContinueBtn(label) {
  gameActions.innerHTML = "";
  const btn = document.createElement("button");
  btn.className = "btn btn-primary";
  btn.textContent = label || "Lanjut →";
  btn.onclick = roundDone;
  gameActions.appendChild(btn);
}

// ---------- Round: Misi Tata Bahasa (cooperative, turn-based) ----------
let mission = null, mS = null, lastMissionId = null;

function startMissionRound() {
  const byLevel = GRAMMAR_MISSIONS.filter((m) => m.level === savedLevel);
  const options = byLevel.filter((m) => m.id !== lastMissionId);
  mission = randomFrom(options.length ? options : (byLevel.length ? byLevel : GRAMMAR_MISSIONS));
  lastMissionId = mission.id;
  mS = { turn: 0, tapped: new Set(), found: {}, wrong: 0, max: mission.max || 5 };
  kalixaSay("Misi dimulai! Ada kesalahan i’rab tersembunyi di paragraf ini. Cari bersama sebagai satu tim.");
  renderMission();
}

function renderMission() {
  const total = mission.tokens.filter((t) => t.fix).length;
  const p = groupPlayers[mS.turn];
  questionCounter.textContent = `${roundLabel()} · ${Object.keys(mS.found).length}/${total} ditemukan`;
  renderScorebar(mS.turn);
  gameFeedback.style.display = "none";
  gameActions.innerHTML = "";

  const words = mission.tokens.map((t, i) => {
    if (!hasArabic(t.t)) return `<span class="m-punct">${esc(t.t)}</span>`;
    if (i in mS.found) return `<span class="m-word found">${esc(t.fix)}<small>✓ ${esc(mS.found[i])}</small></span>`;
    if (mS.tapped.has(i)) return `<span class="m-word missed">${esc(t.t)}</span>`;
    return `<button type="button" class="m-word" data-i="${i}">${esc(t.t)}</button>`;
  }).join(" ");

  gameCard.innerHTML = `
    <div class="turn-banner">Giliran <strong>${esc(p.name)}</strong></div>
    <h3 class="mission-title">${esc(mission.title)}</h3>
    <p class="question-prompt">Ketuk satu kata yang menurutmu salah i’rab-nya. Ada ${total} kesalahan.</p>
    <div class="question-sentence mission-text">${words}</div>
    <div class="mission-lives">Kesempatan: ${"❤️".repeat(mS.max - mS.wrong)}${"🤍".repeat(mS.wrong)}</div>`;
  gameCard.querySelectorAll("button.m-word").forEach((b) => (b.onclick = () => missionTap(Number(b.dataset.i))));
}

function missionTap(i) {
  if (mS.tapped.has(i)) return;
  mS.tapped.add(i);
  const t = mission.tokens[i];
  const p = groupPlayers[mS.turn];
  const total = mission.tokens.filter((x) => x.fix).length;
  if (t.fix) {
    mS.found[i] = p.name;
    p.score++;
    kalixaSay(`Tepat, ${p.name}! «${t.t}» memang salah. Koreksinya: ${t.fix}.`);
  } else {
    mS.wrong++;
    kalixaSay(`«${t.t}» sudah benar, ${p.name}. Tim kehilangan satu kesempatan.`);
  }
  if (Object.keys(mS.found).length === total) return endMission(true);
  if (mS.wrong >= mS.max) return endMission(false);
  mS.turn = (mS.turn + 1) % groupPlayers.length;
  renderMission();
}

function endMission(won) {
  if (won) groupPlayers.forEach((p) => p.score++); // team bonus
  renderScorebar(-1);
  const rows = mission.tokens.map((t, i) => t.fix ? `<li class="${i in mS.found ? "ok" : "no"}"><span class="rv-ans" dir="rtl">${esc(t.t)} → ${esc(t.fix)}</span><span class="rv-name">${esc(t.why)}</span><span class="rv-mark">${i in mS.found ? "✓ " + esc(mS.found[i]) : "✗"}</span></li>` : "").join("");
  gameCard.innerHTML = `
    <div class="pass-screen">
      <div class="pass-icon">${won ? "🎉" : "🔎"}</div>
      <h3>${won ? "Misi Berhasil! +1 bonus tim" : "Misi Belum Berhasil"}</h3>
      <p>${won ? "Tim menemukan semua kesalahan." : "Kesempatan habis, tapi ini bahan belajar yang bagus."}</p>
    </div>
    <ul class="reveal-list">${rows}</ul>`;
  addContinueBtn();
  kalixaSay(won ? "Kerja tim yang luar biasa! Baca alasan tiap koreksi supaya makin kuat." : "Jangan menyerah! Baca koreksinya bersama sebelum lanjut.");
}

// ---------- Round: Vocabulary Exchange (each player contributes one word) ----------
const VOCAB_KEY = "lughoverse-group-vocab";
function loadVocab() { try { return JSON.parse(localStorage.getItem(VOCAB_KEY)) || []; } catch { return []; } }
function saveVocab(v) { localStorage.setItem(VOCAB_KEY, JSON.stringify(v.slice(-200))); }
let vS = null;

function startVocabRound() {
  vS = { i: 0, added: [] };
  renderVocabTurn();
}

function renderVocabTurn() {
  const p = groupPlayers[vS.i];
  questionCounter.textContent = `${roundLabel()} · Pemain ${vS.i + 1}/${groupPlayers.length}`;
  renderScorebar(vS.i);
  gameFeedback.style.display = "none";
  gameCard.innerHTML = `
    <div class="turn-banner">Giliran <strong>${esc(p.name)}</strong></div>
    <h3 class="mission-title">Tukar Kosakata</h3>
    <p class="question-prompt">Tulis satu kata Arab yang kamu tahu beserta artinya. Kata ini masuk ke koleksi bersama (+1 poin).</p>
    <div class="name-inputs">
      <input class="name-input" id="vocab-ar" dir="rtl" maxlength="30" placeholder="الكلمة بالعربية">
      <input class="name-input" id="vocab-meaning" maxlength="40" placeholder="Arti (Indonesia)">
      <input class="name-input" id="vocab-ex" dir="rtl" maxlength="80" placeholder="مثال جملة (opsional)">
    </div>`;
  gameActions.innerHTML = "";
  const skip = document.createElement("button");
  skip.className = "btn btn-secondary"; skip.textContent = "Lewati";
  skip.onclick = () => vocabNext();
  const save = document.createElement("button");
  save.className = "btn btn-primary"; save.textContent = "Simpan Kata";
  save.onclick = vocabSave;
  gameActions.append(skip, save);
  document.querySelectorAll(".name-input").forEach((el) => el.addEventListener("keydown", (e) => { if (e.key === "Enter") vocabSave(); }));
  kalixaSay(`Giliran ${p.name}. Kata apa yang ingin kamu bagikan?`);
}

function vocabSave() {
  const ar = document.getElementById("vocab-ar").value.trim();
  const m = document.getElementById("vocab-meaning").value.trim();
  const ex = document.getElementById("vocab-ex").value.trim();
  const p = groupPlayers[vS.i];
  if (!hasArabic(ar)) return showToast("Tulis kata dengan huruf Arab.");
  if (!m) return showToast("Isi artinya dulu.");
  const items = loadVocab();
  items.push({ ar, m, ex, by: p.name });
  saveVocab(items);
  vS.added.push({ ar, m, ex, by: p.name });
  p.score++;
  kalixaSay(randomFrom([`Kata baru dari ${p.name}! Koleksi makin kaya.`, `Bagus, ${p.name}. Terima kasih sudah berbagi mufradat.`, `Mufradat bertambah satu lagi!`]));
  vocabNext();
}

function vocabNext() {
  vS.i++;
  if (vS.i < groupPlayers.length) return renderVocabTurn();
  renderScorebar(-1);
  const rows = vS.added.map((v) => `<li><span class="v-ar" dir="rtl">${esc(v.ar)}</span><span class="v-mean">${esc(v.m)}</span>${v.ex ? `<span class="v-ex" dir="rtl">${esc(v.ex)}</span>` : ""}<small>oleh ${esc(v.by)}</small></li>`).join("");
  gameCard.innerHTML = `
    <div class="pass-screen"><div class="pass-icon">📖</div><h3>${vS.added.length ? "Kata yang terkumpul" : "Belum ada kata terkumpul"}</h3><p>Total koleksi di perangkat ini: ${loadVocab().length} kata.</p></div>
    ${vS.added.length ? `<ul class="vocab-list">${rows}</ul>` : ""}`;
  addContinueBtn();
  kalixaSay(vS.added.length ? "Koleksi kita bertambah! Ayo lanjut ke ronde berikutnya." : "Tidak apa-apa, lain kali ya. Lanjut ke ronde berikutnya!");
}

// ---------- Events ----------
document.addEventListener("DOMContentLoaded", () => {
  const sec = document.querySelector("#lobby-screen .section");
  if (sec) sec.style.display = "none";

  const heroP = document.querySelector(".game-hero p");
  const eyebrow = document.querySelector(".game-hero .eyebrow");
  if (heroP) heroP.textContent = isGroupMode
    ? "Mode kelompok: 2–4 pemain bergiliran di satu perangkat. Aktivitas diacak: kuis, misi tata bahasa, dan tukar kosakata. Siapa poin tertingginya?"
    : "Latihan Nahwu langsung dengan 5 soal acak dari berbagai jenis permainan.";
  if (eyebrow && isGroupMode) eyebrow.textContent = "BELAJAR KELOMPOK";

  if (heroP && !document.getElementById("level-note")) {
    const note = document.createElement("p");
    note.id = "level-note";
    note.className = "level-note";
    note.textContent = savedLevel === "MA"
      ? "Tingkat MA — soal lebih sulit: inna & kana, mutsanna dan jamak, asmaul khamsah, nashab & jazm fi'il, hal, na'at, serta kalimat tanpa harakat. Poin XP lebih besar."
      : "Tingkat MTs — kaidah dasar: fa'il, maf'ul bih, huruf jar, mubtada' & khabar, serta jumlah ismiyyah dan fi'liyyah.";
    heroP.after(note);
  }

  const heroDiv = document.querySelector(".game-hero > div");
  if (heroDiv && !document.getElementById("btn-start-now")) {
    const btn = document.createElement("button");
    btn.id = "btn-start-now";
    btn.className = "btn btn-primary";
    btn.style.marginTop = "18px";
    btn.innerHTML = isGroupMode ? "Mulai Belajar Kelompok <span>→</span>" : "Mulai Latihan (5 Soal) <span>→</span>";
    btn.onclick = isGroupMode ? showGroupSetup : startMixedGame;
    heroDiv.appendChild(btn);
  }
});

document.getElementById("btn-exit-game")?.addEventListener("click", () => {
  if (isGroupMode && !confirm("Keluar dari permainan? Skor pemain akan hilang.")) return;
  showLobby();
});
document.getElementById("btn-play-again")?.addEventListener("click", startMixedGame);
document.getElementById("btn-back-to-lobby")?.addEventListener("click", showLobby);

document.getElementById("btn-setup-back")?.addEventListener("click", showLobby);
document.getElementById("btn-group-start")?.addEventListener("click", () => { collectPlayers(); startGroupSession(); });
document.getElementById("btn-group-again")?.addEventListener("click", () => { clearConfetti(); startGroupSession(); });
document.getElementById("btn-group-new")?.addEventListener("click", () => { clearConfetti(); showGroupSetup(); });
document.getElementById("btn-group-lobby")?.addEventListener("click", showLobby);

console.log("Nahwu ready — mode:", currentMode);
