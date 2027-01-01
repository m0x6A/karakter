{
const { STAGES } = Planner;
// G is the game of the open run, P its planner, W its power estimate. run() keeps them in step.
const made = {}, engine = g => made[g] ||= (() => { const G = GAMES[g], P = Planner.create(G.engine); return { G, P, W: Power.create({ P, ...G.power }) }; })();
let G, P, W;
const KEY = 'honour-planner-v1', STATUS = ['Planning', 'In progress', 'Won', 'Lost'];
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const uid = () => Math.random().toString(36).slice(2, 10);
const slotName = k => P.slots.find(s => s[0] === k)[1];

/* ---------- pictures ---------- */
const ICON = {
  head: 'M12 2C6.5 2 4 6 4 11v9l5 2v-7H7v-3h10v3h-2v7l5-2v-9c0-5-2.500-9-8-9z', cloak: 'M8 2h8l1 3 4 16-5-2-4 3-4-3-5 2L7 5zM10 5l2 3 2-3z',
  chest: 'M7 2l2 2c1 1.500 5 1.500 6 0l2-2 5 4-3 5-1-.5V21c-4 1.500-8 1.500-12 0V10.500L5 11 2 6z', gloves: 'M7 22v-6L3 11l2-2 3 2V4h2v5h1V2h2v7h1V3h2v7h1V5h2v9l-2 4v4z',
  boots: 'M7 2h7v11l6 3c1.500 1 2 2.500 2 5H7z', amulet: 'M5 2l1.500 0C7 8 9 10 12 10s5-2 5.500-8H19c0 6-2 9-5.500 10l3 4-4.500 6-4.500-6 3-4C7 11 5 8 5 2z',
  ring: 'M9 2h6l2 3-3 3.300A7 7 0 1 1 10 8.300L7 5zM12 10.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9z', main: 'M21 2l-1 5L10.500 16.500l2 2L11 20l-2.500-2.500L5 21l-2-2 3.500-3.500L4 13l1.500-1.500 2 2L17 4z',
  off: 'M12 2l9 3v6c0 6-4 9.500-9 11-5-1.500-9-5-9-11V5z', ranged: 'M4 2c9 1 16 8 17 17l-2 .3C17.500 12 12 6.500 4.700 5zM3 21l1-5 2 .7L17 6l1.500 1.500L7.500 18.300 8 20z',
  belt: 'M1 8h6V6h10v2h6v8h-6v2H7v-2H1zM9 8.500v7h6v-7zM11 11h5v2h-5z', legs: 'M6 2h12l1.500 20H14l-2-12-2 12H4.500z', boost: 'M12 1l2.800 7.200L22 11l-7.200 2.800L12 21l-2.800-7.200L2 11l7.200-2.800z',
  summon: 'M12 2c6 0 9 4 9 8.500 0 3-1.500 5-3.500 6V21h-11v-4.500C4.500 15.500 3 13.500 3 10.500 3 6 6 2 12 2zM8.500 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM15.500 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 13.500l-1.200 2.500h2.400z', tome: 'M5 2h13a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM5.500 18.500v1.500H17v-1.500zM8 6v2h7V6zM8 10v2h7v-2z',
  orb: 'M12 2a8 8 0 0 1 5 14.300V19H7v-2.700A8 8 0 0 1 12 2zM6 20.500h12V22H6z', list: 'M3 4h4v4H3zM9 5h12v2H9zM3 10h4v4H3zM9 11h12v2H9zM3 16h4v4H3zM9 17h12v2H9z',
  party: 'M8 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM1 20c0-5 3-7.500 7-7.500s7 2.500 7 7.500zM16.500 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM16.500 20c0-3-.8-5.300-2.300-7 5-1.500 8.800 1.500 8.800 7z', book: 'M2 4c4-1.500 7-1 9 1v16c-2-2-5-2.500-9-1zM22 4c-4-1.500-7-1-9 1v16c2-2 5-2.500 9-1z', die: 'M12 1l10 6v10l-10 6L2 17V7zM12 5l-6 9.500h12z',
};
const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';
// One entry per person, with everything of theirs we use under it.
const credits = (title, L) => {
  const by = new Map(); for (const [who, what, url] of L) by.set(who, [...(by.get(who) || []), [what, url]]);
  return `<h3>${esc(title)}</h3><ul class="cred">${[...by].map(([who, X]) => `<li><b>${esc(who)}</b><span class="s">${X.map(([what, url]) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(what)}</a>` : esc(what)).join(' ')}</span></li>`).join('')}</ul>`;
};
const sourceCredits = (g, id, s) => {
  const own = [...new Map(g.engine.builds.filter(b => b.source === id && b.url && b.url !== s.url).map(b => [b.url, b])).values()];
  return [[s.by, s.name, s.url], ...(s.channel ? [[s.by, 'YouTube channel', s.channel]] : []), ...own.map(b => [s.by, b.name, b.url])];
};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${ICON[k]}"/></svg>`;
const slotIcon = id => ic({ Bows: 'ranged', Crossbows: 'ranged', Wands: 'orb', Staves: 'orb' }[P.item(id).kind] || { melee: 'main', offhand: 'off' }[P.item(id).slot] || P.item(id).slot.replace(/\d/, ''));
const face = (b, big) => { const [i, c] = G.look[b] || ['die', '#ddc3cf']; return `<span class="face ${big ? 'big' : ''}" style="background:${c}">${ic(i)}</span>`; };
const scene = f => `<svg class="sc" viewBox="0 0 800 330" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2b1030"/><stop offset="1" stop-color="#a8304e"/></linearGradient><clipPath id="lit"><rect x="300" y="${(188 - 156 * f).toFixed(1)}" width="200" height="170"/></clipPath></defs>
<rect width="800" height="330" fill="url(#sky)"/><g fill="#ffd9e0"><circle cx="60" cy="40" r="1.500"/><circle cx="150" cy="80" r="1.200"/><circle cx="235" cy="30" r="1.800"/><circle cx="560" cy="36" r="1.400"/><circle cx="640" cy="90" r="1.700"/><circle cx="735" cy="48" r="1.300"/><circle cx="285" cy="105" r="1.200"/></g>
<circle cx="400" cy="110" r="78" fill="#6f2347"/><g clip-path="url(#lit)"><circle cx="400" cy="110" r="78" fill="#ffe3d6"/><g fill="#f3bfb8"><circle cx="372" cy="86" r="15"/><circle cx="430" cy="130" r="21"/><circle cx="386" cy="148" r="10"/><circle cx="436" cy="76" r="8"/></g></g>
<g fill="#4a1636"><path d="M452 74c26-26 74-30 104-8 20 15 20 37 2 47-24 13-66 10-88-4-15-9-26-22-18-35z"/><path d="M462 88c-26 0-44 12-62 6 14 14 40 10 62 6zM466 98c-22 6-34 24-54 24 18 10 42-2 60-16zM478 107c-14 10-16 30-34 38 22 2 38-16 46-34zM556 74c18-14 34-8 44-20-2 20-18 30-38 30z"/></g><g fill="#ff8f8a"><circle cx="488" cy="82" r="4"/><circle cx="504" cy="76" r="4"/><circle cx="520" cy="74" r="4"/></g>
<path fill="#7c2347" d="M0 330V214l30-8 10-34 10 34 44 4v-26l16-22 16 22v32l50 4 12-60 12 60 60 8 52-6v-34l14-26 14 26v36l70-2 34 4v-42l12-28 12 28v38l54-6 14-70 14 70 56 8v-24l18-24 18 24v28l80 4v150z"/>
<path fill="#3f142f" d="M0 330v-78l54-8v-48l20-34 20 34v46l64 10 34-6v-30h10v-12h10v12h10v-12h10v12h10v34l90 12 74-8v-52l8-8V152l16-30 16 30v42l8 8v50l84 8 60-12v-28l22-28 22 28v30l82-4 76 10v72z"/><g fill="#ffb59a"><path d="M70 212h7v12h-7zM441 170h7v13h-7zM441 214h7v13h-7zM591 232h7v11h-7zM207 234h7v11h-7z"/></g></svg>`;

/* ---------- data ---------- */
const member = (b, g = run().game) => { const x = engine(g).P.buildById[b]; return { id: uid(), name: x.name, build: b, variant: x.variants[0].id, level: x.join || 1, over: {}, ...(GAMES[g].skills && { learned: {} }) }; };
const newRun = (name, builds = [], game = 'bg3') => ({ id: uid(), at: Date.now(), game, name, status: 'Planning', durge: false, act: 1, copies: {}, got: {}, missed: {}, done: {}, todos: [], members: builds.map(b => member(b, game)) });
const flags = (o, ok) => Object.fromEntries(Object.keys(o || {}).filter(k => o[k] && ok(k)).map(k => [k, true]));
// Saved, synced and pasted runs all pass through here, so unknown or broken data never reaches the page.
function cleanRun(r, fresh) {
  if (!r || !Array.isArray(r.members)) throw new Error('There is no party in that text.');
  const game = Object.hasOwn(GAMES, r.game) ? r.game : 'bg3', { G, P } = engine(game); // runs saved before there were other games are Baldur's Gate 3
  const id = x => !fresh && /^[\w-]{4,40}$/.test(x) ? x : uid(), isItem = k => Object.hasOwn(P.items, k);
  return {
    id: id(r.id), at: Number(r.at) || Date.now(), game, name: String(r.name || 'Run').slice(0, 60), status: STATUS.includes(r.status) ? r.status : STATUS[0], durge: !!r.durge, act: STAGES.includes(r.act) ? r.act : 1,
    members: r.members.filter(m => Object.hasOwn(P.buildById, m?.build)).slice(0, G.max).map(m => ({ id: id(m.id), name: String(m.name || P.buildById[m.build].name).slice(0, 60), build: m.build, variant: P.variantOf(m).id, level: Math.min(G.cap, Math.max(P.buildById[m.build].join || 1, Math.round(m.level) || 1)), ...(G.skills && { learned: flags(m.learned, k => Object.hasOwn(G.skills, k)) }),
      over: Object.fromEntries(STAGES.map(s => [s, Object.fromEntries(Object.entries(m.over?.[s] || {}).filter(([k, v]) => P.slots.some(x => x[0] === k) && (v === null || (isItem(v) && P.fits(v, k)))))])) })),
    copies: Object.fromEntries(Object.entries(r.copies || {}).filter(([k, n]) => isItem(k) && Number.isInteger(n) && n > 0 && n < 10)),
    got: flags(r.got, isItem), missed: flags(r.missed, isItem), done: flags(r.done, k => G.engine.rules.some(x => x.key === k)),
    todos: (Array.isArray(r.todos) ? r.todos : []).slice(0, 200).map(t => ({ id: id(t.id), text: String(t.text || '').slice(0, 200), act: STAGES.includes(t.act) ? t.act : 1, done: !!t.done })).filter(t => t.text),
  };
}
let S, saved = false;
try { const d = JSON.parse(localStorage.getItem(KEY)); const runs = d.runs.map(r => cleanRun(r)); if (!runs.length) throw 0; S = { runs, cur: runs.some(r => r.id === d.cur) ? d.cur : (runs[d.cur] || runs[0]).id }; saved = true; }
catch { const r = newRun('First run', GAMES.bg3.presets[0].builds); r.durge = true; S = { runs: [r], cur: r.id }; }
const run = () => { const r = S.runs.find(r => r.id === S.cur) || S.runs[0]; ({ G, P, W } = engine(r.game)); return r; };
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { return false; } };

/* ---------- installing ---------- */
const canInstall = !window.claude && 'serviceWorker' in navigator && isSecureContext && /^https?:$/.test(location.protocol);
const installed = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let offline = false, installer = null;
function installCard() {
  if (!canInstall || !offline) return '';
  if (installed()) return '<p class="s offline">Saved on this device. It opens without a connection.</p>';
  const how = installer ? '<button class="btn wide" data-do="install">Add to home screen</button>'
    : apple ? '<p>In Safari, tap Share, then Add to Home Screen. The new icon keeps its own runs, so use Copy backup here first and Paste backup there.</p>'
    : '<p>Open your browser’s menu and choose Install or Add to home screen.</p>';
  return `<section class="install"><h2>Use it like an app</h2><p class="s">It already opens without a connection in this browser.</p>${how}</section>`;
}

/* ---------- saving: a private database when hosted, this browser otherwise ---------- */
let mode = 'local', col = null; const dirty = new Set(), busy = new Set();
function banner(t, retry) { const b = $('#sync'); b.hidden = !t; b.innerHTML = t ? esc(t) + (retry ? ' <button class="btn" data-do="reload">Try again</button>' : '') : ''; }
async function flush(id) {
  if (busy.has(id) || !dirty.has(id)) return; busy.add(id); dirty.delete(id);
  const r = S.runs.find(x => x.id === id);
  try { await (r ? col.doc(id).set(JSON.parse(JSON.stringify(r))) : col.doc(id).delete()); banner(''); }
  catch { dirty.add(id); banner('Last change is not saved yet. Trying again…'); setTimeout(() => flush(id), 5000); }
  busy.delete(id); if (dirty.has(id)) setTimeout(() => flush(id), 300);
}
function store(ids) { if (!keep() && mode === 'local') toast('This browser is blocking saves. Copy a backup from Runs.'); if (mode === 'sync') for (const id of ids) { dirty.add(id); setTimeout(() => flush(id), 250); } }
async function connect() {
  if (!window.claude?.use) return;
  mode = 'wait'; banner('Connecting to your saved runs…');
  const db = await window.claude.use('db').catch(() => null);
  if (!db) { mode = 'local'; banner('Not signed in, so ticks are kept on this device only.'); return; }
  const t = setTimeout(() => banner('Can’t reach your saved runs. You can look, but not change anything.', true), 10000);
  col = db.collection('runs');
  col.onSnapshot(q => {
    if (q.metadata?.fromCache) return;
    clearTimeout(t); const first = mode !== 'sync'; mode = 'sync'; if (first) banner('');
    const live = q.docs.flatMap(d => { try { return [cleanRun({ ...d.data(), id: d.id })]; } catch { return []; } });
    if (!live.length && first && !saved) return; // nothing stored yet: the starter party is saved with the first change
    const mine = S.runs.filter(r => dirty.has(r.id) || busy.has(r.id)), hold = new Set([...dirty, ...busy]);
    const next = [...live.filter(r => !hold.has(r.id)), ...mine].sort((a, b) => a.at - b.at);
    if (!next.length) return;
    if (JSON.stringify(next) !== JSON.stringify(S.runs)) { S.runs = next; S.cur = run().id; keep(); render(); }
  }, () => { clearTimeout(t); mode = 'wait'; banner('Can’t reach your saved runs. You can look, but not change anything.', true); });
}
let undo = null, lost = null;
function change(fn, msg) {
  if (mode === 'wait') return toast('Still connecting to your saved runs. Try again in a moment.');
  const before = JSON.stringify(S), was = new Map(S.runs.map(r => [r.id, JSON.stringify(r)])); fn();
  const ids = new Set([...S.runs.filter(r => was.get(r.id) !== JSON.stringify(r)).map(r => r.id), ...[...was.keys()].filter(i => !S.runs.some(r => r.id === i))]);
  undo = before; store(ids); render(); if (msg) toast(msg, 'undo', 'Undo'); else $('#toast').classList.remove('on');
}
let timer;
function toast(msg, act, label) { const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>${act ? `<button data-do="${act}">${label}</button>` : ''}`; t.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => t.classList.remove('on'), 6000); }

/* ---------- helpers ---------- */
const cls = id => P.item(id).rarity.split(' ')[0];
const nm = id => `<b class="${cls(id)}">${esc(P.item(id).name)}</b>`;
const st = s => G.tabs[s - 1];
const where = id => P.item(id).where[0] || 'See the wiki for where to find it';
const area = id => P.item(id).area || (P.item(id).generic ? 'Traders' : (G.areas[P.item(id).act] || []).find(([, ks]) => ks.some(k => where(id).includes(k)))?.[0] || 'Elsewhere');
const opts = (l, v) => l.map(([a, b]) => `<option value="${esc(a)}"${a === v ? ' selected' : ''}>${esc(b)}</option>`).join('');
const seg = (sel, extra = () => '') => `<div class="seg" role="group" aria-label="Part of the game">${STAGES.map(s => `<button id="act${s}" data-act="${s}" aria-pressed="${s === sel}">${st(s)}${extra(s)}</button>`).join('')}</div>`;
const tick = (id, on, label, data) => `<button class="ck" id="${esc(id)}" role="checkbox" aria-checked="${!!on}" aria-label="${esc(label)}" ${data}><i>${TICK}</i></button>`;
const need = r => engine(r.game).P.shopping(r), found = (r, L) => L.filter(x => r.got[x.id]).length;
const holders = (r, x) => { const names = [...new Set(STAGES.flatMap(s => x.holders[s] || []))].map(i => r.members[i].name); return names.length ? names.join(STAGES.some(s => x.holders[s]?.length > 1) ? ' and ' : ', then ') : G.setup; };
// Skills to buy or find: everything the level plan adds after the character's first level with you. Level 1 and companions' own skills come for free.
const skills = m => G.steps[m.build].flatMap((x, n) => n + 1 > (P.buildById[m.build].join || 1) ? x.learn.map(name => ({ name, level: n + 1, m, on: !!m.learned?.[name] })) : []);
// The skills, spells and feats a level names, with what each does. Opens on tap; the level you reach next starts open.
const what = (text, open) => { const L = G.explain(text); return L.length ? `<details class="what"${open ? ' open' : ''}><summary>What ${L.length > 1 ? 'these do' : 'it does'}</summary>${L.map(([n, d]) => `<p><b>${esc(n)}.</b> ${esc(d)}</p>`).join('')}</details>` : ''; };
const prof = id => G.prof?.[id] ? `Skills: ${esc(G.prof[id])}. ` : '';
const clashes = r => STAGES.map(s => P.conflicts(r, s));

/* ---------- power ---------- */
const gainOf = x => Math.round(x) ? `${x > 0 ? '+' : '−'}${Math.abs(Math.round(x))}` : '';
const gain = (x, zero = '') => gainOf(x) ? `<span class="pw ${x > 0 ? '' : 'dn'}">${gainOf(x)} power</span>` : zero;
// One bar per side. The fill is what you have, the mark is where the plan gets you.
const bars = (a, aim) => `<span class="bars">${W.AXES.map(([k, l]) => `<span class="b-${k}"><small>${l}</small><i role="img" aria-label="${a[k]}${aim ? `, planned ${aim[k]}` : ''}"><u style="width:${a[k]}%"></u>${aim ? `<em style="left:${aim[k]}%"></em>` : ''}</i><small class="n">${a[k]}</small></span>`).join('')}</span>`;
const finds = r => { const ids = need(r).filter(x => x.act && x.act <= r.act && !r.got[x.id] && !r.missed[x.id]).map(x => x.id); return W.finds(r, r.act, ids); };

/* ---------- screens ---------- */
let part = 'route', view = 'play', who = null, hide = false, sheet = null;
const NAV = [['play', 'Play', 'list'], ['party', 'Party', 'party'], ['builds', 'Builds', 'book'], ['runs', 'Runs', 'die']];
function render() {
  const f = document.activeElement?.id, inDlg = $('#dlg').contains(document.activeElement), sc = $('.pager')?.scrollLeft, cs = $('.chips')?.scrollLeft, draft = $('#todo')?.value, r = run();
  if (who && !r.members.some(m => m.id === who)) who = null;
  const bad = clashes(r).flat().length + (P.warnings(r).some(w => w.kind === 'forge' || w.kind === 'party') ? 1 : 0);
  $('#nav').innerHTML = NAV.map(([k, l, i]) => `<button id="n-${k}" data-view="${k}" ${k === view ? 'aria-current="page"' : ''}>${ic(i)}${l}${k === 'party' && bad ? `<em aria-label="${bad} conflicts">${bad}</em>` : ''}</button>`).join('');
  $('#main').innerHTML = { play, party, builds, runs }[view](r);
  if (draft && $('#todo') && document.activeElement?.id !== 'todo') $('#todo').value = draft;
  if (sc && $('.pager')) $('.pager').scrollLeft = sc; if (cs && $('.chips')) $('.chips').scrollLeft = cs;
  if (sheet && $('#dlg').open) { const y = $('#dlg').scrollTop; drawSheet(); $('#dlg').scrollTop = y; }
  if (f && !(inDlg && !$('#dlg').open)) document.getElementById(f)?.focus({ preventScroll: true });
}
const many = x => P.item(x.id).generic ? Math.max(...Object.values(x.holders).map(l => l.length)) : 1; // how many the party wears at once
function play(r) {
  const all = need(r), n = found(r, all), here = all.filter(x => (x.act || r.act) === r.act), idx = r.members.findIndex(m => m.id === who);
  const mine = here.filter(x => idx < 0 || STAGES.some(s => x.holders[s]?.includes(idx))), show = mine.filter(x => !hide || !(r.got[x.id] || r.missed[x.id]));
  const order = [...(G.areas[r.act] || []).map(a => a[0]), 'Elsewhere', 'Traders'], groups = order.map(a => [a, show.filter(x => area(x.id) === a), mine.filter(x => area(x.id) === a)]).filter(g => g[1].length);
  const now = W.now(r, r.act), aim = W.planned(r, r.act), pn = W.party(now), pa = W.party(aim), worth = finds(r);
  const story = P.warnings(r).filter(w => w.kind === 'story' && w.act === r.act && !(hide && r.done[w.key])), todos = r.todos.filter(t => t.act === r.act && !(hide && t.done)), left = here.filter(x => !r.got[x.id] && !r.missed[x.id]).length;
  const dos = !!G.steps, sk = dos ? r.members.flatMap(skills) : [], skn = sk.filter(x => x.on).length;
  const chips = `<div class="chips"><button class="chip" id="w-all" data-who="" aria-pressed="${!who}">Everyone</button>${r.members.map(m => `<button class="chip" id="w-${m.id}" data-who="${m.id}" aria-pressed="${who === m.id}">${esc(m.name)}</button>`).join('')}</div>`, hideBtn = `<button class="btn" id="hide" data-do="hide" aria-pressed="${hide}">${hide ? 'Show found' : 'Hide found'}</button>`;
  const gearHtml = groups.map(([a, L, full]) => `<div class="area ${full.every(x => r.got[x.id]) ? 'all' : ''}"><div class="hd"><h2>${a}</h2><small>${found(r, full)} of ${full.length}</small></div>${L.map(x => { const lost = r.missed[x.id], w = where(x.id), at = w.startsWith(a + ':') ? w.slice(a.length + 1).trim() : w; return `<div class="it ${lost ? 'lost' : r.got[x.id] ? 'done' : ''}"><button class="t" data-item="${esc(x.id)}"><span class="tile ${cls(x.id)}" style="flex:none">${slotIcon(x.id)}</span><span>${dos && many(x) > 1 ? nm(x.id).replace('</b>', ` × ${many(x)}</b>`) : nm(x.id)}<span class="s">${esc(at)}</span><span class="who">${lost ? 'Missed' : esc(holders(r, x))}</span>${gain(worth[x.id] || 0)}</span></button>${tick('g-' + x.id, r.got[x.id], `Found ${P.item(x.id).name}`, `data-got="${esc(x.id)}"`)}</div>`; }).join('')}</div>`).join('') || `<p style="padding:12px 0">${here.length ? 'Everything on this list is found.' : 'Nothing to collect here.'}</p>`;
  const rules = L => L.map(w => `<div class="it ${r.done[w.key] ? 'done' : ''}"><div class="t"><span><b>${w.title ? esc(w.title) : w.items.map(i => esc(P.item(i).name)).join(', ')}</b><span class="s">${w.level ? `Level ${esc(w.level)}. ` : ''}${esc(w.text)}</span></span></div>${tick('d-' + w.key, r.done[w.key], w.title ? `Done: ${w.title}` : 'Handled', `data-done="${w.key}"`)}</div>`).join('');
  const mineToo = `${todos.map(t => `<div class="it ${t.done ? 'done' : ''}"><button class="t" data-todoedit="${t.id}"><span><b>${esc(t.text)}</b><span class="s">Your reminder</span></span></button>${tick('t-' + t.id, t.done, 'Done: ' + t.text, `data-todo="${t.id}"`)}</div>`).join('')}
  <form class="addr" id="todof"><input type="text" id="todo" maxlength="200" placeholder="Add a reminder" aria-label="Add a reminder" autocomplete="off"><button class="btn">Add</button></form>`;
  return `<div class="hero">${scene(all.length + sk.length ? (n + skn) / (all.length + sk.length) : 0)}<div class="w"><h1>${esc(r.name)}</h1><p>${dos ? `${n} of ${all.length} items, ${skn} of ${sk.length} skills` : `${n} of ${all.length} items found`}</p></div></div>
  <div class="bar"><div class="w">${seg(r.act, s => { const L = all.filter(x => x.act === s); return `<br><small>${found(r, L)}/${L.length}</small>`; })}</div></div><div class="w">
  ${r.members.length ? `<button class="row strip" id="pstrip" data-do="power"><span class="num">${pn.all}</span><span><span class="pl"><b>Party power</b><small>${st(r.act)} aim: ${pa.all}</small></span><span class="meter"><u style="width:${pn.all}%"></u><em style="left:${pa.all}%"></em></span></span></button><section style="margin-top:18px"><div class="hd"><h2>Level up</h2>${dos ? `<button class="btn" id="upall" data-do="upall" ${r.members.every(m => m.level >= G.cap) ? 'disabled' : ''}>Everyone +1</button>` : ''}</div><div class="lv">${r.members.map((m, i) => { const nx = G.levels[m.build][m.level]?.split('|'); return `<div class="it row" style="border:0;padding:0"><button class="t" data-levels="${i}">${face(m.build)}<span><b>${esc(m.name)}</b><span class="s">Level ${m.level}${nx ? dos ? `. Next: ${esc(nx[0])}` : `. Next ${esc(nx[0])}: ${esc(nx[1])}` : '. Fully levelled'}</span><span class="who">Power ${now[i].all}, aim ${aim[i].all}</span></span></button>${nx ? `<button class="btn" id="up${i}" data-up="${i}" style="align-self:center;margin-right:12px" aria-label="${esc(m.name)} reached level ${m.level + 1}">+1</button>` : ''}</div>`; }).join('')}</div></section>` : `<section><p>This run has no party yet.</p><button class="btn go" data-view="builds" style="margin-top:12px">Choose builds</button></section>`}
  ${dos ? checklist(r, { sk, story, rules, mineToo, chips, hideBtn, gearHtml, here, idx }) : `<section><div class="hd"><h2>Find in ${st(r.act)}</h2>${hideBtn}</div>
  ${chips}
  <div class="cols">${gearHtml}
  <div class="area"><div class="hd"><h2>Remember in ${st(r.act)}</h2></div>${rules(story)}${mineToo}</div></div></section>`}
  ${r.act < 3 ? `<section><button class="btn go wide" data-do="advance">${left ? `${G.leave} ${st(r.act)}: ${left} still to find` : `Move on to ${st(r.act + 1)}`}</button></section>` : ''}</div>`;
}
// Divinity has three long lists for each part of the game, so they take turns on the screen.
function checklist(r, { sk, story, rules, mineToo, chips, hideBtn, gearHtml, here, idx }) {
  const rows = P.warnings(r).filter(w => w.kind === 'story' && w.act === r.act), left = L => L.filter(w => !r.done[w.key]).length, isRoute = w => w.group === 'Route';
  const due = sk.filter(x => x.level <= x.m.level && !x.on), PARTS = [['route', 'Route', left(rows.filter(isRoute))], ['skills', 'Skills', due.length], ['gear', 'Gear', here.filter(x => !r.got[x.id] && !r.missed[x.id]).length], ['extras', 'Extras', left(rows.filter(w => !isRoute(w)))]];
  const box = (t, L, all) => L.length || !hide ? `<div class="area ${left(all) ? '' : 'all'}"><div class="hd"><h2>${t}</h2><small>${all.length - left(all)} of ${all.length}</small></div>${rules(L)}</div>` : '';
  const body = {
    route: () => `${box(`Through ${G.stages[r.act - 1]}`, story.filter(isRoute), rows.filter(isRoute))}`,
    extras: () => [...new Set(rows.map(w => w.group))].filter(g => g !== 'Route').map(g => box(g, story.filter(w => w.group === g), rows.filter(w => w.group === g))).join(''),
    gear: () => `${chips}<div class="cols">${gearHtml}</div>`,
    skills: () => { const f = x => idx < 0 || x.m.id === who, L = due.filter(f).sort((a, z) => a.level - z.level), later = sk.filter(x => f(x) && x.level > x.m.level), bySeller = {}; for (const x of L) (bySeller[G.seller(x.name, r.act) || 'Seller not confirmed'] ||= []).push(x);
      return `${chips}<div class="cols">${Object.entries(bySeller).map(([s, l]) => `<div class="area"><div class="hd"><h2 class="long">${esc(s)}</h2></div>${l.map(skillRow).join('')}</div>`).join('') || `<p style="padding:12px 0">${r.members.length ? 'Nothing to learn at this level.' : 'Add characters to see their skills.'}</p>`}</div>${later.length ? `<p class="s" style="margin-top:14px">${later.length} more unlock as you level up. Tap a skill to see that character’s whole list.</p>` : ''}`; },
  };
  return `<section><div class="seg four" role="group" aria-label="Checklist">${PARTS.map(([k, l, n]) => `<button id="p-${k}" data-part="${k}" aria-pressed="${k === part}">${l}<br><small>${n ? `${n} left` : k === 'skills' && sk.some(x => !x.on) ? 'None yet' : 'Done'}</small></button>`).join('')}</div>${part === 'skills' ? '' : `<div class="gm tip"><p class="s">${TIPS[part]}</p>${hideBtn.replace('Show found', 'Show ticked').replace('Hide found', 'Hide ticked')}</div>`}${body[part]()}</section>
  <section><div class="area"><div class="hd"><h2>Your reminders</h2></div>${mineToo}</div></section>`;
}
const TIPS = { route: 'In level order. Too hard? Do another first.', gear: 'Loot is random, so tick a line when you have something as good.', extras: 'Things to keep, collect or prepare.' };
const TIER = { N: 'Novice', A: 'Adept', M: 'Master' };
const skillRow = x => { const k = G.skills[x.name], i = run().members.indexOf(x.m); return `<div class="it ${x.on ? 'done' : ''}"><button class="t" data-skills="${i}"><span><b>${esc(x.name)}</b><span class="s">${k.tier ? `${TIER[k.tier]} ` : ''}${k.school}, planned for level ${x.level}</span><span class="who">${esc(x.m.name)}</span></span></button>${tick(`k-${x.m.id}-${x.name.replace(/\W/g, '')}`, x.on, `${x.m.name} learned ${x.name}`, `data-learn="${i}:${esc(x.name)}"`)}</div>`; };
const jobs = r => `<section><h2>Party jobs</h2><p class="s" style="margin:4px 0 10px">Who covers what by the end of the level plans.</p><div class="area jobs">${G.jobs(r).map(j => `<div class="it"><div class="t"><span><b>${j.name}</b><span class="s">${j.what}</span>${j.who.length ? `<span class="who">${j.who.map(i => esc(r.members[i].name)).join(', ')}</span>` : `<span class="s"><span class="tag r">Nobody</span> ${j.hint}</span>`}${j.one && j.who.length > 1 ? '<span class="s">One is enough: the others could spend those points elsewhere.</span>' : ''}</span></div></div>`).join('')}</div></section>`;
function party(r) {
  const now = W.now(r, r.act), aim = W.planned(r, r.act);
  const c = clashes(r), here = c[r.act - 1], tot = c.flat().length, w = P.warnings(r), hard = w.filter(x => x.kind !== 'story'), forge = hard.some(x => x.kind === 'forge'), bad = new Set(here.map(x => x.id));
  return `<div class="w"><div class="top"><h1>Party gear</h1></div></div><div class="bar" style="margin-top:12px"><div class="w">${seg(r.act, s => c[s - 1].length ? `<br><small>${c[s - 1].length} to fix</small>` : '<br><small>Clear</small>')}</div></div><div class="w">
  ${tot || hard.length ? `<div class="note"><h3>${tot ? `${tot} gear conflict${tot === 1 ? '' : 's'} across the run` : 'The plan breaks a limit'}</h3>${here.length || hard.length ? `<ul>${here.map(x => `<li>${esc(P.item(x.id).name)}: ${x.copies ? x.uses.map(u => esc(r.members[u.mi].name)).join(' and ') : `missed, but ${esc(r.members[x.uses[0].mi].name)} needs it`}${x.copies && P.item(x.id).sources ? `. It may exist in ${P.item(x.id).sources} places: tap it to set copies` : ''}</li>`).join('')}${hard.map(x => `<li>${x.mi != null ? esc(r.members[x.mi].name) + ': ' : ''}${esc(x.text)}</li>`).join('')}</ul>` : '<p class="s">None in ${st(r.act)}.</p>'}${tot || forge ? `<button class="btn go wide" data-do="resolve">Fix all conflicts</button><p class="s" style="margin-top:8px">The first character keeps shared items. The rest get alternatives from their own guide.</p>` : ''}</div>` : r.members.length ? '<div class="good">No two characters need the same item</div>' : ''}
  <div class="chips">${r.members.map((m, i) => `<button class="chip" data-jump="${i}">${esc(m.name)}</button>`).join('')}</div>
  <div class="pager" tabindex="0" aria-label="Characters, swipe sideways">${r.members.map((m, i) => { const g = P.gear(m, r.act), b = P.buildById[m.build]; return `<article class="pc" id="pc${i}"><header>${face(m.build, 1)}<span><h2>${esc(m.name)}</h2><small>Level ${m.level}, ${esc(b.split)}</small></span><button class="btn" id="ed${i}" data-edit="${i}">Edit</button></header><button class="pwr" id="pw${i}" data-do="power"><span class="pl"><b>Power ${now[i].all}</b><small>${st(r.act)} plan: ${aim[i].all}</small></span>${bars(now[i], aim[i])}</button><button class="btn wide arcb" id="ar${i}" data-arc="${i}">How the gear changes</button><div class="slots">${P.slots.filter(([k]) => k !== 'ranged2' || g[k]).map(([k, l]) => slot(r, m, i, k, l, g[k], bad)).join('')}</div></article>`; }).join('')}${r.members.length < G.max ? `<button class="pc plus" data-view="builds" style="align-self:stretch">${ic('party')}Add a build</button>` : ''}</div>${G.jobs && r.members.length ? jobs(r) : ''}</div>`;
}
function slot(r, m, i, k, l, id, bad) {
  const base = P.planned(m, r.act)[k], at = `class="slot ${!id ? 'open' : !P.usable(id, r.act) ? 'later' : bad.has(id) ? 'bad' : ''}" id="s${i}${k}" data-slot="${i}:${k}"`, key = `<span class="k">${ic(k.replace(/\d/, ''))}${l}</span>`;
  if (!id) return `<button ${at}>${key}<b>Open</b><small>${base ? `Guide: ${esc(P.item(base).name)}` : 'Tap to choose'}</small></button>`;
  const note = r.missed[id] ? 'Missed: needs a swap' : !P.usable(id, r.act) ? `Not until ${st(P.item(id).act)}` : bad.has(id) ? 'Shared: needs a swap' : id !== base ? 'Swapped from guide' : P.made.has(id) ? 'No loot needed' : P.item(id).label || (P.item(id).act ? st(P.item(id).act) : 'Act any');
  return `<button ${at}>${key}${nm(id)}<small>${note}</small>${r.got[id] ? `<span class="got" title="Found">${TICK}</span>` : ''}</button>`;
}
function builds(r) {
  return `<div class="w"><div class="top"><h1>Build guides</h1></div><div class="gm"><span>For ${esc(G.name)}</span><button class="btn" data-do="new">Other game</button></div>${Object.entries(G.sources).map(([k, s]) => `<section><div class="hd"><h2>${esc(s.by)}</h2><a class="s" href="${esc(s.url)}" target="_blank" rel="noopener">Full guide</a></div><div class="grid" style="margin-top:0">${P.builds.filter(b => b.source === k).map(b => `<button class="row" id="b-${b.id}" data-bsheet="${b.id}">${face(b.id, 1)}<span><b>${esc(b.name)}</b><small>${esc(b.role)}</small><span class="acts"><small>Power</small>${STAGES.map(s => `<small>${st(s)} <strong>${W.guideScore(b.id, s).all}</strong></small>`).join('')}</span>${r.members.some(m => m.build === b.id) ? '<span class="tag">In your party</span>' : ''}</span></button>`).join('')}</div></section>`).join('')}</div>`;
}
function runs(r) {
  return `<div class="w"><div class="top"><h1>Your runs</h1><button class="btn go" data-do="new">New run</button></div>
  <div class="grid">${S.runs.map(x => { const L = need(x); return `<button class="row" id="r-${x.id}" data-run="${x.id}" aria-pressed="${x.id === r.id}" ${x.id === r.id ? 'style="outline:2px solid var(--ink)"' : ''}><span><b>${esc(x.name)}</b><small>${GAMES[x.game].short}, ${GAMES[x.game].tabs[x.act - 1]}. ${x.status}. ${found(x, L)} of ${L.length} found</small></span>${x.id === r.id ? '<span class="tag" style="flex:none">Open now</span>' : ''}</button>`; }).join('')}</div>
  <section class="list"><h2>${esc(r.name)}</h2><label class="f">Name<input type="text" id="rname" maxlength="60" value="${esc(r.name)}"></label><label class="f">Status<select id="status">${opts(STATUS.map(x => [x, x]), r.status)}</select></label>
  ${G.toggle ? `<div class="it row" style="border:0;padding:0"><div class="t"><span><b>${G.toggle.label}</b><span class="s">${G.toggle.text}</span></span></div>${tick('durge', r.durge, G.toggle.label, 'data-do="durge"')}</div>` : ''}
  <div class="two"><button class="btn" data-do="backup">Copy backup</button><button class="btn" data-do="paste">Paste backup</button></div><button class="btn" data-do="delask">Delete this run</button><claude-share></claude-share></section>${installCard()}
  <section><h2>How power is worked out</h2>${why()}</section>
  <section id="credits"><h2>Credits</h2><p class="s" style="margin-top:8px">The builds are other players’ work, retold in our own words. Please visit their guides.</p>${Object.entries(GAMES).map(([k, g]) => credits(g.name, [...Object.entries(g.sources).flatMap(([id, s]) => sourceCredits(g, id, s)), ...CREDITS[k]])).join('')}${credits('The games and this app', CREDITS.app)}</section></div>`;
}

/* ---------- gear arc: start with, change, keep ---------- */
const names = L => [...new Set(L.map(x => P.item(x.id).name))].map(esc).join(', ');
function stay(x) { return x.until === 3 ? (x.act === 3 ? '' : 'Keep it to the end') : x.until === x.act ? `Only for ${st(x.act)}` : `Keep it until ${st(x.until + 1)}`; }
function arcView(m, r) {
  const id = m.build;
  return `<div class="arc">${P.arc(m).map((a, n) => {
    const s = a.stage, now = P.gear(m, s), p = r ? W.outfit(id, s, now) : W.guideScore(id, s, m.variant), lv = `Levels ${n ? W.aim[n - 1] + 1 : 1}–${W.aim[n]}`;
    const rows = a.change.map(x => `<li>${r?.got[x.id] ? `<span class="ok" title="Found">${TICK}</span>` : ''}<span class="s">${slotName(x.slot)}</span>${x.from ? `<span class="was">${esc(P.item(x.from).name)}</span>` : ''}${nm(x.id)}<span class="s">${[P.made.has(x.id) ? 'Cast it, no loot needed' : esc(area(x.id)), stay({ ...x, act: s })].filter(Boolean).join('. ')}</span></li>`).join('');
    return `<section><header><h4>${st(s)}</h4><span class="s">${lv}</span><b class="pw">Power ${p.all}</b></header><p class="s">Be here by the end: ${esc(G.milestone(id, s))}</p>${rows ? `<h5>${n ? 'Change' : 'Start with'}</h5><ul>${rows}</ul>` : `<p>${n ? 'No new named gear. Keep what you have.' : 'The guide names no gear yet. Wear the best you find.'}</p>`}${a.upgrade.length ? `<h5>Upgrade</h5><p class="s">Same kind, newer version: ${names(a.upgrade)}.</p>` : ''}${a.keep.length ? `<h5>Keep</h5><p class="s">${names(a.keep)}.</p>` : ''}${a.drop.length ? `<h5>Take off</h5><p class="s">${names(a.drop)}.</p>` : ''}</section>`;
  }).join('')}</div>`;
}

/* ---------- sheets ---------- */
const head = (t, sub = '', pic = '') => `<div class="sh">${pic}<div><h2 id="dt">${t}</h2>${sub ? `<small>${sub}</small>` : ''}</div><button class="x" data-do="close" aria-label="Close">✕</button></div>`;
const open = s => { sheet = s; drawSheet(); if (!$('#dlg').open) $('#dlg').showModal(); $('#dlg').scrollTop = 0; };
const close = () => { $('#dlg').close(); };
function drawSheet() { $('#dlg').innerHTML = SHEET[sheet.t](run(), sheet); if (sheet.t === 'slot') results(); }
const facts = id => `<div class="fx"><p>${esc(P.item(id).fx || 'No special effect.')}</p><p class="s" style="margin-top:8px">${P.item(id).where.map(esc).join('<br>')}</p>${G.wiki ? `<a class="s" href="${G.wiki(id)}" target="_blank" rel="noopener">Open on ${G.wikiName}</a>` : ''}</div>`;
const state = (r, id) => `<div class="two"><button class="btn ${r.got[id] ? 'go' : ''}" id="sg" data-got="${esc(id)}" aria-pressed="${!!r.got[id]}">${r.got[id] ? 'Found ✓' : 'Mark as found'}</button><button class="btn" id="sm" data-miss="${esc(id)}" aria-pressed="${!!r.missed[id]}">${r.missed[id] ? 'Not missed after all' : 'Can’t get it'}</button></div>`;
const why = () => `<div class="list" style="margin-top:8px"><p class="s">Power is an estimate, not a number from the game. 100 is the strongest guide loadout in this planner at level ${G.cap}, so a character early in the run should be far below it.</p><p class="s">${G.why} A character’s best side counts most, so a pure damage dealer isn’t marked down for weak control.</p><p class="s">It assumes level ${W.aim.join(', ')} by the end of ${G.stages[0]}, ${G.stages[1]} and ${G.stages[2]}. It can’t see combinations between characters, clever play or consumables. Treat gaps under 5 as a tie, and prefer the guide when they disagree.</p></div>`;
// What each character changes when the party moves on.
const nextUp = r => { const L = r.members.map(m => [m, P.arc(m)[r.act].change.filter(x => x.from)]).filter(([, c]) => c.length); return L.length ? `<h3>What changes in ${st(r.act + 1)}</h3><div class="arc">${L.map(([m, c]) => `<section><h4>${esc(m.name)}</h4><ul>${c.map(x => `<li><span class="s">${slotName(x.slot)}</span><span class="was">${esc(P.item(x.from).name)}</span>${nm(x.id)}</li>`).join('')}</ul></section>`).join('')}</div>` : ''; };
// Builds that fill the same role with other gear, for when two people want the same items.
function similar(b) {
  const root = b.instead || b.id, L = P.builds.filter(x => x !== b && (x.id === root || x.instead === root));
  return L.length ? `<h3>Other ways to play it</h3><div class="grid" style="margin-top:0">${L.map(x => `<button class="row" data-bsheet="${x.id}">${face(x.id, 1)}<span><b>${esc(x.name)}</b><small>${esc(x.split)}. By ${esc(G.sources[x.source].by)}</small></span></button>`).join('')}</div>` : '';
}
const SHEET = {
  power: r => { const now = W.now(r, r.act), aim = W.planned(r, r.act), acts = STAGES.map(s => W.party(W.planned(r, s))), w = finds(r), best = Object.keys(w).filter(id => Math.round(w[id]) > 0).sort((a, z) => w[z] - w[a]).slice(0, 5), t = W.party(aim), weak = [...W.AXES].sort((a, z) => t[a[0]] - t[z[0]])[0];
    return head('Party power', `${W.party(now)?.all ?? 0} now, ${t?.all ?? 0} planned for ${st(r.act)}`) + `<div class="sb">${best.length ? `<h3>Biggest gains still to find</h3><p class="s">Ranked by power only. Some sit in dangerous areas, so check your level first.</p><div class="list">${best.map(id => `<button class="row" style="background:var(--bg)" data-item="${esc(id)}"><span class="tile ${cls(id)}" style="flex:none">${slotIcon(id)}</span><span>${nm(id)}<span class="s" style="display:block">${esc(area(id))}</span></span>${gain(w[id])}</button>`).join('')}</div>` : ''}
    <h3>Your characters</h3>${r.members.map((m, i) => `<div class="pwr"><span class="pl"><b>${esc(m.name)}</b><small>${now[i].all} now, ${aim[i].all} planned</small></span>${bars(now[i], aim[i])}</div>`).join('')}<p class="s">The bar is what you have. The white mark is where the ${st(r.act)} plan gets you.</p>
    <h3>The plan, step by step</h3><div class="acts big">${acts.map((a, i) => `<small>${st(i + 1)} <strong>${a?.all ?? 0}</strong></small>`).join('')}</div>${t ? `<p class="s">The party’s weakest side in ${st(r.act)} is ${weak[1].toLowerCase()}, at ${t[weak[0]]}.</p>` : ''}<h3>How it is worked out</h3>${why()}</div>`; },
  item: (r, { id }) => { const x = need(r).find(y => y.id === id); return head(`<span class="${cls(id)}">${esc(P.item(id).name)}</span>`, P.item(id).label ? esc(P.item(id).label) : `${esc(P.item(id).rarity)} ${esc(P.item(id).kind.toLowerCase())}`, `<span class="tile ${cls(id)}">${slotIcon(id)}</span>`) + `<div class="sb">${state(r, id)}${facts(id)}${x ? `<p><b>For:</b> ${STAGES.filter(s => x.holders[s]).map(s => `${st(s)}, ${x.holders[s].map(i => esc(r.members[i].name)).join(' and ')}`).join('. ') || esc(holders(r, x))}</p>` : ''}</div>`; },
  slot: (r, { i, k }) => { const m = r.members[i], id = P.gear(m, r.act)[k], base = P.planned(m, r.act)[k], c = id && P.copies(r, id); return head(`${slotName(k)}, ${st(r.act)}`, esc(m.name), `<span class="tile ${id ? cls(id) : 'common'}">${ic(k.replace(/\d/, ''))}</span>`) + `<div class="sb">${id ? `<h3>${nm(id)}</h3>${facts(id)}${!P.made.has(id) ? state(r, id) : ''}${Number.isFinite(c) && c ? `<div class="row" style="background:var(--bg)"><span>Copies you can get: <strong>${c}</strong></span><button class="btn" data-copy="-1" ${c < 2 ? 'disabled' : ''} aria-label="One fewer">−</button><button class="btn" data-copy="1" ${c > 8 ? 'disabled' : ''} aria-label="One more">+</button></div>` : ''}` : ''}<h2>Swap it</h2><p class="s">Strongest first, by estimated power for this character.</p><div class="two">${(id || null) !== (base || null) ? `<button class="btn" data-do="reset">Back to guide</button>` : ''}${id ? '<button class="btn" data-pick="">Leave open</button>' : ''}</div><input type="search" id="q" placeholder="Search name, effect or place" aria-label="Search items" value="${esc(sheet.q || '')}"><div class="list" id="res"></div></div>`; },
  levels: (r, { i }) => { const m = r.members[i]; return head(esc(m.name), `Level ${m.level}. ${esc(P.buildById[m.build].split)}`, face(m.build)) + `<div class="steps">${G.levels[m.build].map((x, n) => { const [a, b] = x.split('|'), l = n + 1; return `<div class="it ${l <= m.level ? 'done' : l === m.level + 1 ? 'now' : ''}"><div class="t"><span><b style="text-decoration:none">${l}. ${esc(a)}</b><span class="s">${esc(b)}</span>${what(b, l === m.level + 1)}</span></div>${tick('l' + l, l <= m.level, `Reached level ${l}`, `data-level="${l}"`)}</div>`; }).join('')}</div><div class="sb" style="padding-top:16px"><p class="s">${prof(m.build)}${G.steps ? 'Talents' : 'Feats'}: ${esc(P.buildById[m.build].feats)}.${P.buildById[m.build].elixir ? ` Elixir: ${esc(P.buildById[m.build].elixir)}.` : ''} ${esc(P.buildById[m.build].tip)}</p></div>`; },
  arc: (r, { i }) => { const m = r.members[i]; return head(esc(m.name), 'How the gear changes', face(m.build)) + `<div class="sb"><p class="s">This follows your plan, including swaps you have made.</p>${arcView(m, r)}</div>`; },
  edit: (r, { i }) => { const m = r.members[i], b = P.buildById[m.build]; return head('Edit character', '', face(m.build)) + `<div class="sb"><label class="f">Name<input type="text" id="mname" maxlength="60" value="${esc(m.name)}"></label><label class="f">Build<select id="mbuild">${opts(P.builds.map(x => [x.id, x.name]), m.build)}</select></label>${b.variants.length > 1 ? `<label class="f">Loadout<select id="mvar">${opts(b.variants.map(v => [v.id, v.name]), P.variantOf(m).id)}</select></label>` : ''}<p class="s">Priority ${i + 1} of ${r.members.length}. Earlier characters keep shared items.</p><div class="two"><button class="btn" data-move="-1" ${i ? '' : 'disabled'}>Move earlier</button><button class="btn" data-move="1" ${i < r.members.length - 1 ? '' : 'disabled'}>Move later</button></div><button class="btn" data-do="remove">Remove from party</button></div>`; },
  build: (r, { id }) => { const b = P.buildById[id], s = G.sources[b.source], v = b.variants.find(x => x.id === sheet.v) || b.variants[0]; return head(esc(b.name), esc(b.split), face(id)) + `<div class="sb"><button class="btn go wide" data-add="${id}" ${r.members.length >= G.max ? 'disabled' : ''}>${r.members.length >= G.max ? 'Party is full' : `Add to ${esc(r.name)}`}</button><p>${esc(b.tip)}</p><p class="s">${b.stats ? `${G.steps ? 'Attributes' : 'Abilities'}: ${esc(b.stats)}. ` : ''}${prof(id)}${b.join ? `Joins you at level ${b.join}. ` : ''}${G.steps ? 'Talents' : 'Feats'}: ${esc(b.feats)}.${b.elixir ? ` Elixir: ${esc(b.elixir)}.` : ''}</p>${b.variants.length > 1 ? `<label class="f">Loadout<select id="bvar">${opts(b.variants.map(x => [x.id, x.name]), v.id)}</select></label>` : ''}${similar(b)}<h3>How the gear changes</h3>${arcView({ build: id, variant: v.id, over: {} })}<h3>Levels</h3><div class="gear">${G.levels[id].map((x, n) => { const [a, c] = x.split('|'); return `<span class="s">${n + 1}. ${esc(a)}</span><span>${esc(c)}${what(c)}</span>`; }).join('')}</div>${b.alts.length ? `<h3>Alternatives</h3><p class="s">${b.alts.map(x => esc(P.item(x).name)).join(', ')}</p>` : ''}<h3>Credit</h3><p class="s">${CREDITS.origin[id] ? `Original build by <b>${esc(CREDITS.origin[id])}</b>, as credited in this guide by <b>${esc(s.by)}</b>` : CREDITS.community.includes(id) ? `A popular community build; the guide names no original author. This version by <b>${esc(s.by)}</b>` : `Build by <b>${esc(s.by)}</b>${CREDITS.inspired[id] ? `, who names <b>${esc(CREDITS.inspired[id])}</b> as a big influence` : ''}`}. <a href="${esc(b.url || s.url)}" target="_blank" rel="noopener">${esc(s.name)}${b.page ? `, page ${b.page}` : ''}</a></p></div>`; },
  advance: r => { const L = need(r).filter(x => x.act === r.act && !r.got[x.id] && !r.missed[x.id]); return head(`Leaving ${st(r.act)}`, L.length ? `${L.length} still to find` : 'Everything is found') + `<div class="sb">${L.length ? '<p>Tick what you have. Tap an item you can no longer get to mark it and find a swap.</p>' : ''}</div><div class="steps">${L.map(x => `<div class="it"><button class="t" data-item="${esc(x.id)}"><span>${nm(x.id)}<span class="s">${esc(area(x.id))}. ${esc(holders(r, x))}</span></span></button>${tick('a-' + x.id, false, `Found ${P.item(x.id).name}`, `data-got="${esc(x.id)}"`)}</div>`).join('')}</div><div class="sb" style="padding-top:16px">${nextUp(r)}<button class="btn go wide" data-do="next">Go to ${st(r.act + 1)}</button></div>`; },
  todo: (r, { id }) => { const t = r.todos.find(x => x.id === id); return head('Reminder') + `<div class="sb"><input type="text" id="ttext" maxlength="200" aria-label="Reminder" value="${esc(t?.text)}"><button class="btn" data-do="tdel">Delete reminder</button></div>`; },
  skills: (r, { i }) => { const m = r.members[i], L = skills(m); return head(`${esc(m.name)}’s skills`, `${L.filter(x => x.on).length} of ${L.length} learned`, face(m.build)) + `<div class="steps">${L.map(x => `<div class="it ${x.on ? 'done' : ''}"><div class="t"><span><b>${esc(x.name)}</b><span class="s">Level ${x.level}. ${G.skills[x.name].tier ? `${TIER[G.skills[x.name].tier]} ` : ''}${G.skills[x.name].school}</span><span>${esc(G.explain(x.name)[0][1])}</span><span class="s">${esc(G.seller(x.name, r.act) || 'Seller not confirmed')}</span></span></div>${tick(`ks-${x.name.replace(/\W/g, '')}`, x.on, `Learned ${x.name}`, `data-learn="${i}:${esc(x.name)}"`)}</div>`).join('')}</div>`; },
  new: (r, x) => { const g = GAMES[x.g ||= r.game]; return head('New run') + `<form class="sb" id="newf"><div class="games" role="group" aria-label="Game">${Object.entries(GAMES).map(([k, v]) => `<button type="button" id="game-${k}" data-game="${k}" aria-pressed="${k === x.g}"><b>${esc(v.name)}</b><small>${esc(v.mode)}</small></button>`).join('')}</div><label class="f">Name<input type="text" id="newname" maxlength="60" value="${esc(x.n ?? `Run ${S.runs.length + 1}`)}"></label><label class="f">Start with<select id="newset">${opts([['', 'An empty party'], ...g.presets.map((p, i) => [String(i), p.name])], x.p || '')}</select></label>${x.p && g.presets[x.p].text ? `<p class="s">${esc(g.presets[x.p].text)}.</p>` : ''}<button class="btn go wide">Start planning</button></form>`; },
  del: r => head(`Delete ${esc(r.name)}?`) + '<div class="sb"><p>Its party, ticks and reminders go with it.</p><div class="two"><button class="btn" data-do="close">Keep it</button><button class="btn go" data-do="delrun">Delete</button></div></div>',
  backup: r => head('Backup', 'Copy this text and keep it somewhere safe') + `<div class="sb"><textarea id="btext" readonly aria-label="Backup text">${esc(JSON.stringify(r))}</textarea></div>`,
  paste: () => head('Paste a backup') + '<form class="sb" id="pastef"><textarea id="ptext" aria-label="Backup text"></textarea><button class="btn go wide">Add this run</button></form>',
};
function results() {
  const r = run(), { i, k } = sheet, m = r.members[i], cur = P.gear(m, r.act)[k], b = P.buildById[m.build], u = P.uses(r, r.act), q = (sheet.q || '').trim().toLowerCase();
  const guide = new Set([...b.alts, ...b.variants.flatMap(v => STAGES.map(s => v.gear[s][k]))]);
  const worth = W.swaps(r, i, r.act, k, Object.keys(P.items).filter(id => P.fits(id, k) && P.usable(id, r.act)));
  const L = Object.keys(P.items).filter(id => id !== cur && !r.missed[id] && P.fits(id, k) && P.usable(id, r.act)).map(id => { const w = (u.get(id) || []).filter(x => !(x.mi === i && x.slot === k)); return { id, w, full: w.length >= P.copies(r, id), g: guide.has(id), p: worth[id] }; })
    .filter(x => !q || `${P.item(x.id).name} ${P.item(x.id).fx} ${P.item(x.id).where.join(' ')}`.toLowerCase().includes(q))
    .sort((a, z) => a.full - z.full || Math.round(z.p) - Math.round(a.p) || z.g - a.g || (P.item(z.id).act || 0) - (P.item(a.id).act || 0) || P.item(a.id).name.localeCompare(P.item(z.id).name));
  $('#res').innerHTML = L.slice(0, 40).map(x => `<button class="row" style="background:var(--bg)" data-pick="${esc(x.id)}"><span>${nm(x.id)}${x.full ? `<span class="tag r">Worn by ${x.w.map(y => esc(r.members[y.mi].name)).join(', ')}</span>` : x.g ? '<span class="tag">In this guide</span>' : ''}${gain(x.p, '<span class="pw eq">Same power</span>')}<span class="s" style="display:block">${P.item(x.id).act ? `${st(P.item(x.id).act)}. ` : ''}${esc(P.item(x.id).fx.slice(0, 130) || where(x.id))}</span></span></button>`).join('') + (L.length > 40 ? `<p class="s">${L.length - 40} more. Search to narrow the list.</p>` : L.length ? '' : '<p>No items match.</p>');
}

/* ---------- actions ---------- */
const go = v => { view = v; if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v); render(); scrollTo(0, 0); };
const cur = () => run().members[sheet.i];
const DO = {
  undo() { if (!undo || mode === 'wait') return; const now = S.runs.map(r => r.id); S = JSON.parse(undo); undo = null; if (sheet && $('#dlg').open) close(); store(new Set([...now, ...S.runs.map(r => r.id)])); render(); $('#toast').classList.remove('on'); },
  reload() { location.reload(); }, close, hide() { hide = !hide; render(); },
  resolve(only) { const was = run(), { run: n, changes } = P.resolve(was, only), o = changes.filter(c => !c.to).length, pw = r => W.party(W.planned(r, r.act)).all, a = pw(was), z = pw(n); change(() => { S.runs = S.runs.map(r => r.id === n.id ? n : r); }, `${changes.length} swap${changes.length === 1 ? '' : 's'} made${o ? `, ${o} left open to fill` : ''}${a !== z ? `. ${st(n.act)} power ${a} to ${z}` : ''}`); },
  swap() { DO.resolve(lost); },
  power() { open({ t: 'power' }); }, advance() { open({ t: 'advance' }); }, next() { change(() => { run().act = Math.min(3, run().act + 1); }); close(); scrollTo(0, 0); },
  upall() { change(() => { for (const m of run().members) m.level = Math.min(G.cap, m.level + 1); }, 'Everyone went up a level. Check Skills for new ones'); },
  durge() { change(() => { run().durge = !run().durge; }); }, new() { open({ t: 'new' }); }, delask() { open({ t: 'del' }); }, paste() { open({ t: 'paste' }); },
  delrun() { const n = run().name; close(); change(() => { S.runs = S.runs.filter(r => r.id !== S.cur); if (!S.runs.length) S.runs = [newRun('New run', [], run().game)]; S.cur = S.runs[0].id; }, `Deleted ${n}`); },
  async install() { const p = installer; installer = null; await p?.prompt(); render(); },
  async backup() { open({ t: 'backup' }); $('#btext').select(); try { await navigator.clipboard.writeText($('#btext').value); toast('Backup copied'); } catch { /* the text is selected, ready to copy by hand */ } },
  reset() { const { i, k } = sheet; change(() => { delete run().members[i].over[run().act]?.[k]; }); close(); },
  remove() { const { i } = sheet, n = cur().name; close(); change(() => { run().members.splice(i, 1); }, `Removed ${n}`); },
  tdel() { const { id } = sheet; close(); change(() => { run().todos = run().todos.filter(t => t.id !== id); }, 'Reminder deleted'); },
};
const flip = (o, k) => { if (o[k]) delete o[k]; else o[k] = true; };
document.addEventListener('click', e => {
  if (e.target === $('#dlg')) return close();
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, r = run();
  if (d.view) go(d.view);
  else if (d.do) DO[d.do]();
  else if (d.act) { const y = scrollY; change(() => { r.act = +d.act; }); if (view === 'play') scrollTo(0, Math.min(y, $('.hero').offsetHeight)); }
  else if (d.got) change(() => { flip(r.got, d.got); delete r.missed[d.got]; });
  else if (d.miss) { const was = r.missed[d.miss]; change(() => { flip(r.missed, d.miss); delete r.got[d.miss]; }); if (!was && mode !== 'wait') { close(); toast(`${P.item(d.miss).name} marked as missed`, 'swap', 'Find a swap'); lost = d.miss; } }
  else if (d.done) change(() => flip(r.done, d.done));
  else if (d.learn) { const [i, k] = d.learn.split(':'), m = r.members[i]; change(() => flip(m.learned ||= {}, k), m.learned?.[k] ? '' : `${m.name} learned ${k}`); }
  else if (d.skills) open({ t: 'skills', i: +d.skills });
  else if (d.part) { part = d.part; render(); }
  else if (d.game) { sheet.n = $('#newname').value; sheet.g = d.game; sheet.p = ''; drawSheet(); $('#game-' + d.game).focus(); }
  else if (d.todo) change(() => { const t = r.todos.find(x => x.id === d.todo); t.done = !t.done; });
  else if (d.todoedit) open({ t: 'todo', id: d.todoedit });
  else if (d.who !== undefined) { who = d.who || null; render(); }
  else if (d.item) open({ t: 'item', id: d.item });
  else if (d.levels) open({ t: 'levels', i: +d.levels });
  else if (d.up) { const m = r.members[d.up]; if (m.level < G.cap) { const [a, x] = G.levels[m.build][m.level].split('|'); change(() => { m.level++; }, `${m.name}, level ${m.level + 1}: ${a}. ${x}`); } }
  else if (d.level) change(() => { const l = +d.level, m = cur(); m.level = l <= m.level ? Math.max(P.buildById[m.build].join || 1, l - 1) : l; });
  else if (d.jump) $('#pc' + d.jump).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
  else if (d.slot) { const [i, k] = d.slot.split(':'); open({ t: 'slot', i: +i, k }); }
  else if (d.edit) open({ t: 'edit', i: +d.edit });
  else if (d.copy) { const id = P.gear(cur(), r.act)[sheet.k]; change(() => { r.copies[id] = Math.min(9, Math.max(1, P.copies(r, id) + +d.copy)); }); }
  else if (d.pick !== undefined) { const { i, k } = sheet; close(); change(() => { (r.members[i].over[r.act] ||= {})[k] = d.pick || null; }, `${st(r.act)}: ${slotName(k).toLowerCase()} changed`); }
  else if (d.move) { const i = sheet.i, j = i + +d.move; sheet.i = j; change(() => { [r.members[i], r.members[j]] = [r.members[j], r.members[i]]; }); if (mode === 'wait') sheet.i = i; }
  else if (d.bsheet) open({ t: 'build', id: d.bsheet });
  else if (d.arc) open({ t: 'arc', i: +d.arc });
  else if (d.add) { close(); change(() => { r.members.push(member(d.add)); }, `${P.buildById[d.add].name} joined ${r.name}`); if (mode !== 'wait') go('party'); }
  else if (d.run) { S.cur = d.run; keep(); render(); }
});
document.addEventListener('change', e => {
  const t = e.target, v = t.value;
  if (t.id === 'status') change(() => { run().status = v; });
  else if (t.id === 'rname') change(() => { run().name = v.trim() || 'Run'; });
  else if (t.id === 'mname') change(() => { cur().name = v.trim() || P.buildById[cur().build].name; });
  else if (t.id === 'mbuild') { const i = sheet.i; change(() => { const o = cur(), n = member(v); n.id = o.id; n.level = Math.max(n.level, o.level); if (o.learned) n.learned = o.learned; if (o.name !== P.buildById[o.build].name) n.name = o.name; run().members[i] = n; }, 'Build changed'); }
  else if (t.id === 'mvar') change(() => { cur().variant = v; cur().over = {}; }, 'Loadout changed');
  else if (t.id === 'newset') { sheet.n = $('#newname').value; sheet.p = v; drawSheet(); $('#newset').focus(); }
  else if (t.id === 'bvar') { sheet.v = v; drawSheet(); }
  else if (t.id === 'ttext' && v.trim()) change(() => { run().todos.find(x => x.id === sheet.id).text = v.trim(); });
});
document.addEventListener('input', e => { if (e.target.id === 'q') { sheet.q = e.target.value; results(); } });
document.addEventListener('submit', e => {
  e.preventDefault(); const id = e.target.id;
  if (id === 'todof') { const v = $('#todo').value.trim(); $('#todo').value = ''; if (v) change(() => { run().todos.push({ id: uid(), text: v, act: run().act, done: false }); }); }
  if (id === 'newf') { const v = $('#newname').value.trim() || 'New run', { g, p } = sheet, L = p ? GAMES[g].presets[p].builds : []; close(); change(() => { const r = newRun(v, L, g); if (r.members.length) part = 'route'; S.runs.push(r); S.cur = r.id; }); if (mode !== 'wait') go(L.length ? 'play' : 'builds'); }
  if (id === 'pastef') { try { const r = cleanRun(JSON.parse($('#ptext').value), true); r.at = Date.now(); close(); change(() => { S.runs.push(r); S.cur = r.id; }, `Added ${r.name}`); } catch (x) { toast(x instanceof SyntaxError ? 'That text is not a complete backup.' : x.message); } }
});
$('#dlg').addEventListener('close', () => { sheet = null; });
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (NAV.some(n => n[0] === h) && h !== view) go(h); });
if (NAV.some(n => n[0] === location.hash.slice(1))) view = location.hash.slice(1);

/* ---------- works offline and installs, on an ordinary website only ---------- */
if (canInstall) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { offline = true; if (view === 'runs' && !sheet) render(); }).catch(() => {}));
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; if (view === 'runs' && !sheet) render(); });
  addEventListener('appinstalled', () => { installer = null; if (view === 'runs' && !sheet) render(); });
}
render(); connect();
}
