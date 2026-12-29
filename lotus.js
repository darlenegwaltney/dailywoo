// The Lotus grid: a theme in the middle, eight goals around it, and eight ideas around each goal (nine blocks of nine cells).
// A cell is named t (theme), g0 to g7 (goals) or i0 to i63 (ideas, eight for each goal in turn).
const LOTUS_HUES = ['#d9483b', '#e07b28', '#c99a12', '#5d9a45', '#249488', '#3a78c2', '#6d57b8', '#b8478f'];
const newLotus = () => ({ theme: '', goals: Array(8).fill(''), ideas: Array(64).fill(''), at: 4 });
const lotusCopy = L => ({ theme: L.theme, goals: [...L.goals], ideas: [...L.ideas] });
const petal = p => p < 4 ? p : p - 1; // place 0 to 8 in a block, skipping the center, as 0 to 7
const lotusKey = (b, c) => b === 4 ? c === 4 ? 't' : 'g' + petal(c) : c === 4 ? 'g' + petal(b) : 'i' + (petal(b) * 8 + petal(c));
const lotusGet = (L, k) => k === 't' ? L.theme : (k[0] === 'g' ? L.goals : L.ideas)[+k.slice(1)];
const lotusSet = (L, k, v) => { if (k === 't') L.theme = v; else (k[0] === 'g' ? L.goals : L.ideas)[+k.slice(1)] = v; };
const lotusHue = k => k === 't' ? '' : LOTUS_HUES[k[0] === 'g' ? +k.slice(1) : Math.floor(+k.slice(1) / 8)];
const lotusEmpty = L => ![L.theme, ...L.goals, ...L.ideas].some(v => v.trim());
const lotusCount = (L, g) => L.ideas.slice(g * 8, g * 8 + 8).filter(v => v.trim()).length;
const lotusName = (L, k) => k === 't' ? 'General theme' : k[0] === 'g' ? `Goal ${+k.slice(1) + 1}` : `Idea ${+k.slice(1) % 8 + 1} for ${L.goals[Math.floor(+k.slice(1) / 8)].trim() || 'goal ' + (Math.floor(+k.slice(1) / 8) + 1)}`;
const lotusLines = L => L.goals.map((g, i) => [g.trim(), L.ideas.slice(i * 8, i * 8 + 8).map(v => v.trim()).filter(Boolean)]).map(([g, ideas], i) => g || ideas.length ? `${g || `Goal ${i + 1}`}${ideas.length ? '\n' + ideas.map(v => '- ' + v).join('\n') : ''}` : '').filter(Boolean);

// One US Letter page at 300 dots an inch, on white so that it doesn't use much ink.
async function lotusPage(L, { color = true, font = 'serif' } = {}) {
  const W = 2550, H = 3300, M = 150, gap = 27, sans = "'Alegreya Sans',sans-serif", ink = '#1d1812', cv = document.createElement('canvas'), g = cv.getContext('2d');
  await Promise.all([`700 90px ${font}`, `400 40px ${sans}`, `700 40px ${sans}`].map(f => document.fonts.load(f).catch(() => {})));
  cv.width = W; cv.height = H; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
  const tint = (hex, t) => color ? '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * t + 255 * (1 - t)).toString(16).padStart(2, '0')).join('') : t > .3 ? '#e4e4e4' : '#fff';
  const wrap = (text, max) => { const out = []; let l = ''; for (let w of text.split(/\s+/)) { while (g.measureText(w).width > max) { let n = w.length; while (n > 1 && g.measureText(w.slice(0, n)).width > max) n--; if (l) { out.push(l); l = ''; } out.push(w.slice(0, n)); w = w.slice(n); } if (l && g.measureText(l + ' ' + w).width > max) { out.push(l); l = w; } else l = l ? l + ' ' + w : w; } return [...out, l]; };
  const fit = (text, x, y, w, h, wt, face, big, small) => { let z = big, lines; do { g.font = `${wt} ${z}px ${face}`; lines = wrap(text, w); } while ((lines.length * z * 1.14 > h || (z > small * 1.25 && text.split(/\s+/).some(v => g.measureText(v).width > w))) && --z > small); lines.forEach((l, i) => g.fillText(l, x, y + (i - (lines.length - 1) / 2) * z * 1.14)); };
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = ink; fit(L.theme.trim() || 'Lotus grid', W / 2, M + 75, W - 2 * M, 190, 700, font, 104, 50);
  const top = M + 200, cw = (W - 2 * M - 2 * gap) / 9, ch = (H - top - M - 2 * gap) / 9;
  for (let b = 0; b < 9; b++) for (let c = 0; c < 9; c++) {
    const k = lotusKey(b, c), bx = M + (b % 3) * (3 * cw + gap), by = top + Math.floor(b / 3) * (3 * ch + gap), x = bx + (c % 3) * cw, y = by + Math.floor(c / 3) * ch, main = k[0] !== 'i', text = lotusGet(L, k).trim();
    g.fillStyle = k === 't' ? color ? '#1d1812' : '#cfcfcf' : tint(lotusHue(k), main ? .38 : .09); g.fillRect(x, y, cw, ch); g.strokeStyle = '#8a8580'; g.lineWidth = 3; g.strokeRect(x, y, cw, ch);
    if (text) { g.fillStyle = k === 't' && color ? '#fff' : ink; fit(text, x + cw / 2, y + ch / 2, cw - 26, ch - 26, main ? 700 : 400, sans, main ? 46 : 42, 24); }
    else if (main) { g.fillStyle = k === 't' && color ? '#fff' : '#6a645e'; g.font = `400 30px ${sans}`; g.fillText(k === 't' ? 'Theme' : lotusName(L, k), x + cw / 2, y + 30); }
  }
  g.strokeStyle = ink; g.lineWidth = 8; for (let b = 0; b < 9; b++) g.strokeRect(M + (b % 3) * (3 * cw + gap), top + Math.floor(b / 3) * (3 * ch + gap), 3 * cw, 3 * ch);
  return cv;
}
function pagePDF(cv) { // a one-page PDF that holds the picture of the page
  const jpg = atob(cv.toDataURL('image/jpeg', .92).split(',')[1]), draw = 'q 612 0 0 792 0 0 cm /P Do Q', at = []; let s = '%PDF-1.4\n';
  ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</XObject<</P 4 0 R>>>>/Contents 5 0 R>>',
    `<</Type/XObject/Subtype/Image/Width ${cv.width}/Height ${cv.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n${jpg}\nendstream`, `<</Length ${draw.length}>>\nstream\n${draw}\nendstream`]
    .forEach((o, i) => { at.push(s.length); s += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const x = s.length; s += `xref\n0 6\n0000000000 65535 f \n${at.map(n => String(n).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
  return new Blob([Uint8Array.from(s, c => c.charCodeAt(0))], { type: 'application/pdf' });
}
