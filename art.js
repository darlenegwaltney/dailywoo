// Draws every card that isn't the 1909 art. Each deck is a palette, a scene, a frame and a choice of emblems.
// Emblems: game-icons.net (CC BY 3.0). Cards are flat, self-contained SVG so that they can also be saved as a picture.
const CW = 200, CH = 346;
const icon = (name, cx, cy, size, fill, extra = '') => `<g transform="translate(${(cx - size / 2).toFixed(1)} ${(cy - size / 2).toFixed(1)}) scale(${(size / 512).toFixed(4)})" fill="${fill}" ${extra}>${ICONS[name] || ''}</g>`;
const rng = str => { let h = 7; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 0x5bd1e995) >>> 0; return () => { h = Math.imul(h ^ h >>> 13, 0x5bd1e995) >>> 0; h = (h ^ h >>> 15) >>> 0; return h / 4294967296; }; };
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const ray = (cx, cy, r1, r2, deg) => { const a = deg * Math.PI / 180; return `M${(cx + r1 * Math.cos(a)).toFixed(1)} ${(cy + r1 * Math.sin(a)).toFixed(1)}L${(cx + r2 * Math.cos(a)).toFixed(1)} ${(cy + r2 * Math.sin(a)).toFixed(1)}`; };
const ngon = (n, cx, cy, r, turn = 0) => many(n, i => { const a = (i / n * 360 + turn) * Math.PI / 180; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)} `; });
const stem = (x, y, sx, sy, c, leaf) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})"><path d="M0 120C10 80 26 40 78 6" fill="none" stroke="${c}" stroke-width="2"/>` +
  [[4, 96, -70], [12, 74, 10], [18, 62, -80], [30, 44, 5], [36, 38, -85], [52, 23, 0], [58, 18, -90], [78, 6, -35]].map(([a, b, t], i) => `<path transform="translate(${a} ${b}) rotate(${t})" d="M0 0C6 -9 18 -10 27 0C18 7 6 7 0 0Z" fill="${i % 2 ? c : leaf}"/>`).join('') + '</g>';

const DECKS = {
  classic: {
    name: 'Classic', blurb: 'Pamela Colman Smith’s 1909 drawings, the deck most books describe', font: 'Federo', photo: true,
    pal: { major: ['#f3d23f', '#7fbfd0', '#c9563a'], wands: ['#f3d23f', '#d58a45', '#8d9a4e'], cups: ['#8ec7d6', '#4f93a8', '#d9b24a'], swords: ['#b9d9e0', '#8b8596', '#5f7f8b'], pentacles: ['#efd459', '#8fa552', '#5d7a43'],
      rest: ['#8ec7d6', '#4f93a8', '#efd459'], courage: ['#f3d23f', '#d5733f', '#a83a28'], connection: ['#eab9a6', '#c9563a', '#7b9a55'], change: ['#cdd9a0', '#7b9a55', '#4f7d8d'] },
    ink: '#1d1812', disc: '#fbf6e9', plate: '#fbf6e9', pip: '#1d1812', edge: '#fbf6e9',
    scene: p => `<rect width="200" height="346" fill="${p[0]}"/><path d="M0 250C40 214 70 232 104 222S170 196 200 214V346H0Z" fill="${p[1]}" stroke="#1d1812" stroke-width="2"/><path d="M0 286C50 262 90 280 130 270S180 262 200 268V346H0Z" fill="${p[2]}" stroke="#1d1812" stroke-width="2"/>`,
    disc_: (d, p) => `<path d="${many(24, i => ray(100, 146, 70, i % 2 ? 80 : 90, i * 15))}" stroke="#1d1812" stroke-width="2.5"/><circle cx="100" cy="146" r="66" fill="${d.disc}" stroke="#1d1812" stroke-width="2.5"/>`,
    frame: () => `<path d="M0 0H200V346H0Z" fill="none" stroke="#fbf6e9" stroke-width="16"/><path d="M8.5 8.5H191.5V337.5H8.5Z" fill="none" stroke="#1d1812" stroke-width="2"/>`,
    back: ['#b8372a', '#f3d23f', 'sun']
  },
  fantasy: {
    name: 'Fantasy', blurb: 'Painted pages from an old storybook, with vines, dragons and floating castles', font: 'Almendra', drawn: true,
    mood: { day: ['#2f8f96', '#a9d8b8', '#5aa79b', '#2f7467', '#123b37', '#fdf1cf', '#ee7f45', '#f3c35c'], gold: ['#c9703f', '#f6cf7e', '#b0683f', '#7a4030', '#35201f', '#fff3d2', '#c9372c', '#ffdf8a'], dusk: ['#4a3f78', '#d98a7c', '#6b4a7c', '#432f59', '#21182f', '#fde8cf', '#f0894f', '#f2c66d'], night: ['#0f2b4a', '#2c6f86', '#22566f', '#143c50', '#0a1f2c', '#f4ecd2', '#e9955b', '#8fd6c5'], storm: ['#262c42', '#5d6c86', '#414c66', '#2b3348', '#141826', '#eef0ea', '#e2653f', '#e8c45f'] },
    majors: 'jester-hat wizard-face crystal-ball deku-tree imperial-crown spell-book unicorn chariot dragon-head lantern-flame cartwheel sword-in-stone tarot-12-the-hanged-man reaper-scythe pouring-chalice daemon-skull evil-tower fairy-wand double-dragon sun-priest hunting-horn magic-gate',
    figs: {}, back: ['peak.night', 'dragon-head']
  },
  romantic: {
    name: 'Romantic', blurb: 'A lace-edged valentine in cut paper, with roses and ribbon', font: 'Playfair Display', drawn: true,
    mood: { day: ['#f3b9c0', '#fde9df', '#eab0b4', '#d98a98', '#8e2947', '#fffaf5', '#c22a4e', '#f7cf8f'], gold: ['#f2a27f', '#fde3b4', '#e79a80', '#cf6f6b', '#7c2a3c', '#fffaf0', '#b5213f', '#fbd992'], dusk: ['#a77cb0', '#f7c6c0', '#b684ac', '#8b5690', '#4a2458', '#fff5f2', '#e0476c', '#f6c98d'], night: ['#4b3a7a', '#c28bb8', '#7d5b9b', '#573c7d', '#2c1c4c', '#fdf0f3', '#ee6b8b', '#f7d28f'], storm: ['#75708f', '#d3b9c6', '#9484a3', '#6c5a80', '#3a2b4b', '#fff6f4', '#d63a5c', '#f2c78f'] },
    majors: 'paper-boat perfume-bottle mirror-mirror flowers crowned-heart linked-rings cupidon-arrow heart-wings swan candle-light flower-twirl locked-heart heart-necklace shut-rose pouring-chalice bird-cage pierced-heart lotus night-sleep sunflower dove nested-hearts',
    figs: { 'mounted-knight': 'unicorn' }, back: ['garden.dusk', 'rose']
  },
  masculine: {
    name: 'Masculine', blurb: 'Bold block prints in a few flat inks, with iron, stone and hard angles', font: 'Big Shoulders Display', drawn: true,
    mood: { day: ['#4f7483', '#c8d0c4', '#6d8389', '#465a61', '#1c262b', '#f3efe2', '#e2622d', '#e6b04a'], gold: ['#a8442a', '#eeb15a', '#8f4a30', '#5a2f25', '#211514', '#f8efdc', '#1f2a30', '#ffd27a'], dusk: ['#3a3540', '#c8623a', '#5b3a3a', '#3b2a2e', '#171214', '#f4e9da', '#ef7a35', '#e9b95c'], night: ['#151d26', '#3c5566', '#2c3f4c', '#1f2d37', '#0b1014', '#e8ebe8', '#ef7a35', '#a9bcc6'], storm: ['#23272b', '#6a737a', '#454d54', '#2f353a', '#121517', '#eceeec', '#e2622d', '#d8b45a'] },
    majors: 'compass anvil iron-mask campfire centurion-helmet eagle-emblem knot horse-head bear-head mountaintop ship-wheel crossed-swords anchor death-skull gears bull-horns tower-flag polar-star wolf-head sunrise thor-hammer mountains',
    figs: { 'queen-crown': 'viking-helmet' }, back: ['peak.dusk', 'wolf-head']
  },
  celestial: {
    name: 'Celestial', blurb: 'An astronomer’s star chart, drawn in fine gold and silver lines', font: 'Poiret One', drawn: true,
    mood: { day: ['#1a3a78', '#4f7fb5', '#2b5593', '#1f417b', '#0d1f4a', '#fbf4dc', '#f3c65f', '#a9d3f0'], gold: ['#3a2260', '#9a5a7c', '#5a3474', '#422660', '#1f1236', '#fdf3d8', '#f5c55c', '#f3a38c'], dusk: ['#241a55', '#7a4a86', '#43306f', '#30235a', '#150f30', '#fbf1de', '#f3c65f', '#d7a5e0'], night: ['#0a1138', '#1f3170', '#18265c', '#121c49', '#070b24', '#fbf4dc', '#f0cd72', '#9fc0ee'], storm: ['#101d2e', '#2f5563', '#1f3c4b', '#162d3a', '#08131b', '#f4f3e4', '#f0cd72', '#7fd0c8'] },
    majors: 'comet-spark star-swirl nested-eclipses ringed-planet heraldic-sun all-seeing-eye eclipse falling-star leo telescope solar-system libra moon-orbit eclipse-flare hourglass capricorn lightning-storm star-formation moon sun star-gate galaxy',
    figs: { 'mounted-knight': 'pegasus', 'stone-throne': 'star-gate' }, back: ['cloud.night', 'moon']
  },
  botanical: {
    name: 'Dark botanical', blurb: 'Moths, mushrooms and moonlit gardens, with animals playing the parts', font: 'IM Fell English', drawn: true,
    mood: { day: ['#36564a', '#a9b98c', '#5c7a5e', '#36523f', '#14211a', '#f2e8d0', '#d9788c', '#e0bd6a'], gold: ['#6b4a2c', '#cf9f5c', '#7d5c36', '#4d3a26', '#1f1710', '#f6ead0', '#c9566a', '#f0cf86'], dusk: ['#3b2a40', '#a56a78', '#5c3f55', '#3c2a3b', '#18111a', '#f4e6d6', '#e58a94', '#d9b978'], night: ['#0f1c22', '#335358', '#24403f', '#182c2a', '#090f10', '#eee6d2', '#d98197', '#b9c98b'], storm: ['#1f2529', '#5d6b66', '#3c4a46', '#29332f', '#0f1412', '#eee8da', '#c96a7c', '#c3b27a'] },
    majors: 'dandelion-flower poison-bottle moth vine-flower oak-leaf owl flowers beetle-shell bee spotted-mushroom snake-spiral leaf-skeleton spider-web grave-flowers lotus snake burning-tree daisy willow-tree sunflower seedling plant-roots',
    figs: { person: { major: 'hedgehog', wands: 'squirrel', cups: 'duck', swords: 'owl', pentacles: 'badger' }, fallen: 'raven', walk: 'feline', run: 'fox', kneeling: 'rabbit', 'three-friends': 'mushrooms-cluster', lovers: 'swan', 'mounted-knight': 'stag-head', 'throne-king': 'bear-head', 'stone-throne': 'oak', 'person-in-bed': 'nest-eggs', ages: 'nest-birds', meditation: 'frog', bandaged: 'caterpillar', cloak: 'raven', robe: 'raven', 'back-pain': 'snail', farmer: 'beaver', cowled: 'rabbit' }, back: ['wood.night', 'moth']
  }
};
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');

// ---------- places
function ridge(k, y, amp, n, r, tops) { // a line of hills or peaks in the deck's own manner
  const pts = Array.from({ length: n + 1 }, (_, i) => [i / n * 220 - 10, y - (i % 2 ? amp * (.6 + r() * .5) : amp * r() * .35)]);
  if (tops) pts.forEach(([x, h], i) => { const L = pts[i - 1], R = pts[i + 1]; if (i % 2 && L && R) { const at = (q, t) => `${(x + (q[0] - x) * t).toFixed(0)} ${(h + (q[1] - h) * t).toFixed(0)}`; tops.push(`M${x.toFixed(0)} ${h.toFixed(0)}L${at(R, .36)}L${at([(x + R[0]) / 2, R[1]], .24)}L${at([x, R[1]], .36)}L${at([(x + L[0]) / 2, L[1]], .22)}L${at(L, .32)}Z`); } });
  if (k === 'romantic' || k === 'celestial' || k === 'botanical') return 'M-10 346L' + pts.map((p, i) => i ? `Q${((pts[i - 1][0] + p[0]) / 2).toFixed(0)} ${(Math.min(pts[i - 1][1], p[1]) - amp * .12).toFixed(0)} ${p[0].toFixed(0)} ${p[1].toFixed(0)}` : p.map(v => v.toFixed(0)).join(' ') + ' ').join('') + 'L210 346Z';
  return 'M-10 346L' + pts.map(p => p.map(v => v.toFixed(0)).join(' ')).join('L') + 'L210 346Z';
}
const blob = (x, y, s, c, o = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-34 12C-46 12 -46 -6 -32 -6C-32 -22 -10 -26 -4 -14C4 -26 26 -20 24 -6C40 -10 44 12 30 12Z" fill="${c}" opacity="${o}"/>`;
function land(k, env, c, r) {
  const [top, low, far, mid, near, l, a, g] = c; let s = '';
  // sky
  if (k === 'romantic') s += `<path d="M0 0H200V346H0Z" fill="${top}"/>` + many(4, i => `<path d="M-10 ${64 + i * 42}${many(6, () => 'q20 -26 40 0')}V346H-10Z" fill="${mix(top, low, (i + 1) / 4)}"/>`);
  else s += `<path d="M0 0H200V346H0Z" fill="${top}"/>` + many(5, i => `<path d="M-5 ${46 + i * 36}C50 ${26 + i * 36} 130 ${74 + i * 36} 205 ${40 + i * 36}V346H-5Z" fill="${mix(top, low, (i + 1) / 5)}"/>`);
  if (k === 'botanical') s += `<circle cx="100" cy="132" r="84" fill="${low}" opacity=".55"/><circle cx="100" cy="132" r="72" fill="${mix(low, l, .3)}" opacity=".5"/>`;
  if (k === 'fantasy' && !/day|gold/.test(env)) s += many(20, () => `<circle cx="${(r() * 200).toFixed(0)}" cy="${(r() * 170).toFixed(0)}" r="${(.6 + r()).toFixed(1)}" fill="${l}"/>`);
  const [kind] = env.split('.'), hill = (y, amp, n, f) => `<path d="${ridge(k, y, amp, n, r)}" fill="${f}"/>`;
  // ground
  if (kind === 'peak' || kind === 'snow') { const tops = []; s += `<path d="${ridge(k, 228, 104, 6, r, tops)}" fill="${far}"/>`;
    if (k === 'fantasy') s += `<path d="${tops.join('')}" fill="${l}" opacity=".6"/>`;
    s += hill(252, 44, 5, mid); }
  else if (kind === 'sea') { s += hill(206, 34, 5, far) + `<path d="M0 204H200V346H0Z" fill="${mid}"/>` + many(9, i => { const y = 212 + i * 9, x = r() * 120; return k === 'romantic' ? `<path d="M${(x - 20).toFixed(0)} ${y}q8 -7 16 0t16 0t16 0t16 0" fill="none" stroke="${l}" stroke-width="1.3" opacity=".6"/>` : `<path d="M${x.toFixed(0)} ${y}h${(26 + r() * 50).toFixed(0)}l-6 2.5h-20Z" fill="${low}" opacity=".7"/>`; }); }
  else if (kind === 'hall') { s += `<path d="M0 0H200V346H0Z" fill="${mid}" opacity=".8"/><path d="${k === 'fantasy' || k === 'botanical' ? 'M38 250V104C42 60 72 34 100 14C128 34 158 60 162 104V250Z' : 'M38 250V84A62 62 0 0 1 162 84V250Z'}" fill="${low}" stroke="${g}" stroke-width="3"/><path d="M100 18V250M40 150H160" stroke="${mid}" stroke-width="2.5" opacity=".45"/>` +
    [[2, near, l], [168, l, near]].map(([x, f, t]) => `<path d="M${x} 24h30v12h-30ZM${x + 4} 36h22v214h-22ZM${x} 250h30v12h-30Z" fill="${mix(f, mid, .3)}"/><path d="M${x + 9} 36v214M${x + 15} 36v214M${x + 21} 36v214" stroke="${t}" stroke-width="1.2" opacity=".5"/>`).join('') + `<path d="M0 250H200V346H0Z" fill="${near}" opacity=".6"/>` + many(5, i => `<path d="M100 250L${-60 + i * 80} 346" stroke="${low}" stroke-width="1" opacity=".5"/>`); }
  else if (kind === 'cloud') s += many(7, i => blob((i * 37 + r() * 20) % 210, 178 + (i % 3) * 30, 1 + r() * .7, [far, mid, low][i % 3], .85)) + many(5, i => blob(i * 50, 268, 1.2, mid));
  else if (kind === 'desert') s += `<path d="M150 214L176 168L200 210V230H140Z" fill="${far}"/><path d="M0 222C60 186 90 232 200 204V346H0Z" fill="${mid}"/><path d="M0 252C70 226 130 262 200 236V346H0Z" fill="${mix(mid, near, .4)}"/>`;
  else if (kind === 'wood') s += hill(230, 34, 6, far) + many(7, i => { const x = i * 32 + r() * 8, w = 5 + r() * 7; return `<path d="M${x.toFixed(0)} 0h${w.toFixed(0)}l3 270h-${(w + 6).toFixed(0)}Z" fill="${i % 2 ? mid : far}" opacity=".7"/>`; }) + hill(256, 20, 6, mid);
  else { s += hill(222, kind === 'town' ? 40 : 30, 5, far); if (kind === 'town') s += icon(k === 'fantasy' ? 'elven-castle' : k === 'botanical' ? 'huts-village' : 'village', 152, 204, 44, mix(far, near, .4)); s += hill(246, 26, 6, mid); }
  if (kind === 'snow') s += `<path d="M-5 262C60 236 130 262 205 244V346H-5Z" fill="${l}" opacity=".85"/>` + many(26, () => `<circle cx="${(r() * 200).toFixed(0)}" cy="${(r() * 250).toFixed(0)}" r="${(1 + r() * 1.6).toFixed(1)}" fill="${l}"/>`);
  if (k === 'romantic') s += many(12, () => `<path transform="translate(${(r() * 200).toFixed(0)} ${(20 + r() * 250).toFixed(0)}) rotate(${(r() * 360).toFixed(0)})" d="M0 0C5 -8 13 -6 13 1C12 7 4 7 0 0Z" fill="${r() < .5 ? l : a}" opacity=".85"/>`);
  // foreground, in the deck's own plants and shapes
  s += `<path d="M0 288C50 272 120 290 200 276V346H0Z" fill="${near}"/>`;
  if (k === 'fantasy' && kind !== 'hall') s += many(10, i => { const x = i < 5 ? i * 9 - 4 : 158 + (i - 5) * 11, h = 26 + r() * 20; return `<path d="M${x} ${296 - h}l${(h * .28).toFixed(0)} ${h}h-${(h * .56).toFixed(0)}Z" fill="${near}"/>`; });
  return s;
}
function finish([, , , mid, near, l, a, g]) { // plants in front of the dark botanical scenes
  const f = mix(near, mid, .55); return stem(-10, -6, 1.1, .95, f, mix(f, g, .25)) + stem(210, -6, -1.1, .95, f, mix(f, g, .25)) + icon('fern', 12, 278, 50, mix(mid, g, .3)) + icon('fern', 188, 278, 50, mix(mid, g, .3), '') + icon('mushrooms-cluster', 34, 292, 24, a) + icon('spotted-mushroom', 170, 294, 20, l);
}

// ---------- the four suits, drawn upright and centered on 0,0 in a box 100 tall
const SUIT = {
  W: { fantasy: ([, , , , n, l, a, g]) => { const wood = 'M-2 50C-6 30 1 14 -3 -4L-5 -20L-12 -30M2 50C-1 30 6 14 2 -4L4 -20L12 -30'; return `<path d="${wood}" fill="none" stroke="${n}" stroke-width="7" stroke-linecap="round"/><path d="${wood}" fill="none" stroke="#94623a" stroke-width="4" stroke-linecap="round"/><path d="M0 -54L9 -38L0 -20L-9 -38Z" fill="${a}" stroke="${n}" stroke-width="1.5"/><path d="M0 -54L9 -38L0 -35Z" fill="${l}" opacity=".75"/><path d="M-5 6H5M-5 11H5" stroke="${g}" stroke-width="2.5"/>`; },
    romantic: ([, , , , n, l, a]) => `<path d="M0 50C-3 20 3 0 0 -30" fill="none" stroke="#4f7a4a" stroke-width="4.5"/><path d="M0 14C10 2 20 4 22 12C14 20 6 20 0 14ZM0 0C-10 -12 -20 -10 -22 -2C-14 6 -6 6 0 0Z" fill="#6f9c62"/>` + icon('flower-twirl', 0, -37, 23, a, `stroke="${l}" stroke-width="40"`),
    masculine: ([, , , , n, l, a, g]) => `<path d="M-3.5 50L-5 -18H5L3.5 50Z" fill="#6b4a36" stroke="${n}" stroke-width="1.5"/><path d="M-8 -26H8L5 -16H-5Z" fill="${g}" stroke="${n}"/><path d="M0 -52C10 -42 9 -34 5 -27H-5C-10 -36 -4 -40 0 -52Z" fill="#f28a3a" stroke="${n}"/><path d="M0 -40C4 -35 3 -30 1 -27H-2C-4 -32 -2 -35 0 -40Z" fill="#ffe08a"/>`,
    celestial: ([, , , , n, l, a, g]) => `<path d="M0 50V-24" stroke="${a}" stroke-width="3.5"/><path d="M10 -48A13 13 0 1 0 10 -26A10 10 0 1 1 10 -48Z" fill="${a}"/>` + icon('polar-star', 5, -37, 11, l) + `<circle cy="4" r="3" fill="${g}"/><circle cy="50" r="3.5" fill="${a}"/>`,
    botanical: ([, , , , n, l, a, g]) => `<path d="M0 50C-4 20 4 -10 0 -48" fill="none" stroke="#8c6a48" stroke-width="5"/>` + [[-40, 1], [-26, -1], [-12, 1], [4, -1], [20, 1]].map(([y, d], i) => `<path transform="translate(0 ${y}) scale(${d} 1)" d="M0 0C3 -8 10 -9 14 -6C12 1 5 3 0 0Z" fill="${i % 2 ? g : '#7fa06c'}" stroke="${n}" stroke-width=".8"/>`).join('') },
  S: { any: ([, , , , n, l, a, g], k) => { const w = k === 'masculine' ? 6.5 : 4.2; return `<path d="M0 50L-${w} 38V-22H0Z" fill="${l}" stroke="${n}" stroke-width="1"/><path d="M0 50L${w} 38V-22H0Z" fill="${mix(l, n, .32)}" stroke="${n}" stroke-width="1"/>` +
      (k === 'romantic' ? `<path d="M-15 -22C-8 -28 8 -28 15 -22C8 -18 -8 -18 -15 -22Z" fill="${g}" stroke="${n}"/>` : k === 'botanical' ? `<path d="M-16 -18C-10 -28 -2 -24 0 -22C2 -24 10 -28 16 -18C8 -20 4 -18 0 -20C-4 -18 -8 -20 -16 -18Z" fill="${g}" stroke="${n}"/>` : k === 'fantasy' ? `<path d="M-16 -28C-12 -20 12 -20 16 -28C14 -16 -14 -16 -16 -28Z" fill="${g}" stroke="${n}"/>` : `<path d="M-15 -25H15V-19H-15Z" fill="${g}" stroke="${n}"/>`) +
      `<path d="M-2.5 -24H2.5V-42H-2.5Z" fill="${mix(a, n, .25)}" stroke="${n}"/>` + (k === 'celestial' ? icon('polar-star', 0, -45, 13, a) : k === 'romantic' ? icon('hearts', 0, -45, 11, a) : `<circle cy="-45" r="4.5" fill="${a}" stroke="${n}"/>`); } },
  C: { any: ([, , , , n, l, a, g], k) => { const f = k === 'masculine' ? mix(g, l, .25) : g, d = mix(f, n, .35), bowl = k === 'botanical' ? 'M-32 -46C-22 -40 -18 -40 -14 -48C-8 -40 -4 -40 0 -50C4 -40 8 -40 14 -48C18 -40 22 -40 32 -46C36 -14 18 4 0 4C-18 4 -36 -14 -32 -46Z' : k === 'masculine' ? 'M-32 -46H32L26 -4L12 6H-12L-26 -4Z' : 'M-32 -46H32C36 -14 18 4 0 4C-18 4 -36 -14 -32 -46Z';
      return `<path d="M-5 2H5L6 32C14 34 22 40 24 48H-24C-22 40 -14 34 -6 32Z" fill="${f}" stroke="${n}" stroke-width="2.5"/><path d="${bowl}" fill="${f}" stroke="${n}" stroke-width="2.5"/><path d="M8 -40H29C30 -14 18 0 4 1C14 -8 12 -26 8 -40Z" fill="${d}" opacity=".7"/><ellipse cy="-45" rx="31" ry="6" fill="${k === 'botanical' ? 'none' : mix(a, l, .35)}"/><ellipse cy="16" rx="8" ry="4.5" fill="${a}" stroke="${n}"/>` + icon({ fantasy: 'rune-stone', romantic: 'hearts', masculine: 'knot', celestial: 'moon', botanical: 'flower-emblem' }[k], -6, -20, 24, k === 'romantic' ? a : mix(n, f, .15)); } },
  P: { any: ([, , , , n, l, a, g], k) => (k === 'masculine' ? `<path d="${many(12, i => ray(0, 0, 40, 50, i * 30))}" stroke="${g}" stroke-width="13"/>` : k === 'celestial' ? `<ellipse rx="54" ry="14" fill="none" stroke="${l}" stroke-width="3" transform="rotate(-20)"/>` : k === 'botanical' ? many(12, i => `<ellipse transform="rotate(${i * 30}) translate(0 -40)" rx="9" ry="13" fill="${i % 2 ? a : mix(a, l, .3)}" stroke="${n}" stroke-width="1.5"/>`) : k === 'romantic' ? many(10, i => { const t = i * 36 * Math.PI / 180; return `<circle cx="${(40 * Math.cos(t)).toFixed(1)}" cy="${(40 * Math.sin(t)).toFixed(1)}" r="13" fill="${a}" stroke="${n}" stroke-width="1.5"/>`; }) : '') +
      `<circle r="${k === 'fantasy' || k === 'celestial' ? 46 : 39}" fill="${g}" stroke="${n}" stroke-width="3"/><circle r="${k === 'fantasy' || k === 'celestial' ? 38 : 32}" fill="${mix(g, l, .35)}" stroke="${mix(g, n, .4)}" stroke-width="2"/><path d="M0 -31L18.2 25L-29.5 -9.6H29.5L-18.2 25Z" fill="none" stroke="${mix(n, a, .2)}" stroke-width="4.5" stroke-linejoin="round" ${k === 'fantasy' || k === 'celestial' ? '' : 'transform="scale(.85)"'}/>` }
};
const starPath = (x, y, R, n = 8) => 'M' + Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? R * .38 : i % 4 ? R * .72 : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const SHAPES = { // sky objects and other things without an emblem: x, y, size, colors, deck
  sun: (x, y, s, [t, low, , , n, l, a, g], k) => (k === 'masculine' ? `<circle cx="${x}" cy="${y}" r="${s * 1.35}" fill="${g === low ? a : g}"/>` + many(4, i => `<path d="M${x - s * 1.5} ${y + s * (.2 + i * .3)}H${x + s * 1.5}" stroke="${t}" stroke-width="${1.5 + i}"/>`) : `<path d="${many(24, i => ray(x, y, s * 1.12, s * (i % 2 ? 1.4 : 1.75), i * 15))}" stroke="${g}" stroke-width="${Math.max(1.6, s * .11).toFixed(1)}"/><circle cx="${x}" cy="${y}" r="${s}" fill="${g}"/><circle cx="${x}" cy="${y}" r="${s * .76}" fill="${mix(g, l, .55)}"/>`),
  rise: (x, y, s, [, , , , , l, , g]) => `<path d="${many(13, i => ray(x, y, s * 1.2, s * 1.9, 180 + i * 15))}" stroke="${g}" stroke-width="2.5"/><path d="M${x - s} ${y}A${s} ${s} 0 0 1 ${x + s} ${y}Z" fill="${mix(g, l, .4)}"/>`,
  moon: (x, y, s, [, , , , , l, , g]) => `<circle cx="${x}" cy="${y}" r="${s * 1.5}" fill="${l}" opacity=".13"/><path d="M${x + s * .5} ${y - s * .87}A${s} ${s} 0 1 0 ${x + s * .5} ${y + s * .87}A${s * .92} ${s * .92} 0 0 1 ${x + s * .5} ${y - s * .87}Z" fill="${mix(l, g, .3)}"/>`,
  full: (x, y, s, [, , , , n, l, , g]) => `<circle cx="${x}" cy="${y}" r="${s * 1.45}" fill="${l}" opacity=".14"/><circle cx="${x}" cy="${y}" r="${s}" fill="${mix(l, g, .22)}"/><g fill="${n}" opacity=".13"><circle cx="${x - s * .35}" cy="${y - s * .3}" r="${s * .22}"/><circle cx="${x + s * .3}" cy="${y + s * .25}" r="${s * .3}"/><circle cx="${x + s * .35}" cy="${y - s * .45}" r="${s * .13}"/></g>`,
  eclipse: (x, y, s, [t, , , , n, l, , g]) => `<path d="${many(24, i => ray(x, y, s * 1.1, s * (i % 2 ? 1.35 : 1.7), i * 15))}" stroke="${g}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${s}" fill="${l}"/><circle cx="${x + s * .22}" cy="${y - s * .08}" r="${s * .86}" fill="${n}"/>`,
  star: (x, y, s, [, , , , , l]) => `<path d="${starPath(x, y, s, 4)}" fill="${l}"/>`,
  bigstar: (x, y, s, [, , , , n, l, , g]) => `<circle cx="${x}" cy="${y}" r="${s * 1.2}" fill="${l}" opacity=".16"/><path d="${starPath(x, y, s, 8)}" fill="${g}" stroke="${n}"/><path d="${starPath(x, y, s * .55, 8)}" fill="${l}"/>`,
  starcrown: (x, y, s, c) => many(9, i => { const t = (200 + i * 17.5) * Math.PI / 180; return SHAPES.star((x + s * 1.3 * Math.cos(t)).toFixed(0) * 1, (y + 18 + s * Math.sin(t)).toFixed(0) * 1, i % 2 ? 7 : 9, c); }),
  halo: (x, y, s, [, , , , , l, , g]) => `<path d="${many(30, i => ray(x, y, s * 1.04, s * (i % 2 ? 1.18 : 1.34), i * 12))}" stroke="${g}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${s}" fill="${g}" opacity=".3"/>`,
  bolt: (x, y, s, [, , , , n, l, , g]) => `<path transform="translate(${x} ${y}) scale(${s / 100})" d="M20 -76L-30 6H-4L-26 60L34 -20H6L36 -76Z" fill="${g}" stroke="${n}" stroke-width="3"/>`,
  rainbow: (x, y, s) => ['#c8443c', '#e8893f', '#f0cf5a', '#6ea769', '#4f86b8', '#7a5a9c'].map((c, i) => `<path d="M${x - s + i * 5} ${y + 40}V${y}A${s - i * 5} ${(s - i * 5) * 1.05} 0 0 1 ${x + s - i * 5} ${y}V${y + 40}" fill="none" stroke="${c}" stroke-width="5.5" opacity=".85"/>`).join(''),
  boat: (x, y, s, [, , , , n, l, a, g]) => `<path transform="translate(${x} ${y}) scale(${s / 160})" d="M-86 -16C-50 0 50 0 88 -22C80 14 56 28 30 28H-40C-66 28 -82 10 -86 -16Z" fill="${mix(a, n, .35)}" stroke="${n}" stroke-width="3"/><path transform="translate(${x} ${y}) scale(${s / 160})" d="M-80 -2C-40 12 44 12 82 -6M-70 12C-40 22 44 22 70 10" fill="none" stroke="${g}" stroke-width="2.5"/>`,
  fish: (x, y, s, [, , , , n, l, a]) => `<path transform="translate(${x} ${y}) scale(${s / 100}) rotate(-52)" d="M-50 -20L-28 -4C-8 -30 30 -26 48 0C30 26 -8 30 -28 6L-50 22L-42 0Z" fill="${a}" stroke="${n}" stroke-width="4"/><circle cx="${x + s * .18}" cy="${y - s * .27}" r="${s * .045}" fill="${l}"/>`
};
// People, drawn once for each deck that has them (the dark botanical deck uses animals instead).
const LOOKS = [['#f0c7a4', '#8a4b2a'], ['#c98d62', '#2e1d1a'], ['#8a5638', '#1f1514'], ['#e3b088', '#3a2420'], ['#f3d2b5', '#c98a3a'], ['#a86d47', '#241816']]; // skin, hair
const PEOPLE = {
  fantasy: (f, n, l, a, g, s, skin, hair) => `<path d="M-10 -28C-20 -20 -28 20 -34 46C-12 53 12 53 34 46C28 20 20 -20 10 -28Z" fill="${f}" stroke="${n}" stroke-width="2"/><path d="M-6 -22C-12 0 -13 28 -14 50C-5 52 5 52 14 50C13 28 12 0 6 -22Z" fill="${mix(l, g, .25)}" stroke="${n}" stroke-width="1.2"/><path d="M-10 4C-4 7 4 7 10 4V9C4 12 -4 12 -10 9Z" fill="${mix(n, g, .3)}"/><circle cy="7.5" r="3.2" fill="${g}"/><path d="M10 -28C20 -20 28 20 34 46C27 49 21 50 14 50C13 28 12 0 6 -22Z" fill="${s}"/><circle cy="-35" r="13" fill="${f}" stroke="${n}" stroke-width="2"/><ellipse cy="-34" rx="7.5" ry="9" fill="${skin}"/><path d="M-7.5 -35C-7 -46 7 -46 7.5 -35C4 -40 -2 -41 -7.5 -35Z" fill="${hair}"/><path d="M-13 -23C-5 -17 5 -17 13 -23L10 -16C4 -12 -4 -12 -10 -16Z" fill="${s}" stroke="${n}" stroke-width="1"/><circle cy="-17" r="3" fill="${g}" stroke="${n}"/>`,
  hooded: (f, n, l, a, g, s) => `<path d="M0 -48C-13 -48 -15 -32 -12 -24C-22 -14 -24 18 -30 48C-12 53 12 53 30 48C24 18 22 -14 12 -24C15 -32 13 -48 0 -48Z" fill="${f}" stroke="${n}" stroke-width="2"/><path d="M0 -20C8 0 10 28 12 50C20 50 26 49 30 48C24 18 22 -14 12 -24Z" fill="${s}"/><path d="M-10 -21C-4 -16 4 -16 10 -21" fill="none" stroke="${g}" stroke-width="3"/>`,
  romantic: (f, n, l, a, g, s, skin, hair) => `<path d="M0 -50C-14 -50 -14 -34 -13 -26C-12 -14 -19 -8 -16 4C-8 0 8 0 16 4C19 -8 12 -14 13 -26C14 -34 14 -50 0 -50Z" fill="${hair}" stroke="${n}" stroke-width="1.5"/><path d="M-3 -30H3V-22C10 -21 14 -18 12 -10L7 2C18 18 28 32 32 47C12 54 -12 54 -32 47C-28 32 -18 18 -7 2L-12 -10C-14 -18 -10 -21 -3 -22Z" fill="${f}" stroke="${n}" stroke-width="2"/><ellipse cy="-36" rx="7.5" ry="9" fill="${skin}"/><path d="M-8 -37C-7 -47 7 -47 8 -37C3 -42 -3 -42 -8 -37Z" fill="${hair}"/><path d="M3 4C8 20 11 36 12 51C20 50 27 49 32 47C28 32 18 18 7 2Z" fill="${s}"/><path d="M-7 1C-3 4 3 4 7 1" stroke="${a}" stroke-width="4" fill="none"/><circle cx="7" cy="-44" r="3.5" fill="${a}"/>`,
  masculine: (f, n, l, a, g, s, skin, hair) => `<path d="M-5 -28H5V-23L18 -18L22 14L16 16L15 24H12L9 50H1L0 28L-1 50H-9L-12 24H-15L-16 16L-22 14L-18 -18L-5 -23Z" fill="${f}" stroke="${n}" stroke-width="2"/><circle cy="-37" r="9" fill="${skin}" stroke="${n}" stroke-width="1.5"/><path d="M-9 -38C-9 -50 9 -50 9 -38L4 -42H-4Z" fill="${hair}"/><path d="M0 -20L18 -18L22 14L16 16L15 24H12L9 50H1L0 28Z" fill="${s}"/><path d="M-6 -23L0 -10L6 -23Z" fill="${a}"/><path d="M-14 5H14" stroke="${g}" stroke-width="3.5"/>`,
  celestial: (f, n, l, a, g, s, skin, hair) => `<circle cy="-36" r="16" fill="none" stroke="${g}" stroke-width="1.8"/><path d="${many(12, i => ray(0, -36, 18, i % 2 ? 21 : 24, i * 30))}" stroke="${g}" stroke-width="1.8"/><path d="M-4 -26C-16 -22 -20 -6 -28 12L-18 14C-18 28 -22 38 -26 48C-10 53 10 53 26 48C22 38 18 28 18 14L28 12C20 -6 16 -22 4 -26Z" fill="${f}" stroke="${n}" stroke-width="2"/><circle cy="-36" r="9" fill="${skin}" stroke="${n}" stroke-width="1.5"/><path d="M-9 -36C-9 -48 9 -48 9 -36C5 -42 -5 -42 -9 -36Z" fill="${hair}"/><path d="M3 -25C8 0 10 26 11 51C17 50 22 49 26 48C22 38 18 28 18 14L28 12C20 -6 16 -22 4 -26Z" fill="${s}"/><path d="M4 -14A7 7 0 1 0 4 -2A5.5 5.5 0 1 1 4 -14Z" fill="${mix(n, a, .3)}"/>` + [[-10, 24], [2, 34], [-14, 40], [12, 20]].map(([x, y]) => icon('polar-star', x, y, 7, mix(n, a, .3))).join(''),
};
// ---------- four of the decks have a medium of their own: storybook page, cut-paper valentine, block print and star chart
const arch = 'M16 300V96C16 60 62 52 100 14C138 52 184 60 184 96V300Z';
const oval = (rx, ry) => `M${100 - rx} 146A${rx} ${ry} 0 1 0 ${100 + rx} 146A${rx} ${ry} 0 1 0 ${100 - rx} 146Z`;
const around = (n, rx, ry, f) => many(n, i => { const t = i / n * Math.PI * 2; return f((100 + rx * Math.cos(t)).toFixed(1), (146 + ry * Math.sin(t)).toFixed(1), i); });

const PRINT = { // block print inks: paper, main shape, big disc, ground, first accent, second accent, shadow
  day: ['#ece2cb', '#1b1a19', '#d2562a', '#1b1a19', '#d2562a', '#dba03a', '#b9ad90'], gold: ['#dd9a35', '#1b1a19', '#f3e7cc', '#1b1a19', '#a3331d', '#f3e7cc', '#b87722'],
  dusk: ['#b8401f', '#f3e7cc', '#1b1a19', '#1b1a19', '#e8a33a', '#f3e7cc', '#1b1a19'], night: ['#1b1a19', '#f3e7cc', '#46525a', '#d2562a', '#e8a33a', '#a9b1b0', '#000000'],
  storm: ['#6f7c80', '#f3e7cc', '#1b1a19', '#1b1a19', '#e2622d', '#e8c58a', '#1b1a19'] };
const MEDIUM = {
  fantasy: { // a painted page in an old storybook: arched window, parchment, vines and a scroll
    under(c, env, r) { const [, low, far, , near, l] = c; if (/hall|wood/.test(env)) return '';
      const isle = (x, y, z) => `<g transform="translate(${x} ${y}) scale(${z})"><path d="M-34 0C-20 -9 20 -9 34 0C22 10 12 20 4 40C-6 24 -22 14 -34 0Z" fill="${mix(far, near, .35)}"/><path d="M-34 0C-20 -11 20 -11 34 0C20 6 -20 6 -34 0Z" fill="${mix(far, l, .3)}"/></g>`;
      return isle(36, 120, .62) + icon('elven-castle', 36, 104, 26, mix(far, near, .45)) + isle(166, 150, .5) + icon('pine-tree', 166, 139, 18, mix(far, near, .45)) + `<path transform="translate(146 92) scale(.5)" d="M-34 6C-22 -2 -14 -2 -8 0C-14 -16 -26 -22 -38 -20C-22 -30 -4 -22 2 -4C8 -20 24 -30 40 -24C28 -20 18 -10 14 2C24 2 30 -2 34 -8L46 -4L36 2C28 12 10 14 -2 8C-14 8 -24 12 -34 6Z" fill="${mix(low, near, .6)}"/>`; },
    over(c) { const [, , , , n, , a, g] = c, page = '#ecd9ac', dark = '#4a2f1b', vine = '#4c6b3a';
      const side = `<path d="M8 300C2 262 16 244 8 210S14 150 8 118S12 74 26 54" fill="none" stroke="${vine}" stroke-width="2.6"/>` + [[8, 284, -60], [11, 262, 40], [10, 238, -70], [8, 212, 30], [11, 186, -60], [10, 160, 40], [8, 134, -70], [9, 106, 30], [14, 78, -80]].map(([x, y, t], i) => `<path transform="translate(${x} ${y}) rotate(${t}) scale(.55)" d="M0 0C6 -9 18 -10 27 0C18 7 6 7 0 0Z" fill="${i % 2 ? vine : '#7f9a4f'}"/>`).join('');
      return `<path d="M0 0H200V346H0Z${arch}" fill="${page}" fill-rule="evenodd"/><path d="${arch}" fill="none" stroke="${dark}" stroke-width="5"/><path d="${arch}" fill="none" stroke="${g}" stroke-width="2"/>${side}<g transform="matrix(-1 0 0 1 200 0)">${side}</g>` +
        `<circle cx="28" cy="28" r="17" fill="${a}" stroke="${dark}" stroke-width="2"/><circle cx="172" cy="28" r="17" fill="${a}" stroke="${dark}" stroke-width="2"/>` + icon('dragon-head', 28, 28, 25, page) + `<g transform="matrix(-1 0 0 1 200 0)">${icon('dragon-head', 28, 28, 25, page)}</g>` +
        `<path d="M4 304L22 298V328L4 340L10 322ZM196 304L178 298V328L196 340L190 322Z" fill="${mix(a, n, .35)}" stroke="${dark}" stroke-width="1.5"/><path d="M14 296C60 304 140 304 186 296V326C140 334 60 334 14 326Z" fill="#f8ebc8" stroke="${dark}" stroke-width="2"/>`; }
  },
  romantic: { // a lace-edged valentine: cut paper standing proud of an oval picture
    colors: c => [...c.slice(0, 4).map(v => mix(v, '#fff4ef', .42)), mix(c[4], c[6], .12), '#fffaf6', c[6], mix(c[7], '#c98a45', .4)],
    frame(c) { const [, , , , n, l, a, g] = c, paper = mix(a, '#fff1ec', .74), deep = mix(a, '#fff1ec', .6);
      return `<path d="M0 0H200V346H0Z${oval(82, 124)}" fill="${paper}" fill-rule="evenodd"/>` + many(8, i => `<path d="M${4 + i * 27.4} 0V346" stroke="${deep}" stroke-width="${i % 2 ? 1.5 : 5}" stroke-dasharray="${i % 2 ? '1 6' : 'none'}" opacity="${/./.test(i) && (i > 1 && i < 6) ? 0 : .7}"/>`) +
        around(44, 87, 130, (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="${l}"/>`) + `<path d="${oval(85, 127)}" fill="none" stroke="${l}" stroke-width="9"/>` + around(44, 88, 131, (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${deep}"/>`) + around(66, 83.5, 125.5, (x, y) => `<circle cx="${x}" cy="${y}" r="1.1" fill="${a}"/>`); },
    over(c) { const [, , , , n, l, a, g] = c, rose = (x, y, z, f) => `<g transform="translate(${x} ${y}) scale(${z})"><circle r="15" fill="${l}"/>${many(5, i => `<circle cx="${(6.6 * Math.cos(i * 1.257)).toFixed(1)}" cy="${(6.6 * Math.sin(i * 1.257)).toFixed(1)}" r="6.6" fill="${mix(f, l, i % 2 * .2)}"/>`)}<path d="M-5 1A5 5 0 1 1 3 4A3.4 3.4 0 1 1 -2 -1" fill="none" stroke="${mix(f, n, .45)}" stroke-width="1.6"/></g>`, leaf = (x, y, t) => `<path transform="translate(${x} ${y}) rotate(${t})" d="M0 0C6 -10 20 -10 30 0C20 8 6 8 0 0Z" fill="#7d9a73" stroke="${l}" stroke-width="1.5"/>`, pink = mix(a, l, .45);
      const corner = leaf(24, 18, 0) + leaf(16, 26, 88) + rose(17, 17, 1, a) + rose(39, 11, .6, pink) + rose(10, 40, .6, pink), foot = leaf(26, 288, -12) + leaf(12, 276, -95) + rose(18, 284, 1.15, a) + rose(42, 292, .7, pink) + rose(9, 260, .62, pink);
      return corner + foot + `<g transform="matrix(-1 0 0 1 200 0)">${corner}${foot}</g><path d="M4 304H34V334H4L13 319ZM196 304H166V334H196L187 319Z" fill="${mix(a, n, .35)}"/><path d="M20 299H180V328H20Z" fill="${a}"/><path d="M20 302.5H180M20 324.5H180" stroke="${l}" stroke-width="1" stroke-dasharray="3 3"/>`; }
  },
  masculine: { // a block print: three flat inks, hard angles, knife marks, no outlines
    colors: (c, m) => { const [bg, ink, disc, ground, a, g] = PRINT[m]; return [bg, disc, disc, ground, '#1b1a19', ink, a, g]; },
    land(c, env, r, m) { const [bg, , disc, ground] = PRINT[m], kind = env.split('.')[0], cut = mix(ground, bg, .55); let s = `<path d="M0 0H200V346H0Z" fill="${bg}"/>`;
      const gouge = (n, y0, y1, f) => many(n, () => { const x = r() * 196, y = y0 + r() * (y1 - y0), w = 8 + r() * 24; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${w.toFixed(0)} -${(w * .28).toFixed(0)}l-${(w * .8).toFixed(0)} ${(w * .28 + 2.4).toFixed(1)}Z" fill="${f}"/>`; });
      if (kind === 'hall') s += `<path d="M24 250V60L62 22H138L176 60V250Z" fill="${disc}"/>` + many(3, i => `<path d="M${8 + i * 9} 0V260M${192 - i * 9} 0V260" stroke="${ground}" stroke-width="4.5"/>`);
      else if (kind === 'cloud') s += many(9, i => `<path d="M${i % 2 ? 0 : 60} ${30 + i * 25}H${i % 2 ? 140 : 200}l-14 13H${i % 2 ? 0 : 74}Z" fill="${disc}" opacity="${i % 3 ? .8 : 1}"/>`);
      else if (kind === 'wood') s += many(6, i => `<path d="M${i * 37 - 4} 0h15l5 270h-24Z" fill="${i % 2 ? disc : mix(disc, bg, .5)}"/>`);
      else if (kind === 'peak' || kind === 'snow') s += `<path d="M-20 260L62 62L104 170L146 92L222 260Z" fill="${disc}"/><path d="M62 62L104 170L86 150L78 176L62 130L48 160L40 116Z" fill="${mix(disc, bg, .7)}"/>`;
      else if (kind === 'sea') s += `<circle cx="100" cy="140" r="80" fill="${disc}"/>` + many(6, i => `<path d="M0 ${196 + i * 11}H200" stroke="${bg}" stroke-width="${2 + i}"/>`);
      else if (kind === 'desert') s += `<path d="M100 146L-40 40V-20H20ZM100 146L70 -20H130ZM100 146L180 -20H240V40ZM100 146L-20 110V180ZM100 146L220 110V180Z" fill="${disc}"/>`;
      else if (kind === 'town') s += `<path d="M0 250V120h26v-28h22v60h20V70h34v46h20V92h28v52h20v-30h30V250Z" fill="${disc}"/>` + many(14, i => `<path d="M${10 + (i * 29) % 180} ${160 + (i % 4) * 20}h5v9h-5Z" fill="${bg}"/>`);
      else s += `<circle cx="100" cy="134" r="86" fill="${disc}"/><path d="M0 134H200" stroke="${bg}" stroke-width="3"/>`;
      s += gouge(12, 10, 210, mix(disc, bg, .6)) + `<path d="M0 262L200 226V346H0Z" fill="${ground}"/>` + gouge(16, 256, 300, cut);
      if (kind === 'snow') s += many(22, () => `<path d="M${(r() * 200).toFixed(0)} ${(r() * 250).toFixed(0)}l4 2l-2 4l-4 -2Z" fill="#f3e7cc"/>`);
      return s; },
    over() { const paper = '#f3ead6'; return `<path d="M0 0H200V346H0ZM9 10L60 8L121 10L191 8L192 90L190 180L192 298H9L10 210L8 120Z" fill="${paper}" fill-rule="evenodd"/><path d="M8 303L192 301L191 338L9 337Z" fill="#1b1a19"/>`; }
  },
  celestial: { // an astronomer's chart: gold and silver linework on night blue, nothing filled in
    colors: c => [mix(c[0], '#070b24', .45), c[1], c[2], mix(c[0], '#070b24', .3), '#070b24', c[5], c[6], c[7]],
    land(c, env, r) { const [bg, , , , , l, a, g] = c, kind = env.split('.')[0], dim = mix(bg, g, .42), C = 'cx="100" cy="146"';
      let s = `<path d="M0 0H200V346H0Z" fill="${bg}"/>` + many(60, i => `<circle cx="${(r() * 200).toFixed(0)}" cy="${(r() * 296).toFixed(0)}" r="${(.4 + r() * .8).toFixed(1)}" fill="${i % 3 ? l : g}"/>`);
      s += `<g fill="none" stroke="${dim}" stroke-width=".8"><circle ${C} r="88"/><circle ${C} r="82"/><circle ${C} r="60" stroke-dasharray="1.5 4"/><ellipse ${C} rx="88" ry="30" transform="rotate(-24 100 146)"/><ellipse ${C} rx="88" ry="30" transform="rotate(24 100 146)"/><path d="${many(72, i => ray(100, 146, 82, i % 6 ? 85 : 92, i * 5))}M100 40V262M0 146H200"/></g>`;
      // the place, as a surveyor would sketch it
      const line = d => `<path d="${d}" fill="${bg}" stroke="${mix(bg, a, .6)}" stroke-width="1.1"/>`;
      if (kind === 'sea') s += many(5, i => `<path d="M-6 ${236 + i * 13}${many(11, () => 'q10 -8 20 0')}" fill="${i ? 'none' : bg}" stroke="${mix(bg, g, .6)}" stroke-width="1.1"/>`);
      else if (kind === 'hall') s += line('M10 298V30H30V298ZM170 298V30H190V298Z') + `<path d="M16 34V294M20 34V294M24 34V294M176 34V294M180 34V294M184 34V294M30 90A70 66 0 0 1 170 90" fill="none" stroke="${dim}"/>`;
      else if (kind === 'cloud') s += [[30, 262], [92, 276], [160, 262]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M-34 12C-46 12 -46 -6 -32 -6C-32 -22 -10 -26 -4 -14C4 -26 26 -20 24 -6C40 -10 44 12 30 12Z" fill="${bg}" stroke="${mix(bg, a, .6)}" stroke-width="1.1"/>`).join('');
      else { const p = ridge(kind === 'peak' || kind === 'snow' ? 'fantasy' : 'celestial', 256, kind === 'peak' || kind === 'snow' ? 64 : 24, 6, r); s += line(p) + many(3, i => `<path transform="translate(0 ${10 + i * 11})" d="${p}" fill="none" stroke="${dim}" stroke-width=".6"/>`); }
      // two small constellations
      for (const [x, y] of [[8, 34], [138, 24]]) { const q = Array.from({ length: 5 }, (_, i) => [x + i * 12 + r() * 5, y + r() * 44]); s += `<path d="M${q.map(v => v.map(n => n.toFixed(0)).join(' ')).join('L')}" fill="none" stroke="${g}" stroke-width=".7" opacity=".8"/>` + q.map(([u, v], i) => SHAPES.star(+u.toFixed(0), +v.toFixed(0), i % 2 ? 3 : 4.5, c)).join(''); }
      return s; },
    over(c) { const [bg, , , , , l, a] = c;
      return `<path d="M0 0H200V346H0ZM11 11V335H189V11Z" fill="#070b24" fill-rule="evenodd"/><path d="M5 5H195V341H5ZM11 11H189V335H11Z" fill="none" stroke="${a}" stroke-width="1"/><path d="${many(47, i => `M${8 + i * 4} 5v${i % 4 ? 3 : 6}M${8 + i * 4} 341v-${i % 4 ? 3 : 6}`)}${many(82, i => `M5 ${11 + i * 4}h${i % 4 ? 3 : 6}M195 ${11 + i * 4}h-${i % 4 ? 3 : 6}`)}" stroke="${a}" stroke-width=".7"/>` +
        `<path d="M11 300H189V335H11Z" fill="#070b24" stroke="${a}"/>` + [-2, -1, 0, 1, 2].map(i => { const x = 100 + i * 17, w = [4.5, 2, -6, 2, 4.5][i + 2]; return `<circle cx="${x}" cy="300" r="6" fill="${i ? '#070b24' : l}" stroke="${a}"/>` + (i ? `<path d="M${x} 294A6 6 0 0 ${i < 0 ? 1 : 0} ${x} 306A${Math.abs(w) + 3} 6.5 0 0 ${i < 0 ? 0 : 1} ${x} 294Z" fill="${l}"/>` : ''); }).join(''); }
  }
};
function things(k, list, c, r, hero, suit) {
  const [top, low, far, mid, near, l, a, g] = c, D = DECKS[k], line = k === 'celestial', cut = k === 'romantic', print = k === 'masculine';
  const suitC = line ? [top, low, far, mid, a, mix(top, l, .16), mix(top, a, .3), mix(top, a, .16)] : print ? [top, low, far, mid, near, '#f3e7cc', a, a === '#a3331d' ? '#e2b45a' : g] : c, tone = cut ? { l: near, a, g: mix(g, near, .15), d: near, m: mix(mid, near, .35) } : line ? { l, a, g, d: g, m: mix(top, g, .6) } : { l, a, g, d: near, m: mix(mid, near, .45) };
  return list.split(',').map(t => {
    let [n, x, y, s, ...f] = t.split(' '); x = +x; y = +y; s = +s; const turn = +(f.find(q => q.startsWith('r=')) || 'r=0').slice(2);
    if (k === 'fantasy' && s <= 60 && y < 96 && !SUIT[n]) { const room = 84 * Math.sqrt(Math.max(0, y - 14) / 82) - s * .5; if (Math.abs(x - 100) > room) { x = 100 + Math.sign(x - 100) * Math.min(Math.abs(x - 100), 80 - s * .5); y = 92; } } // keep small things under the arch
    if (SHAPES[n]) return SHAPES[n](x, y, s, c, k);
    if (SUIT[n]) return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${(s / 100).toFixed(3)})">${(SUIT[n][k] || SUIT[n].any)(line && n === 'W' ? c : suitC, k)}</g>`;
    const tn = f.find(q => tone[q]) || 'l', fill = tone[tn], fig = D.figs[n], name = n === '*' ? hero : fig ? fig[suit] || fig.major || fig : n, edge = tn === 'm' ? '' : `stroke="${tn === 'd' ? mix(low, l, .5) : near}" stroke-width="${Math.min(40, Math.round(1300 / s))}" stroke-linejoin="round" paint-order="stroke"`;
    if (PEOPLE[k] && /^(person|cloak|fallen)$/.test(n)) { // a queen wears a gown, and pairs in the romantic deck are a couple
      const who = n === 'cloak' ? 'hooded' : k === 'masculine' && list.includes('queen-crown') ? 'romantic' : k === 'romantic' && x > 110 ? 'masculine' : k, plain = tn === 'm' || tn === 'd';
      const cloth = who === 'fantasy' && tn === 'l' ? mix(a, near, .12) : fill, [skin, hair] = plain ? [fill, fill] : LOOKS[Math.floor(r() * LOOKS.length)];
      if (line) return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${(s / 100).toFixed(3)})">${PEOPLE[who](mix(top, fill, .12), fill, l, fill, a, mix(top, fill, .24), mix(top, l, .2), mix(top, fill, .55))}</g>`;
      if (print) return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${(s / 100).toFixed(3)})">${PEOPLE[who](tn === 'l' || tn === 'd' ? (a === c[1] ? g : a) : fill, near, l, '#f3e7cc', g, near, '#f3e7cc', near)}</g>`;
      if (cut) return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${(s / 100).toFixed(3)})">${PEOPLE[who](tn === 'l' ? mix(near, a, .35) : fill, l, l, tn === 'a' ? g : a, g, mix(fill, near, .3), skin, hair)}</g>`;
      return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${(s / 100).toFixed(3)})">${PEOPLE[who](cloth, near, l, tn === 'a' ? g : a, tn === 'g' ? a : g, mix(cloth, near, .2), skin, hair)}</g>`;
    }
    const w = v => Math.min(60, Math.round(512 / s * v));
    const body = line ? icon(name, 0, 0, s, mix(top, fill, n === '*' ? .2 : .14), `stroke="${fill}" stroke-width="${w(tn === 'm' || s < 36 ? 1 : 1.5)}" stroke-linejoin="round"`) :
      print ? (tn === 'm' ? '' : icon(name, s * .045, s * .045, s, fill === near || c[0] === near ? mix(c[0], near, .45) : near, `stroke="${c[0]}" stroke-width="${w(3)}" paint-order="stroke"`)) + icon(name, 0, 0, s, fill, `stroke="${c[0]}" stroke-width="${w(3)}" stroke-linejoin="round" paint-order="stroke"`) :
      cut ? icon(name, s * .02, s * .035, s, near, `opacity=".3" stroke="${near}" stroke-width="${w(5)}" stroke-linejoin="round"`) + icon(name, 0, 0, s, fill, `stroke="${l}" stroke-width="${w(5)}" stroke-linejoin="round" paint-order="stroke"`) : tn === 'm' ? icon(name, 0, 0, s, fill) : icon(name, s * .022, s * .03, s, tn === 'd' ? mix(low, l, .5) : near, edge) + icon(name, 0, 0, s, fill);
    return `<g transform="translate(${x} ${y}) rotate(${turn})${f.includes('f') ? ' scale(-1 1)' : ''}">${body}</g>`;
  }).join('');
}
function scenery(k, env, c, r, mood, items) { // the place, then the things in it, then the frame, in the deck's own medium
  const M = MEDIUM[k]; if (!M) return land(k, env, c, r) + items + finish(c);
  if (k === 'fantasy') return land(k, env, c, r) + M.under(c, env, r) + `<g transform="translate(9 14) scale(.91)">${items}</g>` + M.over(c);
  if (k === 'romantic') return land(k, env, c, r) + M.frame(c) + `<g transform="translate(13 19) scale(.87)">${items}</g>` + M.over(c);
  return M.land(c, env, r, mood) + `<g transform="translate(6 10) scale(.94)">${items}</g>` + M.over(c);
}
function drawScene(card, k, bare) {
  const D = DECKS[k], [env, list] = card.oracle ? OSCENES[card.id] : SCENES[card.id], [kind, mood] = env.split('.'), c = D.mood[mood], r = rng(card.id + k);
  const hero = card.oracle ? card.icon : card.suit === 'major' ? D.majors.split(' ')[CARDS.indexOf(card)] : '';
  const M = MEDIUM[k], pal = M?.colors ? M.colors(c, mood) : c, put = (l, h) => things(k, l, pal, r, h, card.suit);
  let s = put(list, hero);
  if (card.oracle) s += (M && k !== 'fantasy' || k === 'botanical' ? '' : `<circle cx="100" cy="150" r="66" fill="${c[5]}" opacity=".16"/>`) + put('* 100 150 116 l', hero);
  s = scenery(k, env, pal, r, mood, s);
  if (!M) s += `<path d="M0 306C60 296 140 296 200 306V346H0Z" fill="${c[4]}"/>`;
  if (!bare) { const t = titleSpec(card, k); s += `<text x="100" y="${t.y}" font-family="'${D.font}',serif" text-anchor="middle" font-size="${t.fs}" font-weight="${t.w}" fill="${t.fill}">${t.text}</text>`; }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 346" width="200" height="346" aria-hidden="true">${s}</svg>`;
}
function titleSpec(card, k) { // lettering, shared by the cards and by the saved picture
  const D = DECKS[k], fs = +Math.min(23, 292 / card.name.length).toFixed(1);
  if (!D.drawn) { const o = +Math.min(21, 262 / card.name.length).toFixed(1); return { text: card.name, fs: o, y: +(312 + o * .34).toFixed(1), w: 400, fill: '#1d1812' }; }
  const T = { fantasy: [313, 21, 270, '#3a2414', 400], romantic: [313.5, 19, 262, '#fffaf6', 700], masculine: [320, 34, 330, '#f3ead6', 700], celestial: [320.5, 18, 232, '#fbf4dc', 700] }[k];
  if (T) { const z = +Math.min(T[1], T[2] / card.name.length).toFixed(1); return { text: k === 'masculine' || k === 'celestial' ? card.name.toUpperCase() : card.name, fs: z, y: +(T[0] + z * .34).toFixed(1), w: T[4], fill: T[3] }; }
  return { text: card.name, fs, y: +(321 + fs * .34).toFixed(1), w: /Poiret|Playfair|Shoulders/.test(D.font) ? 700 : 400, fill: D.mood.night[5] };
}
function drawCard(card, deckId, bare) { return DECKS[deckId].drawn ? drawScene(card, deckId, bare) : drawClassic(card, bare); }
function drawBack(k) {
  const D = DECKS[k]; if (!D.drawn) return classicBack();
  const [env, em] = D.back, mood = env.split('.')[1], c = D.mood[mood], pal = MEDIUM[k]?.colors ? MEDIUM[k].colors(c, mood) : c, r = rng('back' + k);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 346" width="200" height="346" aria-hidden="true">${scenery(k, env, pal, r, mood, SHAPES.halo(100, 146, 56, pal) + things(k, `star 40 40 8,star 160 40 8,star 100 28 6,* 100 146 96 l`, pal, r, em))}${MEDIUM[k] ? [70, 100, 130].map((x, i) => `<path d="${starPath(x, titleSpec({ name: 'x' }, k).y - titleSpec({ name: 'x' }, k).fs * .34, i % 2 ? 9 : 6, 4)}" fill="${titleSpec({ name: 'x' }, k).fill}"/>`).join('') : ''}</svg>`;
}
function drawClassic(card, bare) { // the Oracle deck in the colors of the 1909 cards
  const d = DECKS.classic, p = d.pal[card.family || card.suit], t = titleSpec(card, 'classic');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 346" width="200" height="346" aria-hidden="true">${d.scene(p)}${d.disc_(d, p)}${icon(card.icon, 100, 146, 92, d.ink)}${d.frame()}<rect x="20" y="298" width="160" height="28" fill="${d.plate}"/>${bare ? '' : `<text x="100" y="${t.y}" font-family="'${d.font}',serif" text-anchor="middle" font-size="${t.fs}" fill="${t.fill}">${t.text}</text>`}</svg>`;
}
function classicBack() {
  const [bg, fg, em] = DECKS.classic.back;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 346" width="200" height="346" aria-hidden="true"><rect width="200" height="346" fill="${bg}"/>` +
    many(77, i => { const x = 16 + (i % 7) * 28, y = 19 + Math.floor(i / 7) * 30.8; return `<path d="M${x} ${y - 9}L${x + 9} ${y}L${x} ${y + 9}L${x - 9} ${y}Z" fill="none" stroke="${fg}" stroke-width="1" opacity=".45"/>`; }) +
    `<path d="${many(32, i => ray(100, 173, 60, i % 2 ? 76 : 88, i * 11.25))}" stroke="${fg}" stroke-width="3"/><circle cx="100" cy="173" r="64" fill="${bg}" stroke="${fg}" stroke-width="3"/>` + icon(em, 100, 173, 84, fg) +
    `<path d="M9 9H191V337H9Z" fill="none" stroke="${fg}" stroke-width="3"/></svg>`;
}
