// The Learn area
const SUITS = [
  { id: 'wands', name: 'Wands', also: 'also called staves, rods or batons', element: 'Fire', signs: 'Aries, Leo, Sagittarius', about: 'Energy, passion, creativity, ambition and action.', strong: 'Courage, enthusiasm and momentum.', weak: 'Impatience, temper or burning out.', ask: 'What do I want to do?', snark: 'The suit of people who say "let\'s just go" and forget their wallet.' },
  { id: 'cups', name: 'Cups', also: 'also called chalices', element: 'Water', signs: 'Cancer, Scorpio, Pisces', about: 'Feelings, love, friendship, intuition and imagination.', strong: 'Tenderness, connection and healing.', weak: 'Moodiness, fantasy or being overwhelmed.', ask: 'What do I feel?', snark: 'The suit of people who cry at adverts and are right to.' },
  { id: 'swords', name: 'Swords', also: 'also called blades', element: 'Air', signs: 'Gemini, Libra, Aquarius', about: 'Thoughts, words, truth, decisions and conflict.', strong: 'Clarity, honesty and good judgment.', weak: 'Worry, harshness or argument.', ask: 'What do I think, and what is true?', snark: 'The suit of overthinkers. Very sharp, rarely asleep.' },
  { id: 'pentacles', name: 'Pentacles', also: 'also called coins or disks', element: 'Earth', signs: 'Taurus, Virgo, Capricorn', about: 'Work, money, home, health and the physical world.', strong: 'Patience, skill and security.', weak: 'Stubbornness, greed or getting stuck.', ask: 'What do I have, and what am I building?', snark: 'The suit of people who own a label maker and a pension.' }
];
const NUMBERS = `
ace|Ace|A gift or beginning, the pure energy of the suit|Fresh out of the box
two|Two|Balance, partnership, a choice between two things|It takes two, unfortunately
three|Three|Growth, creativity, working with others|Three's a party
four|Four|Stability, rest, structure, sometimes boredom|Sit. Stay. Good.
five|Five|Conflict, loss, the shake-up in the middle|And here comes the plot
six|Six|Recovery, kindness, harmony returning|Everyone calm down, there's soup
seven|Seven|Assessment, patience, testing your resolve|Are you sure, though?
eight|Eight|Movement, skill, power put to work|Now we're cooking
nine|Nine|Nearly complete, the intensity before the end|So close it's annoying
ten|Ten|Completion, the full weight or joy of the suit|That's quite enough of that
`.trim().split('\n').map(l => { const [id, name, std, snark] = l.split('|'); return { id, name, std, snark }; });
const COURTS = `
page|Page|The learner. A message, a beginner's curiosity, a new interest.|An intern with big ideas
knight|Knight|The mover. Action, pursuit, the suit taken to its extreme.|All horse, no brakes
queen|Queen|The one who has mastered the suit inwardly, and nurtures it in others.|Has it handled, saw you try
king|King|The one who has mastered the suit outwardly, and leads with it.|Runs the place, will mention it
`.trim().split('\n').map(l => { const [id, name, std, snark] = l.split('|'); return { id, name, std, snark }; });
// name | emblem | meaning | cards where it appears in the classic 1909 art
const SYMBOLS = `
Infinity sign|infinity|Endless energy and balance. Mind and world flowing into each other.|the-magician,strength,two-of-pentacles
White rose|rose|Purity, innocence and freedom from lower motives.|the-fool,death
Red roses|flowers|Desire, passion and the warmth of being alive.|the-magician,two-of-wands
Sunflower|sunflower|Joy, vitality and turning toward the light.|the-sun,queen-of-wands
Pomegranate|berries-bowl|Fertility, abundance and hidden knowledge.|the-high-priestess,the-empress
Grapes and vines|curling-vines|Abundance that has ripened with time and care.|king-of-pentacles,nine-of-pentacles,ten-of-pentacles
Laurel wreath|laurel-crown|Victory and honor that has been earned.|the-world,six-of-wands,the-chariot
Sun|sun|Clarity, success and life force.|the-sun,the-fool,the-lovers,death
Moon|moon|Intuition, cycles and what is half-hidden.|the-moon,the-high-priestess,two-of-swords,eight-of-cups
Star|polar-star|Hope and guidance in the dark.|the-star,the-hermit,the-chariot
Water|wave-crest|Emotion and the unconscious. Calm or rough tells you which.|the-star,the-moon,king-of-cups,six-of-swords,two-of-swords
Mountains|mountains|Challenge, distance and lofty goals.|the-fool,the-emperor,eight-of-cups,the-hermit
Path|stone-path|The journey ahead, and the choice to take it.|the-moon,temperance
Bridge|stone-bridge|A way across from one state to another.|five-of-cups
Pillars|ionic-column|Opposites, and the gateway that stands between them.|the-high-priestess,justice,the-hierophant
Castle or town|castle|Security, community, the goal in the distance.|ten-of-wands,four-of-wands,the-chariot,ace-of-wands
Ships|sailboat|Ventures sent out, travel and changing fortunes.|three-of-wands,two-of-pentacles
Angel|angel-wings|Higher guidance, blessing or a call.|the-lovers,temperance,judgement
Hand from a cloud|hand|A gift or offer arriving out of nowhere.|ace-of-wands,ace-of-cups,ace-of-swords,ace-of-pentacles,four-of-cups
Blindfold|blindfold|Not seeing, or choosing not to see.|two-of-swords,eight-of-swords
Chains|breaking-chain|Bondage, often looser than it looks.|the-devil
Scales|scales|Fairness and weighing things up.|justice,six-of-pentacles
Crossed keys|key|Access to deeper knowledge.|the-hierophant
Lantern|lantern-flame|Inner wisdom that lights only the next few steps.|the-hermit
Crown|crown|Authority, achievement and the reach of the mind.|the-emperor,the-empress,ace-of-swords,the-tower
Stained glass|triple-gate|Sanctuary, help and grace close by.|five-of-pentacles,four-of-swords
Dog|labrador-head|Loyalty, instinct and good company.|the-fool,the-moon,ten-of-pentacles
Wolf|wolf-head|The untamed side of our nature.|the-moon
Lion|lion|Strength, courage and raw passion.|strength,queen-of-wands,king-of-wands,the-world
Cat|cat|Independence, and the queen's private, shadowy side.|queen-of-wands
Snake|snake|Temptation, wisdom and renewal.|the-lovers,wheel-of-fortune,seven-of-cups
Horse|horse-head|Momentum and drive. Its pace shows how fast events move.|death,the-sun,six-of-wands,knight-of-swords,knight-of-pentacles
Sphinx|egyptian-sphinx|Riddles, and opposites held in balance.|the-chariot,wheel-of-fortune
Salamander|salamander|Fire that doesn't burn out. The creature of the Wands.|page-of-wands,knight-of-wands,king-of-wands
Fish|flatfish|Ideas and feelings rising from the depths.|page-of-cups,king-of-cups
Butterfly|moth|Transformation, and the life of the mind.|queen-of-swords,king-of-swords
Rabbit|rabbit|Fertility and lively new growth.|queen-of-pentacles
Bird of prey|falcon-moon|Sharp thinking under good control.|nine-of-pentacles
`.trim().split('\n').map(l => { const [name, icon, text, cards] = l.split('|'); return { name, icon, text, cards: cards.split(',') }; });
const COLORS = `
Yellow|#f2d43c|#201a12|Consciousness, optimism, bright energy|the-sun,the-fool,the-magician
Red|#c0392b|#ffffff|Passion, action, will and power|the-emperor,justice,king-of-wands
Blue|#5aa9c4|#10222a|Calm, truth, intuition and spirit|the-high-priestess,the-star
White|#f7f4ec|#201a12|Purity, innocence, new beginnings|death,ace-of-cups
Black|#1c1a1c|#ffffff|The unknown, endings, protection|the-devil,the-tower,nine-of-swords
Green|#4d7a45|#ffffff|Growth, nature, health, prosperity|the-empress,page-of-pentacles
Grey|#a89f9c|#201a12|Neutrality, wisdom, uncertainty|the-hermit,justice,three-of-swords
Orange|#d9762f|#201a12|Vitality, courage and enthusiasm|the-emperor,wheel-of-fortune
`.trim().split('\n').map(l => { const [name, hex, on, text, cards] = l.split('|'); return { name, hex, on, text, cards: cards.split(',') }; });
const JOURNEY = [
  { name: 'Finding out who you are', from: 1, to: 7, text: 'The Fool sets out and meets teachers, parents, love and ambition. These cards deal with the outer world and your place in it.' },
  { name: 'Turning inward', from: 8, to: 14, text: 'Life asks harder questions. These cards deal with patience, truth, surrender and letting go.' },
  { name: 'Meeting something larger', from: 15, to: 21, text: 'Shadow, upheaval, hope and finally wholeness. These cards deal with forces bigger than one person.' }
];
