/* Beszélj · Habla — traductor de voz gratuito húngaro ⇄ español (y más) */
'use strict';

// ---------- Idiomas ----------
const LANGS = {
  es: { name: 'Español', flag: '🇪🇸', sr: 'es-ES' },
  hu: { name: 'Magyar', flag: '🇭🇺', sr: 'hu-HU' },
  en: { name: 'English', flag: '🇬🇧', sr: 'en-US' },
  de: { name: 'Deutsch', flag: '🇩🇪', sr: 'de-DE' },
  fr: { name: 'Français', flag: '🇫🇷', sr: 'fr-FR' },
  it: { name: 'Italiano', flag: '🇮🇹', sr: 'it-IT' },
};
const otherOf = (l) => (l === 'hu' ? 'es' : 'hu');

// ---------- Textos de la interfaz ----------
const T = {
  es: {
    yourName: 'Tu nombre', yourLang: 'Tu idioma', faceTitle: 'Cara a cara',
    faceDesc: 'Un solo móvil entre los dos. Habla y se traduce en voz alta.',
    roomTitle: 'Crear sala', roomDesc: 'Cada uno en su móvil, en persona o a distancia. Comparte el enlace.',
    joinPh: 'Pega aquí un enlace de sala', join: 'Entrar', swap: '⇅ idiomas', autoTurns: 'Turnos automáticos',
    invite: 'Invitar', typePh: 'O escribe aquí…', connecting: 'Conectando…', offline: 'Sin conexión, reintentando…',
    onlyYou: 'Solo tú. Invita con el enlace.', people: '{n} conectados: {names}', you: 'tú',
    favTitle: 'Vuestro diccionario', favNote: 'Toca ★ en cualquier frase o palabra para guardarla. Toca 🔊 para decirla.',
    starters: 'Frases para empezar', noFavs: 'Aún no hay nada guardado.', favs: 'Favoritos', settings: 'Ajustes',
    tone: 'Trato en húngaro', toneTe: 'Cariñoso / de tú (te)', toneOn: 'Formal / de usted (Ön)',
    toneNote: 'El húngaro distingue «te» y «Ön». Te aviso si la traducción sale con el trato contrario al elegido.',
    autoSpeak: 'Leer en voz alta lo que llega', showOrig: 'Mostrar el texto original', check: 'Avisar si la traducción puede ser dudosa',
    rate: 'Velocidad de voz', testVoice: 'Probar voz húngara', install: 'Instalar como app',
    installNote: 'Android (Chrome): menú ⋮ → «Añadir a pantalla de inicio». iPhone (Safari): botón compartir → «Añadir a pantalla de inicio».',
    installNow: 'Instalar ahora', say: '🔊 Pronunciar', slow: '🐢 Despacio', save: '★ Guardar',
    tapTalk: 'Pulsa y habla', listening: 'Escuchando… (toca para terminar)', translating: 'Traduciendo…',
    doubtful: '⚠ Puede no ser exacta. Se entenderá como:', untranslated: '⚠ No se tradujo bien (¿nombre o expresión hecha?)',
    toneFormal: '⚠ Ha salido de usted (Ön)', toneInformal: '⚠ Ha salido de tú (te)',
    noSR: 'Este navegador no reconoce la voz. Usa Chrome en Android o Safari en iPhone. Puedes escribir.',
    linkCopied: 'Enlace copiado. Pégalo en WhatsApp.', invalidLink: 'Enlace no válido', micDenied: 'Permite el micrófono para poder hablar',
    translateFail: 'No se pudo traducir. ¿Hay internet?', noVoice: 'No hay voz instalada para {lang}; uso la voz de Google por internet.',
    voiceOk: 'Voz: {name}', saved: 'Guardado ★', inviteText: 'Únete a nuestra sala para hablar traduciendo al instante',
    tapHint: 'Toca una palabra para ver qué significa', welcome: '¡Hola! Pulsa el botón de tu idioma y habla.', willSay: 'Se dice:',
    lookup: 'Buscando…', del: 'Borrar',
  },
  hu: {
    yourName: 'A neved', yourLang: 'A nyelved', faceTitle: 'Szemtől szemben',
    faceDesc: 'Egy telefon kettőtöknek. Beszélj, és hangosan lefordítja.',
    roomTitle: 'Szoba létrehozása', roomDesc: 'Mindenki a saját telefonján, személyesen vagy távolról. Oszd meg a linket.',
    joinPh: 'Illeszd be ide a szoba linkjét', join: 'Belépés', swap: '⇅ nyelvek', autoTurns: 'Automatikus váltás',
    invite: 'Meghívás', typePh: 'Vagy írj ide…', connecting: 'Kapcsolódás…', offline: 'Nincs kapcsolat, újrapróbálom…',
    onlyYou: 'Csak te vagy itt. Hívj meg valakit a linkkel.', people: '{n} csatlakozott: {names}', you: 'te',
    favTitle: 'A közös szótáratok', favNote: 'Koppints a ★-ra bármelyik mondatnál vagy szónál a mentéshez. A 🔊 felolvassa.',
    starters: 'Kezdő mondatok', noFavs: 'Még nincs semmi elmentve.', favs: 'Kedvencek', settings: 'Beállítások',
    tone: 'Megszólítás magyarul', toneTe: 'Tegeződés (te)', toneOn: 'Magázódás (Ön)',
    toneNote: 'A magyar megkülönbözteti a „te” és az „Ön” formát. Szólok, ha a fordítás a másik formában jön ki.',
    autoSpeak: 'Az érkező üzenetek felolvasása', showOrig: 'Az eredeti szöveg mutatása', check: 'Figyelmeztetés, ha a fordítás bizonytalan',
    rate: 'Beszédsebesség', testVoice: 'Magyar hang kipróbálása', install: 'Telepítés alkalmazásként',
    installNote: 'Android (Chrome): ⋮ menü → „Hozzáadás a kezdőképernyőhöz”. iPhone (Safari): Megosztás gomb → „Főképernyőhöz adás”.',
    installNow: 'Telepítés most', say: '🔊 Kiejtés', slow: '🐢 Lassan', save: '★ Mentés',
    tapTalk: 'Nyomd meg és beszélj', listening: 'Figyelek… (koppints a befejezéshez)', translating: 'Fordítás…',
    doubtful: '⚠ Lehet, hogy pontatlan. Így érthető:', untranslated: '⚠ Nem sikerült jól lefordítani (név vagy kifejezés?)',
    toneFormal: '⚠ Magázó formában jött ki (Ön)', toneInformal: '⚠ Tegező formában jött ki (te)',
    noSR: 'Ez a böngésző nem ismeri fel a beszédet. Használj Chrome-ot Androidon vagy Safarit iPhone-on. Írni is lehet.',
    linkCopied: 'Link kimásolva. Illeszd be a WhatsAppba.', invalidLink: 'Érvénytelen link', micDenied: 'Engedélyezd a mikrofont a beszédhez',
    translateFail: 'Nem sikerült fordítani. Van internet?', noVoice: 'Nincs telepített hang ehhez: {lang}; a Google internetes hangját használom.',
    voiceOk: 'Hang: {name}', saved: 'Elmentve ★', inviteText: 'Csatlakozz a szobánkhoz, és beszélgessünk azonnali fordítással',
    tapHint: 'Koppints egy szóra, hogy lásd a jelentését', welcome: 'Szia! Nyomd meg a nyelved gombját, és beszélj.', willSay: 'Így mondja:',
    lookup: 'Keresés…', del: 'Törlés',
  },
  en: {
    yourName: 'Your name', yourLang: 'Your language', faceTitle: 'Face to face',
    faceDesc: 'One phone for both of you. Speak and it translates out loud.',
    roomTitle: 'Create room', roomDesc: 'Everyone on their own phone, together or far away. Share the link.',
    joinPh: 'Paste a room link here', join: 'Join', swap: '⇅ languages', autoTurns: 'Automatic turns',
    invite: 'Invite', typePh: 'Or type here…', connecting: 'Connecting…', offline: 'Offline, retrying…',
    onlyYou: 'Only you. Invite people with the link.', people: '{n} connected: {names}', you: 'you',
    favTitle: 'Your dictionary', favNote: 'Tap ★ on any sentence or word to save it. Tap 🔊 to say it.',
    starters: 'Starter phrases', noFavs: 'Nothing saved yet.', favs: 'Favourites', settings: 'Settings',
    tone: 'Hungarian form of address', toneTe: 'Informal (te)', toneOn: 'Formal (Ön)',
    toneNote: 'Hungarian distinguishes “te” and “Ön”. You get a warning if the translation uses the other one.',
    autoSpeak: 'Read incoming messages aloud', showOrig: 'Show the original text', check: 'Warn when a translation may be off',
    rate: 'Voice speed', testVoice: 'Test Hungarian voice', install: 'Install as an app',
    installNote: 'Android (Chrome): menu ⋮ → “Add to Home screen”. iPhone (Safari): Share → “Add to Home Screen”.',
    installNow: 'Install now', say: '🔊 Pronounce', slow: '🐢 Slowly', save: '★ Save',
    tapTalk: 'Tap and speak', listening: 'Listening… (tap to finish)', translating: 'Translating…',
    doubtful: '⚠ May not be accurate. It will be understood as:', untranslated: '⚠ Could not translate well (name or idiom?)',
    toneFormal: '⚠ Came out formal (Ön)', toneInformal: '⚠ Came out informal (te)',
    noSR: 'This browser cannot recognise speech. Use Chrome on Android or Safari on iPhone. You can type.',
    linkCopied: 'Link copied. Paste it in WhatsApp.', invalidLink: 'Invalid link', micDenied: 'Allow the microphone to speak',
    translateFail: 'Translation failed. Are you online?', noVoice: 'No voice installed for {lang}; using Google’s online voice.',
    voiceOk: 'Voice: {name}', saved: 'Saved ★', inviteText: 'Join our room and talk with instant translation',
    tapHint: 'Tap a word to see its meaning', welcome: 'Hi! Tap your language button and speak.', willSay: 'Says:',
    lookup: 'Looking up…', del: 'Delete',
  },
};
const ui = () => T[S.lang] || T.en;
const t = (k, vars) => {
  let s = (ui()[k] ?? T.es[k] ?? k);
  if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace('{' + a + '}', b);
  return s;
};

// ---------- Estado / ajustes ----------
const LS = {
  get(k, d) { try { const v = localStorage.getItem('bsz_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('bsz_' + k, JSON.stringify(v)); } catch {} },
};
const guessLang = () => ((navigator.language || 'es').slice(0, 2).toLowerCase() in LANGS ? (navigator.language || 'es').slice(0, 2).toLowerCase() : 'es');
const S = {
  name: LS.get('name', ''),
  lang: LS.get('lang', guessLang()),
  tone: LS.get('tone', 'te'),
  autoSpeak: LS.get('autoSpeak', true),
  showOrig: LS.get('showOrig', true),
  check: LS.get('check', true),
  rate: LS.get('rate', 0.95),
  faceOther: LS.get('faceOther', null),
};
const save = () => { for (const k of Object.keys(S)) LS.set(k, S[k]); };
const myId = LS.get('id', null) || (() => { const id = rnd(8); LS.set('id', id); return id; })();

function rnd(n) {
  const a = new Uint8Array(n); crypto.getRandomValues(a);
  return Array.from(a, (x) => 'abcdefghijkmnpqrstuvwxyz23456789'[x % 32]).join('');
}
const $ = (id) => document.getElementById(id);
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
let toastTimer;
function toast(msg, ms = 2600) {
  const e = $('toast'); e.textContent = msg; e.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => (e.hidden = true), ms);
}

// ---------- Traducción (gratuita) ----------
const tcache = new Map();
async function gtx(q, sl, tl, dict = false) {
  const u = 'https://translate.googleapis.com/translate_a/single?client=gtx&dj=1&dt=t' + (dict ? '&dt=bd' : '') +
    '&sl=' + sl + '&tl=' + tl + '&q=' + encodeURIComponent(q);
  const r = await fetch(u);
  if (!r.ok) throw new Error('gtx ' + r.status);
  const j = await r.json();
  return {
    text: (j.sentences || []).map((s) => s.trans || '').join(''),
    dict: (j.dict || []).map((d) => ({ pos: d.pos, terms: (d.terms || []).slice(0, 6) })),
    src: j.src,
  };
}
async function mymemory(q, sl, tl) {
  const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=' + sl + '|' + tl);
  const j = await r.json();
  if (!j.responseData) throw new Error('mymemory');
  return { text: j.responseData.translatedText, dict: [] };
}
async function translate(q, sl, tl, dict = false) {
  q = (q || '').trim();
  if (!q || sl === tl) return { text: q, dict: [] };
  const key = [sl, tl, dict ? 1 : 0, q].join('|');
  if (tcache.has(key)) return tcache.get(key);
  let res;
  for (let i = 0; i < 2 && !res; i++) {
    try { res = await gtx(q, sl, tl, dict); } catch (e) { await new Promise((r) => setTimeout(r, 400)); }
  }
  if (!res) res = await mymemory(q, sl, tl); // respaldo
  tcache.set(key, res);
  return res;
}

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
function similarity(a, b) {
  const A = new Set(norm(a)), B = new Set(norm(b));
  if (!A.size || !B.size) return 1;
  let inter = 0; for (const w of A) if (B.has(w)) inter++;
  return (2 * inter) / (A.size + B.size);
}
const RE_FORMAL = /(^|[^\p{L}])(ön|önt|önnek|önnel|önök|önöket|önöknek|öné|önre|öntől|önhöz|önről|önért|magának|magát)(?=[^\p{L}]|$)/iu;
const RE_INFORMAL = /(^|[^\p{L}])(te|téged|neked|veled|tiéd|rád|hozzád|nálad|tőled|rólad|érted|benned|beléd|tőled|nektek|titeket|ti)(?=[^\p{L}]|$)/iu;

// Traduce y analiza: devuelve traducción + avisos
async function translateChecked(text, sl, tl) {
  const res = await translate(text, sl, tl);
  const out = { text: res.text, flags: [], back: null };
  if (S.check && norm(text).length >= 3) {
    if (norm(res.text).join(' ') === norm(text).join(' ')) out.flags.push('untranslated');
    else {
      try {
        const back = (await translate(res.text, tl, sl)).text;
        if (similarity(back, text) < 0.4) out.back = back;
      } catch {}
    }
  }
  if (tl === 'hu') {
    if (S.tone === 'te' && RE_FORMAL.test(res.text)) out.flags.push('toneFormal');
    if (S.tone === 'on' && RE_INFORMAL.test(res.text)) out.flags.push('toneInformal');
  }
  return out;
}

// ---------- Voz: hablar ----------
let voices = [];
function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function voiceFor(lang) {
  const c = voices.filter((v) => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(lang));
  return c.find((v) => /google|enhanced|premium|natural/i.test(v.name)) || c.find((v) => v.localService) || c[0] || null;
}
let speakChain = Promise.resolve();
let speaking = false;
function speak(text, lang, rate = S.rate) {
  speakChain = speakChain.then(() => speakNow(text, lang, rate)).catch(() => {});
  return speakChain;
}
function speakNow(text, lang, rate) {
  return new Promise((resolve) => {
    if (!text) return resolve();
    speaking = true;
    const done = () => { speaking = false; clearTimeout(guard); resolve(); };
    const guard = setTimeout(done, 2500 + text.length * 120 / rate);
    const v = voiceFor(lang);
    if (window.speechSynthesis && v) {
      const u = new SpeechSynthesisUtterance(text);
      u.voice = v; u.lang = v.lang; u.rate = rate;
      u.onend = done; u.onerror = done;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } else {
      // Respaldo: voz online de Google (no necesita voces instaladas)
      const parts = text.match(/.{1,180}(\s|$)|.{1,180}/g) || [text];
      let i = 0;
      const next = () => {
        if (i >= parts.length) return done();
        const a = new Audio('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + lang +
          '&ttsspeed=' + (rate < 0.8 ? '0.3' : '1') + '&q=' + encodeURIComponent(parts[i++].trim()));
        a.referrerPolicy = 'no-referrer';
        a.onended = next; a.onerror = done;
        a.play().catch(done);
      };
      next();
    }
  });
}
// iOS/Android necesitan un gesto antes de poder hablar solos
let audioUnlocked = false;
function unlockAudio() {
  if (audioUnlocked || !window.speechSynthesis) return;
  audioUnlocked = true;
  try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch {}
}
document.addEventListener('pointerdown', unlockAudio, { once: false, passive: true });

// ---------- Voz: escuchar ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let currentRec = null;
function listen(lang, onInterim) {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error('nosr'));
    if (window.speechSynthesis) speechSynthesis.cancel();
    const r = new SR();
    r.lang = LANGS[lang].sr; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    let finalText = '', interim = '';
    r.onresult = (e) => {
      interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalText += e.results[i][0].transcript + ' ';
        else interim += e.results[i][0].transcript;
      }
      onInterim && onInterim((finalText + interim).trim());
    };
    r.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { currentRec = null; reject(new Error('denied')); }
    };
    r.onend = () => { currentRec = null; resolve((finalText || interim).trim()); };
    currentRec = r;
    try { r.start(); } catch (e) { currentRec = null; reject(e); }
  });
}
function stopListening() { if (currentRec) try { currentRec.stop(); } catch {} }

// Pantalla siempre encendida mientras se conversa
let wakeLock = null;
async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.onrelease = () => (wakeLock = null); }
    if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch {}
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && currentView !== 'home') keepAwake(true); });

// ---------- Texto con palabras tocables ----------
function wordsInto(node, text, lang) {
  const parts = text.split(/([\p{L}\p{M}][\p{L}\p{M}'’-]*)/u);
  parts.forEach((p, i) => {
    if (i % 2 === 1) { const s = el('span', 'w', p); s.dataset.lang = lang; node.appendChild(s); }
    else if (p) node.appendChild(document.createTextNode(p));
  });
  return node;
}
let popState = null;
document.addEventListener('click', async (e) => {
  const w = e.target.closest('.w');
  if (!w) return;
  document.querySelectorAll('.w.sel').forEach((x) => x.classList.remove('sel'));
  w.classList.add('sel');
  const word = w.textContent, wl = w.dataset.lang;
  const tl = wl === S.lang ? otherOf(S.lang) : S.lang;
  popState = { word, wl, tl, tr: '' };
  $('popWord').textContent = word; $('popMain').textContent = t('lookup'); $('popAlt').textContent = '';
  $('wordPop').hidden = false;
  speak(word, wl);
  try {
    const r = await translate(word.toLowerCase(), wl, tl, true);
    popState.tr = r.text;
    $('popMain').textContent = LANGS[tl].flag + ' ' + r.text;
    $('popAlt').textContent = r.dict.map((d) => (d.pos ? d.pos + ': ' : '') + d.terms.join(', ')).join(' · ');
  } catch { $('popMain').textContent = t('translateFail'); }
});
$('popClose').onclick = () => { $('wordPop').hidden = true; };
$('wordPop').addEventListener('click', (e) => { if (e.target.id === 'wordPop') $('wordPop').hidden = true; });
$('popSay').onclick = () => popState && speak(popState.word, popState.wl);
$('popSlow').onclick = () => popState && speak(popState.word, popState.wl, 0.6);
$('popSave').onclick = () => { if (popState) { addFav(popState.word, popState.wl, popState.tr, popState.tl); toast(t('saved')); } };

// ---------- Tarjeta de mensaje ----------
// m: {who, a:{text,lang} (grande), b:{text,lang} (pequeño), flags, back, backLang, mine}
function msgCard(m) {
  const c = el('div', 'msg' + (m.mine ? ' mine' : ''));
  if (m.who) c.appendChild(el('div', 'who', m.who));
  c.appendChild(wordsInto(el('div', 'tr'), m.a.text, m.a.lang));
  if (m.b && m.b.text && (S.showOrig || m.mine)) {
    const o = el('div', 'orig'); o.appendChild(document.createTextNode(LANGS[m.b.lang].flag + ' '));
    wordsInto(o, m.b.text, m.b.lang); c.appendChild(o);
  }
  for (const f of m.flags || []) c.appendChild(el('div', 'flags', t(f)));
  if (m.back) c.appendChild(el('div', 'back', t('doubtful') + ' “' + m.back + '”'));
  const acts = el('div', 'acts');
  const play = el('button', '', '🔊'); play.onclick = () => speak(m.sayText || m.a.text, m.sayLang || m.a.lang);
  const star = el('button', '', '★');
  star.onclick = () => { const [x, y] = m.a.lang === S.lang ? [m.a, m.b] : [m.b, m.a]; addFav(x.text, x.lang, y?.text || '', y?.lang || x.lang); toast(t('saved')); };
  acts.append(play, star); c.appendChild(acts);
  return c;
}
function pushFeed(feed, card) {
  feed.appendChild(card);
  while (feed.children.length > 80) feed.firstChild.remove();
  requestAnimationFrame(() => (feed.scrollTop = feed.scrollHeight));
}

// ---------- Vistas ----------
let currentView = 'home';
function show(v) {
  for (const id of ['Home', 'Face', 'Room', 'Favs', 'Settings']) $('view' + id).hidden = id.toLowerCase() !== v;
  $('btnBack').hidden = v === 'home';
  $('title').textContent = v === 'favs' ? '★ ' + t('favs') : v === 'settings' ? '⚙ ' + t('settings') : v === 'face' ? t('faceTitle') : v === 'room' ? '👨‍👩‍👧 ' + (room?.id || '') : 'Beszélj · Habla';
  const prev = currentView; currentView = v;
  if (v === 'face' || v === 'room') keepAwake(true); else if (prev === 'face' || prev === 'room') keepAwake(false);
  if (v === 'favs') renderFavs();
}
let viewStack = [];
function go(v) { viewStack.push(currentView); show(v); }
$('btnBack').onclick = () => {
  stopListening(); autoTurnsActive = false;
  const v = viewStack.pop() || 'home';
  if (currentView === 'room' && v !== 'favs' && v !== 'settings') leaveRoom();
  show(v);
  if (v === 'home' && location.hash) history.replaceState(null, '', location.pathname);
};
$('btnFavs').onclick = () => { if (currentView !== 'favs') go('favs'); };
$('btnSettings').onclick = () => { if (currentView !== 'settings') go('settings'); };

function applyI18n() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll('[data-i18n]').forEach((e) => (e.textContent = t(e.dataset.i18n)));
  document.querySelectorAll('[data-i18n-ph]').forEach((e) => (e.placeholder = t(e.dataset.i18nPh)));
  $('supportNote').textContent = SR ? t('welcome') : t('noSR');
  if (currentView === 'face') setupFace();
}

// ---------- Inicio ----------
const selLang = $('inLang');
for (const [k, v] of Object.entries(LANGS)) { const o = el('option', '', v.flag + ' ' + v.name); o.value = k; selLang.appendChild(o); }
selLang.value = S.lang; $('inName').value = S.name;
selLang.onchange = () => { S.lang = selLang.value; S.faceOther = null; save(); applyI18n(); };
$('inName').oninput = () => { S.name = $('inName').value.trim(); save(); };
$('goFace').onclick = () => { go('face'); setupFace(); };
$('goRoom').onclick = () => { const id = rnd(10); const key = b64u(crypto.getRandomValues(new Uint8Array(16))); location.hash = 'sala=' + id + '~' + key; };
$('goJoin').onclick = () => {
  const v = $('inJoin').value.trim(); const m = v.match(/sala=([a-z0-9]+~[A-Za-z0-9_-]+)/);
  if (!m) return toast(t('invalidLink'));
  location.hash = 'sala=' + m[1];
};

// ---------- Cara a cara ----------
let autoTurnsActive = false;
function faceLangs() {
  const a = S.lang; let b = S.faceOther && S.faceOther !== a ? S.faceOther : otherOf(a);
  return { A: a, B: b };
}
function setupFace() {
  const { A, B } = faceLangs();
  for (const [side, l] of [['A', A], ['B', B]]) {
    $('mic' + side).className = 'mic ' + l;
    $('flag' + side).textContent = LANGS[l].flag;
    $('micLbl' + side).textContent = (T[l] || T.en).tapTalk;
  }
}
$('btnSwap').onclick = () => {
  const { A, B } = faceLangs();
  // rota el idioma de la otra persona entre los disponibles
  const keys = Object.keys(LANGS).filter((k) => k !== A);
  S.faceOther = keys[(keys.indexOf(B) + 1) % keys.length]; save(); setupFace();
  toast(LANGS[S.faceOther].flag + ' ' + LANGS[S.faceOther].name);
};
$('autoTurns').onchange = (e) => { if (!e.target.checked) autoTurnsActive = false; };

async function faceTurn(side) {
  const { A, B } = faceLangs();
  const sl = side === 'A' ? A : B, tl = side === 'A' ? B : A;
  const mic = $('mic' + side), live = $('live' + side);
  const other = side === 'A' ? 'B' : 'A';
  if (currentRec) { stopListening(); return; }
  mic.classList.add('listening'); live.textContent = (T[sl] || T.en).listening;
  let text = '';
  try {
    text = await listen(sl, (s) => (live.textContent = s));
  } catch (e) {
    mic.classList.remove('listening'); live.textContent = '';
    toast(e.message === 'denied' ? t('micDenied') : t('noSR'), 4000); autoTurnsActive = false; return;
  }
  mic.classList.remove('listening');
  if (!text) { live.textContent = ''; if (autoTurnsActive) { autoTurnsActive = false; } return; }
  live.textContent = (T[sl] || T.en).translating; mic.classList.add('busy');
  let r;
  try { r = await translateChecked(text, sl, tl); } catch { live.textContent = ''; mic.classList.remove('busy'); toast(t('translateFail')); return; }
  mic.classList.remove('busy'); live.textContent = '';
  // en la mitad de quien habla: lo que dijo + cómo se dice
  pushFeed($('feed' + side), msgCard({ mine: true, a: { text, lang: sl }, b: { text: r.text, lang: tl }, flags: r.flags, back: r.back, sayText: r.text, sayLang: tl }));
  // en la mitad de quien escucha: la traducción en grande
  pushFeed($('feed' + other), msgCard({ a: { text: r.text, lang: tl }, b: { text, lang: sl } }));
  await speak(r.text, tl);
  if ($('autoTurns').checked) { autoTurnsActive = true; setTimeout(() => autoTurnsActive && faceTurn(other), 250); }
}
$('micA').onclick = () => { unlockAudio(); faceTurn('A'); };
$('micB').onclick = () => { unlockAudio(); faceTurn('B'); };

// ---------- Salas (varios móviles) ----------
const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
let room = null;
function b64u(bytes) { return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function unb64u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), (c) => c.charCodeAt(0)); }
async function enc(obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, room.key, new TextEncoder().encode(JSON.stringify(obj))));
  const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12); return b64u(out);
}
async function dec(str) {
  const b = unb64u(str);
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, room.key, b.slice(12));
  return JSON.parse(new TextDecoder().decode(pt));
}

async function joinRoom(id, keyStr) {
  if (room && room.id === id) return;
  if (room) leaveRoom();
  let key;
  try { key = await crypto.subtle.importKey('raw', unb64u(keyStr), 'AES-GCM', false, ['encrypt', 'decrypt']); }
  catch { toast(t('invalidLink')); return; }
  room = { id, keyStr, key, topic: 'beszelj-v1/' + id, clients: [], seen: new Set(), people: new Map(), hb: null };
  $('chat').innerHTML = '';
  for (const m of LS.get('hist_' + id, [])) renderRoomMsg(m, true);
  if (currentView !== 'room') { viewStack = ['home']; show('room'); }
  setStatus();
  for (const url of BROKERS) {
    const c = mqtt.connect(url, { clientId: 'bsz_' + rnd(10), keepalive: 30, reconnectPeriod: 2500, connectTimeout: 8000, clean: true });
    c.on('connect', () => { c.subscribe(room?.topic, { qos: 0 }); setStatus(); hello(); });
    c.on('close', setStatus); c.on('offline', setStatus); c.on('error', () => {});
    c.on('message', (_t, payload) => onRoomPayload(payload.toString()));
    room.clients.push(c);
  }
  room.hb = setInterval(() => { hello(); setStatus(); }, 15000);
}
function leaveRoom() {
  if (!room) return;
  publish({ t: 'bye', from: myId });
  clearInterval(room.hb);
  const cs = room.clients; setTimeout(() => cs.forEach((c) => c.end(true)), 300);
  room = null;
}
async function publish(obj) {
  if (!room) return;
  obj.id = obj.id || rnd(10);
  const s = await enc(obj);
  for (const c of room.clients) if (c.connected) c.publish(room.topic, s, { qos: 0 });
}
function hello() { publish({ t: 'h', from: myId, name: S.name || '?', lang: S.lang }); }
function setStatus() {
  if (!room) return;
  const on = room.clients.some((c) => c.connected);
  $('roomStatus').className = 'dot ' + (on ? 'on' : 'off');
  const now = Date.now();
  for (const [k, p] of room.people) if (now - p.at > 45000) room.people.delete(k);
  const names = [t('you') + ' ' + LANGS[S.lang].flag, ...[...room.people.values()].map((p) => p.name + ' ' + (LANGS[p.lang]?.flag || ''))];
  $('roomPeople').textContent = !room.clients.length || (!on && !room.people.size) ? (on ? t('connecting') : t('offline'))
    : room.people.size ? t('people', { n: names.length, names: names.join(', ') }) : t('onlyYou');
}
async function onRoomPayload(s) {
  if (!room) return;
  let m; try { m = await dec(s); } catch { return; }
  if (room.seen.has(m.id)) return; room.seen.add(m.id);
  if (m.from === myId) return;
  if (m.t === 'h') { const isNew = !room.people.has(m.from); room.people.set(m.from, { name: m.name, lang: m.lang, at: Date.now() }); setStatus(); if (isNew) hello(); return; }
  if (m.t === 'bye') { room.people.delete(m.from); setStatus(); return; }
  if (m.t === 'm') {
    room.people.set(m.from, { name: m.name, lang: m.lang, at: Date.now() }); setStatus();
    let r = { text: m.text, flags: [], back: null };
    if (m.lang !== S.lang) { try { r = await translateChecked(m.text, m.lang, S.lang); } catch { r.flags = ['translateFail']; } }
    const rec = { who: m.name + ' ' + (LANGS[m.lang]?.flag || ''), a: { text: r.text, lang: S.lang }, b: m.lang !== S.lang ? { text: m.text, lang: m.lang } : null, flags: r.flags, ts: m.ts };
    renderRoomMsg(rec); storeHist(rec);
    if (S.autoSpeak && document.visibilityState === 'visible' && !currentRec) speak(r.text, S.lang);
    if (document.visibilityState !== 'visible' && 'vibrate' in navigator) navigator.vibrate(80);
  }
}
function renderRoomMsg(rec) { pushFeed($('chat'), msgCard(rec)); }
function storeHist(rec) {
  if (!room) return;
  const h = LS.get('hist_' + room.id, []); h.push({ ...rec, back: rec.back || null }); LS.set('hist_' + room.id, h.slice(-60));
}
function roomTargetLang() {
  // idioma al que mostrar la traducción de lo mío: el más común entre los demás
  const cnt = {}; for (const p of room.people.values()) if (p.lang !== S.lang) cnt[p.lang] = (cnt[p.lang] || 0) + 1;
  return Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0] || otherOf(S.lang);
}
async function sendRoom(text) {
  text = text.trim(); if (!text || !room) return;
  const tl = roomTargetLang();
  publish({ t: 'm', from: myId, name: S.name || '?', lang: S.lang, text, ts: Date.now() });
  let r = { text: '', flags: [], back: null };
  try { r = await translateChecked(text, S.lang, tl); } catch {}
  const rec = { mine: true, who: t('you'), a: { text, lang: S.lang }, b: { text: r.text, lang: tl }, flags: r.flags, back: r.back, sayText: r.text, sayLang: tl };
  renderRoomMsg(rec); storeHist(rec);
}
$('inText').addEventListener('keydown', (e) => { if (e.key === 'Enter') { sendRoom(e.target.value); e.target.value = ''; } });
$('micRoom').onclick = async () => {
  unlockAudio();
  if (currentRec) { stopListening(); return; }
  const mic = $('micRoom'), live = $('liveRoom');
  mic.classList.add('listening'); live.textContent = t('listening');
  try {
    const text = await listen(S.lang, (s) => (live.textContent = s));
    if (text) await sendRoom(text);
  } catch (e) { toast(e.message === 'denied' ? t('micDenied') : t('noSR'), 4000); }
  mic.classList.remove('listening'); live.textContent = '';
};
$('btnShare').onclick = async () => {
  const url = location.origin + location.pathname + '#sala=' + room.id + '~' + room.keyStr;
  const text = T.es.inviteText + ' / ' + T.hu.inviteText;
  if (navigator.share) { try { await navigator.share({ title: 'Beszélj · Habla', text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text + '\n' + url); toast(t('linkCopied')); }
  catch { prompt('Link', url); }
};

function route() {
  const m = location.hash.match(/sala=([a-z0-9]+)~([A-Za-z0-9_-]+)/);
  if (m) joinRoom(m[1], m[2]);
}
window.addEventListener('hashchange', route);

// ---------- Favoritos ----------
function addFav(a, al, b, bl) {
  const f = LS.get('favs', []);
  if (!f.some((x) => x.a === a && x.al === al)) f.unshift({ a, al, b, bl, at: Date.now() });
  LS.set('favs', f.slice(0, 500));
  if (currentView === 'favs') renderFavs();
}
function favRow(x, onDel) {
  const row = el('div', 'fav'); const txt = el('div', 'txt');
  txt.append(el('div', 'a', LANGS[x.al]?.flag + ' ' + x.a)); if (x.b) txt.append(el('div', 'b', LANGS[x.bl]?.flag + ' ' + x.b));
  const sa = el('button', '', '🔊' + (LANGS[x.al]?.flag || '')); sa.onclick = () => speak(x.a, x.al);
  row.append(txt, sa);
  if (x.b) { const sb = el('button', '', '🔊' + (LANGS[x.bl]?.flag || '')); sb.onclick = () => speak(x.b, x.bl); row.append(sb); }
  if (onDel) { const d = el('button', '', '🗑'); d.title = t('del'); d.onclick = onDel; row.append(d); }
  return row;
}
function renderFavs() {
  const list = $('favList'); list.innerHTML = '';
  const f = LS.get('favs', []);
  if (!f.length) list.appendChild(el('p', 'note', t('noFavs')));
  f.forEach((x, i) => list.appendChild(favRow(x, () => { const g = LS.get('favs', []); g.splice(i, 1); LS.set('favs', g); renderFavs(); })));
  renderStarters();
}
const STARTERS = [
  'Hola, ¿cómo estás?', 'Buenos días', 'Buenas noches, que descanses', 'Te echo de menos', 'Me encanta estar contigo',
  '¿Puedes repetirlo más despacio?', 'No te he entendido, ¿lo dices de otra forma?', '¿Cómo se dice esto en húngaro?',
  '¿Tienes hambre?', '¿Qué te apetece hacer hoy?', 'Gracias', 'Perdona',
];
async function renderStarters() {
  const list = $('starterList'); list.innerHTML = '';
  const other = S.lang === 'es' ? 'hu' : S.lang;
  for (const s of STARTERS) {
    const row = favRow({ a: s, al: 'es', b: '…', bl: other });
    list.appendChild(row);
    translate(s, 'es', other).then((r) => { const nr = favRow({ a: s, al: 'es', b: r.text, bl: other }); const star = el('button', '', '★'); star.onclick = () => { addFav(r.text, other, s, 'es'); toast(t('saved')); }; nr.append(star); row.replaceWith(nr); }).catch(() => {});
  }
}

// ---------- Ajustes ----------
$('inTone').value = S.tone; $('inAutoSpeak').checked = S.autoSpeak; $('inShowOrig').checked = S.showOrig; $('inCheck').checked = S.check;
$('inRate').value = S.rate; $('rateVal').textContent = S.rate;
$('inTone').onchange = (e) => { S.tone = e.target.value; save(); };
$('inAutoSpeak').onchange = (e) => { S.autoSpeak = e.target.checked; save(); };
$('inShowOrig').onchange = (e) => { S.showOrig = e.target.checked; save(); };
$('inCheck').onchange = (e) => { S.check = e.target.checked; save(); };
$('inRate').oninput = (e) => { S.rate = +e.target.value; $('rateVal').textContent = S.rate; save(); };
$('btnTestVoice').onclick = () => {
  unlockAudio(); loadVoices();
  const v = voiceFor('hu');
  $('voiceNote').textContent = v ? t('voiceOk', { name: v.name }) : t('noVoice', { lang: 'magyar' });
  speak('Szia! Örülök, hogy beszélgethetünk.', 'hu');
};

// ---------- App instalable ----------
let installEvt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; $('btnInstall').hidden = false; });
$('btnInstall').onclick = async () => { if (installEvt) { installEvt.prompt(); installEvt = null; $('btnInstall').hidden = true; } };
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

// ---------- Arranque ----------
applyI18n();
show('home');
route();
