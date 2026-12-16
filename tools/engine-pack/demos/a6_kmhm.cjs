const { step, saveBoth } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
saveBoth([
step('ga_kmhm', 'सव्वा, साडे, पावणे: किमी व मीटर || Quarter, half, three quarters: km and m', 'सव्वा = + 1/4, साडे = + 1/2, पावणे = − 1/4 || and a quarter = + 1/4, and a half = + 1/2, quarter to = − 1/4', { title: 'मीटरमध्ये || In metres',
  q: 'सव्वा दोन किमी अधिक साडे तीन हेक्टोमीटर म्हणजे किती मीटर? || Two and a quarter km plus three and a half hectometres is how many metres?', opts: { A: '2600', B: '2250', C: '2350', D: '5750' },
  steps: [
    S('पायरी 1: किमी || Step 1: Kilometres', { board: ['सव्वा दोन = 2.25 किमी = 2250 मी || two and a quarter = 2.25 km = 2250 m'], again: '1 किमी = 1000 मी, म्हणून पाव किमी = 250 मी. || 1 km = 1000 m, so a quarter km = 250 m.' }),
    S('पायरी 2: हेक्टोमीटर || Step 2: Hectometres', { board: ['1 हेक्टोमीटर = 100 मी || 1 hectometre = 100 m', 'साडे तीन = 3.5 × 100 = 350 मी || three and a half = 3.5 × 100 = 350 m', '2250 + 350 = 2600'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 2600 मीटर. || So the right answer is A, 2600 metres.', trap: 'पावणे तीन म्हणजे 2.75, 3.25 नव्हे. || Quarter to three is 2.75, not 3.25.' }),
]);
