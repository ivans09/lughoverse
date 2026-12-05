// LUGHOVERSE — Realistic Cinematic Opening (Biomechanical Bird Wing Kinematics, Vortex Dust & 3D Parallax)
const introScreen = document.getElementById("intro-screen");
const introSkip = document.getElementById("intro-skip");
const introStage = document.getElementById("intro-stage");
const introCanvas = document.getElementById("intro-canvas");
const introFlight = document.getElementById("intro-flight");
const birdBodyDynamics = document.getElementById("bird-body-dynamics");
const wingRigLeft = document.getElementById("wing-rig-left");
const wingRigRight = document.getElementById("wing-rig-right");
const wingOuterLeft = document.querySelector(".wing-outer-pivot-left");
const wingOuterRight = document.querySelector(".wing-outer-pivot-right");
const specLeft = document.querySelector(".wing-specular-left");
const specRight = document.querySelector(".wing-specular-right");

let introFinished = false;
let particleAnimId = null;

function initIntroParticles() {
  if (!introCanvas) return;
  const ctx = introCanvas.getContext("2d");
  if (!ctx) return;

  let width = (introCanvas.width = window.innerWidth);
  let height = (introCanvas.height = window.innerHeight);

  const handleResize = () => {
    if (!introCanvas) return;
    width = introCanvas.width = window.innerWidth;
    height = introCanvas.height = window.innerHeight;
  };
  window.addEventListener("resize", handleResize, { passive: true });

  // Multi-depth stars + warm golden atmospheric dust motes
  const stars = Array.from({ length: 115 }, () => {
    const depth = Math.random();
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.5 + depth * 1.6,
      depth,
      alpha: 0.25 + depth * 0.75,
      twinkleSpeed: 0.012 + Math.random() * 0.025,
      twinklePhase: Math.random() * Math.PI * 2,
      isGold: Math.random() > 0.72,
      vx: -(0.06 + depth * 0.22),
      vy: 0.02 + depth * 0.08
    };
  });

  // Floating golden dust motes
  const motes = Array.from({ length: 42 }, () => ({
    x: width * (0.2 + Math.random() * 0.6),
    y: height * (0.15 + Math.random() * 0.7),
    radius: 0.8 + Math.random() * 2.1,
    alpha: 0.1 + Math.random() * 0.45,
    driftAngle: Math.random() * Math.PI * 2,
    driftSpeed: 0.15 + Math.random() * 0.35
  }));

  // Wingtip air-vortex sparkles shed during power downstrokes
  const vortexParticles = [];
  const startTime = performance.now();

  function spawnWingtipVortex(sideSign, intensity) {
    if (!introFlight || vortexParticles.length > 95) return;
    const rect = introFlight.getBoundingClientRect();
    if (rect.width < 40 || rect.top < -100 || rect.top > height + 100) return;

    const tipX = rect.left + rect.width * (sideSign < 0 ? 0.08 : 0.92);
    const tipY = rect.top + rect.height * 0.32;

    for (let i = 0; i < 2; i++) {
      vortexParticles.push({
        x: tipX + (Math.random() - 0.5) * 18,
        y: tipY + (Math.random() - 0.5) * 14,
        vx: sideSign * (0.6 + Math.random() * 1.4) + (Math.random() - 0.5) * 0.6,
        vy: 1.4 + Math.random() * 2.2 * intensity,
        size: 1.1 + Math.random() * 2.0,
        life: 1.0,
        decay: 0.018 + Math.random() * 0.016,
        isEmerald: Math.random() > 0.68
      });
    }
  }

  /**
   * Computes asymmetric bird wingstroke kinematics:
   * - Fast, powerful downstroke (42% of cycle) with full wing extension & pronation
   * - Slower, graceful upstroke (58% of cycle) where the wrist folds inward to cut air drag
   * - Outer primary feathers lag behind the inner wing by ~0.55 rad (whip-like aerodynamic flex)
   * - Flight cadence adapts naturally: rapid wingbeats on entry/ascent, majestic slow glide while hovering
   */
  function updateBirdWingKinematics(elapsedSec) {
    if (!wingRigLeft || !wingRigRight || !wingOuterLeft || !wingOuterRight) return;

    // Flight phase envelope (12.6s total sequence)
    let targetFreq = 1.18; // Hz (wingbeats per second)
    let amplitude = 1.0;

    if (elapsedSec < 4.6) {
      // Swooping approach: energetic beats easing into arrival flare
      const t = elapsedSec / 4.6;
      targetFreq = 1.55 - 0.62 * Math.pow(t, 1.4);
      amplitude = 1.05 - 0.25 * Math.pow(t, 2);
    } else if (elapsedSec < 7.2) {
      // Majestic hover & slow glide while title reveals
      targetFreq = 0.82;
      amplitude = 0.68;
    } else {
      // Ascent takeoff: powerful accelerating beats
      const t = Math.min(1, (elapsedSec - 7.2) / 3.5);
      targetFreq = 0.82 + 0.95 * Math.pow(t, 1.3);
      amplitude = 0.72 + 0.38 * t;
    }

    // Integrate smooth phase angle
    updateBirdWingKinematics.phase =
      (updateBirdWingKinematics.phase || 0) + (1 / 60) * targetFreq * Math.PI * 2;
    const rawPhase = updateBirdWingKinematics.phase % (Math.PI * 2);

    // Asymmetric avian stroke waveform:
    // Downstroke: 0 -> 0.42 * 2PI (fast power stroke)
    // Upstroke:   0.42 * 2PI -> 2PI (folded recovery stroke)
    const split = Math.PI * 2 * 0.42;
    let strokeAngle; // +1 = top of upstroke, -1 = bottom of downstroke
    let isDownstroke = false;
    let strokeVelocity = 0;

    if (rawPhase < split) {
      const u = rawPhase / split; // 0..1 during downstroke
      strokeAngle = Math.cos(u * Math.PI); // +1 -> -1
      strokeVelocity = Math.sin(u * Math.PI);
      isDownstroke = true;
    } else {
      const u = (rawPhase - split) / (Math.PI * 2 - split); // 0..1 during upstroke
      strokeAngle = -Math.cos(u * Math.PI); // -1 -> +1
      strokeVelocity = -Math.sin(u * Math.PI) * 0.7;
    }

    // Delayed phase for outer wrist/primary feathers (realistic aeroelastic lag)
    const lagPhase = (rawPhase - 0.58 + Math.PI * 2) % (Math.PI * 2);
    let outerAngle;
    if (lagPhase < split) {
      outerAngle = Math.cos((lagPhase / split) * Math.PI);
    } else {
      outerAngle = -Math.cos(((lagPhase - split) / (Math.PI * 2 - split)) * Math.PI);
    }

    // Inner shoulder kinematics (dihedral sweep, forward/back stroke, feather pitch)
    const innerFlapZ = strokeAngle * 19 * amplitude;          // Up/down dihedral angle
    const innerSweepY = strokeAngle * 24 * amplitude;         // 3D depth sweep
    const innerPitchX = -strokeAngle * 14 * amplitude;        // Aerodynamic angle of attack
    // During upstroke, bird folds wing slightly inward (lower span) to reduce air resistance
    const foldCompression = strokeAngle > 0 ? 1 - 0.08 * strokeAngle * amplitude : 1 + 0.03 * (-strokeAngle) * amplitude;

    // Outer wrist & primary feather whip (bends downward during upstroke, snaps upward at bottom of downstroke)
    const wristBendZ = (outerAngle - strokeAngle * 0.55) * 22 * amplitude;
    const wristTwistY = outerAngle * 18 * amplitude;
    const wristFeatherPitch = -outerAngle * 15 * amplitude;

    wingRigLeft.style.transform =
      `rotateZ(${(-innerFlapZ).toFixed(2)}deg) rotateY(${(-innerSweepY).toFixed(2)}deg) rotateX(${innerPitchX.toFixed(2)}deg) scaleX(${foldCompression.toFixed(3)})`;
    wingRigRight.style.transform =
      `rotateZ(${innerFlapZ.toFixed(2)}deg) rotateY(${innerSweepY.toFixed(2)}deg) rotateX(${innerPitchX.toFixed(2)}deg) scaleX(${foldCompression.toFixed(3)})`;

    wingOuterLeft.style.transform =
      `rotateZ(${(-wristBendZ).toFixed(2)}deg) rotateY(${(-wristTwistY).toFixed(2)}deg) rotateX(${wristFeatherPitch.toFixed(2)}deg)`;
    wingOuterRight.style.transform =
      `rotateZ(${wristBendZ.toFixed(2)}deg) rotateY(${wristTwistY.toFixed(2)}deg) rotateX(${wristFeatherPitch.toFixed(2)}deg)`;

    // Inertial body lift: crest rises subtly during the power downstroke and settles during upstroke
    if (birdBodyDynamics) {
      const bodyLiftY = strokeAngle * 9.5 * amplitude; // Negative when strokeAngle < 0 (rises on downstroke)
      const bodyPitchX = -strokeVelocity * 3.2 * amplitude;
      birdBodyDynamics.style.transform = `translate3d(0, ${bodyLiftY.toFixed(2)}px, 0) rotateX(${bodyPitchX.toFixed(2)}deg)`;
    }

    // Specular gold highlight catches light as wings angle upward/forward
    const glintOpacity = Math.max(0.12, Math.min(0.62, 0.34 + strokeAngle * 0.24));
    if (specLeft) specLeft.style.opacity = glintOpacity.toFixed(2);
    if (specRight) specRight.style.opacity = glintOpacity.toFixed(2);

    // Shed golden air-vortex particles from wingtips on strong downstrokes
    if (isDownstroke && strokeVelocity > 0.65 && elapsedSec < 10.6 && Math.random() < 0.55) {
      spawnWingtipVortex(-1, strokeVelocity * amplitude);
      spawnWingtipVortex(1, strokeVelocity * amplitude);
    }
  }

  function render(now) {
    if (introFinished) {
      window.removeEventListener("resize", handleResize);
      return;
    }

    const elapsedSec = (now - startTime) / 1000;
    updateBirdWingKinematics(elapsedSec);

    ctx.clearRect(0, 0, width, height);

    // Draw drifting parallax stars
    for (const s of stars) {
      s.x += s.vx;
      s.y += s.vy;
      if (s.x < -10) s.x = width + 10;
      if (s.y > height + 10) s.y = -10;

      s.twinklePhase += s.twinkleSpeed;
      const currentAlpha = s.alpha * (0.65 + 0.35 * Math.sin(s.twinklePhase));

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = s.isGold
        ? `rgba(233, 184, 91, ${currentAlpha.toFixed(3)})`
        : `rgba(220, 245, 236, ${currentAlpha.toFixed(3)})`;
      ctx.fill();
    }

    // Draw soft out-of-focus golden dust motes
    for (const m of motes) {
      m.driftAngle += 0.01;
      m.x += Math.cos(m.driftAngle) * m.driftSpeed;
      m.y -= m.driftSpeed * 0.6;
      if (m.y < -15) {
        m.y = height + 15;
        m.x = width * (0.2 + Math.random() * 0.6);
      }

      const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius * 2.8);
      grad.addColorStop(0, `rgba(255, 226, 154, ${m.alpha.toFixed(3)})`);
      grad.addColorStop(1, "rgba(255, 226, 154, 0)");

      ctx.beginPath();
      ctx.arc(m.x, m.y, m.radius * 2.8, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    // Draw wingtip air-vortex sparkles
    for (let i = vortexParticles.length - 1; i >= 0; i--) {
      const p = vortexParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.97;
      p.vy *= 0.98;
      p.life -= p.decay;

      if (p.life <= 0) {
        vortexParticles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fillStyle = p.isEmerald
        ? `rgba(100, 231, 189, ${(p.life * 0.65).toFixed(3)})`
        : `rgba(255, 222, 145, ${(p.life * 0.75).toFixed(3)})`;
      ctx.fill();
    }

    particleAnimId = requestAnimationFrame(render);
  }

  particleAnimId = requestAnimationFrame(render);
}

// Subtle camera parallax response to mouse movement
function handleIntroParallax(event) {
  if (introFinished || !introStage) return;
  const nx = (event.clientX / window.innerWidth - 0.5) * 2;
  const ny = (event.clientY / window.innerHeight - 0.5) * 2;
  introStage.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0) rotateY(${(nx * 3.5).toFixed(2)}deg) rotateX(${(-ny * 3).toFixed(2)}deg)`;
}

function finishIntro() {
  if (introFinished || !introScreen) return;
  introFinished = true;
  if (particleAnimId) cancelAnimationFrame(particleAnimId);
  window.removeEventListener("mousemove", handleIntroParallax);
  introScreen.classList.add("is-leaving");
  document.body.classList.remove("intro-active");
  window.setTimeout(() => introScreen.remove(), 1150);
}

// Intro plays only once per visit (when the app is first opened).
// sessionStorage keeps the flag while the tab is open, so going back to the
// homepage from other pages does not replay it.
const INTRO_SEEN_KEY = "lughoverse-intro-seen";
let introAlreadySeen = false;
try { introAlreadySeen = sessionStorage.getItem(INTRO_SEEN_KEY) === "1"; } catch (e) {}

if (introScreen && introAlreadySeen) {
  introFinished = true;
  introScreen.remove();
  document.body.classList.remove("intro-active");
} else if (introScreen) {
  try { sessionStorage.setItem(INTRO_SEEN_KEY, "1"); } catch (e) {}
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reducedMotion) {
    initIntroParticles();
    window.addEventListener("mousemove", handleIntroParallax, { passive: true });
  }
  const introDuration = reducedMotion ? 350 : 12600;
  window.setTimeout(finishIntro, introDuration);
  introSkip?.addEventListener("click", finishIntro);
  introScreen.addEventListener("click", (event) => {
    if (event.target === introScreen) finishIntro();
  });
}

// LUGHOVERSE - Main JavaScript (Level → Mode → Module flow)

const toast = document.getElementById("toast");
const xpCount = document.getElementById("xp-count");
const xpCountNav = document.getElementById("xp-count-nav");
const profileLevel = document.getElementById("profile-level");
const modesSection = document.getElementById("modes");
const modulesSection = document.getElementById("modules");
const selectedLevelText = document.getElementById("selected-level-text");
const selectedModeText = document.getElementById("selected-mode-text");
const linkNahwu = document.getElementById("link-nahwu");

let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// ---------- State ----------
const savedLevel = localStorage.getItem("lughoverse-level") || "MTs";
const savedMode = localStorage.getItem("lughoverse-mode") || null;

const levelNames = { MTs: "MTs", MA: "MA" };
const modeNames = { solo: "Belajar Solo", group: "Belajar Kelompok" };

// ---------- Level Selection ----------
document.querySelectorAll(".level-card").forEach((card) => {
  const level = card.dataset.level;
  card.classList.toggle("selected", level === savedLevel);

  card.addEventListener("click", () => {
    document.querySelectorAll(".level-card").forEach((item) => item.classList.remove("selected"));
    card.classList.add("selected");

    localStorage.setItem("lughoverse-level", level);
    if (profileLevel) profileLevel.textContent = levelNames[level];

    // Tampilkan XP milik level yang dipilih
    updateXPDisplay();

    // Show Mode selection
    if (modesSection) {
      modesSection.style.display = "block";
      setTimeout(() => modesSection.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
    }

    // Hide modules until mode is chosen
    if (modulesSection) modulesSection.style.display = "none";

    showToast(`Level dipilih: ${level}`);
  });
});

// ---------- Mode Selection ----------
document.querySelectorAll(".mode-button").forEach((button) => {
  button.addEventListener("click", () => {
    const mode = button.dataset.mode;
    localStorage.setItem("lughoverse-mode", mode);

    // Highlight selected mode card
    document.querySelectorAll(".mode-select-card").forEach((card) => {
      card.style.outline = card.dataset.mode === mode ? "2px solid var(--mint)" : "none";
    });

    // Update text
    if (selectedLevelText) selectedLevelText.textContent = localStorage.getItem("lughoverse-level") || "MTs";
    if (selectedModeText) selectedModeText.textContent = modeNames[mode] || mode;

    // Show Modules
    if (modulesSection) {
      modulesSection.style.display = "block";
      setTimeout(() => modulesSection.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
    }

    showToast(mode === "solo" ? "Mode: Belajar Solo" : "Mode: Belajar Kelompok — siapkan temanmu!");
  });
});

// ---------- Nahwu Link (pass mode) ----------
if (linkNahwu) {
  linkNahwu.addEventListener("click", (e) => {
    e.preventDefault();
    const mode = localStorage.getItem("lughoverse-mode") || "solo";
    window.location.href = `nahwu.html?mode=${mode}`;
  });
}

const linkShorf = document.getElementById("link-shorf");
if (linkShorf) {
  linkShorf.addEventListener("click", (e) => {
    e.preventDefault();
    const mode = localStorage.getItem("lughoverse-mode") || "solo";
    window.location.href = `shorf.html?mode=${mode}`;
  });
}

// ---------- Restore state on load ----------
if (profileLevel) profileLevel.textContent = levelNames[savedLevel];

if (savedLevel && modesSection) {
  modesSection.style.display = "block";
}

if (savedMode && modulesSection) {
  if (selectedLevelText) selectedLevelText.textContent = savedLevel;
  if (selectedModeText) selectedModeText.textContent = modeNames[savedMode] || savedMode;
  modulesSection.style.display = "block";

  document.querySelectorAll(".mode-select-card").forEach((card) => {
    if (card.dataset.mode === savedMode) {
      card.style.outline = "2px solid var(--mint)";
    }
  });
}

// ---------- XP (terpisah per level) ----------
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

function currentLevel() {
  return localStorage.getItem("lughoverse-level") || "MTs";
}

function updateXPDisplay() {
  const xp = getXP(currentLevel());
  if (xpCount) xpCount.textContent = xp;
  if (xpCountNav) xpCountNav.textContent = xp;
}
updateXPDisplay();

function addXP(amount) {
  if (!Number.isFinite(amount) || amount <= 0) return;
  const level = currentLevel();
  const next = getXP(level) + amount;
  setXP(level, next);
  updateXPDisplay();
  showToast(`+${amount} XP (${level})`);
}

console.log("Lughoverse ready — Flow: Level → Mode → Module");
console.log("Level:", savedLevel, "| Mode:", savedMode);
