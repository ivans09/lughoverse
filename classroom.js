// LUGHOVERSE - Ruang Guru (prototipe)
// Room state lives in localStorage and syncs across tabs of the same browser.
// To go multi-device, replace getRoom/saveRoom with calls to a server (Firebase, Supabase, WebSocket).

const $ = (id) => document.getElementById(id);
const PREFIX = "lughoverse-room-";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let role = null, code = null, myId = null;

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

// ---------- Question bank (normalized from nahwu-data.js) ----------
function normalize(q) {
  const base = { id: q.type + "-" + q.id, explanation: q.explanation, level: q.level };
  if (q.type === "benar-salah")
    return { ...base, kind: "Benar / Salah", text: q.statement, hint: "Apakah pernyataan ini benar atau salah?", options: ["BENAR", "SALAH"], correct: q.correct ? 0 : 1 };
  if (q.type === "tandai-fungsi")
    return { ...base, kind: "Tandai Fungsi", text: q.sentence, hint: "Pilih kata yang berfungsi sebagai " + q.targetLabel, options: q.words, correct: q.words.indexOf(q.target) };
  if (q.type === "identifikasi-jumlah")
    return { ...base, kind: "Jenis Jumlah", text: q.sentence, hint: "Jenis jumlah apakah kalimat ini?", options: q.options.map((o) => o.text), correct: q.options.findIndex((o) => o.correct) };
  return { ...base, kind: "Pilih I’rab", text: q.sentence, hint: "Apa hukum i’rab dari kata: " + q.word, options: q.options.map((o) => o.text), correct: q.options.findIndex((o) => o.correct) };
}
const BANK = (typeof ALL_NAHWU_QUESTIONS !== "undefined" ? ALL_NAHWU_QUESTIONS : []).map(normalize);
const qById = (id) => BANK.find((q) => q.id === id);

// ---------- Class-wide results ----------
function dist(c, q) {
  const counts = q.options.map(() => 0);
  Object.values(c.answers).forEach((i) => { if (counts[i] !== undefined) counts[i]++; });
  return { counts, n: Object.keys(c.answers).length };
}
const pct = (k, n) => (n ? Math.round((k / n) * 100) : 0);

// ---------- Room storage ----------
function getRoom(c) { try { return JSON.parse(localStorage.getItem(PREFIX + c)); } catch { return null; } }
function saveRoom(r) { localStorage.setItem(PREFIX + r.code, JSON.stringify(r)); }
function mutate(fn) {
  const r = getRoom(code);
  if (!r) return null;
  fn(r);
  saveRoom(r);
  render(r);
  return r;
}
window.addEventListener("storage", (e) => { if (code && e.key === PREFIX + code) render(getRoom(code)); });

function genCode() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let c;
  do { c = Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join(""); } while (getRoom(c));
  return c;
}
const uid = () => Math.random().toString(36).slice(2, 10);

function show(view) {
  ["entry", "teacher", "student"].forEach((v) => $("view-" + v).classList.toggle("hidden", v !== view));
}

// ---------- Entry actions ----------
$("btn-create").onclick = () => {
  const name = $("teacher-name").value.trim();
  if (!name) return toast("Isi nama guru dulu.");
  code = genCode();
  role = "teacher";
  myId = "teacher";
  saveRoom({ code, teacher: name, status: "open", meetLink: "", announcement: "", qCount: 0, students: {}, current: null });
  sessionStorage.setItem("lughoverse-session", JSON.stringify({ role, code, myId }));
  show("teacher");
  render(getRoom(code));
};

$("btn-join").onclick = () => {
  const name = $("student-name").value.trim();
  const c = $("join-code").value.trim().toUpperCase();
  if (!name || !c) return toast("Isi nama dan kode ruang.");
  const r = getRoom(c);
  if (!r) return toast("Ruang tidak ditemukan.");
  if (r.status !== "open") return toast("Kelas ini sudah berakhir.");
  code = c; role = "student"; myId = uid();
  mutate((room) => { room.students[myId] = { name, score: 0 }; });
  sessionStorage.setItem("lughoverse-session", JSON.stringify({ role, code, myId }));
  show("student");
  render(getRoom(code));
};

$("btn-copy").onclick = () => { navigator.clipboard?.writeText(code).then(() => toast("Kode disalin.")).catch(() => toast("Kode: " + code)); };
$("btn-end").onclick = () => { if (confirm("Akhiri kelas untuk semua siswa?")) { mutate((r) => { r.status = "ended"; }); } };
$("btn-announce").onclick = () => { const v = $("t-announce").value.trim(); mutate((r) => { r.announcement = v; }); toast("Pengumuman dikirim."); };
$("btn-meet").onclick = () => {
  const v = $("t-meet").value.trim();
  if (v && !/^https:\/\//i.test(v)) return toast("Link harus diawali https://");
  mutate((r) => { r.meetLink = v; });
  toast("Link video disimpan.");
};
$("btn-leave").onclick = () => leave();

function leave() {
  if (role === "student" && code) mutate((r) => { delete r.students[myId]; });
  sessionStorage.removeItem("lughoverse-session");
  role = code = myId = null;
  show("entry");
}

// ---------- Teacher actions ----------
function sendQuestion(qid) {
  mutate((r) => { r.qCount++; r.current = { qid, phase: "answering", answers: {}, no: r.qCount }; });
}
function reveal() {
  mutate((r) => {
    const c = r.current;
    if (!c || c.phase !== "answering") return;
    const q = qById(c.qid);
    Object.entries(c.answers).forEach(([id, idx]) => { if (idx === q.correct && r.students[id]) r.students[id].score += 10; });
    c.phase = "revealed";
  });
}
function clearQuestion() { mutate((r) => { r.current = null; }); }

// ---------- Student action ----------
function answer(idx) {
  mutate((r) => {
    const c = r.current;
    if (c && c.phase === "answering" && !(myId in c.answers) && r.students[myId]) c.answers[myId] = idx;
  });
}

// ---------- Render ----------
function render(r) {
  if (!r) { if (role) { toast("Ruang tidak tersedia."); leave(); } return; }
  if (role === "teacher") renderTeacher(r);
  else if (role === "student") renderStudent(r);
  renderActivities(r);
}

function ranking(r) {
  return Object.entries(r.students).map(([id, s]) => ({ id, ...s })).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

function renderBank() {
  const lv = $("bank-level").value;
  const bank = $("t-bank");
  bank.innerHTML = "";
  BANK.filter((q) => lv === "all" || q.level === lv).forEach((q) => {
    const row = document.createElement("div");
    row.className = "cr-bank-item";
    row.innerHTML = `<small>${esc(q.level)} · ${esc(q.kind.toUpperCase())}</small><span class="t">${esc(q.text)}</span>`;
    const b = document.createElement("button");
    b.className = "btn btn-secondary btn-sm";
    b.textContent = "Kirim";
    b.onclick = () => sendQuestion(q.id);
    row.appendChild(b);
    bank.appendChild(row);
  });
}

function renderTeacher(r) {
  $("t-code").textContent = r.code;
  $("t-count").textContent = Object.keys(r.students).length;
  if (document.activeElement !== $("t-meet")) $("t-meet").value = r.meetLink || "";

  // live question
  const live = $("t-live");
  const c = r.current;
  if (r.status === "ended") {
    live.innerHTML = '<div class="cr-empty">Kelas telah diakhiri.</div>';
  } else if (!c) {
    live.innerHTML = '<div class="cr-empty">Belum ada soal aktif. Pilih soal dari Bank Soal.</div>';
  } else {
    const q = qById(c.qid);
    const total = Object.keys(r.students).length;
    const n = Object.keys(c.answers).length;
    const D = dist(c, q);
    const opts = q.options.map((o, i) => `<div class="option-btn dist ${c.phase === "revealed" && i === q.correct ? "correct" : ""}" style="cursor:default;--pct:${pct(D.counts[i], D.n)}%">${esc(o)} <small class="dist-n">${D.counts[i]}</small></div>`).join("");
    live.innerHTML = `
      <span class="cr-kind">SOAL ${c.no} · ${esc(q.kind.toUpperCase())}</span>
      <div class="question-sentence" style="margin-top:10px">${esc(q.text)}</div>
      <p class="cr-hint">${esc(q.hint)}</p>
      <div class="options-list">${opts}</div>
      <div class="cr-meter">Terjawab: ${n} / ${total}</div>${c.phase === "revealed" ? `<div class="cr-meter">${pct(D.counts[q.correct], D.n)}% kelas menjawab benar</div>` : ""}
      ${c.phase === "revealed" ? `<div class="game-feedback correct" style="display:block">${esc(q.explanation)}</div>` : ""}
      <div class="game-actions" style="justify-content:flex-start">
        ${c.phase === "answering" ? '<button class="btn btn-primary btn-sm" id="b-reveal">Tampilkan Jawaban</button>' : ""}
        <button class="btn btn-secondary btn-sm" id="b-clear">Tutup Soal</button>
      </div>`;
    $("b-reveal")?.addEventListener("click", reveal);
    $("b-clear").addEventListener("click", clearQuestion);
  }

  // bank (render once; filter by level)
  const bank = $("t-bank");
  if (!bank.dataset.ready) {
    bank.dataset.ready = "1";
    $("bank-level").onchange = renderBank;
    renderBank();
  }

  // students
  const list = $("t-students");
  const rank = ranking(r);
  list.innerHTML = rank.length
    ? rank.map((s) => {
        const done = c && s.id in c.answers;
        return `<li><span>${esc(s.name)}</span><span class="st ${done ? "done" : ""}">${c ? (done ? "sudah menjawab" : "menunggu") : ""}</span><span class="score">${s.score}</span></li>`;
      }).join("")
    : '<li><span class="st">Belum ada siswa. Bagikan kode ruang.</span></li>';
}

function renderStudent(r) {
  $("s-code").textContent = r.code;
  $("s-teacher").textContent = r.teacher;
  const me = r.students[myId];
  $("s-score").textContent = me ? me.score : 0;

  const meet = $("s-meet");
  if (r.meetLink && /^https:\/\//i.test(r.meetLink)) { meet.href = r.meetLink; meet.classList.remove("hidden"); } else meet.classList.add("hidden");

  const banner = $("s-banner");
  banner.classList.toggle("hidden", !r.announcement);
  banner.textContent = r.announcement ? "📢 " + r.announcement : "";

  const box = $("s-question");
  const c = r.current;
  if (r.status === "ended") {
    box.innerHTML = '<div class="cr-wait"><span class="dot">🏁</span>Kelas telah berakhir. Terima kasih sudah belajar!</div>';
  } else if (!c) {
    box.innerHTML = '<div class="cr-wait"><span class="dot">⏳</span>Menunggu guru mengirim soal…</div>';
  } else {
    const q = qById(c.qid);
    const mine = c.answers[myId];
    const D = dist(c, q);
    const revealed = c.phase === "revealed";
    const opts = q.options.map((o, i) => {
      let cls = "option-btn";
      if (revealed) { if (i === q.correct) cls += " correct"; else if (i === mine) cls += " wrong"; }
      else if (i === mine) cls += " selected";
      if (revealed) cls += " dist";
      return `<button class="${cls}" data-i="${i}" ${revealed ? `style="--pct:${pct(D.counts[i], D.n)}%"` : ""} ${mine !== undefined || revealed ? "disabled" : ""}>${esc(o)}${revealed ? ` <small class="dist-n">${D.counts[i]}</small>` : ""}</button>`;
    }).join("");
    let status = "";
    if (!revealed && mine !== undefined) status = '<div class="cr-meter">Jawabanmu terkirim. Menunggu guru…</div>';
    if (revealed) status = `<div class="game-feedback ${mine === q.correct ? "correct" : "wrong"}" style="display:block"><strong>${mine === q.correct ? "✓ Benar! +10" : mine === undefined ? "Kamu belum menjawab" : "✗ Belum tepat"}</strong>${esc(q.explanation)}</div>`;
    box.innerHTML = `
      <span class="cr-kind">SOAL ${c.no} · ${esc(q.kind.toUpperCase())}</span>
      <div class="question-sentence" style="margin-top:10px">${esc(q.text)}</div>
      <p class="cr-hint">${esc(q.hint)}</p>
      <div class="options-list">${opts}</div>${revealed ? `<div class="cr-meter">${pct(D.counts[q.correct], D.n)}% kelas menjawab benar</div>` : ""}${status}`;
    box.querySelectorAll("button[data-i]").forEach((b) => (b.onclick = () => answer(Number(b.dataset.i))));
  }

  $("s-board").innerHTML = ranking(r).map((s, i) => `<li><span>${i + 1}. ${esc(s.name)}${s.id === myId ? " (kamu)" : ""}</span><span class="score">${s.score}</span></li>`).join("");
}

// ---------- Activities: tabs, Papan I’rab, Tukar Kosakata ----------
const sentenceById = (id) => BOARD_SENTENCES.find((s) => s.id === id);

function renderActivities(r) {
  const act = r.activity || "quiz";
  if (role === "teacher") {
    $("t-act-quiz").classList.toggle("hidden", act !== "quiz");
    $("t-act-board").classList.toggle("hidden", act !== "board");
    $("t-act-vocab").classList.toggle("hidden", act !== "vocab");
    document.querySelectorAll("#t-tabs button").forEach((b) => b.classList.toggle("active", b.dataset.act === act));
    const pk = $("board-picker");
    if (!pk.dataset.ready) {
      pk.dataset.ready = "1";
      BOARD_SENTENCES.forEach((s) => {
        const row = document.createElement("div");
        row.className = "cr-bank-item";
        row.innerHTML = `<small>${esc(s.level)}</small><span class="t">${esc(s.words.map((w) => w.t).join(" "))}</span>`;
        const b = document.createElement("button");
        b.className = "btn btn-secondary btn-sm";
        b.textContent = "Kirim";
        b.onclick = () => sendBoard(s.id);
        row.appendChild(b);
        pk.appendChild(row);
      });
    }
  } else {
    $("s-question").classList.toggle("hidden", act !== "quiz");
    $("s-act-board").classList.toggle("hidden", act !== "board");
    $("s-act-vocab").classList.toggle("hidden", act !== "vocab");
  }
  if (act === "board") renderBoard(r);
  if (act === "vocab") renderVocab(r);
}

document.querySelectorAll("#t-tabs button").forEach((b) => (b.onclick = () => mutate((r) => { r.activity = b.dataset.act; })));

function sendBoard(sid) { mutate((r) => { r.board = { sid, marks: {}, phase: "open", notes: [] }; r.activity = "board"; }); }
function markWord(i, k) { mutate((r) => { const b = r.board; if (b && b.phase === "open" && r.students[myId]) (b.marks[myId] = b.marks[myId] || {})[i] = k; }); }
function revealBoard() {
  mutate((r) => {
    const b = r.board;
    if (!b || b.phase !== "open") return;
    const s = sentenceById(b.sid);
    Object.entries(b.marks).forEach(([id, m]) => { if (r.students[id]) s.words.forEach((w, i) => { if (m[i] === w.a) r.students[id].score += 5; }); });
    b.phase = "revealed";
  });
}
function addNote(p) {
  const inp = $(p + "-note");
  const t = inp.value.trim();
  if (!t) return;
  inp.value = "";
  mutate((r) => {
    if (!r.board) return;
    const n = role === "teacher" ? r.teacher + " (guru)" : (r.students[myId] ? r.students[myId].name : "?");
    r.board.notes.push({ n, t: t.slice(0, 100) });
    r.board.notes = r.board.notes.slice(-30);
  });
}
["t", "s"].forEach((p) => {
  $(p + "-note-btn").onclick = () => addNote(p);
  $(p + "-note").addEventListener("keydown", (e) => { if (e.key === "Enter") addNote(p); });
  $(p + "-v-add").onclick = () => addVocab(p);
});

function renderBoard(r) {
  const p = role === "teacher" ? "t" : "s";
  const live = $(p + "-board-live");
  const b = r.board;
  if (!b) {
    live.innerHTML = `<div class="cr-empty">${role === "teacher" ? "Pilih kalimat dari daftar untuk dikirim ke papan." : "Menunggu guru mengirim kalimat…"}</div>`;
    $(p + "-board-notes").innerHTML = "";
    return;
  }
  const s = sentenceById(b.sid);
  const revealed = b.phase === "revealed";
  const my = b.marks[myId] || {};
  const statuses = s.statuses || BOARD_STATUS_MTS;
  const nMarked = Object.keys(b.marks).length;
  const words = s.words.map((w, i) => {
    const counts = {};
    statuses.forEach((k) => (counts[k] = 0));
    Object.values(b.marks).forEach((m) => { if (m[i]) counts[m[i]]++; });
    const showTally = role === "teacher" || my[i] !== undefined || revealed;
    const chips = Object.keys(counts).filter((k) => counts[k] > 0).map((k) => `<span class="chip ${revealed && k === w.a ? "right" : ""}">${BOARD_STATUS[k]} ${counts[k]}</span>`).join("");
    const opts = role === "student" && !revealed
      ? `<div class="bw-opts">${statuses.map((k) => `<button class="bw-opt ${my[i] === k ? "on" : ""}" data-i="${i}" data-k="${k}">${BOARD_STATUS[k]}</button>`).join("")}</div>` : "";
    const mine = revealed && role === "student" ? (my[i] === w.a ? " ok" : " no") : "";
    return `<div class="bw"><div class="bw-word${mine}">${esc(w.t)}</div>${opts}${showTally ? `<div class="bw-tally">${chips}</div>` : ""}${revealed ? `<div class="bw-key">${BOARD_STATUS[w.a]}</div>` : ""}</div>`;
  }).join("");
  const ctl = role === "teacher"
    ? `<div class="cr-meter">Sudah menandai: ${nMarked} / ${Object.keys(r.students).length}</div><div class="game-actions" style="justify-content:flex-start;margin-top:0">${revealed ? "" : '<button class="btn btn-primary btn-sm" id="b-board-reveal">Tampilkan Kunci</button>'}<button class="btn btn-secondary btn-sm" id="b-board-close">Tutup Papan</button></div>`
    : (revealed ? '<div class="cr-meter">Kunci ditampilkan. Setiap tanda benar = +5.</div>' : '<div class="cr-hint">Pilih kedudukan tiap kata. Hasil kelas muncul setelah kamu menandai.</div>');
  live.innerHTML = `<div class="bw-row" dir="rtl">${words}</div>${ctl}`;
  live.querySelectorAll(".bw-opt").forEach((o) => (o.onclick = () => markWord(Number(o.dataset.i), o.dataset.k)));
  $("b-board-reveal")?.addEventListener("click", revealBoard);
  $("b-board-close")?.addEventListener("click", () => mutate((x) => { x.board = null; }));
  $(p + "-board-notes").innerHTML = b.notes.map((n) => `<li><strong>${esc(n.n)}</strong> ${esc(n.t)}</li>`).join("");
}

function renderVocab(r) {
  const p = role === "teacher" ? "t" : "s";
  const items = r.vocab || [];
  const list = $(p + "-v-list");
  list.innerHTML = items.length
    ? items.slice().reverse().map((v) => `<li><div><span class="v-ar" dir="rtl">${esc(v.ar)}</span> <span class="v-mean">${esc(v.m)}</span>${v.ex ? `<div class="v-ex" dir="rtl">${esc(v.ex)}</div>` : ""}<small>oleh ${esc(v.by)}</small></div>${role === "teacher" || v.uid === myId ? `<button class="v-del" data-id="${v.id}" aria-label="Hapus kata">✕</button>` : ""}</li>`).join("")
    : '<li class="cr-empty">Belum ada kata. Jadilah yang pertama!</li>';
  list.querySelectorAll(".v-del").forEach((b) => (b.onclick = () => mutate((x) => { x.vocab = (x.vocab || []).filter((v) => v.id !== b.dataset.id); })));
}

function addVocab(p) {
  const ar = $(p + "-v-ar").value.trim(), m = $(p + "-v-mean").value.trim(), ex = $(p + "-v-ex").value.trim();
  if (!/[\u0600-\u06FF]/.test(ar)) return toast("Tulis kata dengan huruf Arab.");
  if (!m) return toast("Isi artinya dulu.");
  let ok = true;
  mutate((r) => {
    r.vocab = r.vocab || [];
    if (r.vocab.length >= 100 || (role === "student" && r.vocab.filter((v) => v.uid === myId).length >= 10)) { ok = false; return; }
    r.vocab.push({ id: uid(), ar: ar.slice(0, 30), m: m.slice(0, 40), ex: ex.slice(0, 80), by: role === "teacher" ? r.teacher : (r.students[myId] ? r.students[myId].name : "?"), uid: myId });
  });
  if (!ok) return toast("Batas jumlah kata tercapai.");
  ["ar", "mean", "ex"].forEach((k) => ($(p + "-v-" + k).value = ""));
  toast("Kata ditambahkan.");
}

// ---------- Restore session on refresh ----------
(function restore() {
  try {
    const s = JSON.parse(sessionStorage.getItem("lughoverse-session"));
    if (!s) return;
    const r = getRoom(s.code);
    if (!r || (s.role === "student" && !r.students[s.myId])) return sessionStorage.removeItem("lughoverse-session");
    role = s.role; code = s.code; myId = s.myId;
    show(role);
    render(r);
  } catch {}
})();
