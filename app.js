{
const $ = (s, el = document) => el.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ico = (n, cls = '') => `<svg viewBox="0 0 512 512" class="${cls}" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const KEY = 'tarot-table-1', LOCAL = 'tarot-table-saved-1';
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const find = id => CARDS.find(c => c.id === id) || ORACLE.find(c => c.id === id);
const snarky = () => S.voice === 'snarky';
const S = Object.assign({ voice: 'standard', deck: 'classic', rev: true, sign: 'aries', learn: 'basics', suit: 'major', n: 5, q: { tarot: '', oracle: '' }, r: {} }, read(KEY, {}));
const newHand = () => ({ v: 2, mode: 'draw', side: 'left', tone: 1, step: 0, picks: {}, ink: {} });
let day = 0, view = 'tarot', find_ = '', saved = read(LOCAL, []), store = null;
const keep = () => { write(KEY, S); window.claude?.hot?.snapshot?.(() => ({ S, day })); };

// ---------- pictures
function face(card, deck = S.deck) {
  return DECKS[deck].photo && !card.oracle ? `<img src="cards/${card.id}.webp" alt="" loading="lazy" width="200" height="346">` : drawCard(card, deck);
}
const pic = (card, rev, deck) => `<span class="pic${rev ? ' rev' : ''}">${face(card, deck)}</span>`;

// ---------- pulling cards
const rand = n => { const a = new Uint32Array(1), lim = Math.floor(4294967296 / n) * n; do crypto.getRandomValues(a); while (a[0] >= lim); return a[0] % n; };
function pull(kind, spread = S.r[kind]?.spread || (kind === 'tarot' ? 'time' : 'o-one')) {
  const r = { kind, spread, n: S.n, month: (new Date().getMonth() + (new Date().getDate() > 20 ? 1 : 0)) % 12, at: 0 }, sp = spreadFor(r), pile = (kind === 'oracle' ? ORACLE : CARDS).map(c => c.id);
  for (let i = pile.length - 1; i > 0; i--) { const j = rand(i + 1); [pile[i], pile[j]] = [pile[j], pile[i]]; }
  r.cards = sp.pos.map((_, i) => ({ id: pile[i], rev: kind === 'tarot' && S.rev && !sp.at[i][2] && rand(2) === 1, up: false }));
  S.r[kind] = r; keep();
}
const done = r => r.cards.every(c => c.up);
const name = c => find(c.id).name + (c.rev ? ' (reversed)' : '');

function miniLayout(sp) {
  const at = sp.at || [[0, 0], [1, 0], [2, 0], [.5, 1], [1.5, 1]], w = Math.max(...at.map(a => a[0])) + 1, h = Math.max(...at.map(a => a[1])) + 1;
  return `<svg viewBox="0 0 ${w * 12} ${h * 18}" aria-hidden="true">${at.map(([x, y, t]) => `<rect x="${x * 12 + 1.5}" y="${y * 18 + 1.5}" width="9" height="15" rx="1.5" ${t ? `transform="rotate(90 ${x * 12 + 6} ${y * 18 + 9})" stroke="var(--bg)"` : ''}/>`).join('')}</svg>`;
}
function bench(kind) {
  if (!S.r[kind]) pull(kind);
  const r = S.r[kind], sp = spreadFor(r);
  $('#view').innerHTML = `<div class="bench"><section class="wrap" aria-label="Card table">
    <div class="scroll" style="padding-top:12px">${SPREADS[kind].map(s => `<button class="sp" data-spread="${s.id}" aria-pressed="${s.id === r.spread}">${miniLayout(s)}<span>${s.name}</span></button>`).join('')}</div>
    <div class="ctl"><p>${sp.for}.</p>
      <input type="text" id="q-${kind}" maxlength="160" placeholder="${snarky() ? 'What are we worrying about today?' : 'Your question (optional)'}" aria-label="Your question" value="${esc(S.q[kind])}">
      <div class="row"><button class="btn" id="deal">${kind === 'tarot' ? 'Shuffle and pull' : 'Shuffle and draw'}</button>
      ${sp.open ? `<span class="step"><button id="less" aria-label="Fewer cards">−</button><b>${r.n} card${r.n > 1 ? 's' : ''}</b><button id="more" aria-label="More cards">+</button></span>` : ''}
      ${kind === 'tarot' ? `<label class="chk"><input type="checkbox" id="revs" ${S.rev ? 'checked' : ''}>Allow reversed cards</label>` : ''}</div></div>
    <div class="felt deal" id="felt">${r.cards.map((c, i) => `<div class="slot${sp.at[i][2] ? ' side' : ''}" style="--n:${i}"><button class="card" data-card="${i}"><i><span>${drawBack(S.deck)}</span><span class="f"></span></i></button><b>${sp.at[i][2] ? '' : sp.at[i + 1]?.[2] ? `<button class="lab" data-card="${i}">${sp.pos[i].label}</button> <button class="lab" data-card="${i + 1}">${sp.pos[i + 1].label}</button>` : sp.pos[i].label}</b></div>`).join('')}</div>
    <div class="stat" id="stat"></div></section>
    <section class="read" id="read" aria-label="Overall reading"><div class="wrap" id="text"></div></section></div>`;
  r.cards.forEach((_, i) => paint(kind, i)); place(); status(kind);
}
function paint(kind, i) {
  const c = S.r[kind].cards[i], b = $(`.card[data-card="${i}"]`), p = spreadFor(S.r[kind]).pos[i];
  b.classList.toggle('up', c.up); if (c.up) $('.f', b).innerHTML = `<span class="${c.rev ? 'rev' : ''}" style="display:block;height:100%">${face(find(c.id))}</span>`;
  b.setAttribute('aria-label', c.up ? `${p.label}: ${name(c)}. See the meaning` : `${p.label}: face down. Turn over`);
}
function place() {
  const felt = $('#felt'); if (!felt) return;
  const r = S.r[view], sp = spreadFor(r), W = felt.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(felt.parentElement).paddingLeft);
  const at = sp.wide && W >= 560 ? sp.wide : sp.at, cols = Math.max(...at.map(a => a[0])) + 1, rows = Math.max(...at.map(a => a[1])) + 1;
  const most = rows > 3 ? 132 : rows > 2 ? 160 : rows > 1 ? 180 : cols < 2 ? 240 : 230, cell = Math.min(W / cols, most), gap = cell > 120 ? 16 : 9, cw = cell - gap, lab = 40, chh = cw * 1.73 + lab;
  felt.style.width = cell * cols + 'px'; felt.style.height = chh * rows + 'px';
  [...felt.children].forEach((el, i) => { el.style.cssText = `--n:${i};left:${at[i][0] * cell + gap / 2}px;top:${at[i][1] * chh}px;width:${cw}px`; });
}
function linked(line, r) { return esc(line).replace(/\{(\d+)\}/g, (_, i) => `<button class="lk" data-open="${i}">${esc(find(r.cards[i].id).name)}</button>`); }
function readingHTML(r, q) {
  const c = compose(r, S.voice), step = r.cards.length > 7 ? 3 : r.cards.length > 3 ? 2 : 3, L = c.lines.map(l => linked(l, r)), paras = [];
  if (snarky()) paras.push(...L); else for (let i = 0; i < L.length; i += step) paras.push(L.slice(i, i + step).join(' '));
  return `<h2>${esc(c.head)}</h2>${q ? `<p style="margin-top:10px"><em>You asked: ${esc(q)}</em></p>` : ''}<div style="margin-top:14px">${c.notes.length ? `<p>${esc(c.notes.join(' '))}</p>` : ''}${paras.map(p => `<p>${p}</p>`).join('')}</div><div class="close"><h3>${c.close.label}</h3><p>${esc(c.close.text)}</p></div>`;
}
function status(kind) {
  const r = S.r[kind], left = r.cards.filter(c => !c.up).length;
  $('#stat').innerHTML = left ? `<span>${left === r.cards.length ? 'Tap a card to turn it over.' : `${left} left to turn. Tap a turned card for its meaning.`}</span>${r.cards.length > 1 ? '<button class="plain" id="all">Turn them all</button>' : ''}` : `<span>Tap any card for its meaning.</span><a class="plain" href="#read" id="go">Overall reading</a>`;
  $('#text').innerHTML = left ? `<h2>${snarky() ? 'The verdict' : 'The overall reading'}</h2><p style="margin-top:12px">${snarky() ? 'Patience. Turn the cards over first, then you get my opinion.' : 'Turn over every card and they will be read together here.'}</p>`
    : readingHTML(r, S.q[kind]) + `<div class="row" style="margin-top:20px"><button class="btn" id="save">${saved.some(x => x.id === r.saved) ? 'Saved' : 'Save reading'}</button><button class="plain" id="share">Share</button></div>`;
}
function turn(kind, i) { S.r[kind].cards[i].up = true; paint(kind, i); status(kind); keep(); }

// ---------- card details
const dlg = $('#dlg');
function show(html) { dlg.innerHTML = `<div class="dt">${html}</div>`; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
let ctx = null; // the reading that the open card belongs to
function openCard(card, o = {}) {
  const { rev = false, r, i, deck } = o, v = snarky(); ctx = r ? { r, i } : null;
  const p = r && spreadFor(r).pos[i], turned = r ? r.cards.map((c, k) => c.up ? k : -1).filter(k => k >= 0) : [], at = turned.indexOf(i);
  const text = side => v ? SNARK[card.id][side] : card[side].text;
  let body;
  if (card.oracle) body = `<h2>${card.name}</h2><p class="kw">${FAMILIES[card.family].name} card</p><p style="font-size:22px;line-height:1.25"><em>${card.line}</em></p><p>${v ? card.snark : card.text}</p><section><h3>${v ? 'Your homework' : 'Try this'}</h3><p>${card.practice}</p></section>`;
  else {
    const a = rev ? 'rev' : 'up', b = rev ? 'up' : 'rev', word = { up: 'Upright', rev: 'Reversed' };
    const kind = card.suit === 'major' ? 'Major arcana' : `Suit of ${card.suit[0].toUpperCase() + card.suit.slice(1)}`;
    body = `<h2>${card.name}</h2><p class="kw">${r ? word[a] + '. ' : ''}${kind}</p>` + (r ? `<p><em>${card[a].keys}</em></p><p>${text(a)}</p>` : `<h3>Upright</h3><p><em>${card.up.keys}</em></p><p>${text('up')}</p>`) +
      `<section><h3>${v ? 'Go on, answer it' : 'Ask yourself'}</h3><p>${card.ask}</p></section>` +
      `<section><h3>${r ? `If it were ${word[b].toLowerCase()}` : 'Reversed'}</h3><p><em>${card[b].keys}</em></p><p>${text(b)}</p></section>` +
      `<section><h3>In the classic picture</h3><p>${card.pic}</p></section>`;
  }
  show(`<div class="bar"><b>${p ? p.label : ''}</b>${turned.length > 1 ? `<button class="plain" data-step="${turned[at - 1] ?? ''}" ${at < 1 ? 'disabled' : ''} aria-label="Previous card">←</button><button class="plain" data-step="${turned[at + 1] ?? ''}" ${at > turned.length - 2 ? 'disabled' : ''} aria-label="Next card">→</button>` : ''}<button class="plain" data-close>Close</button></div>
    <div class="two">${pic(card, rev, deck)}<div style="margin-top:14px">${p ? `<p>${p.about}</p>` : ''}${body}</div></div>`);
}
const openFrom = (r, i) => openCard(find(r.cards[i].id), { rev: r.cards[i].rev, r, i });

// ---------- horoscope
const theDay = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + day); };
const longDate = d => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
function moonSVG(angle) {
  const wax = angle < 180, k = Math.cos(angle * Math.PI / 180), rx = Math.abs(k) * 46, lit = `M50 4A46 46 0 0 ${wax ? 1 : 0} 50 96A${rx} 46 0 0 ${(k > 0) === wax ? 0 : 1} 50 4Z`;
  return `<svg viewBox="0 0 100 100" role="img" aria-label="The moon"><circle cx="50" cy="50" r="46" fill="#3a3a48"/><path d="${lit}" fill="#fbf3d6"/><g fill="#000" opacity=".1"><circle cx="36" cy="34" r="9"/><circle cx="60" cy="58" r="12"/><circle cx="64" cy="28" r="5"/><circle cx="38" cy="70" r="6"/></g><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;
}
function stars() {
  const si = SIGNS.findIndex(s => s.id === S.sign), sg = SIGNS[si], d = theDay(), h = horoscope(si, d), v = snarky() ? 'snark' : 'std', k = h.sky;
  $('#view').innerHTML = `<section class="wrap"><div class="signs" role="group" aria-label="Your sign">${SIGNS.map(s => `<button data-sign="${s.id}" aria-pressed="${s.id === S.sign}">${ico(s.id)}${s.name}</button>`).join('')}</div></section>
  <section class="read"><div class="wrap"><div class="row" style="justify-content:space-between;margin-bottom:18px"><h2>${sg.name}, ${longDate(d)}</h2><div class="row"><button class="plain" data-day="-1" aria-label="Previous day">←</button><button class="plain" data-day="0" ${day ? '' : 'disabled'}>Today</button><button class="plain" data-day="1" aria-label="Next day">→</button></div></div>
  <div class="sky">${moonSVG(k.angle)}<p><b>${h.phase.name} in ${SIGNS[k.moonSign].name}</b>, ${k.lit}% lit. The sun is in ${SIGNS[k.sunSign].name}.<br>${sg.name}: ${sg.dates}. ${sg.element} sign, ruled by ${sg.ruler.replace('The ', 'the ')}.</p></div>
  <div class="hor"><p class="all">${sg[v]} ${h.house[v]}</p><div><h3>Love</h3><p>${h.love[v]}</p></div><div><h3>Work and money</h3><p>${h.work[v]}</p></div><div><h3>Looking after yourself</h3><p>${h.self[v]}</p></div><div class="all"><h3>${h.phase.name}</h3><p>${h.phase[v]}</p></div></div>
  <div class="close"><h3>Your card for the day</h3><div class="row" style="align-items:flex-start;flex-wrap:nowrap;gap:16px;margin-top:10px"><button data-look="${h.card.id}" style="flex:none;width:96px">${pic(h.card)}</button><div><p style="font-size:18px"><b>${h.card.name}.</b> ${snarky() ? first(SNARK[h.card.id].up) : h.card.up.text}</p><button class="plain" data-look="${h.card.id}">More about this card</button></div></div></div>
  <div class="row" style="margin-top:22px"><button class="btn" id="save-h">Save horoscope</button><button class="plain" id="share-h">Share</button></div></div></section>`;
}

// ---------- palm
let ask = null, asked = false, P = { hand: 'main', blob: null, url: '', busy: null, err: '' };
const palmHTML = x => { const a = x.palm, v = S.voice, o = a.overall[v] || a.overall.standard;
  return `${a.marks ? `<div class="handtop">${handSVG({ side: a.side, tone: a.tone, marks: a.marks, label: 'Your hand with its lines' })}<div>` : ''}<h2>${esc(o.title)}</h2><p style="margin-top:12px">${esc(o.text)}</p>${a.marks ? '</div></div>' : ''}<div class="grid"><div class="tile"><h3 style="margin-top:0">Your hand</h3><p><em>${esc(a.shape.seen)}</em></p><p>${esc(a.shape[v])}</p></div>${a.lines.map(l => { const k = PALM_LINES.find(y => y.id === l.id); return `<div class="tile"><h3 style="margin-top:0"><span class="key" style="background:${k.color}"></span>${k.name}</h3><p><em>${esc(l.seen)}</em></p><p>${esc(l[v])}</p></div>`; }).join('')}</div>${a.question ? `<div class="close"><h3>${snarky() ? 'Go on, answer it' : 'A question to sit with'}</h3><p>${esc(a.question)}</p></div>` : ''}`; };
const ALONE = !window.claude, KEY_ = ALONE && typeof ClaudeKey !== 'undefined' ? ClaudeKey : null; // ALONE: an ordinary website, where a visitor can use their own Claude API key
const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const keyBox = () => KEY_.on ? `<p>Claude is connected with your key.</p><div class="row"><button class="plain" id="key-off" ${P.busy ? 'disabled' : ''}>Disconnect</button></div>`
  : `<form id="key-form" class="ctl keybox"><h3 style="margin:0">Connect your Claude account</h3>
  <p>Claude reads the photo, using an API key from your own Claude Console account. This is separate from a Claude plan such as Pro or Max and has its own billing. A reading usually costs about 5 to 15 cents.</p>
  <label for="key-in"><b>Claude API key</b></label><input type="password" id="key-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="sk-ant-…" ${P.linking ? 'disabled' : ''}>
  <label class="chk"><input type="checkbox" id="key-keep"> Remember it on this device</label>
  <div class="row"><button class="btn" ${P.linking ? 'disabled' : ''}>${P.linking ? 'Checking the key…' : 'Connect'}</button></div>
  ${P.keyErr ? `<p class="kw" role="alert">${esc(P.keyErr)}</p>` : ''}
  <small>Treat a key like a password. Only enter it on a site you trust, not on a shared device. It is sent only to Anthropic. Unless you ask to remember it, it’s forgotten when you close this tab. Make a key just for this, with a low spend limit. ${link('https://platform.claude.com/docs/get-api-key', 'How to get a key')}</small></form>`;
async function linkKey() {
  const k = $('#key-in').value, keep_ = $('#key-keep').checked; P.linking = true; P.keyErr = ''; palm();
  try { await KEY_.connect(k, keep_); ask = KEY_; } catch (x) { P.keyErr = PALM_ERR[x?.code] || PALM_ERR.other_key; }
  P.linking = false; if (view === 'palm' && S.hand.mode === 'photo') { palm(); KEY_.on ? toast('Claude is connected.') : $('#key-in').focus(); }
}
const PHOTO = false; // the photo reading is switched off for now
const MODES = { draw: 'Draw lines', match: 'Match pictures', ...(PHOTO ? { photo: 'Use a photo' } : {}) };
const reading = () => S.hand.mode === 'photo' ? S.palm : S.hand.got;
function palm() {
  const H = S.hand, got = reading();
  $('#view').innerHTML = `<section class="wrap palmtop"><h2>Palm reading</h2><div class="seg" role="group" aria-label="How to read your palm">${Object.entries(MODES).map(([k, n]) => `<button data-pmode="${k}" aria-pressed="${H.mode === k}">${n}</button>`).join('')}</div></section>
  ${H.mode === 'photo' ? photoPalm() : handPalm()}
  <section class="read"><div class="wrap" id="palm-out">${got ? palmHTML({ palm: got }) + `<div class="row" style="margin-top:20px"><button class="btn" id="save-p">Save reading</button><button class="plain" id="share-p">Share</button>${H.mode === 'photo' ? '' : '<button class="plain" id="hand-new">Start over</button>'}</div>` : `<h2>The lines a reader looks for</h2>${palmGuide()}`}</div></section>`;
  if (H.mode === 'draw') pad();
}
const photoPalm = () => { const can = !!ask;
  return `<section class="wrap palm"><div><label class="drop">${P.url ? `<img src="${P.url}" alt="Your palm photo"><span class="lk">Choose a different photo</span>` : `${ico('hand')}<b>${snarky() ? 'Show me the hand' : 'Add a photo of your palm'}</b><span>Take one now or choose one you have</span>`}<input type="file" id="palm-file" accept="image/*" aria-label="Photo of your palm" ${P.busy ? 'disabled' : ''}></label></div>
  <div class="ctl"><p>Open your hand flat, palm up, in bright light, and fill the picture with it.</p>
  <div class="seg" role="group" aria-label="Which hand is it?"><button data-hand="main" aria-pressed="${P.hand === 'main'}" ${P.busy ? 'disabled' : ''}>Hand I write with</button><button data-hand="other" aria-pressed="${P.hand === 'other'}" ${P.busy ? 'disabled' : ''}>Other hand</button></div>
  <div class="row">${P.busy ? `<span class="busy" role="status">${ico('hand')}${snarky() ? 'Squinting at your life choices…' : 'Looking closely at your palm…'}</span><button class="plain" id="palm-stop">Stop</button>` : `<button class="btn" id="palm-go" ${P.blob && can ? '' : 'disabled'}>Read my palm</button>`}</div>
  ${P.err ? `<p class="kw" role="alert">${esc(P.err)}</p>` : ''}${ALONE ? KEY_ ? keyBox() : '<p class="kw">Photo readings aren’t available on this site.</p>' : !can && asked ? '<p class="kw">Palm readings need Claude, which isn’t available in this view. Open the app on claude.ai while signed in.</p>' : ''}
  <small>${ALONE ? 'Your photo is sent to Anthropic, where Claude reads it with your key.' : 'Your photo is sent to Claude to be read, using your own Claude plan.'} This app doesn’t keep the photo. Saving keeps only the words.</small></div></section>`; };
// drawing and matching take the same five steps, and each keeps its own answers
let fix = false; // true while someone who is drawing picks a picture for one line instead
const markOf = k => S.hand.ink[k]?.length ? inkPath(S.hand.ink[k]) : S.hand.picks[k] ? handPick(k, S.hand.picks[k])[2] : '';
const marksNow = () => Object.fromEntries(PALM_LINES.map(l => [l.id, markOf(l.id)]).filter(x => x[1]));
const lineOf = k => PALM_LINES.find(l => l.id === k);
const COLORS = { heart: 'red', head: 'blue', life: 'green', fate: 'purple' };
function handPalm() {
  const H = S.hand, k = HAND_STEPS[H.step], q = HAND[k], l = lineOf(k), drawing = H.mode === 'draw' && l && !fix, pick = H.picks[k], last = H.step === 4, look = { side: H.side, tone: H.tone };
  const steps = `<div class="steps" role="group" aria-label="Steps">${HAND_STEPS.map((x, i) => `<button data-hstep="${i}" ${i === H.step ? 'aria-current="step"' : ''} aria-label="${HAND[x].name || lineOf(x).name}${H.picks[x] ? ', done' : ''}">${lineOf(x) ? `<span class="dot${H.picks[x] ? '' : ' todo'}" style="--c:${lineOf(x).color}"></span>` : ''}${H.picks[x] ? '✓ ' : ''}${x[0].toUpperCase() + x.slice(1)}</button>`).join('')}</div>`;
  const setup = `<div class="row setup"><div class="seg" role="group" aria-label="Which hand are you looking at?"><button data-side="left" aria-pressed="${H.side === 'left'}">Left<i> hand</i></button><button data-side="right" aria-pressed="${H.side === 'right'}">Right<i> hand</i></button></div><div class="tones" role="group" aria-label="Skin tone of the pictures">${TONES.map((t, i) => `<button data-tone="${i}" aria-pressed="${H.tone === i}" aria-label="Skin tone ${i + 1} of ${TONES.length}" style="background:${t}"></button>`).join('')}</div></div>`;
  const next = `<button class="${pick ? 'btn' : 'plain'}" data-hnext ${pick ? '' : 'disabled'}>${last ? 'Read my palm' : 'Next'}</button>`;
  const body = !drawing ? `<h3 tabindex="-1" id="hand-q">${q.ask}</h3><p>${q.tip}</p><div class="picks">${q.all.map(o => `<button data-pick="${o[0]}" aria-pressed="${pick === o[0]}">${handSVG({ ...look, ...(k === 'shape' ? { shape: o[2] } : { marks: { [k]: o[2] }, w: 8 }) })}<span>${o[1]}</span></button>`).join('')}</div>${pick ? `<div class="row">${next}</div>` : ''}${fix ? '<div class="row"><button class="plain" id="fix-off">Back to drawing</button></div>' : ''}`
    : `<div class="padbox"><div class="say"><h3 tabindex="-1" id="hand-q"><span class="dot" style="--c:${l.color}"></span>Draw your ${l.name.toLowerCase()}</h3><p>${q.tip} The ${COLORS[k]} dots show where it usually runs, but follow your own hand. Lift and draw again for a break or a branch.</p></div>
      <div class="hold">${padSVG({ ...look, marks: marksNow(), now: k, skip: H.picks.fate === 'none' ? 'fate' : '' })}</div>
      <div class="ctl act"><p class="kw" id="hand-says" role="status">${pick ? `This looks like: ${handPick(k, pick)[1].toLowerCase().replace(/^i /, 'I ')}.` : H.ink[k]?.length ? 'Draw a little more of the line.' : 'Draw on the hand with your finger or mouse.'}</p>
      <div class="row">${next}<button class="plain" id="ink-undo" ${H.ink[k]?.length ? '' : 'disabled'}>Undo</button><button class="plain" id="ink-clear" ${PALM_LINES.some(x => H.picks[x.id] || H.ink[x.id]) ? '' : 'disabled'}>Clear all</button>${k === 'fate' ? '<button class="plain" data-pick="none">I don’t have one</button>' : ''}</div>${pick ? '<div><button class="lk" id="fix-on">Not quite right? Choose a picture</button></div>' : ''}</div></div>`;
  return `<section class="wrap handpage">${setup}${steps}${body}</section>`;
}
function handDone() { // a reading appears once all five answers are in, and follows any later change
  const H = S.hand; delete H.got; if (HAND_STEPS.every(k => H.picks[k])) H.got = { ...handReading(H.picks, marksNow()), side: H.side, tone: H.tone };
}
function toStep(i, focus = true) { fix = false; S.hand.step = i; keep(); palm(); const s = $('.steps'); if (s && s.getBoundingClientRect().top < 60) s.scrollIntoView({ block: 'start' }); if (focus) $('#hand-q')?.focus({ preventScroll: true }); }
function toReading() { const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; $('#palm-out').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); }
function pickHand(id) {
  const H = S.hand, k = HAND_STEPS[H.step], fresh = !H.picks[k], back = fix; fix = false; H.picks[k] = id; delete H.ink[k]; handDone(); keep();
  if (back) toStep(H.step); else if (H.step === 4) { palm(); if (H.got && fresh) toReading(); else if (!H.got) toStep(HAND_STEPS.findIndex(x => !H.picks[x])); }
  else if (fresh) toStep(H.step + 1); else { palm(); $(`[data-pick="${id}"]`)?.focus({ preventScroll: true }); }
}
function pad() {
  const el = $('.pad'); if (!el) return; const g = $('.hand', el), H = S.hand, k = HAND_STEPS[H.step]; let on = null, now = null, line = null;
  const at = e => { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(g.getScreenCTM().inverse()); return [+Math.max(0, Math.min(260, q.x)).toFixed(1), +Math.max(0, Math.min(310, q.y)).toFixed(1)]; };
  el.addEventListener('pointerdown', e => { if (on !== null || e.button) return; e.preventDefault(); on = e.pointerId; el.setPointerCapture(on); now = [at(e)];
    if (!H.ink[k]) $('.ink-now', el).innerHTML = '';
    line = document.createElementNS('http://www.w3.org/2000/svg', 'path'); line.setAttribute('stroke', lineOf(k).color); line.setAttribute('stroke-width', 10); $('.ink-now', el).append(line); });
  el.addEventListener('pointermove', e => { if (e.pointerId !== on) return; const q = at(e); if (far(q, now.at(-1)) < 3) return; now.push(q); line.setAttribute('d', inkPath([now])); });
  const end = e => { if (e.pointerId !== on) return; on = null; if (e.type === 'pointerup' && inkLength(now) >= 8) { (H.ink[k] ||= []).push(now); inked(); } else { line.remove(); palm(); } };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}
function inked() { const H = S.hand, k = HAND_STEPS[H.step], r = H.ink[k]?.length ? readInk(k, H.ink[k]) : null; if (r) H.picks[k] = r; else delete H.picks[k]; if (!H.ink[k]?.length) delete H.ink[k]; handDone(); keep(); palm(); }
const palmGuide = () => `<div class="palm">${palmMap()}<div class="dl" style="width:100%">${PALM_LINES.map(l => `<div><b><span class="key" style="background:${l.color};margin:0 0 6px;display:block"></span>${l.name}</b><span>${l.about} ${l.where}</span></div>`).join('')}</div></div>`;
async function shrink(file) { // a smaller JPEG uploads faster; if the browser can't decode the file, send it as it is
  const url = URL.createObjectURL(file);
  try { const im = await load(url), k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return await new Promise(ok => c.toBlob(b => ok(b || file), 'image/jpeg', .9)); }
  finally { URL.revokeObjectURL(url); }
}
async function pickPalm(file) {
  if (!file) return; if (P.url) URL.revokeObjectURL(P.url); P.err = ''; P.blob = null; P.url = '';
  try { P.blob = await shrink(file); P.url = URL.createObjectURL(P.blob); } catch { P.err = PALM_ERR.image_rejected; }
  if (view === 'palm') palm();
}
async function readPalm() {
  if (!ask || !P.blob || P.busy) return; const ctl = P.busy = new AbortController(), hand = P.hand; P.err = ''; palm();
  try { const a = cleanPalm(await ask.json(palmPrompt(hand), { images: [P.blob], signal: ctl.signal }));
    if (!a) P.err = PALM_ERR.other; else if (!a.ok) P.err = a.problem; else { delete a.ok; S.palm = { ...a, hand }; keep(); } }
  catch (x) { if (x?.code !== 'cancelled') P.err = PALM_ERR[x?.code] || PALM_ERR.other; }
  P.busy = null; if (view === 'palm') { palm(); if (!P.err && !ctl.signal.aborted) $('#palm-out').scrollIntoView({ behavior: 'smooth' }); }
}

// ---------- learn
const thumbs = ids => `<div class="thumbs">${ids.map(id => `<button data-classic="${id}" aria-label="${find(id).name}">${pic(find(id), false, 'classic')}</button>`).join('')}</div>`;
const LEARN = {
  basics: ['Basics', () => `<h2>How a tarot deck works</h2><p style="margin-top:10px">A deck has 78 cards in two parts. The major arcana mark the big themes of a life. The minor arcana deal with ordinary days, in four suits.</p>
    <div class="split"><div style="flex:22">22<br>major</div><div style="flex:56">56 minor: 40 numbered, 16 court</div></div>
    <div class="grid"><div class="tile"><h3>Upright and reversed</h3><p>A card that lands upside down is reversed. Its energy is usually blocked, delayed, turned inward or just beginning to ease. Some readers ignore reversals, and you can switch them off on the Tarot page.</p></div>
    <div class="tile"><h3>Reading a minor card</h3><p>Put the number and the suit together. Three is growth with others and Cups are feelings, so the Three of Cups is friendship and celebration.</p></div>
    <div class="tile"><h3>Reading a spread</h3><p>Start with each card in its position. Then look across them for a suit that leads, numbers that repeat, how many majors there are, and which way the figures face.</p></div>
    <div class="tile"><h3>Asking a good question</h3><p>Open questions work best. “What should I know about this job?” gives the cards more room than “Will I get it?”</p></div>
    <div class="tile"><h3>Tarot or oracle?</h3><p>Tarot always has the same 78 cards and structure. An oracle deck has no fixed rules. This one has 40 original cards in four families: Rest, Courage, Connection and Change.</p></div>
    <div class="tile"><h3>Where the horoscope comes from</h3><p>The moon’s sign and phase are calculated for each date. Your horoscope follows which part of your chart the moon is passing through, and the shorter notes rotate daily.</p></div></div>`],
  suits: ['Suits', () => `<h2>The four suits</h2><div class="grid">${SUITS.map(s => `<div class="tile"><div class="hd">${ico(DECKS[S.deck].suits?.[s.id] || { wands: 'wizard-staff', cups: 'jeweled-chalice', swords: 'broadsword', pentacles: 'pentacle' }[s.id], 'ic')}<div><h3>${s.name}</h3><small>${s.element}, ${s.also}</small></div></div><p>${snarky() ? s.snark + ' ' : ''}<b>${s.about}</b></p><p>At its best: ${s.strong.toLowerCase()}<br>Out of balance: ${s.weak.toLowerCase()}<br>It asks: ${s.ask}<br>Zodiac: ${s.signs}</p><button class="plain" data-lib="${s.id}">See the ${s.name}</button></div>`).join('')}</div>`],
  numbers: ['Numbers', () => `<h2>What the numbers mean</h2><p style="margin-top:10px">The same number carries the same theme in every suit.</p><div class="dl">${NUMBERS.map(n => `<div><b>${n.name}</b><span>${snarky() ? n.snark + '. ' : ''}${n.std}.${thumbs(['wands', 'cups', 'swords', 'pentacles'].map(s => `${n.id}-of-${s}`))}</span></div>`).join('')}</div>`],
  courts: ['Court cards', () => `<h2>The court cards</h2><p style="margin-top:10px">Court cards can be a person, a side of yourself, or a way of handling things. They needn’t match anyone’s age or gender.</p><div class="dl">${COURTS.map(n => `<div><b>${n.name}</b><span>${snarky() ? n.snark + '. ' : ''}${n.std}${thumbs(['wands', 'cups', 'swords', 'pentacles'].map(s => `${n.id}-of-${s}`))}</span></div>`).join('')}</div>`],
  majors: ['Major arcana', () => `<h2>The Fool’s journey</h2><p style="margin-top:10px">The 22 major arcana are often read as one story. The Fool, numbered 0, walks through all the others.</p>${JOURNEY.map(j => `<h3 style="margin-top:18px">${j.name}</h3><p>${j.text}</p><div class="lib">${CARDS.slice(j.from === 1 ? 0 : j.from, j.to + 1).map(c => `<button data-look="${c.id}">${pic(c)}${c.name}</button>`).join('')}</div>`).join('')}`],
  symbols: ['Symbols', () => `<h2>Symbols in the pictures</h2><p style="margin-top:10px">These come from the classic 1909 art. Tap a small card to find the symbol in it.</p><input type="search" id="sym" placeholder="Find a symbol, such as moon or dog" aria-label="Find a symbol" value="${esc(find_)}"><div class="grid" id="symlist"></div>`],
  colors: ['Colors', () => `<h2>What the colors suggest</h2><div class="grid">${COLORS.map(c => `<div class="tile" style="background:${c.hex};color:${c.on}"><h3 style="margin-top:0">${c.name}</h3><p>${c.text}.</p>${thumbs(c.cards)}</div>`).join('')}</div>`],
  palm: ['Palm lines', () => `<h2>The lines of the palm</h2><p style="margin-top:10px">Palm readers compare length, depth and curve. Tradition says the hand you write with shows the life you are making, and the other shows what you started with.</p>${palmGuide()}`],
  cards: ['All cards', () => `<h2>Every card</h2><div class="scroll chips" style="margin-top:10px">${[['major', 'Major arcana'], ...SUITS.map(s => [s.id, s.name]), ['oracle', 'Oracle']].map(([k, n]) => `<button data-suit="${k}" aria-pressed="${S.suit === k}">${n}</button>`).join('')}</div><input type="search" id="cardq" style="margin-top:8px" placeholder="Search all cards by name or theme" aria-label="Search cards" value="${esc(find_)}"><div class="lib" id="liblist"></div>`]
};
function learn() {
  $('#view').innerHTML = `<section class="wrap"><div class="scroll chips" style="padding-top:12px">${Object.entries(LEARN).map(([k, [n]]) => `<button data-learn="${k}" aria-pressed="${S.learn === k}">${n}</button>`).join('')}</div></section><section class="read"><div class="wrap">${LEARN[S.learn][1]()}</div></section>`;
  $('[data-learn][aria-pressed=true]').scrollIntoView({ block: 'nearest', inline: 'center' }); lists();
}
function lists() {
  const f = find_.trim().toLowerCase(), hit = (...t) => t.join(' ').toLowerCase().includes(f);
  if ($('#symlist')) $('#symlist').innerHTML = SYMBOLS.filter(s => hit(s.name, s.text)).map(s => `<div class="tile"><div class="hd">${ico(s.icon, 'ic')}<h3>${s.name}</h3></div><p>${s.text}</p>${thumbs(s.cards)}</div>`).join('') || '<p>No symbol matches that. Try a simpler word.</p>';
  if ($('#liblist')) $('#liblist').innerHTML = (f ? [...CARDS, ...ORACLE].filter(c => c.oracle ? hit(c.name, c.line) : hit(c.name, c.up.keys, c.rev.keys)) : S.suit === 'oracle' ? ORACLE : CARDS.filter(c => c.suit === S.suit)).map(c => `<button data-look="${c.id}">${pic(c)}${c.name}</button>`).join('') || '<p>No card matches that.</p>';
}

// ---------- lotus grid. Wide screens with a mouse show all nine blocks; phones and tablets show one block and a map of the rest.
const blockName = b => b === 4 ? 'Theme and goals' : S.lotus.goals[petal(b)].trim() || `Goal ${petal(b) + 1}`;
const mapLabel = b => `<span>${esc(blockName(b))}</span>${b === 4 ? '' : `<small>${lotusCount(S.lotus, petal(b))} of 8</small>`}`;
function lotus() {
  const L = S.lotus, v = snarky();
  $('#view').innerHTML = `<section class="wrap lotus"><div class="ltop"><div><h2>Lotus grid</h2><p>${v ? 'Put the big dream in the middle and eight goals around it. Stuck? <b>Suggest goals</b> has opinions. Then give each goal eight ideas, so it has no excuse.' : 'Put your general theme in the middle and eight supporting goals around it. Type your own or use <b>Suggest goals</b>. Then add up to eight ideas for reaching each one.'}</p></div>
    <div class="row"><button class="btn" id="l-ideas">Suggest goals</button><button class="plain" id="l-print">Print</button><button class="plain" id="l-save">Save</button><button class="plain" id="l-share">Share</button><button class="plain" id="l-new">Start new</button></div></div>
  <div class="lwork"><div><h3 id="l-name" tabindex="-1">${esc(blockName(L.at))}</h3><div class="lgrid">${many(9, b => `<div class="lblock" role="group" data-block="${b}" ${b === L.at ? 'data-on' : ''}>${many(9, c => { const k = lotusKey(b, c); return `<label class="lc ${k[0]}" ${k === 't' ? '' : `style="--h:${lotusHue(k)}"`}><textarea id="lc-${b}-${c}" data-lk="${k}" rows="1" maxlength="80" ${lotusGet(L, k).length > 40 ? 'data-long' : ''} enterkeyhint="next" aria-label="${esc(lotusName(L, k))}" placeholder="${k === 't' ? 'General theme' : k[0] === 'g' ? lotusName(L, k) : ''}">${esc(lotusGet(L, k))}</textarea></label>`; })}</div>`)}</div></div>
    <div class="lside"><h3>${v ? 'Now do the actual thinking' : 'Open a goal to add ideas'}</h3><div class="lmap">${many(9, b => `<button data-lb="${b}" aria-pressed="${b === L.at}" ${b === 4 ? '' : `style="--h:${LOTUS_HUES[petal(b)]}"`}>${mapLabel(b)}</button>`)}</div></div></div></section>`;
}
function toBlock(b) { S.lotus.at = b; keep(); document.querySelectorAll('.lblock').forEach(x => x.toggleAttribute('data-on', +x.dataset.block === b)); document.querySelectorAll('[data-lb]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.lb === b)); const h = $('#l-name'); h.textContent = blockName(b); if (h.getBoundingClientRect().top < 60) h.scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true }); }
function typed(t) { // a goal appears in two places, so keep both the same
  const L = S.lotus, k = t.dataset.lk, clean = t.value.replace(/\s*\n\s*/g, ' '); if (clean !== t.value) t.value = clean; lotusSet(L, k, clean); keep();
  document.querySelectorAll(`[data-lk="${k}"]`).forEach(x => { x.toggleAttribute('data-long', clean.length > 40); if (x !== t) x.value = clean; }); if (k === 't') return;
  const g = k[0] === 'g' ? +k.slice(1) : Math.floor(+k.slice(1) / 8), b = g < 4 ? g : g + 1; $(`[data-lb="${b}"]`).innerHTML = mapLabel(b); $('#l-name').textContent = blockName(L.at);
  if (k[0] === 'g') for (let i = g * 8; i < g * 8 + 8; i++) $(`[data-lk="i${i}"]`).setAttribute('aria-label', lotusName(L, 'i' + i));
}
const swapLotus = (next, msg) => { const old = S.lotus; S.lotus = next; keep(); if (view === 'lotus') lotus(); else location.hash = 'lotus'; lotusEmpty(old) ? msg && toast(msg) : toast(msg || 'Started a new grid.', 'Undo', () => { S.lotus = old; keep(); if (view === 'lotus') lotus(); }); };
// Recommended goals. The built-in ones match words in the theme; in the Claude app, Claude can also write some for the exact theme.
let G = null, tell = null; // G: what the open goals window shows. tell: Claude, where it is available
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
const slotOf = text => S.lotus.goals.findIndex(g => g.trim() && same(g, text)), goalsSet = () => S.lotus.goals.filter(g => g.trim()).length;
function suggesting() {
  G = { topics: topicsFor(S.lotus.theme), picked: false, extra: [], mine: S.lotus.goals.map(g => g.trim()).filter(Boolean), busy: null };
  show(`<div class="bar"><b>Goals for your theme</b><button class="plain" data-close>Done</button></div><div class="sug"><label class="fld"><b>General theme</b><input type="text" id="s-theme" maxlength="80" value="${esc(S.lotus.theme)}" placeholder="${snarky() ? 'Finally get it together' : 'For example, a calmer year'}"></label>
    <div id="s-pick"></div><form id="s-form"><label class="fld" for="s-own"><b>Add your own</b></label><div class="own"><input type="text" id="s-own" maxlength="80" placeholder="${snarky() ? 'Go on, surprise me' : 'Type a goal'}" enterkeyhint="done"><button class="btn" id="s-add">Add</button></div></form>
    <p class="kw" id="s-count" role="status"></p><div id="s-list" class="sugs"></div><div class="row" id="s-foot"></div></div>`);
  suggest();
}
function suggest() {
  if (!$('#s-list')) return; const theme = S.lotus.theme.trim(), tops = G.topics.length ? G.topics : [TOPICS[0]], n = goalsSet(), rec = goalsFrom(tops, S.voice), seen = [...G.mine, ...G.extra];
  const all = [...G.mine.map(t => [t, '']), ...G.extra.filter(t => !G.mine.some(m => same(m, t))).map(t => [t, 'From Claude']), ...rec.filter(t => !seen.some(m => same(m, t))).map(t => [t, ''])];
  $('#s-pick').innerHTML = `<p>${!theme ? 'Type a theme above, or choose a topic.' : G.topics.length ? G.picked ? 'Showing the topic you chose.' : `Matched to your theme: ${G.topics.map(t => t.name.toLowerCase()).join(', ')}.` : 'No topic matches those words, so these are all-purpose goals. You can also choose a topic.'}</p><div class="scroll chips">${TOPICS.map(t => `<button data-topic="${t.id}" aria-pressed="${tops.includes(t)}">${t.name}</button>`).join('')}</div>`;
  $('#s-count').textContent = n === 8 ? 'All eight goals are filled. Tap one to take it out.' : `${n} of 8 goals filled. Tap a goal to add it or take it out.`;
  $('#s-list').innerHTML = all.map(([t, by]) => { const on = slotOf(t) >= 0; return `<button data-goal="${esc(t)}" aria-pressed="${on}" ${!on && n === 8 ? 'disabled' : ''}><span>${on ? '✓' : '+'}</span><span>${esc(t)}${by ? `<small>${by}</small>` : ''}</span></button>`; }).join('');
  $('#s-foot').innerHTML = `<button class="btn" id="s-fill" ${n === 8 ? 'disabled' : ''}>${n ? 'Fill the empty spots' : 'Use the first eight'}</button>${tell ? G.busy ? `<span class="busy" role="status">${ico('lotus')}${snarky() ? 'Consulting the management…' : 'Claude is thinking…'}</span><button class="plain" id="s-stop">Stop</button>` : `<button class="plain" id="s-ask" ${theme ? '' : 'disabled'}>Ask Claude for more</button>` : ''}${G.err ? `<p class="kw" role="alert">${G.err}</p>` : ''}`;
}
function addGoal(text) { // the first empty spot, choosing one with no ideas under it if there is one
  const L = S.lotus, free = L.goals.map((g, i) => g.trim() ? -1 : i).filter(i => i >= 0); if (!free.length) return false;
  L.goals[free.find(i => !lotusCount(L, i)) ?? free[0]] = text; return true;
}
const again = pick => { keep(); lotus(); const top = $('#s-pick .chips')?.scrollLeft; suggest(); if (top) $('#s-pick .chips').scrollLeft = top; if (pick) $(pick)?.focus({ preventScroll: true }); };
function flipGoal(text) {
  const i = slotOf(text), L = S.lotus; if (i < 0) addGoal(text); else if (lotusCount(L, i)) return toastIn('That goal already has ideas under it. You can change it in the grid.'); else L.goals[i] = '';
  again(`[data-goal="${CSS.escape(text)}"]`);
}
async function askGoals() {
  const theme = S.lotus.theme.trim(), me = G; if (!tell || !theme || G.busy) return; const ctl = G.busy = new AbortController(); G.err = ''; suggest();
  try { const got = cleanGoals(await tell.json(goalPrompt(theme, [...S.lotus.goals.filter(g => g.trim()), ...G.extra], S.voice), { signal: ctl.signal })); if (got.length) me.extra = [...got, ...me.extra]; else me.err = 'Claude’s answer didn’t come through. Try again.'; }
  catch (x) { if (/^(not_granted|sampling_disabled|not_declared|capability_)/.test(x?.code)) { tell = null; me.err = 'Claude isn’t available here, but you can still use the goals above.'; } else if (x?.code !== 'cancelled') me.err = GOAL_ERR[x?.code] || 'Claude’s answer didn’t come through. Try again.'; }
  me.busy = null; if (me === G) suggest();
}

let sheet = null; // the page being printed
const deckFont = () => `'${DECKS[S.deck].font}',serif`;
async function printing() {
  const can = ALONE || dl;
  show(`<div class="bar"><b>Print the grid</b><button class="plain" data-close>Close</button></div><div class="two"><div id="sheetbox"><p>Making the page…</p></div><div class="ctl" style="margin-top:14px"><p>It fits on one letter-size page.${ALONE ? '' : can ? ' Save the PDF, then open it and print.' : ' Saving files isn’t available in this view, so press and hold the picture, or right-click it, to save and print it.'}</p>
    <label class="chk"><input type="checkbox" id="l-blank" ${lotusEmpty(S.lotus) ? 'checked' : ''}>Blank, to fill in by hand</label><label class="chk"><input type="checkbox" id="l-color" checked>Color</label>
    <div class="row">${ALONE ? '<button class="btn" id="l-go">Print</button>' : ''}${can ? `<button class="${ALONE ? 'plain' : 'btn'}" id="l-pdf">Save PDF</button>` : ''}</div></div></div>`);
  await sheetNow();
}
async function sheetNow() {
  const me = sheet = {}, cv = await lotusPage($('#l-blank').checked ? newLotus() : S.lotus, { color: $('#l-color').checked, font: deckFont() }); if (me !== sheet || !$('#sheetbox')) return;
  me.cv = cv; $('#sheetbox').innerHTML = '<img id="shot" alt="Preview of the printed page">'; $('#shot').src = cv.toDataURL('image/jpeg', .92);
}
async function printSheet() { $('#sheet')?.remove(); const im = await load(sheet.cv.toDataURL('image/png')); im.id = 'sheet'; im.alt = ''; document.body.append(im); addEventListener('afterprint', () => im.remove(), { once: true }); print(); }

// ---------- saving. In the published app each person has a private list in the app's database; otherwise the list stays on this device.
const newId = () => Date.now().toString(36) + rand(1e6).toString(36);
const titleOf = x => x.kind === 'lotus' ? x.lotus.theme.trim() || 'Lotus grid' : x.kind === 'palm' ? 'Palm reading' : x.kind === 'horoscope' ? `${SIGNS.find(s => s.id === x.sign).name} horoscope` : spreadFor(x).name;
const when = x => new Date(x.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
async function put(x) {
  saved = [x, ...saved.filter(y => y.id !== x.id)].sort((a, b) => b.at - a.at);
  if (!store) { write(LOCAL, saved); return true; }
  try { await store.db.doc(`${store.path}/${x.id}`).set(x); return true; } catch { const l = read(LOCAL, []); write(LOCAL, [x, ...l.filter(y => y.id !== x.id)]); return false; }
}
async function drop(id) {
  saved = saved.filter(y => y.id !== id); write(LOCAL, read(LOCAL, []).filter(y => y.id !== id));
  if (store) try { await store.db.doc(`${store.path}/${id}`).delete(); } catch { toast('That could not be deleted just now.'); }
}
async function connect() {
  const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]); if (!db || !user) return;
  const id = await user.id(); if (!id) return;
  store = { db, path: `data/users/${id}` };
  for (const x of read(LOCAL, [])) try { await db.doc(`${store.path}/${x.id}`).set(x); write(LOCAL, read(LOCAL, []).filter(y => y.id !== x.id)); } catch {}
  db.collection(store.path).onSnapshot(q => { const far = q.docs.map(d => d.data()).filter(x => x && x.id && x.at && x.kind), here = read(LOCAL, []).filter(x => !far.some(y => y.id === x.id)); saved = [...far, ...here].sort((a, b) => b.at - a.at); if (view === 'saved' && !/TEXTAREA/.test(document.activeElement?.tagName)) shelf(); }, () => {});
}
const pack = r => ({ ...r, cards: r.cards.map(c => ({ id: c.id, rev: c.rev, up: true })) });
function shelf() {
  $('#view').innerHTML = `<section class="read" style="min-height:70vh"><div class="wrap"><h2>Saved</h2><p style="margin-top:8px">${store ? 'Only you can see these. They follow you to any device where you open this app signed in.' : ALONE ? 'These are kept in this browser, on this device only. Clearing your browser data removes them.' : 'These are kept on this device.'}</p>
  ${saved.length ? `<div class="grid">${saved.map(x => `<div class="tile"><h3 style="margin-top:0">${esc(titleOf(x))}</h3><p>${when(x)}${x.q ? `<br><em>${esc(x.q)}</em>` : ''}</p>${x.kind === 'lotus' ? `<p>Lotus grid${x.lotus.goals.some(g => g.trim()) ? ': ' + esc(x.lotus.goals.map(g => g.trim()).filter(Boolean).join(', ')) : ''}</p>` : ''}${!x.cards ? '' : `<div class="thumbs" style="margin:0 0 12px">${x.cards.slice(0, 5).map(c => `<span style="width:40px">${pic(find(c.id), c.rev)}</span>`).join('')}${x.cards.length > 5 ? `<b style="align-self:center">+${x.cards.length - 5}</b>` : ''}</div>`}
    <textarea id="note-${esc(x.id)}" data-note="${esc(x.id)}" rows="2" maxlength="2000" placeholder="${snarky() ? x.kind === 'lotus' ? 'So, how is that going?' : 'So, was it right?' : 'Add a note'}" aria-label="Note">${esc(x.note || '')}</textarea><div class="row" style="margin-top:10px"><button class="btn" data-openr="${esc(x.id)}">Open</button><button class="plain" data-sharer="${esc(x.id)}">Share</button><button class="plain" data-del="${esc(x.id)}">Delete</button></div></div>`).join('')}</div>`
    : `<p>Nothing here yet. Turn over a spread, open your horoscope or fill in a Lotus grid, then choose Save.</p><a class="btn" href="#tarot" style="text-decoration:none">Pull some cards</a>`}</div></section>`;
}
dlg.addEventListener('close', () => { G?.busy?.abort(); G = null; });
let tt; function toast(msg, act, fn) { const t = $('#toast'); t.textContent = msg; if (act) { const b = document.createElement('button'); b.textContent = act; b.onclick = () => { t.textContent = ''; fn(); }; t.append(b); } clearTimeout(tt); tt = setTimeout(() => t.textContent = '', act ? 7000 : 3200); }

// ---------- sharing
let shared = null, dl = ALONE ? { save: async ({ filename, data }) => { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); } } : null;
function words(x, withQ) {
  if (x.kind === 'horoscope') { const [y, m, d] = x.date.split('-').map(Number), i = SIGNS.findIndex(s => s.id === x.sign), dt = new Date(y, m - 1, d), h = horoscope(i, dt), v = snarky() ? 'snark' : 'std';
    return { title: `${SIGNS[i].name}, ${longDate(dt)}`, head: `${h.phase.name} in ${SIGNS[h.sky.moonSign].name}`, body: [h.house[v], `Love: ${h.love[v]}`, `Work and money: ${h.work[v]}`, `Looking after yourself: ${h.self[v]}`, `Card for the day: ${h.card.name}.`], cards: [{ id: h.card.id, rev: false, label: 'Card for the day' }] }; }
  if (x.kind === 'lotus') return { title: x.lotus.theme.trim() || 'Lotus grid', head: '', body: lotusLines(x.lotus), cards: [] };
  if (x.kind === 'palm') { const a = x.palm, o = a.overall[S.voice]; return { title: 'Palm reading', head: o.title, body: [o.text, a.shape[S.voice], ...a.lines.map(l => `${PALM_LINES.find(k => k.id === l.id).name}: ${l[S.voice]}`), a.question].filter(Boolean), cards: [] }; }
  const c = compose(x, S.voice), sp = spreadFor(x), fill = l => l.replace(/\{(\d+)\}/g, (_, i) => find(x.cards[i].id).name);
  return { title: sp.name, q: withQ ? x.q : '', head: c.head, body: [...(c.notes.length ? [c.notes.join(' ')] : []), ...c.lines.map(fill), `${c.close.label}: ${c.close.text}`], cards: x.cards.map((k, i) => ({ ...k, label: sp.pos[i].label })) };
}
const plainText = w => [w.title, w.q && `Question: ${w.q}`, w.cards.length > 1 || w.q !== undefined ? w.cards.map(c => `${c.label}: ${name(c)}`).join('\n') : '', w.head, ...w.body].filter(Boolean).join('\n\n');
const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
async function picture(w) {
  const css = getComputedStyle(document.documentElement), probe = document.createElement('i'); document.body.append(probe);
  const col = v => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; }, bg = col('--bg'), ink = col('--ink'), panel = col('--panel'), D = DECKS[S.deck], fd = `'${D.font}',serif`; probe.remove();
  await Promise.all([`700 50px ${fd}`, `50px ${fd}`, "400 32px 'Alegreya Sans'", "700 32px 'Alegreya Sans'"].map(f => document.fonts.load(f).catch(() => {})));
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), W = 1080, M = 64, sans = "'Alegreya Sans',sans-serif";
  const wrap = (t, f, max) => { g.font = f; const out = []; let l = ''; for (const x of t.split(' ')) { if (l && g.measureText(l + ' ' + x).width > max) { out.push(l); l = x; } else l = l ? l + ' ' + x : x; } return [...out, l]; };
  const n = w.cards.length, per = n <= 3 ? n || 1 : n === 4 ? 4 : n <= 6 ? 3 : n <= 8 ? 4 : n <= 10 ? 5 : 6, cell = Math.min((W - 2 * M) / per, 320), cw = cell - 22, chh = cw * 1.73, lab = n > 6 ? 24 : 28, rowH = chh + lab * 2.6 + 24, rows = Math.ceil(n / per);
  const T = wrap(w.title, `700 60px ${fd}`, W - 2 * M), Q = w.q ? wrap(w.q, `400 34px ${sans}`, W - 2 * M) : [], H = wrap(w.head, `700 50px ${fd}`, W - 2 * M), B = w.body.map(b => wrap(b, `400 33px ${sans}`, W - 2 * M));
  const topH = M + T.length * 66 + Q.length * 42 + 26, midH = n ? rows * rowH + 20 : 0, botH = 56 + H.length * 58 + 16 + B.reduce((a, b) => a + b.length * 43 + 16, 0) + 40;
  cv.width = W; cv.height = topH + midH + botH; g.fillStyle = bg; g.fillRect(0, 0, W, cv.height); g.fillStyle = panel; g.fillRect(0, topH + midH, W, botH);
  g.fillStyle = ink; g.textBaseline = 'alphabetic'; let y = M + 44; g.font = `700 60px ${fd}`; for (const l of T) { g.fillText(l, M, y); y += 66; } g.font = `400 34px ${sans}`; for (const l of Q) { g.fillText(l, M, y - 8); y += 42; }
  const imgs = await Promise.all(w.cards.map(c => { const k = find(c.id); return load(D.photo && !k.oracle ? `cards/${k.id}.webp` : 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(drawCard(k, S.deck, true).replace('width="200" height="346"', 'width="400" height="692"'))); }));
  w.cards.forEach((c, i) => { const r = Math.floor(i / per), inRow = Math.min(per, n - r * per), x = (W - inRow * cell) / 2 + (i % per) * cell + 11, t = topH + r * rowH, k = find(c.id);
    g.save(); g.translate(x + cw / 2, t + chh / 2); if (c.rev) g.rotate(Math.PI); g.drawImage(imgs[i], -cw / 2, -chh / 2, cw, chh);
    if (!D.photo || k.oracle) { const u = cw / 200, f = titleSpec(k, S.deck); g.fillStyle = f.fill; g.textAlign = 'center'; g.font = `${f.w} ${f.fs * u}px ${fd}`; g.fillText(f.text, 0, -chh / 2 + f.y * u); }
    g.restore(); g.fillStyle = ink; g.textAlign = 'center'; const fit = (s, wt, yy) => { let z = lab; do g.font = `${wt} ${z}px ${sans}`; while (g.measureText(s).width > cell - 6 && --z > 16); g.fillText(s, x + cw / 2, yy); };
    fit(c.label, 700, t + chh + lab * 1.15); fit(find(c.id).name + (c.rev ? ' (rev.)' : ''), 400, t + chh + lab * 2.25); });
  g.textAlign = 'left'; g.fillStyle = ink; y = topH + midH + 56 + 34; g.font = `700 50px ${fd}`; for (const l of H) { g.fillText(l, M, y); y += 58; } y += 6; g.font = `400 33px ${sans}`; for (const b of B) { for (const l of b) { g.fillText(l, M, y); y += 43; } y += 16; }
  return cv;
}
async function share(x) {
  shared = { x, cv: null };
  show(`<div class="bar"><b>Share this ${x.kind === 'lotus' ? 'grid' : 'reading'}</b><button class="plain" data-close>Close</button></div><div class="two"><div id="shotbox"><p>Making the picture…</p></div><div class="ctl" style="margin-top:14px">
    <p>Send it as a picture or as text. On a phone or tablet you can press and hold the picture to share it.</p>${x.q ? '<label class="chk"><input type="checkbox" id="withq" checked>Include my question</label>' : ''}
    <div class="row"><button class="btn" id="copy">Copy as text</button>${dl ? '<button class="plain" id="png">Save picture</button>' : ''}</div></div></div>`);
  await shot();
}
async function shot() {
  const me = shared, w = words(me.x, $('#withq')?.checked ?? true);
  try { const cv = await (me.x.kind === 'lotus' ? lotusPage(me.x.lotus, { font: deckFont() }) : picture(w)); if (me !== shared || !$('#shotbox')) return; me.cv = cv; $('#shotbox').innerHTML = `<img id="shot" alt="Picture of your ${me.x.kind === 'lotus' ? 'grid' : 'reading'}">`; $('#shot').src = cv.toDataURL('image/jpeg', .9); }
  catch { if ($('#shotbox')) $('#shotbox').innerHTML = '<p>The picture could not be made. You can still copy the text.</p>'; }
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toastIn('Copied. Paste it wherever you like.'); }
  catch { const t = document.createElement('textarea'); t.value = text; t.rows = 8; t.setAttribute('aria-label', 'Reading as text'); $('#dlg .ctl').append(t); t.select(); toastIn('Select the text below to copy it.'); }
}
function toastIn(m) { let p = $('#said'); if (!p) { p = document.createElement('p'); p.id = 'said'; p.className = 'kw'; p.setAttribute('role', 'status'); $('#dlg .ctl, #s-foot').append(p); } p.textContent = m; }

// ---------- artwork picker
function artwork() {
  show(`<div class="bar"><b>Choose the artwork</b><button class="plain" data-close>Close</button></div><div class="decks">${Object.entries(DECKS).map(([k, d]) => `<button data-deck="${k}" aria-pressed="${S.deck === k}"><span class="trio">${['the-star', 'three-of-cups', 'king-of-swords'].map(id => pic(find(id), false, k)).join('')}</span><h3>${d.name}</h3><small>${d.blurb}</small></button>`).join('')}</div>`);
}

// ---------- views and events
const VIEWS = { tarot: () => bench('tarot'), oracle: () => bench('oracle'), horoscope: stars, palm, lotus, learn, saved: shelf };
function draw() {
  document.documentElement.dataset.deck = S.deck;
  document.querySelectorAll('[data-voice]').forEach(b => b.setAttribute('aria-pressed', b.dataset.voice === S.voice));
  document.querySelectorAll('#nav a').forEach(a => a.hash === '#' + view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('#art-mini').innerHTML = drawBack(S.deck); VIEWS[view]();
}
function route() { const h = location.hash.slice(1); if (h && !VIEWS[h]) return; if ((h || 'tarot') !== view) { view = h || 'tarot'; find_ = ''; scrollTo(0, 0); } draw(); }
function settle() { $('#felt')?.classList.remove('deal'); }
const horo = () => { const d = theDay(); return { kind: 'horoscope', sign: S.sign, date: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}` }; };
document.addEventListener('click', async e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('button,a'); if (!b || b.disabled) return; const d = b.dataset, kind = view;
  if ('close' in d) dlg.close();
  else if (d.voice) { S.voice = d.voice; keep(); draw(); settle(); }
  else if (b.id === 'art-btn') artwork();
  else if (d.deck) { S.deck = d.deck; keep(); draw(); settle(); dlg.close(); }
  else if (d.spread) { pull(kind, d.spread); const x = $('.scroll').scrollLeft; draw(); $('.scroll').scrollLeft = x; $(`[data-spread="${d.spread}"]`).focus({ preventScroll: true }); }
  else if (b.id === 'deal') { pull(kind); const x = $('.scroll').scrollLeft; draw(); $('.scroll').scrollLeft = x; $('#deal').focus({ preventScroll: true }); }
  else if (b.id === 'less' || b.id === 'more') { S.n = Math.max(1, Math.min(10, S.r[kind].n + (b.id === 'more' ? 1 : -1))); const id = b.id; pull(kind); const x = $('.scroll').scrollLeft; draw(); $('.scroll').scrollLeft = x; $('#' + id).focus({ preventScroll: true }); }
  else if (d.card) { const r = S.r[kind], i = +d.card; settle(); r.cards[i].up ? openFrom(r, i) : turn(kind, i); }
  else if (b.id === 'all') { settle(); S.r[kind].cards.forEach((c, i) => { c.up = true; paint(kind, i); }); status(kind); keep(); }
  else if (b.id === 'go') { e.preventDefault(); $('#read').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  else if (d.open) openFrom(dlg.contains(b) ? shownReading : S.r[kind], +d.open);
  else if (d.step) openFrom(ctx.r, +d.step);
  else if (d.look) openCard(find(d.look));
  else if (d.classic) openCard(find(d.classic), { deck: 'classic' });
  else if (d.sign) { S.sign = d.sign; keep(); draw(); $(`[data-sign="${d.sign}"]`).focus({ preventScroll: true }); }
  else if (d.day) { day = +d.day ? day + +d.day : 0; draw(); }
  else if (d.learn) { S.learn = d.learn; find_ = ''; keep(); draw(); }
  else if (d.lib) { S.learn = 'cards'; S.suit = d.lib; keep(); draw(); scrollTo(0, 0); }
  else if (d.suit) { S.suit = d.suit; find_ = ''; $('#cardq').value = ''; keep(); document.querySelectorAll('[data-suit]').forEach(x => x.setAttribute('aria-pressed', x === b)); lists(); }
  else if (b.id === 'save') { const r = S.r[kind]; if (saved.some(x => x.id === r.saved)) return toast('Already in your saved readings.'); r.saved = newId(); b.textContent = 'Saved'; const ok = await put({ ...pack(r), id: r.saved, q: S.q[kind].trim(), note: '', at: Date.now() }); keep(); toast(ok ? 'Saved.' : 'Saved on this device for now.', 'See saved', () => location.hash = 'saved'); }
  else if (b.id === 'save-h') { const h = horo(); if (saved.some(x => x.kind === 'horoscope' && x.sign === h.sign && x.date === h.date)) return toast('Already in your saved readings.'); const ok = await put({ ...h, id: newId(), note: '', at: Date.now() }); toast(ok ? 'Saved.' : 'Saved on this device for now.', 'See saved', () => location.hash = 'saved'); }
  else if (d.hand) { P.hand = d.hand; palm(); }
  else if (d.pmode) { const H = S.hand, was = H.mode; fix = false;
    if (was !== d.pmode) { const { picks, ink, step, got } = H, next = H.other?.[d.pmode] || { picks: {}, ink: {}, step: 0 }; delete H.got; Object.assign(H, next, { mode: d.pmode, other: { [was]: { picks, ink, step, got } } }); if (H.got) Object.assign(H.got, { side: H.side, tone: H.tone }); }
    keep(); palm(); $(`.palmtop [data-pmode="${d.pmode}"]`).focus({ preventScroll: true }); }
  else if (d.side || d.tone) { if (d.side) S.hand.side = d.side; else S.hand.tone = +d.tone; if (S.hand.got) Object.assign(S.hand.got, { side: S.hand.side, tone: S.hand.tone }); keep(); palm(); $(d.side ? `[data-side="${d.side}"]` : `[data-tone="${d.tone}"]`).focus({ preventScroll: true }); }
  else if (d.hstep) toStep(+d.hstep);
  else if (d.pick) pickHand(d.pick);
  else if ('hnext' in d) { const H = S.hand, gap = HAND_STEPS.findIndex(x => !H.picks[x]); H.step < 4 ? toStep(H.step + 1) : gap < 0 ? toReading() : toStep(gap); }
  else if (b.id === 'ink-undo') { S.hand.ink[HAND_STEPS[S.hand.step]].pop(); inked(); }
  else if (b.id === 'ink-clear') { const H = S.hand; for (const l of PALM_LINES) { delete H.picks[l.id]; delete H.ink[l.id]; } delete H.got; toStep(0); toast('All four lines are cleared.'); }
  else if (b.id === 'fix-on' || b.id === 'fix-off') { fix = b.id === 'fix-on'; palm(); $('#hand-q').focus({ preventScroll: true }); }
  else if (b.id === 'hand-new') { S.hand = { ...newHand(), mode: S.hand.mode, side: S.hand.side, tone: S.hand.tone }; toStep(0); }
  else if (b.id === 'key-off') { KEY_.forget(); ask = null; palm(); toast('Your key was removed from this browser.'); }
  else if (b.id === 'palm-go') readPalm();
  else if (b.id === 'palm-stop') P.busy?.abort();
  else if (b.id === 'save-p') { if (saved.some(x => x.id === reading().saved)) return toast('Already in your saved readings.'); reading().saved = newId(); const { saved: id, ...a } = reading(), ok = await put({ kind: 'palm', palm: a, id, note: '', at: Date.now() }); keep(); toast(ok ? 'Saved.' : 'Saved on this device for now.', 'See saved', () => location.hash = 'saved'); }
  else if (b.id === 'share-p') share({ kind: 'palm', palm: reading() });
  else if (b.id === 'share') share({ ...pack(S.r[kind]), q: S.q[kind].trim() });
  else if (b.id === 'share-h') share(horo());
  else if (d.sharer) share(saved.find(x => x.id === d.sharer));
  else if (d.openr) openSaved(saved.find(x => x.id === d.openr));
  else if (d.del) { const x = saved.find(y => y.id === d.del); await drop(x.id); shelf(); toast('Deleted.', 'Undo', async () => { await put(x); if (view === 'saved') shelf(); }); }
  else if (d.lb) toBlock(+d.lb);
  else if (b.id === 'l-ideas') suggesting();
  else if (d.topic) { const t = TOPICS.find(x => x.id === d.topic); G.topics = [t]; G.picked = true; again(`[data-topic="${t.id}"]`); }
  else if (d.goal) flipGoal(d.goal);
  else if (b.id === 's-fill') { for (const x of document.querySelectorAll('#s-list [aria-pressed=false]')) if (!addGoal(x.dataset.goal)) break; again('#s-list button'); }
  else if (b.id === 's-ask') askGoals();
  else if (b.id === 's-stop') G.busy?.abort();
  else if (b.id === 'l-print') printing();
  else if (b.id === 'l-go') { if (sheet?.cv) printSheet(); }
  else if (b.id === 'l-pdf') { if (!sheet?.cv) return; try { await dl.save({ filename: 'lotus-grid.pdf', data: pagePDF(sheet.cv) }); toastIn('Your PDF is ready to print.'); } catch { toastIn('The PDF was not saved. You can press and hold the picture instead, or right-click it.'); } }
  else if (b.id === 'l-share') { if (lotusEmpty(S.lotus)) return toast('Add a theme or a goal first.'); share({ kind: 'lotus', lotus: lotusCopy(S.lotus) }); }
  else if (b.id === 'l-save') { const L = S.lotus; if (lotusEmpty(L)) return toast('Add a theme or a goal first.'); L.saved ||= newId(); keep(); const ok = await put({ kind: 'lotus', lotus: lotusCopy(L), id: L.saved, note: saved.find(x => x.id === L.saved)?.note || '', at: Date.now() }); toast(ok ? 'Saved.' : 'Saved on this device for now.', 'See saved', () => location.hash = 'saved'); }
  else if (b.id === 'l-new') swapLotus(newLotus());
  else if (b.id === 'copy') copy(plainText(words(shared.x, $('#withq')?.checked ?? true)));
  else if (b.id === 'png') { if (!shared.cv) return; shared.cv.toBlob(async blob => { try { await dl.save({ filename: shared.x.kind === 'lotus' ? 'lotus-grid.png' : 'my-reading.png', data: blob }); } catch { toastIn('The picture was not saved. You can press and hold it instead.'); } }, 'image/png'); }
});
let shownReading = null;
function openSaved(x) {
  if (x.kind === 'lotus') return swapLotus({ ...newLotus(), ...lotusCopy(x.lotus), saved: x.id }, 'Opened your saved grid.');
  if (x.kind === 'horoscope') { const [y, m, d] = x.date.split('-').map(Number), now = new Date(); S.sign = x.sign; day = dayNumber(new Date(y, m - 1, d)) - dayNumber(now); location.hash = 'horoscope'; return; }
  if (x.kind === 'palm') return show(`<div class="bar"><b>Palm reading, ${when(x)}</b><button class="plain" data-close>Close</button></div><div>${palmHTML(x)}</div>`);
  shownReading = pack(x);
  show(`<div class="bar"><b>${esc(titleOf(x))}, ${when(x)}</b><button class="plain" data-close>Close</button></div><div class="lib" style="margin:0">${shownReading.cards.map((c, i) => `<button data-open="${i}">${pic(find(c.id), c.rev)}${spreadFor(x).pos[i].label}</button>`).join('')}</div><div>${readingHTML(shownReading, x.q)}</div>`);
}
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.lk) typed(t);
  else if (t.id === 's-theme') { S.lotus.theme = t.value; G.topics = topicsFor(t.value); G.picked = false; again(); }
  else if (t.id === 'q-tarot' || t.id === 'q-oracle') { S.q[view] = t.value; keep(); if (done(S.r[view])) { status(view); } }
  else if (t.id === 'sym' || t.id === 'cardq') { find_ = t.value; lists(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'palm-file') pickPalm(t.files[0]);
  else if (t.id === 'revs') { S.rev = t.checked; if (S.r.tarot.cards.some(c => c.up)) { keep(); toast('This applies from your next pull.'); } else { pull('tarot'); draw(); settle(); } }
  else if (t.id === 'withq') shot();
  else if (t.id === 'l-blank' || t.id === 'l-color') sheetNow();
  else if (t.dataset.note) { const x = saved.find(y => y.id === t.dataset.note); if (x) put({ ...x, note: t.value }).then(ok => toast(ok ? 'Note saved.' : 'Note saved on this device for now.')); }
});
document.addEventListener('submit', e => { if (e.target.id === 's-form') { e.preventDefault(); const f = $('#s-own'), v = f.value.replace(/\s+/g, ' ').trim(); if (!v) return f.focus(); if (slotOf(v) >= 0) return toastIn('That goal is already in your grid.'); if (!addGoal(v)) return toastIn('All eight goals are filled. Take one out first.'); G.mine = [v, ...G.mine.filter(m => !same(m, v))]; f.value = ''; again('#s-own'); return; } if (e.target.id === 'key-form') { e.preventDefault(); if (!P.linking) linkKey(); } });
document.addEventListener('keydown', e => { if (e.key !== 'Enter' || e.isComposing || !e.target.dataset?.lk) return; e.preventDefault(); const all = [...document.querySelectorAll('[data-lk]')].filter(x => x.offsetParent), n = all[all.indexOf(e.target) + 1]; n ? n.focus() : e.target.blur(); });
document.addEventListener('keydown', e => { if (!dlg.open || !ctx || !/^Arrow(Left|Right)$/.test(e.key)) return; const s = dlg.querySelectorAll('[data-step]')[e.key === 'ArrowLeft' ? 0 : 1]; if (s && !s.disabled) s.click(); });
document.querySelectorAll('#nav a').forEach(a => a.insertAdjacentHTML('afterbegin', ico(a.dataset.i)));
addEventListener('hashchange', route);
const ro = new ResizeObserver(() => { if (view === 'tarot' || view === 'oracle') place(); }); ro.observe($('#view'));
let shownDate = new Date().toDateString(); document.addEventListener('visibilitychange', () => { if (!document.hidden && new Date().toDateString() !== shownDate) { shownDate = new Date().toDateString(); day = 0; if (view === 'horoscope') draw(); } });
function start(d = {}) { if (d.S) { Object.assign(S, d.S); day = d.day || 0; } if (!DECKS[S.deck]) S.deck = 'classic'; if (S.hand?.v !== 2) S.hand = { ...newHand(), side: S.hand?.side || 'left', tone: S.hand?.tone ?? 1 }; if (!MODES[S.hand.mode]) S.hand.mode = 'draw'; if (S.lotus?.ideas?.length !== 64) S.lotus = newLotus(); route(); if (!VIEWS[location.hash.slice(1)] && location.hash) draw(); }
if (KEY_?.on) ask = KEY_;
start(window.claude?.hot?.data || {});
connect().catch(() => {}); if (!PHOTO) try { localStorage.removeItem('tarot-table-claude-key'); sessionStorage.removeItem('tarot-table-claude-key'); } catch {} // a key someone saved earlier has no use now
if (PHOTO) (async () => { const s = await window.claude?.use?.('sample'), l = s && await s.limits(); if (l?.images) ask = s; })().catch(() => {}).finally(() => { asked = true; if (view === 'palm' && !P.busy && S.hand.mode === 'photo') palm(); });
window.claude?.use?.('sample').then(x => { tell = x; if (G) suggest(); }).catch(() => {});
window.claude?.use?.('downloads').then(x => dl = x).catch(() => {});
}
