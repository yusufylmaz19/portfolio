const $ = (selector) => document.querySelector(selector);

const intro = $('.intro');
const introTitleFirst = $('[data-i18n="titleFirst"]');
const introTitleSecond = $('[data-i18n="titleSecond"]');
const introCopy = $('[data-i18n="intro"]');
const breathNote = $('.breath-note');
const stage = $('#breath-stage');
const phaseLabel = $('#phase-label');
const phaseCount = $('#phase-count');
const phaseHint = $('#phase-hint');
const reassurance = $('#reassurance');
const toggle = $('#breath-toggle');
const toggleLabel = $('#toggle-label');
const toggleIcon = $('#toggle-icon');
const resetButton = $('#breath-reset');
const progress = $('#progress');
const progressFill = $('#progress-fill');
const deck = $('#card-deck');
const deckTabs = $('#deck-tabs');
const breathTab = $('#breath-tab');
const groundingTab = $('#grounding-tab');
const breathPanel = $('#breath-panel');
const groundingPanel = $('#grounding-panel');
const groundingStep = $('#grounding-step');
const groundingPrompt = $('#grounding-prompt');
const groundingNext = $('#grounding-next');
const soundToggle = $('#sound-toggle');
const soundLabel = $('#sound-label');
const soundState = $('#sound-state');
const soundPicker = $('#sound-picker');
const soundChoices = document.querySelectorAll('[data-sound]');
const ambientAudio = $('#ambient-audio');
const brand = $('.brand');
const languageButtons = document.querySelectorAll('[data-lang]');
const themeToggle = $('#theme-toggle');
const themeIcon = $('#theme-icon');

const translations = {
  en: {
    pageTitle: 'A Little Pause — Breathe Gently',
    metaDescription: 'A quiet space for one gentle breath at a time.',
    brand: 'a little pause', eyebrow: 'YOU ARE HERE', titleFirst: 'One breath', titleSecond: 'at a time.',
    intro: 'Everything else can wait for a moment.', groundTitleFirst: 'Here, in', groundTitleSecond: 'this moment.', groundIntro: 'Notice one small thing at a time.',
    cardTitle: 'Follow your breath', reset: 'End',
    breathNote: 'Breathe gently. You can stop whenever you wish.',
    breathTab: 'Breathing', groundingTab: 'Grounding', deckLabel: 'Exercises',
    groundingTitle: 'Come back to the present', groundingNote: 'Take your time with each step.',
    groundingComplete: 'You found your way back to this moment.',
    darkTheme: 'Switch to dark theme', lightTheme: 'Switch to light theme', progressLabel: 'Exercise progress',
    ready: "When you're ready", inhale: 'Breathe in', exhale: 'Breathe out',
    inHint: 'Gently', outHint: 'Let it go', paused: 'Take your time',
    done: 'You made space', doneHint: 'Stay as long as you like',
    begin: 'Begin', pause: 'Pause', resume: 'Continue', again: 'Again',
    doneMessage: 'You can move on at your own pace.',
    affirmations: ['Just this breath.', 'Let your shoulders soften.', 'This moment can change.', 'There is no rush.'],
    groundingPrompts: ['Notice three things you can see.', 'Feel two surfaces touching you.', 'Listen for one sound nearby.'],
    next: 'Next', finish: 'Finish', natureSounds: 'Nature sounds', soundBeach: 'Beach', soundWater: 'Stream', soundBirds: 'Birds', soundPickerLabel: 'Choose a sound', soundOn: 'On', soundOff: 'Off', soundPaused: 'Paused', soundStopped: 'Stopped', soundError: 'Unavailable',
  },
  es: {
    pageTitle: 'Una Pausa — Respira con Calma',
    metaDescription: 'Un espacio tranquilo para respirar suavemente, paso a paso.',
    brand: 'una pausa', eyebrow: 'ESTÁS AQUÍ', titleFirst: 'Una respiración', titleSecond: 'a la vez.',
    intro: 'Todo lo demás puede esperar un momento.', groundTitleFirst: 'Vuelve', groundTitleSecond: 'al presente.', groundIntro: 'Observa una cosa pequeña cada vez.',
    cardTitle: 'Sigue tu respiración', reset: 'Terminar',
    breathNote: 'Respira sin forzar. Puedes parar cuando quieras.',
    breathTab: 'Respirar', groundingTab: 'Volver al presente', deckLabel: 'Ejercicios',
    groundingTitle: 'Vuelve al presente', groundingNote: 'Tómate tu tiempo en cada paso.',
    groundingComplete: 'Has vuelto a este momento.',
    darkTheme: 'Cambiar al tema oscuro', lightTheme: 'Cambiar al tema claro', progressLabel: 'Progreso del ejercicio',
    ready: 'Cuando quieras', inhale: 'Inhala', exhale: 'Exhala',
    inHint: 'Suavemente', outHint: 'Déjalo ir', paused: 'Tómate tu tiempo',
    done: 'Te diste un momento', doneHint: 'Quédate cuanto quieras',
    begin: 'Empezar', pause: 'Pausar', resume: 'Continuar', again: 'Otra vez',
    doneMessage: 'Puedes seguir a tu propio ritmo.',
    affirmations: ['Solo esta respiración.', 'Relaja un poco los hombros.', 'Este momento puede cambiar.', 'No hay prisa.'],
    groundingPrompts: ['Observa tres cosas que puedas ver.', 'Siente dos superficies que te tocan.', 'Escucha un sonido cercano.'],
    next: 'Siguiente', finish: 'Terminar', natureSounds: 'Sonidos naturales', soundBeach: 'Playa', soundWater: 'Arroyo', soundBirds: 'Aves', soundPickerLabel: 'Elige un sonido', soundOn: 'Activado', soundOff: 'Apagado', soundPaused: 'En pausa', soundStopped: 'Detenido', soundError: 'No disponible',
  },
  tr: {
    pageTitle: 'Biraz Dur — Sakin Bir Mola',
    metaDescription: 'Birer birer, yumuşak nefesler için sakin bir alan.',
    brand: 'biraz dur', eyebrow: 'ŞU AN BURADASIN', titleFirst: 'Önce bir', titleSecond: 'nefes.',
    intro: 'Diğer her şey bir süre bekleyebilir.', groundTitleFirst: 'Şimdiye', groundTitleSecond: 'dön.', groundIntro: 'Her seferinde küçük bir şeyi fark et.',
    cardTitle: 'Nefesinle kal', reset: 'Bitir',
    breathNote: 'Nefesini zorlama. İstediğin zaman durabilirsin.',
    breathTab: 'Nefes', groundingTab: 'Şimdiye dön', deckLabel: 'Egzersizler',
    groundingTitle: 'Şimdiye dön', groundingNote: 'Her adım için acele etme.',
    groundingComplete: 'Yeniden bu ana döndün.',
    darkTheme: 'Koyu temaya geç', lightTheme: 'Açık temaya geç', progressLabel: 'Egzersiz ilerlemesi',
    ready: 'Hazır olduğunda', inhale: 'Nefes al', exhale: 'Nefes ver',
    inHint: 'Nazikçe', outHint: 'Yavaşça bırak', paused: 'Acele etme',
    done: 'Kendine alan açtın', doneHint: 'İstediğin kadar burada kal',
    begin: 'Başla', pause: 'Duraklat', resume: 'Devam et', again: 'Yeniden',
    doneMessage: 'Kendi hızında devam edebilirsin.',
    affirmations: ['Sadece bu nefes.', 'Omuzlarını biraz bırak.', 'Bu an değişebilir.', 'Acele yok.'],
    groundingPrompts: ['Görebildiğin üç şeyi fark et.', 'Sana değen iki yüzeyi hisset.', 'Yakınındaki bir sesi dinle.'],
    next: 'Sonraki', finish: 'Bitir', natureSounds: 'Doğa sesleri', soundBeach: 'Sahil', soundWater: 'Akarsu', soundBirds: 'Kuşlar', soundPickerLabel: 'Bir ses seç', soundOn: 'Açık', soundOff: 'Kapalı', soundPaused: 'Duraklatıldı', soundStopped: 'Durduruldu', soundError: 'Çalınamadı',
  },
};

const totalSeconds = 120;
const cycleSeconds = 10;
let language = 'en';
let state = 'idle';
let elapsed = 0;
let lastTime = 0;
let frame = 0;
let lastPhase = '';
let groundingIndex = 0;
let soundEnabled = true;
let soundError = false;
let soundRequest = 0;
let audioSuspended = false;
let selectedSound = 'beach';
const soundSources = {
  beach: './assets/beach.mp3',
  water: './assets/water.mp3',
  breeze: './assets/breeze.mp3',
};
const soundEvents = {
  beach: 'relax_sound_beach',
  water: 'relax_sound_water',
  breeze: 'relax_sound_birds',
};
let theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
let activeCard = 'breath';
let pointerStart = null;
let touchStart = null;

function trackRelaxEvent(name) {
  if (typeof window.gtag === 'function') window.gtag('event', name);
}

function setText(element, value) {
  if (element.textContent !== value) element.textContent = value;
}

function renderSound() {
  const t = translations[language];
  soundToggle.setAttribute('aria-pressed', String(soundEnabled));
  soundPicker.setAttribute('aria-label', t.soundPickerLabel);
  soundChoices.forEach((choice) => choice.setAttribute('aria-pressed', String(choice.dataset.sound === selectedSound)));
  setText(soundLabel, t.natureSounds);
  const status = !soundEnabled ? t.soundOff : soundError ? t.soundError
    : audioSuspended ? (state === 'paused' ? t.soundPaused : t.soundStopped) : t.soundOn;
  setText(soundState, status);
}

function stopAmbient() {
  soundRequest += 1;
  ambientAudio.pause();
  audioSuspended = true;
  renderSound();
}

function renderGrounding() {
  const t = translations[language];
  const complete = groundingIndex >= t.groundingPrompts.length;
  setText(groundingStep, complete ? '✓' : String(groundingIndex + 1) + ' / ' + String(t.groundingPrompts.length));
  setText(groundingPrompt, complete ? t.groundingComplete : t.groundingPrompts[groundingIndex]);
  setText(groundingNext, complete ? t.again : (groundingIndex === t.groundingPrompts.length - 1 ? t.finish : t.next));
}

function setActiveCard(next) {
  if (next === activeCard) return;
  if (next === 'grounding' && state === 'running') pause();
  activeCard = next;
  const breathActive = next === 'breath';
  deck.dataset.active = next;
  breathTab.setAttribute('aria-selected', String(breathActive));
  groundingTab.setAttribute('aria-selected', String(!breathActive));
  breathTab.tabIndex = breathActive ? 0 : -1;
  groundingTab.tabIndex = breathActive ? -1 : 0;
  breathPanel.inert = !breathActive;
  groundingPanel.inert = breathActive;
  breathPanel.setAttribute('aria-hidden', String(!breathActive));
  groundingPanel.setAttribute('aria-hidden', String(breathActive));
  render();
}

function renderTheme() {
  const label = theme === 'dark' ? translations[language].lightTheme : translations[language].darkTheme;
  themeToggle.setAttribute('aria-label', label);
  themeToggle.title = label;
  setText(themeIcon, theme === 'dark' ? '☀' : '☾');
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#111d19' : '#f4f5ef';
}

function render() {
  const t = translations[language];
  const idle = state === 'idle';
  const done = state === 'done';
  intro.hidden = !idle;
  setText(introTitleFirst, activeCard === 'breath' ? t.titleFirst : t.groundTitleFirst);
  setText(introTitleSecond, activeCard === 'breath' ? t.titleSecond : t.groundTitleSecond);
  setText(introCopy, activeCard === 'breath' ? t.intro : t.groundIntro);
  breathNote.hidden = !idle;
  reassurance.hidden = idle;
  progress.hidden = idle || done;
  resetButton.hidden = state !== 'paused';

  const fraction = Math.min(elapsed / totalSeconds, 1);
  progressFill.style.width = String(fraction * 100) + '%';
  progress.setAttribute('aria-valuenow', String(Math.round(fraction * 100)));

  if (idle) {
    stage.dataset.phase = 'idle';
    setText(phaseLabel, t.ready);
    setText(phaseCount, '—');
    setText(phaseHint, '');
    setText(reassurance, '');
    setText(toggleLabel, t.begin);
    setText(toggleIcon, '▶');
    return;
  }

  if (done) {
    stage.dataset.phase = 'idle';
    setText(phaseLabel, t.done);
    setText(phaseCount, '✓');
    setText(phaseHint, t.doneHint);
    setText(reassurance, t.doneMessage);
    setText(toggleLabel, t.again);
    setText(toggleIcon, '↻');
    return;
  }

  const cyclePosition = elapsed % cycleSeconds;
  const phase = cyclePosition < 4 ? 'in' : 'out';
  const remaining = phase === 'in' ? 4 - cyclePosition : cycleSeconds - cyclePosition;

  if (state === 'paused') {
    stage.dataset.phase = 'paused';
    setText(phaseLabel, t.paused);
    setText(phaseHint, '');
    setText(toggleLabel, t.resume);
    setText(toggleIcon, '▶');
  } else {
    if (phase !== lastPhase) stage.dataset.phase = phase;
    setText(phaseLabel, phase === 'in' ? t.inhale : t.exhale);
    setText(phaseHint, phase === 'in' ? t.inHint : t.outHint);
    setText(toggleLabel, t.pause);
    setText(toggleIcon, 'Ⅱ');
  }
  setText(phaseCount, String(Math.max(1, Math.ceil(remaining))));
  setText(reassurance, t.affirmations[Math.floor(elapsed / cycleSeconds) % t.affirmations.length]);
  lastPhase = phase;
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  const t = translations[language];
  document.documentElement.lang = language;
  document.title = t.pageTitle;
  document.querySelector('meta[name="description"]').content = t.metaDescription;
  brand.setAttribute('aria-label', t.brand);
  progress.setAttribute('aria-label', t.progressLabel);
  deckTabs.setAttribute('aria-label', t.deckLabel);
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    setText(element, t[element.dataset.i18n]);
  });
  languageButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
  renderSound();
  renderGrounding();
  renderTheme();
  render();
}

function playAmbient(showError) {
  if (!soundEnabled) return;
  audioSuspended = false;
  renderSound();
  const request = ++soundRequest;
  ambientAudio.play().then(() => {
    if (request !== soundRequest) return;
    if (!soundEnabled || audioSuspended) ambientAudio.pause();
    else { soundError = false; renderSound(); }
  }).catch(() => {
    if (request === soundRequest && showError) { soundError = true; renderSound(); }
  });
}

function tick(now) {
  if (state !== 'running') return;
  elapsed = Math.min(totalSeconds, elapsed + (now - lastTime) / 1000);
  lastTime = now;
  if (elapsed >= totalSeconds) {
    state = 'done';
    frame = 0;
    stopAmbient();
    trackRelaxEvent('relax_breath_complete');
  } else {
    frame = requestAnimationFrame(tick);
  }
  render();
}

function start() {
  const resuming = state === 'paused';
  if (state === 'idle' || state === 'done') {
    elapsed = 0;
    groundingIndex = 0;
  }
  renderGrounding();
  playAmbient(true);
  state = 'running';
  lastTime = performance.now();
  lastPhase = '';
  render();
  frame = requestAnimationFrame(tick);
  trackRelaxEvent(resuming ? 'relax_breath_resume' : 'relax_breath_start');
}

function pause() {
  cancelAnimationFrame(frame);
  state = 'paused';
  stopAmbient();
  render();
}

toggle.addEventListener('click', () => {
  if (state === 'running') {
    pause();
    trackRelaxEvent('relax_breath_pause');
  } else {
    start();
  }
});
resetButton.addEventListener('click', () => {
  cancelAnimationFrame(frame);
  state = 'idle';
  elapsed = 0;
  lastPhase = '';
  stopAmbient();
  render();
  trackRelaxEvent('relax_breath_end');
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state === 'running') pause();
});
languageButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
breathTab.addEventListener('click', () => setActiveCard('breath'));
groundingTab.addEventListener('click', () => setActiveCard('grounding'));
deckTabs.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  const next = event.key === 'ArrowRight' ? 'grounding' : 'breath';
  setActiveCard(next);
  (next === 'breath' ? breathTab : groundingTab).focus();
});
function switchByVerticalSwipe(dx, dy) {
  if (Math.abs(dy) < 65 || Math.abs(dy) < Math.abs(dx) * 1.2) return;
  setActiveCard(dy < 0 ? 'grounding' : 'breath');
}
deck.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'touch') return;
  pointerStart = { x: event.clientX, y: event.clientY };
});
deck.addEventListener('pointerup', (event) => {
  if (!pointerStart) return;
  const dx = event.clientX - pointerStart.x;
  const dy = event.clientY - pointerStart.y;
  pointerStart = null;
  switchByVerticalSwipe(dx, dy);
});
deck.addEventListener('pointercancel', () => { pointerStart = null; });
deck.addEventListener('touchstart', (event) => {
  const touch = event.changedTouches[0];
  touchStart = { x: touch.clientX, y: touch.clientY, scrollY: window.scrollY };
}, { passive: true });
deck.addEventListener('touchend', (event) => {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - touchStart.x;
  const dy = touch.clientY - touchStart.y;
  const scrolled = Math.abs(window.scrollY - touchStart.scrollY) > 8;
  touchStart = null;
  if (!scrolled) switchByVerticalSwipe(dx, dy);
}, { passive: true });
deck.addEventListener('touchcancel', () => { touchStart = null; });
groundingNext.addEventListener('click', () => {
  groundingIndex = groundingIndex >= translations[language].groundingPrompts.length ? 0 : groundingIndex + 1;
  renderGrounding();
});

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('pause-theme', theme); } catch { /* Storage may be unavailable. */ }
  renderTheme();
});

ambientAudio.volume = 0.35;
soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundError = false;
  if (soundEnabled && !audioSuspended) playAmbient(true);
  else { soundRequest += 1; ambientAudio.pause(); }
  renderSound();
  trackRelaxEvent(soundEnabled ? 'relax_sound_on' : 'relax_sound_off');
});
soundChoices.forEach((choice) => choice.addEventListener('click', () => {
  const next = choice.dataset.sound;
  if (next === selectedSound || !soundSources[next]) return;
  selectedSound = next;
  soundRequest += 1;
  ambientAudio.pause();
  ambientAudio.src = soundSources[next];
  ambientAudio.load();
  soundError = false;
  renderSound();
  if (soundEnabled && !audioSuspended) playAmbient(true);
  trackRelaxEvent(soundEvents[next]);
}));

setLanguage('en');
playAmbient(false);
