// Daily horoscope. The sky is really calculated (sun and moon positions and moon phase for the chosen date).
// The words are chosen from the lists below: the moon's house for each sign, the phase, and a daily rotation in which no two signs share a line.
const pair = l => { const [std, snark] = l.split('|'); return { std, snark }; };
const SIGNS = `
aries|Aries|Mar 21 to Apr 19|Fire|Mars|You do best when there's a clear first move to make.|You've already started reading this out of order, haven't you?
taurus|Taurus|Apr 20 to May 20|Earth|Venus|You do best when nobody rushes you and the basics are in place.|You'll get to this right after a snack and a comfortable silence.
gemini|Gemini|May 21 to Jun 20|Air|Mercury|You do best when there's something new to learn and someone to tell.|Both of you should read this. Yes, both.
cancer|Cancer|Jun 21 to Jul 22|Water|The Moon|You do best when home feels safe and people mean what they say.|You remember what they said in 2014, and so do we.
leo|Leo|Jul 23 to Aug 22|Fire|The Sun|You do best when your warmth is noticed and returned.|Relax, this one is about you. They're all about you.
virgo|Virgo|Aug 23 to Sep 22|Earth|Mercury|You do best when you can improve something, one detail at a time.|Yes, we checked the spelling. Go ahead, check it again.
libra|Libra|Sep 23 to Oct 22|Air|Venus|You do best when things are fair and the company is good.|You can like this horoscope or not. No rush. Take your time. Truly.
scorpio|Scorpio|Oct 23 to Nov 21|Water|Mars and Pluto|You do best when you can go deep and trust who's with you.|You were going to read this secretly and deny it later. Noted.
sagittarius|Sagittarius|Nov 22 to Dec 21|Fire|Jupiter|You do best with a wide horizon and an honest conversation.|You'll skim this, book a flight, and tell everyone what it said.
capricorn|Capricorn|Dec 22 to Jan 19|Earth|Saturn|You do best with a worthwhile goal and a plan to reach it.|We've kept this short, since you've got it scheduled for four minutes.
aquarius|Aquarius|Jan 20 to Feb 18|Air|Saturn and Uranus|You do best when you're free to think differently.|You don't believe in horoscopes, which is exactly what your sign would say.
pisces|Pisces|Feb 19 to Mar 20|Water|Jupiter and Neptune|You do best when there's room to dream and time to recover.|You drifted off halfway through the word "Pisces." Welcome back.
`.trim().split('\n').map(l => { const [id, name, dates, element, ruler, std, snark] = l.split('|'); return { id, name, dates, element, ruler, std, snark }; });

// index 0 = the moon is in your own sign, 1 = the next sign along, and so on
const HOUSES = `
The moon is in your own sign, so feelings sit close to the surface and people notice you more. Lead with how you really are. It's a good day to start something that has your name on it.|The moon is in your sign, so it's the You Show, starring you, with feelings by you. Everyone can tell what mood you're in from across the street. Use the spotlight, and wear something with pockets.
The moon turns you toward money, possessions and self-worth. Look over a practical matter you've been avoiding, and spend on what lasts. Your time is worth something too.|The moon is poking at your wallet, so step away from the shopping cart. You don't need a new personality in the form of a lamp. Check your balance, bravely, with one eye open.
The moon favors talk, errands, siblings and neighbors. Messages move quickly and short trips go well. Ask the question you've been turning over.|The moon has you chatty, so half the town will know your business by lunch. Answer your messages. All of them. Even that one.
The moon draws you home. Family, memories and your own four walls want attention. An evening in, or a call to someone who knew you when, will steady you.|The moon says cancel everything and go home to your blanket. Someone in the family will ring with "a quick question." It isn't quick. Put the kettle on.
The moon lights up play, romance and creativity. Say yes to something with no purpose except pleasure. What you make today doesn't have to be good to be worth making.|The moon wants you to have fun, and you may do so without a permission slip. Flirt, paint, sing in the car. Quality is not being assessed.
The moon settles on routine, work and health. Small repairs go a long way. Clear one corner, book one appointment, and treat your body like something you intend to keep.|The moon would like a word about your habits, and it has brought a clipboard. Drink water. Open the envelope. Eat something that grew in the ground.
The moon highlights partnership. One-to-one conversations go deeper than group ones, and compromise comes more easily. Ask what the other person needs before you guess.|The moon has moved into your relationships, and it didn't knock. Someone would like to be asked how they are. And then listened to, all the way to the end.
The moon goes deep today, into trust, shared money and private feelings. It may be more intense than usual. Honesty clears the air, so say the quiet thing gently.|The moon is in your deep end, so small talk is cancelled. You'll want to know everyone's secrets by dinner. Try not to reply to "how are you" with a paragraph.
The moon widens the view. Learning, travel and big questions appeal, and a change of scene will help your thinking. Follow the thing you're curious about.|The moon has you pricing flights and doubting your whole education. Go somewhere, even if it's a different supermarket. Have one opinion fewer than usual.
The moon shines on work and reputation. People are paying attention, so finish what you promised and let your effort be seen. A longer-term goal deserves an hour.|The moon has put you on stage at work, so do check your teeth. Someone important is watching. Look busy, or, wild idea, be busy.
The moon favors friends, groups and hopes for the future. Someone in your wider circle has a useful idea. Share a plan out loud and see who offers to help.|The moon wants you to socialize, and "liked their post" doesn't count. Go and see a human. One of them knows a guy.
The moon is in your quiet zone. Your energy may be low and your instincts high. Rest, finish up loose ends and keep something for yourself before the cycle begins again.|The moon has switched you to airplane mode, so stop trying to have a big day. Nap. Stare out of a window like you're in a music video. You're back in business shortly.
`.trim().split('\n').map(pair);

const PHASES = `
New moon|A new cycle begins. Set one intention and keep it simple.|The moon is off duty and it's dark out there. Pick one goal. One. Not a vision board.
Waxing crescent|Something new is taking shape. Give it a small, regular push.|There's a sliver of moon and a sliver of motivation. Work with it.
First quarter|You meet the first bit of resistance. Decide, adjust and carry on.|This is the bit where most people quit and buy different equipment. Don't.
Waxing gibbous|You're nearly there. Refine what you have and resist starting over.|So close. Put the finishing touches on it, and step away from the "start over" button.
Full moon|Things come to light and feelings run high. Notice what has come to fruition.|Everybody's a bit much today, and that includes you. Blame the moon and be home by ten.
Waning gibbous|Share what you've learned, and thank whoever helped.|The drama has peaked. Now you get to tell the story at dinner, with voices.
Last quarter|Let go of what isn't working. Clearing space is progress.|Time to throw things out. Start with the drawer. You know the one.
Waning crescent|Wind down. Rest now makes the next beginning stronger.|The moon is running on two percent, and so are you. Low-power mode is a valid lifestyle.
`.trim().split('\n').map(l => { const [name, std, snark] = l.split('|'); return { name, std, snark }; });

const LOVE = `
Say the appreciative thing out loud instead of assuming they know it.|Compliment them out loud. They can't hear you thinking it.
A little patience will do more than a clever point.|You can win this one or you can have a nice evening.
If you're single, be where the conversation is easy and the lighting is unflattering. It's more honest there.|Single? Nobody has ever fallen in love with your "maybe sometime." Name a day.
Ask a question you don't already know the answer to.|Ask them about their day, and don't make it a prologue to yours.
Old feelings may drift through. You can notice them without acting on them.|Your ex isn't a sign from the universe. They're just someone with your number.
Shared silence counts as closeness too.|You're allowed to sit next to someone without narrating it.
Make a plan together that has a date attached.|"We should do that" has been said nine times. Buy the tickets.
Your tone will be remembered longer than your words.|It isn't what you said, it's the eyebrow you said it with.
Let someone do something for you today.|Accept the favor. Do not immediately bake them a cake in retaliation.
Be clear about what you want. Hints are easy to miss.|Your hint was so subtle that it's now a cold case.
A small apology will clear a surprising amount of air.|Say sorry without the word "but." It'll feel like a sneeze that won't come. Do it anyway.
Affection shows up in practical ways now. Notice who does the small things.|Somebody filled your car or refilled the ice. That's poetry, that is.
Give new connections time to show you who they are.|You've known them four days. Stop naming the dog.
Laughter is the shortest way back to each other.|Send the stupid video. It's the glue holding this whole thing together.
`.trim().split('\n').map(pair);
const WORK = `
Do the hardest task first, while your attention is fresh.|Eat the frog first. Otherwise it just sits there, looking at you.
A question asked early will save a day later on.|Ask now. Nodding confidently got you into this.
Finish something before you begin anything else.|You have fourteen beginnings and no middles. Finish one.
Someone has noticed your effort, even if they haven't said so.|Someone noticed your good work and forgot to say. Consider this your certificate.
Leave some room in the schedule. The unexpected is likely.|If your plan needs everything to go perfectly, it's a wish.
Write it down. Your memory is busy with other things.|You won't remember it later. You never have. Get a pen.
A polite "not this week" will protect your best work.|Try "I can't take that on." Then stop typing. No, stop.
Double-check numbers, names and dates.|It's "Hi Karen," and her name is Carol. Check.
Collaboration will improve this one. Share your draft sooner than feels comfortable.|Show someone the messy version. Perfectionism is just procrastination in a blazer.
Look for the simpler method. There is one.|You've built a machine to butter toast. Use the knife.
A money decision will look clearer after a night's sleep.|If it's a great deal, it can survive until breakfast.
Tidy your tools and the work will go faster.|There are forty tabs open and one of them is playing music.
Give credit generously. It comes back.|Say "that was her idea" when it was her idea. Watch everyone fall off their chairs.
Steady progress is enough. You don't need a breakthrough.|No breakthroughs today, just a sensible little trudge. That counts.
`.trim().split('\n').map(pair);
const SELF = `
Step outside for ten minutes without a purpose.|Go outside. It's the big room with the very good ceiling.
Drink some water and stretch your shoulders. You've been holding them up.|Your shoulders are earrings again. Lower them.
Choose sleep over one more episode.|The episode will be there tomorrow. The question is whether you will.
Eat something fresh and eat it sitting down.|Standing at the fridge isn't a meal, it's a crime scene.
Do one thing slowly on purpose.|Do one thing at half speed. Nobody's timing your shower.
Put your phone away for an hour.|Put the phone in a drawer. It'll be fine. You'll twitch a bit.
Be as kind to yourself as you'd be to a friend.|You wouldn't speak to a dog in the tone you use on yourself. Apologize. Offer yourself a treat.
Move your body in whatever way feels good.|Dance in the kitchen. You're awful at it, and that's what makes it exercise and comedy.
Your worry is asking for a plan or a rest. Work out which.|You can worry about it or do it. Doing both is overtime.
Make space for a hobby with no goal.|Have a hobby you're bad at. Do not monetize it.
Let good enough be good enough.|It's fine. It was fine an hour ago. Put it down.
Look back at how far you've come this year.|Remember what you were crying about last January? Exactly. Neither do you.
Say no to one small thing that drains you.|You're allowed to skip it. No one has ever truly enjoyed a webinar.
Notice something beautiful on an ordinary route.|Look up on your walk. There's a whole sky, and it's free, and it has no login.
`.trim().split('\n').map(pair);

const dayNumber = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
function sky(date) { // positions at local noon, good to about half a degree
  const noon = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12), T = (noon / 864e5 + 2440587.5 - 2451545) / 36525;
  const r = Math.PI / 180, sin = x => Math.sin(x * r), mod = (x, m) => ((x % m) + m) % m;
  const D = 297.8501921 + 445267.1114034 * T, M = 357.5291092 + 35999.0502909 * T, m = 134.9633964 + 477198.8675055 * T, F = 93.272095 + 483202.0175233 * T;
  const moon = mod(218.3164477 + 481267.88123421 * T + 6.288774 * sin(m) + 1.274027 * sin(2 * D - m) + .658314 * sin(2 * D) + .213618 * sin(2 * m) - .185116 * sin(M)
    - .114332 * sin(2 * F) + .058793 * sin(2 * D - 2 * m) + .057066 * sin(2 * D - M - m) + .053322 * sin(2 * D + m) + .045758 * sin(2 * D - M)
    - .040923 * sin(M - m) - .03472 * sin(D) - .030383 * sin(M + m), 360);
  const sun = mod(280.46646 + 36000.76983 * T + 1.914602 * sin(M) + .019993 * sin(2 * M), 360);
  const angle = mod(moon - sun, 360), near = (a, b) => Math.abs(mod(a - b + 180, 360) - 180) < 6.5;
  const phase = near(angle, 0) ? 0 : near(angle, 90) ? 2 : near(angle, 180) ? 4 : near(angle, 270) ? 6 : angle < 90 ? 1 : angle < 180 ? 3 : angle < 270 ? 5 : 7;
  return { sun, moon, angle, phase, lit: Math.round((1 - Math.cos(angle * r)) * 50), moonSign: Math.floor(moon / 30), sunSign: Math.floor(sun / 30) };
}
function horoscope(signIndex, date) {
  const s = sky(date), n = dayNumber(date), at = (list, step, off) => list[(((n * step + signIndex + off) % 14) + 14) % 14];
  // a seeded pick, so everyone with this sign sees the same card on the same day
  let h = (n * 12 + signIndex) >>> 0; h = Math.imul(h ^ h >>> 15, 0x2c1b3c6d); h = Math.imul(h ^ h >>> 12, 0x297a2d39); h = (h ^ h >>> 15) >>> 0;
  return { sky: s, house: HOUSES[(s.moonSign - signIndex + 12) % 12], phase: PHASES[s.phase], love: at(LOVE, 3, 0), work: at(WORK, 5, 4), self: at(SELF, 9, 9), card: CARDS[h % 78] };
}
