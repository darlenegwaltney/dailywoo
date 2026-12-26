// Spreads. at/wide are card positions in grid cells for a phone and for a wider screen; a third number turns the card on its side.
// Each position: label | what it stands for | sentence for the overall reading ({c} card, {g} its gist)
const P = s => s.trim().split('\n').map(l => { const [label, about, say] = l.split('|'); return { label, about, say }; });
const row = n => Array.from({ length: n }, (_, i) => [i, 0]);
const SPREADS = {
  tarot: [
    { id: 'one', name: 'One card', for: 'A quick answer or a card for the day', at: row(1), key: 0, pos: P(`
Your card|The heart of the matter today.|{c} is your card, and it speaks of {g}.`) },
    { id: 'time', name: 'Past, present, future', for: 'How things got here and where they are heading', at: row(3), key: 1, pos: P(`
Past|What led here and is still having an effect.|Behind you is {c}, which speaks of {g}.
Present|What is most alive right now.|In the present, {c} shows {g}.
Future|Where things are heading if nothing changes.|Ahead, {c} points toward {g}.`) },
    { id: 'advice', name: 'Situation, obstacle, advice', for: 'A problem you want to work through', at: row(3), key: 2, pos: P(`
Situation|What is really going on.|The situation itself is {c}: {g}.
Obstacle|What stands in the way or makes it harder.|What gets in the way is {c}, meaning {g}.
Advice|The attitude or action that would help.|The advice comes from {c}, and it concerns {g}.`) },
    { id: 'self', name: 'Mind, body, spirit', for: 'A check-in with yourself', at: row(3), key: 2, pos: P(`
Mind|Your thoughts and what occupies them.|In your mind, {c} describes {g}.
Body|Your energy, health and practical life.|In your body and daily life, {c} shows {g}.
Spirit|What your deeper self is reaching for.|In spirit, {c} speaks of {g}.`) },
    { id: 'love', name: 'Relationship', for: 'You and a partner, friend or relative', at: [[0, 0], [2, 0], [1, 0], [.5, 1], [1.5, 1]], wide: [[0, 0], [2, 0], [1, 0], [3, 0], [4, 0]], key: 3, pos: P(`
You|What you bring to this.|You bring {c}, which speaks of {g}.
Them|What the other person brings.|The other person brings {c}: {g}.
The bond|What exists between you.|Between you lies {c}, showing {g}.
Challenge|What needs care or honesty.|The part that needs care is {c}, or {g}.
Direction|Where the relationship is heading.|From here, {c} points toward {g}.`) },
    { id: 'choice', name: 'Two paths', for: 'A decision between two options', at: [[1, .5], [0, 1], [0, 0], [2, 1], [2, 0]], wide: [[2, 0], [1, 0], [0, 0], [3, 0], [4, 0]], key: 0, pos: P(`
The choice|What this decision is really about.|At the heart of the decision is {c}, or {g}.
Path A|What the first option offers.|The first path offers {c}: {g}.
A leads to|Where the first option is likely to lead.|It leads toward {c}, which speaks of {g}.
Path B|What the second option offers.|The second path offers {c}: {g}.
B leads to|Where the second option is likely to lead.|It leads toward {c}, which speaks of {g}.`) },
    { id: 'horseshoe', name: 'Horseshoe', for: 'A fuller look at one question', at: [[0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], wide: [[0, .5], [1, .25], [2, .08], [3, 0], [4, .08], [5, .25], [6, .5]], key: 5, pos: P(`
Past|What led here.|Behind this is {c}, which speaks of {g}.
Present|Where things stand.|At the moment, {c} shows {g}.
Hidden|An influence you may not see.|Working out of sight is {c}: {g}.
Obstacle|What is in the way.|The obstacle is {c}, meaning {g}.
Others|People and circumstances around you.|Around you, {c} describes {g}.
Advice|What would help.|The advice comes from {c}, and it concerns {g}.
Outcome|The likely result on this course.|On this course, {c} points toward {g}.`) },
    { id: 'celtic', name: 'Celtic Cross', for: 'The classic ten-card deep reading', at: [[1, 1.5], [1, 1.5, 1], [1, 2.8], [0, 1.5], [1, .3], [2, 1.5], [3, 3], [3, 2], [3, 1], [3, 0]], cols: 4, rows: 4, key: 9, pos: P(`
Present|The heart of the matter.|At the center is {c}, which speaks of {g}.
Challenge|What crosses you, for good or ill. This card is read the same way however it falls.|Crossing it is {c}, bringing {g}.
Roots|The foundation beneath the situation.|Underneath it all lies {c}, or {g}.
Past|What is now passing away.|Fading behind you is {c}: {g}.
Aims|What you hope for, or the best that can come of this.|Above you, as the thing you aim for, {c} shows {g}.
Near future|What is coming next.|Coming soon, {c} points toward {g}.
You|How you see yourself in this.|You yourself appear as {c}, which speaks of {g}.
Around you|The influence of other people and your surroundings.|Around you, {c} describes {g}.
Hopes and fears|What you want and dread, often the same thing.|Your hopes and fears gather in {c}: {g}.
Outcome|Where this is likely to lead.|If things carry on as they are, {c} points toward {g}.`) },
    { id: 'year', name: 'Year ahead', for: 'One card for each of the next twelve months', at: Array.from({ length: 12 }, (_, i) => [i % 3, Math.floor(i / 3)]), wide: Array.from({ length: 12 }, (_, i) => [i % 6, Math.floor(i / 6)]), months: true, key: 0,
      pos: Array.from({ length: 12 }, () => ({ label: '', about: 'The theme of this month.', say: '{m} brings {c}, which speaks of {g}.' })) },
    { id: 'open', name: 'Open pull', for: 'Any number of cards from 1 to 10, with no set positions', open: true, key: 0 }
  ],
  oracle: [
    { id: 'o-one', name: 'One message', for: 'What you need to hear today', at: row(1), key: 0, pos: P(`
Your message|What you need to hear today.|{c} has your message today: {g}`) },
    { id: 'o-three', name: 'Release, keep, welcome', for: 'Clearing out and making room', at: row(3), key: 2, pos: P(`
Release|What it is time to let go of or do less of.|To help you release what you no longer need, {c} says: {g}
Keep|What is working and deserves protecting.|About what to keep, {c} says: {g}
Welcome|What to let in.|And as for what to welcome, {c} says: {g}`) },
    { id: 'o-hhh', name: 'Head, heart, hands', for: 'What to think, feel and do', at: row(3), key: 2, pos: P(`
Head|Advice for your thinking.|For your head, {c} says: {g}
Heart|Advice for your feelings.|For your heart, {c} says: {g}
Hands|Something to go and do.|For your hands, {c} says: {g}`) },
    { id: 'o-five', name: 'The open road', for: 'Guidance for a longer stretch', at: [[0, 0], [1, 0], [2, 0], [.5, 1], [1.5, 1]], wide: row(5), key: 3, pos: P(`
Where you are|Your starting point.|Where you are now, {c} says: {g}
What helps|A support you can lean on.|As a help along the way, {c} says: {g}
What hinders|Something that slows you.|About what slows you down, {c} says: {g}
What to trust|What to rely on when you are unsure.|When you're unsure, {c} says: {g}
Where it leads|What opens up from here.|And where it leads, {c} says: {g}`) },
    { id: 'o-open', name: 'Open pull', for: 'Any number of cards from 1 to 10, with no set positions', open: true, key: 0 }
  ]
};
const ORD = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function spreadFor(r) { // fills in the spreads whose size or labels depend on the reading
  const s = SPREADS[r.kind].find(x => x.id === r.spread) || SPREADS[r.kind][0];
  if (s.months) return { ...s, pos: s.pos.map((p, i) => ({ ...p, label: MONTHS[(r.month + i) % 12] })) };
  if (!s.open) return s;
  const n = r.n, grid = c => Array.from({ length: n }, (_, i) => { const y = Math.floor(i / c), last = y === Math.floor((n - 1) / c), left = last ? (c - (n - y * c)) / 2 : 0; return [i % c + left, y]; });
  return { ...s, at: grid(Math.min(n, n === 4 ? 2 : 3)), wide: grid(Math.min(n, 5)), pos: Array.from({ length: n }, (_, i) => ({ label: ORD[i], about: 'An open pull has no set positions. Read the cards in order, like a story.', say: r.kind === 'oracle' ? '{c} says: {g}' : (i ? (i === n - 1 ? 'Last comes {c}, with {g}.' : 'Then {c} brings {g}.') : 'It opens with {c}, which speaks of {g}.') })) };
}

const SUITSAY = {
  wands: ['about energy and ambition', 'Wands lead, so passion, drive and taking action are at the center of this.', 'Lots of Wands. Everybody is fired up and nobody has read the instructions.'],
  cups: ['about feelings and relationships', 'Cups lead, so this is mostly a matter of the heart: love, friendship, and how things feel.', 'Lots of Cups. Feelings, feelings, and for dessert, feelings.'],
  swords: ['about thoughts and hard truths', 'Swords lead, so look at the thinking, the talking and the decisions. Worry may be louder than fact.', 'Lots of Swords. You are overthinking this, and you overthought reading that.'],
  pentacles: ['about work, money and home', 'Pentacles lead, so the practical side matters most: work, money, home and health.', 'Lots of Pentacles. Turns out the spiritual answer is "do your admin."'],
  major: ['about a turning point', 'Many of these are major arcana, so this concerns a larger chapter of life more than everyday detail.', 'So many major arcana. This is less "Tuesday" and more "season finale."']
};
const RANKSAY = { ace: 'beginnings', two: 'balance and choice', three: 'growth and other people', four: 'stability', five: 'friction and change', six: 'recovery and kindness', seven: 'reflection and resolve', eight: 'movement and effort', nine: 'something nearly complete', ten: 'an ending or fulfillment', page: 'news and learning', knight: 'movement', queen: 'care and inner mastery', king: 'authority' };
const first = t => (t.match(/^.*?[.?!](?=\s|$)/) || [t])[0];

// Builds the overall reading. Lines hold {i} markers where a card's name goes.
function compose(r, voice) {
  const s = spreadFor(r), snark = voice === 'snarky', cards = r.cards.map(c => ({ card: (r.kind === 'oracle' ? ORACLE : CARDS).find(x => x.id === c.id), rev: c.rev })), n = cards.length, lines = [], notes = [];
  const count = f => cards.reduce((m, c) => { const k = f(c); if (k) m[k] = (m[k] || 0) + 1; return m; }, {}), top = m => Object.entries(m).sort((a, b) => b[1] - a[1]);
  let head;
  if (r.kind === 'oracle') {
    const fam = top(count(c => c.card.family)), lead = n > 1 && fam[0][1] > 1 && (!fam[1] || fam[0][1] > fam[1][1]) ? FAMILIES[fam[0][0]] : null;
    head = n === 1 ? cards[0].card.line : lead ? (snark ? `The deck says: ${lead.name.toLowerCase()}. Loudly.` : `A message of ${lead.name.toLowerCase()}`) : snark ? 'A bit of everything, like a good buffet' : 'A message with several sides';
    if (lead) notes.push(snark ? lead.snark : lead.std);
    else if (n > 1) notes.push(snark ? 'No one theme is winning here. The deck is multitasking, and so are you.' : 'No single theme leads, so read these as separate notes that belong to the same day.');
  } else {
    const tone = cards.reduce((t, c) => t + c.card[c.rev ? 'rev' : 'up'].tone, 0) / n, suits = top(count(c => c.card.suit)), majors = cards.filter(c => c.card.suit === 'major').length, revs = cards.filter(c => c.rev).length;
    const lead = majors >= n / 2 ? 'major' : suits[0][1] > 1 && (!suits[1] || suits[0][1] > suits[1][1]) ? suits[0][0] : null;
    const mood = tone > .3 ? 0 : tone < -.3 ? 2 : 1, word = n === 1 ? 'card' : 'reading';
    head = n === 1 ? (snark ? ['Good news, for once', 'Well, it could go either way', 'Okay, deep breath'][mood] : ['An encouraging card', 'A thoughtful card', 'A challenging card'][mood])
      : snark ? ['Look at you, the cards are being nice', 'Mixed reviews from the universe', 'The cards have notes'][mood] : `${['A hopeful', 'A mixed', 'A challenging'][mood]} ${word}${lead ? ' ' + SUITSAY[lead][0] : ' with several threads'}`;
    if (n > 1) {
      if (lead) notes.push(SUITSAY[lead][snark ? 2 : 1]);
      if (n >= 3) {
        const twins = top(count(c => c.card.rank)).filter(x => x[1] > 1);
        if (twins.length) { const [k, q] = twins[0], w = { two: 'twos', three: 'threes', six: 'sixes' }[k] || k + 's'; notes.push(snark ? `Also, ${q} ${w}. The deck repeats itself when you're not listening.` : `The ${w} repeat (${q} of them), which underlines ${RANKSAY[k]}.`); }
        if (!majors && n >= 5) notes.push(snark ? 'Not one major arcana, so fate has left you in charge. Good luck with that.' : 'There are no major arcana, so this is everyday territory and largely in your hands.');
        if (revs > n * .6) notes.push(snark ? `${revs} out of ${n} are upside down. The energy is there, it's just facing the wall.` : `Most of the cards are reversed, which suggests energy that is blocked, delayed or turned inward.`);
        const a = cards[0].card[cards[0].rev ? 'rev' : 'up'].tone, z = cards[n - 1].card[cards[n - 1].rev ? 'rev' : 'up'].tone;
        if (['time', 'horseshoe', 'celtic', 'year', 'open'].includes(s.id) && a !== z && a * z <= 0) notes.push(z > a ? (snark ? 'It starts rough and gets better, like most mornings.' : 'It begins on heavier ground and ends somewhere lighter.') : (snark ? 'It starts sunny and ends with homework. Rude, but useful.' : 'It begins easily and asks more of you by the end.'));
      }
    }
  }
  cards.forEach(({ card, rev }, i) => {
    const p = s.pos[i], v = r.kind === 'oracle' ? null : card[rev ? 'rev' : 'up'];
    if (snark) lines.push(`${n === 1 ? '' : p.label + ': '}{${i}}${rev ? ', reversed' : ''}. ${first(r.kind === 'oracle' ? card.snark : SNARK[card.id][rev ? 'rev' : 'up'])}`);
    else lines.push(p.say.replace('{m}', p.label).replace('{c}', `{${i}}${rev ? ' reversed' : ''}`).replace('{g}', v ? v.gist : `“${card.line}”`));
  });
  const k = Math.min(s.key, n - 1), kc = cards[k].card;
  const close = r.kind === 'oracle' ? { label: snark ? 'Your homework' : 'Try this', text: kc.practice, i: k } : { label: snark ? 'Go on, answer it' : 'A question to sit with', text: kc.ask, i: k };
  return { head, notes, lines, close };
}
