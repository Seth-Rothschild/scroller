// ── Constants ────────────────────────────────────────────────────────────────

const PX_PER_INCH = 96;
const IN_PER_CM   = 0.393701;
const PX_PER_CM   = PX_PER_INCH * IN_PER_CM;

// Treadmill: the DOM stays this tall; virtualOffset accumulates beyond it.
const TREADMILL_INCHES = 63360;   // 1 mile of real DOM
const TREADMILL_PX     = TREADMILL_INCHES * PX_PER_INCH;
const TELEPORT_AT      = TREADMILL_PX * 0.88;  // trigger near bottom
const TELEPORT_BACK_TO = TREADMILL_PX * 0.12;  // land near top

// Virtual offset — silently accumulates across teleports
let virtualOffset = 0;

function virtualInches() {
  return (window.scrollY + virtualOffset) / PX_PER_INCH;
}

// ── Milestones ────────────────────────────────────────────────────────────────

const MILESTONES = [
  { id: 'inch1',     inches: 1,                 label: '1 inch',                  emoji: '📏', color: '#6af',    subtext: 'Your journey begins' },
  { id: 'hand',      inches: 4,                 label: '1 hand',                  emoji: '🐴', color: '#7bf',    subtext: '4 in · used to measure horse height' },
  { id: 'foot1',     inches: 12,                label: '1 foot',                  emoji: '👣', color: '#8ef',    subtext: '12 inches · 30.48 cm' },
  { id: 'cubit',     inches: 18,                label: '1 cubit',                 emoji: '🏛️', color: '#9cf',    subtext: '18 in · ancient forearm length' },
  { id: 'yard1',     inches: 36,                label: '1 yard',                  emoji: '🏌️', color: '#aef',    subtext: '3 feet · 91.44 cm' },
  { id: 'meter1',    inches: 39.3701,           label: '1 meter',                 emoji: '📐', color: '#7ef7c8', subtext: '100 cm · 3.28 ft' },
  { id: 'human',     inches: 67,                label: 'average human',           emoji: '🧍', color: '#bdf',    subtext: "5'7\" tall · 170 cm" },
  { id: 'fathom',    inches: 72,                label: '1 fathom',                emoji: '⚓', color: '#7bb',    subtext: '6 ft · nautical depth unit' },
  { id: 'wadlow',    inches: 107,               label: 'Robert Wadlow',           emoji: '🦒', color: '#cef',    subtext: "8'11\" · tallest person ever recorded" },
  { id: 'schoolbus', inches: 420,               label: 'school bus',              emoji: '🚌', color: '#ffc',    subtext: '35 ft long' },
  { id: 'chain',     inches: 792,               label: '1 chain',                 emoji: '⛓️', color: '#f7c87e', subtext: "66 ft · surveyor's unit" },
  { id: 'bluewhale', inches: 1200,              label: 'blue whale',              emoji: '🐋', color: '#7cf',    subtext: '100 ft · largest animal ever' },
  { id: 'cityblock', inches: 3168,              label: 'city block',              emoji: '🏙️', color: '#aaa',    subtext: '264 ft · average NYC short block' },
  { id: 'football',  inches: 3600,              label: 'football field',          emoji: '🏈', color: '#6f6',    subtext: '100 yards · 91.44 m' },
  { id: 'liberty',   inches: 3660,              label: 'Statue of Liberty',       emoji: '🗽', color: '#af9',    subtext: '305 ft ground to torch tip' },
  { id: 'furlong',   inches: 7920,              label: '1 furlong',               emoji: '🐎', color: '#fc8',    subtext: '⅛ mile · 201 m · horse racing unit' },
  { id: 'eiffel',    inches: 12992,             label: 'Eiffel Tower',            emoji: '🗼', color: '#fd9',    subtext: "1,083 ft · Paris's iron lady" },
  { id: 'empire',    inches: 17448,             label: 'Empire State Building',   emoji: '🏢', color: '#88f',    subtext: '1,454 ft to roof' },
  { id: 'burj',      inches: 32604,             label: 'Burj Khalifa',            emoji: '🌆', color: '#faa',    subtext: "2,717 ft · world's tallest building" },
  { id: 'km1',       inches: 39370,             label: '1 kilometer',             emoji: '🚴', color: '#f87',    subtext: '1,000 m · 0.621 mi' },
  { id: 'mile1',     inches: 63360,             label: '1 mile',                  emoji: '🚀', color: '#f7f',    subtext: '5,280 ft · 1.609 km' },
  { id: 'league',    inches: 190080,            label: '1 league',                emoji: '🗺️', color: '#faf',    subtext: '3 miles · 4.83 km' },
  { id: 'manhattan', inches: 849024,            label: 'Manhattan island',        emoji: '🗽', color: '#cf8',    subtext: '13.4 miles tip to tip' },
  { id: 'channel',   inches: 1330560,           label: 'English Channel',         emoji: '🏊', color: '#7ef',    subtext: '21 miles · narrowest crossing' },
  { id: 'marathon',  inches: 1660032,           label: 'marathon',                emoji: '🏃', color: '#f86',    subtext: '26.2 miles · 42.195 km' },
  { id: 'texas',     inches: 48977280,          label: 'width of Texas',          emoji: '🤠', color: '#fa5',    subtext: '773 miles east to west' },
  { id: 'earthdia',  inches: 502152960,         label: 'diameter of Earth',       emoji: '🌍', color: '#4af',    subtext: '7,926 miles · 12,742 km' },
  { id: 'greatwall', inches: 834451200,         label: 'Great Wall of China',     emoji: '🧱', color: '#f96',    subtext: '13,171 miles total length' },
  { id: 'earthcirc', inches: 1577727360,        label: "Earth's circumference",   emoji: '🌏', color: '#5bf',    subtext: '24,901 miles around the equator' },
  { id: 'moon',      inches: 15133852800,       label: 'distance to Moon',        emoji: '🌙', color: '#dde',    subtext: '238,855 miles · average distance' },
  { id: 'sun',       inches: 5889691360000,     label: 'distance to Sun',         emoji: '☀️', color: '#ff6',    subtext: '92,956,000 miles · 1 AU' },
];

// ── Canvas rulers ─────────────────────────────────────────────────────────────

const rulerCanvasLeft  = document.getElementById('ruler-canvas-left');
const rulerCanvasRight = document.getElementById('ruler-canvas-right');
const rulerCtxLeft     = rulerCanvasLeft.getContext('2d');
const rulerCtxRight    = rulerCanvasRight.getContext('2d');

function sizeRulerCanvases() {
  const dpr = window.devicePixelRatio || 1;
  const w   = 42;
  const h   = window.innerHeight;
  for (const c of [rulerCanvasLeft, rulerCanvasRight]) {
    c.style.width  = w + 'px';
    c.style.height = h + 'px';
    c.width  = w * dpr;
    c.height = h * dpr;
  }
  rulerCtxLeft.scale(dpr, dpr);
  rulerCtxRight.scale(dpr, dpr);
}

// Adapt label interval and format based on how far we've scrolled.
function leftLabelInterval(virtIn) {
  if (virtIn < 63360)      return 12;       // every foot
  if (virtIn < 633600)     return 120;      // every 10 feet
  if (virtIn < 6336000)    return 1200;     // every 100 feet
  if (virtIn < 63360000)   return 12000;    // every 1000 feet
  return 633600;                            // every ~10 miles
}

function leftLabel(i) {
  const miles = i / 63360;
  if (miles < 1)        return (i / 12).toFixed(0) + "'";
  if (miles < 10)       return miles.toFixed(2) + ' mi';
  if (miles < 1000)     return miles.toFixed(1) + ' mi';
  if (miles < 1000000)  return Math.round(miles).toLocaleString() + ' mi';
  return (miles / 1000000).toFixed(2) + 'M mi';
}

function rightLabelInterval(virtIn) {
  const virtCm = virtIn / IN_PER_CM;
  if (virtCm < 100000)   return 100;        // every meter
  if (virtCm < 1000000)  return 1000;       // every 10 m
  if (virtCm < 10000000) return 10000;      // every 100 m
  return 100000;                            // every km
}

function rightLabel(c) {
  const km = c / 100000;
  if (km < 1)       return (c / 100).toFixed(0) + 'm';
  if (km < 1000)    return km.toFixed(km < 10 ? 2 : 1) + ' km';
  if (km < 1000000) return Math.round(km).toLocaleString() + ' km';
  return (km / 1000000).toFixed(2) + 'M km';
}

function drawLeftRuler(virtScrollY) {
  const ctx = rulerCtxLeft;
  const w   = 42;
  const h   = window.innerHeight;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#111122';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#2a2a4a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(w - 1, 0); ctx.lineTo(w - 1, h); ctx.stroke();

  const virtIn      = virtScrollY / PX_PER_INCH;
  const firstInch   = Math.floor(virtScrollY / PX_PER_INCH);
  const lastInch    = Math.ceil((virtScrollY + h) / PX_PER_INCH);
  const lblInterval = leftLabelInterval(virtIn);

  ctx.font = '8px Courier New';
  ctx.textAlign = 'right';

  for (let i = firstInch; i <= lastInch; i++) {
    const y      = Math.round(i * PX_PER_INCH - virtScrollY);
    const isYard = i % 36 === 0;
    const isFoot = i % 12 === 0;
    const tickW  = isYard ? 22 : isFoot ? 16 : 8;
    ctx.fillStyle = isYard ? '#8a8aee' : isFoot ? '#6a6aaa' : '#3a3a6a';
    ctx.fillRect(w - 2 - tickW, y, tickW, 1);

    if (i % lblInterval === 0 && i > 0) {
      ctx.fillStyle = '#888';
      ctx.fillText(leftLabel(i), w - 6, y - 2);
    }
  }
}

function drawRightRuler(virtScrollY) {
  const ctx = rulerCtxRight;
  const w   = 42;
  const h   = window.innerHeight;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#111122';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#2a2a4a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(1, h); ctx.stroke();

  const virtCm      = virtScrollY / PX_PER_CM;
  const firstCm     = Math.floor(virtScrollY / PX_PER_CM);
  const lastCm      = Math.ceil((virtScrollY + h) / PX_PER_CM);
  const lblInterval = rightLabelInterval(virtCm);

  ctx.font = '8px Courier New';
  ctx.textAlign = 'left';

  for (let c = firstCm; c <= lastCm; c++) {
    const y       = Math.round(c * PX_PER_CM - virtScrollY);
    const isMeter = c % 100 === 0;
    const isTen   = c % 10 === 0;
    const tickW   = isMeter ? 22 : isTen ? 14 : 6;
    ctx.fillStyle = isMeter ? '#8af' : isTen ? '#4a4a8a' : '#3a3a6a';
    ctx.fillRect(2, y, tickW, 1);

    if (c % lblInterval === 0 && c > 0) {
      ctx.fillStyle = '#8af';
      ctx.fillText(rightLabel(c), 6, y - 2);
    }
  }
}

function drawRulers() {
  const virtScrollY = window.scrollY + virtualOffset;
  drawLeftRuler(virtScrollY);
  drawRightRuler(virtScrollY);
}

// ── Milestone markers (dynamic, repositioned on every scroll) ─────────────────

function buildMilestones(container) {
  MILESTONES.forEach(ms => {
    const row = document.createElement('div');
    row.className = 'milestone';
    row.style.display = 'none';

    const line = document.createElement('div');
    line.className = 'milestone-line';
    line.style.background = `linear-gradient(90deg, transparent, ${ms.color}88, transparent)`;

    const lbl = document.createElement('div');
    lbl.className = 'milestone-label';
    lbl.style.background = ms.color + '22';
    lbl.style.border      = `1px solid ${ms.color}66`;
    lbl.style.color        = ms.color;
    lbl.style.top          = '-11px';
    lbl.textContent = ms.emoji + ' ' + ms.label;

    row.appendChild(line);
    row.appendChild(lbl);
    container.appendChild(row);
    ms.el = row;
  });
}

function updateMilestoneMarkers() {
  const scrollY  = window.scrollY;
  const virtIn   = virtualInches();

  MILESTONES.forEach(ms => {
    if (!ms.el) return;
    const distAheadIn = ms.inches - virtIn;
    const markerAbsY  = scrollY + distAheadIn * PX_PER_INCH;
    const visible     = markerAbsY >= 0 && markerAbsY <= TREADMILL_PX;
    ms.el.style.display = visible ? '' : 'none';
    if (visible) ms.el.style.top = markerAbsY + 'px';
  });
}

// ── Build scroll area ─────────────────────────────────────────────────────────

function buildScrollArea() {
  const area       = document.getElementById('scroll-area');
  const centerLane = document.getElementById('center-lane');
  area.style.height       = TREADMILL_PX + 'px';
  centerLane.style.height = TREADMILL_PX + 'px';
  sizeRulerCanvases();
  buildMilestones(centerLane);
  drawRulers();
  updateMilestoneMarkers();
}

// ── Particle system ───────────────────────────────────────────────────────────

const canvas  = document.getElementById('particle-canvas');
const ctx     = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', () => {
  resizeCanvas();
  sizeRulerCanvases();
  drawRulers();
});
resizeCanvas();

function spawnBurst(x, y, color, count) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      life: 1,
      decay: 0.018 + Math.random() * 0.02,
      size: 3 + Math.random() * 5,
      color,
    });
  }
}

function spawnVelocityTrail(vel) {
  if (vel < 0.3) return;
  const count = Math.min(Math.floor(vel * 3), 12);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 2,
      vy: -vel * (0.5 + Math.random()),
      life: 0.6,
      decay: 0.04,
      size: 2 + Math.random() * 3,
      color: `hsl(${160 + vel * 20},80%,60%)`,
    });
  }
}

function tickParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.x    += p.vx;
    p.y    += p.vy;
    p.vy   += 0.12;
    p.life -= p.decay;
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle   = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(tickParticles);
}
tickParticles();

// ── Celebration popup ─────────────────────────────────────────────────────────

let celebTimer = null;

function showCelebration(ms) {
  const box   = document.getElementById('celebrate');
  document.getElementById('cel-emoji').textContent = ms.emoji;
  document.getElementById('cel-title').textContent = ms.label.toUpperCase();
  document.getElementById('cel-sub').textContent   = ms.subtext;
  box.style.borderColor = ms.color;
  box.classList.add('show');
  spawnBurst(window.innerWidth / 2, 60, ms.color, 60);
  clearTimeout(celebTimer);
  celebTimer = setTimeout(() => box.classList.remove('show'), 2800);
}

// ── HUD ───────────────────────────────────────────────────────────────────────

const hudDist  = document.getElementById('hud-dist');
const hudVel   = document.getElementById('hud-vel');
const hudBadge = document.getElementById('hud-badge');

function formatDistance(inches) {
  if (inches < 12)        return inches.toFixed(1) + ' in';
  if (inches < 63360)     return (inches / 12).toFixed(1) + ' ft';
  if (inches < 6336000)   return (inches / 63360).toFixed(2) + ' mi';
  if (inches < 633600000) return (inches / 63360).toFixed(0) + ' mi';
  const miles = inches / 63360;
  if (miles < 1e9)        return (miles / 1e6).toFixed(2) + 'M mi';
  return (miles / 1e9).toFixed(3) + 'B mi';
}

function updateHUD(inches, vel) {
  const cm   = inches / IN_PER_CM;
  const feet = inches / 12;

  hudDist.textContent =
    formatDistance(inches) + '  ·  ' +
    (cm < 100000 ? cm.toFixed(1) + ' cm' : (cm / 100000).toFixed(2) + ' km');

  if (vel < 0.01) {
    hudVel.textContent = '—';
  } else {
    hudVel.textContent = vel.toFixed(2) + ' mph';
    hudVel.style.color = vel > 5 ? '#f87' : vel > 2 ? '#fc8' : '#f7c87e';
  }

  const next = MILESTONES.find(ms => ms.inches > inches);
  if (next) {
    const remaining = next.inches - inches;
    hudBadge.textContent  = next.emoji + ' ' + formatDistance(remaining) + ' to ' + next.label;
    hudBadge.style.borderColor = next.color + '88';
    hudBadge.style.color       = next.color;
  } else {
    hudBadge.textContent = '🌌 beyond the Sun';
    hudBadge.style.color = '#ff6';
  }
}

// ── Scroll tracking & treadmill ───────────────────────────────────────────────

let lastScrollY    = 0;
let lastScrollTime = performance.now();
let velocityMph    = 0;
const achievedSet  = new Set();

window.addEventListener('scroll', () => {
  const now    = performance.now();
  let scrollY  = window.scrollY;
  const dt     = now - lastScrollTime;
  const dy     = Math.abs(scrollY - lastScrollY);

  if (dt > 0) {
    const mph = (dy / dt) * 1000 / PX_PER_INCH / 12 * 3600 / 5280;
    velocityMph = mph * 0.4 + velocityMph * 0.6;
  }

  // Treadmill: silently teleport near the top when approaching the bottom
  if (scrollY >= TELEPORT_AT) {
    const jump = scrollY - TELEPORT_BACK_TO;
    virtualOffset += jump;
    window.scrollTo(0, TELEPORT_BACK_TO);
    scrollY = TELEPORT_BACK_TO;
  }

  lastScrollY    = scrollY;
  lastScrollTime = now;

  const virtIn = virtualInches();

  drawRulers();
  updateMilestoneMarkers();
  updateHUD(virtIn, velocityMph);
  spawnVelocityTrail(velocityMph);

  MILESTONES.forEach(ms => {
    if (!achievedSet.has(ms.id) && virtIn >= ms.inches) {
      achievedSet.add(ms.id);
      showCelebration(ms);
    }
  });
}, { passive: true });

// ── Nav scrolling ─────────────────────────────────────────────────────────────

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothScrollTo(targetY, durationMs) {
  const startY    = window.scrollY;
  const distance  = targetY - startY;
  const startTime = performance.now();
  function step(now) {
    const progress = Math.min((now - startTime) / durationMs, 1);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Jump to any virtual distance and center the milestone marker on screen.
// Sets virtualOffset so the destination sits in the middle of the treadmill
// (safe from teleport threshold), then smooth-scrolls there.
function jumpToVirtualInches(targetInches) {
  const halfScreen      = window.innerHeight / 2;
  const halfScreenIn    = halfScreen / PX_PER_INCH;
  const wantedVirtPx    = Math.max(0, (targetInches - halfScreenIn) * PX_PER_INCH);
  const landingScrollY  = Math.min(TREADMILL_PX * 0.5, wantedVirtPx);
  virtualOffset         = wantedVirtPx - landingScrollY;
  const dist            = Math.abs(landingScrollY - window.scrollY) / PX_PER_INCH;
  smoothScrollTo(landingScrollY, Math.min(3000, Math.max(800, dist * 1.5)));
}

const NAV_TARGETS = {
  foot:      12,
  schoolbus: 420,
  football:  3600,
  empire:    17448,
  mile:      63360,
  earthcirc: 1577727360,
  moon:      15133852800,
  sun:       5889691360000,
};

document.querySelectorAll('.nav-btn[data-target]').forEach(btn => {
  btn.addEventListener('click', () => jumpToVirtualInches(NAV_TARGETS[btn.dataset.target]));
});

document.getElementById('btn-top').addEventListener('click', () => {
  virtualOffset = 0;
  smoothScrollTo(0, 800);
});

hudBadge.addEventListener('click', () => {
  const next = MILESTONES.find(ms => ms.inches > virtualInches());
  if (next) jumpToVirtualInches(next.inches);
});

// ── Init ──────────────────────────────────────────────────────────────────────

buildScrollArea();
updateHUD(0, 0);
