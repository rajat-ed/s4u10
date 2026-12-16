/* ==================== UNIT 3 START: Life Cycle of the Honey Bee (C3.1–C3.2, 4 hours) ==================== */
UNITS[2] = {
  n: 3, title: 'Life Cycle of the Honey Bee',
  lessons: [
    { id: 'u3-l1', num: '3.1', title: 'Four stages: egg, larva, pupa, adult', curriculum: ['C3.1'],
      keys: ['Honey bees show **complete metamorphosis**: egg → larva → pupa → adult.', 'A worker takes 21 days from egg to adult, a queen 16 days and a drone 24 days.'],
      blocks: [
        { think: 'A grasshopper hatches looking like a small adult. A bee hatches as a white grub with no legs. Which one has a pupa stage? Choose, then read on.' },
        { p: 'Insects grow up in one of two ways. In **incomplete metamorphosis** (grasshopper, cockroach) the young nymph looks like a small adult. In [[complete metamorphosis]] (honey bee, butterfly, mosquito) the young [[larva]] looks completely different and changes inside a [[pupa]] before becoming an adult.' },
        { fig: 'metamorph', h: 300, cap: 'Incomplete metamorphosis in a grasshopper (egg, nymph, adult) and complete metamorphosis in a butterfly (egg, larva, pupa, adult). The honey bee follows the butterfly’s pattern.' },
        { ix: 'u3cycle' },
        { h3: 'What happens at each stage' },
        { list: ['**Egg**: the queen lays one tiny white egg, standing upright, at the bottom of each wax cell. It hatches in about 3 days.', '**Larva**: a legless white grub. For the first 3 days every larva is fed royal jelly; after that worker and drone larvae get bee bread (pollen and honey), while queen larvae keep getting royal jelly.', '**Pupa**: worker bees cap the cell with wax. Inside, the larva spins a cocoon and its body is rebuilt into legs, wings and eyes.', '**Adult**: the new bee chews through the wax cap and joins the colony.'] },
        { table: { caption: 'Days in each stage (western honey bee)', head: ['Caste', 'Egg', 'Larva', 'Pupa', 'Egg to adult'], rows: [['Queen', '3', '5½', '7½', '16 days'], ['Worker', '3', '6', '12', '21 days'], ['Drone', '3', '6½', '14½', '24 days']] } }
      ] },
    { id: 'u3-l2', num: '3.2', title: 'Queen, workers and drones', curriculum: ['C3.1'],
      keys: ['One **queen** lays all the eggs; **workers** are sterile females that do every other job; **drones** are males that mate with queens.', 'What a larva is fed decides whether a female egg becomes a queen or a worker.'],
      blocks: [
        { think: 'A queen and a worker hatch from the same kind of fertilised egg. What could make one become a queen? Choose, then read on.' },
        { p: 'A honey bee colony is a family of up to 50,000 bees living together. Each [[caste]] has its own body and job.' },
        { ix: 'u3caste' },
        { p: 'A worker’s job changes with her age, so the youngest bees work inside the hive and the oldest fly out to collect food.' },
        { ix: 'u3jobs' },
        { h3: 'Honey bees of Nepal' },
        { list: ['*Apis cerana* (Asian hive bee): the traditional bee kept in log and wall hives in the hills.', '*Apis mellifera* (European bee): introduced for modern box hives; gives more honey.', '*Apis dorsata* (giant rock bee): builds single huge combs on trees and cliffs in the lowlands.', '*Apis laboriosa* (Himalayan cliff bee): the largest honey bee, nesting on cliffs up to about 3,500 m; Gurung honey hunters in Lamjung and Kaski collect its honey.', '*Apis florea* (dwarf bee): small single combs on bushes in the Terai.'] }
      ] },
    { id: 'u3-l3', num: '3.3', title: 'Why honey bees matter', curriculum: ['C3.2'],
      keys: ['Bees give honey, wax, royal jelly and propolis.', 'Their biggest value is **pollination**, which raises the yield of mustard, buckwheat, fruits and vegetables.'],
      blocks: [
        { think: 'A mustard field in Chitwan has beehives placed beside it. Why would a farmer want bees there? Choose, then read on.' },
        { p: 'As a bee collects nectar, pollen sticks to its hairy body and is carried to the next flower. This [[pollination]] lets the flower make seeds and fruit. According to the FAO, about 75% of the world’s leading food crops benefit at least partly from animal pollination, and bees are the most important pollinators.' },
        { fig: 'bee_flower', h: 260, cap: 'A honey bee dusted with pollen. The branched hairs on its body hold pollen, which it carries from flower to flower.' },
        { table: { caption: 'Products of the honey bee', head: ['Product', 'Made from', 'Uses'], rows: [['Honey', 'Nectar, concentrated and changed by enzymes', 'Food; natural sweetener; mild antibacterial on small wounds'], ['Beeswax', 'Wax glands on the worker’s abdomen', 'Candles, polish, cosmetics, comb foundation'], ['Royal jelly', 'Glands in young workers’ heads', 'Food for queen larvae; sold as a supplement'], ['Propolis', 'Tree resin collected by bees', 'Seals gaps in the hive; used in some medicines'], ['Bee venom', 'Sting gland of workers', 'Studied in medicine']] } },
        { ix: 'u3uses' },
        { h3: 'Beekeeping as a living' },
        { p: 'Beekeeping (apiculture) needs little land and fits alongside farming, so it gives extra income in hill and Terai villages. Modern movable-frame box hives let a beekeeper inspect combs and take honey without destroying the brood. Bees are harmed by pesticides sprayed on flowering crops, so spraying in the evening, when bees are not foraging, helps protect them.' }
      ] }
  ],
  glossary: [
    { term: 'Complete metamorphosis', def: 'Development through four different stages: egg, larva, pupa and adult.' },
    { term: 'Larva', def: 'The worm-like feeding stage that hatches from an insect egg.' },
    { term: 'Pupa', def: 'The resting stage in a sealed cell or cocoon in which the larva changes into the adult.' },
    { term: 'Caste', def: 'A group of bees in a colony with the same form and job: queen, worker or drone.' },
    { term: 'Queen', def: 'The one fertile female in a colony; she lays all the eggs.' },
    { term: 'Worker', def: 'A sterile female bee that cleans, nurses, builds, guards and forages.' },
    { term: 'Drone', def: 'A male bee, hatched from an unfertilised egg, whose job is to mate with a queen.' },
    { term: 'Royal jelly', def: 'A rich food made by young workers and fed to all young larvae and, throughout, to queen larvae.' },
    { term: 'Pollination', def: 'The transfer of pollen from the anther to the stigma of a flower.' },
    { term: 'Apiculture', def: 'The keeping of honey bees for honey, wax and pollination.' }
  ],
  mistakes: [
    { l: 'u3-l1', codes: ['C3.1'], title: 'Mixing up larva and pupa', text: 'The larva feeds and grows; the pupa does not feed and is sealed in a capped cell while its body changes.' },
    { l: 'u3-l2', codes: ['C3.1'], title: 'Thinking workers are male', text: 'Workers are sterile females. The only males are drones.' },
    { l: 'u3-l2', codes: ['C3.1'], title: 'Thinking queens hatch from special eggs', text: 'Queen and worker eggs are the same fertilised eggs. Feeding royal jelly throughout the larval stage makes a queen.' },
    { l: 'u3-l3', codes: ['C3.2'], title: 'Valuing bees only for honey', text: 'Pollination is worth far more than honey: many crops give poor yields without it.' }
  ],
  worked: [
    { title: 'When will the new worker emerge?', q: 'A queen lays a worker egg on 1 Baisakh. On which day does the adult worker come out?', steps: ['Egg 3 days → larva hatches on 4 Baisakh.', 'Larva 6 days → cell capped about 10 Baisakh.', 'Pupa 12 days → adult emerges on about **22 Baisakh** (21 days after laying).'] },
    { title: 'Why does a colony raise a new queen?', q: 'The queen of a colony dies. Explain how the workers get a new one.', steps: ['Workers choose a few young female larvae (less than 3 days old).', 'They enlarge those cells into queen cells and keep feeding the larvae royal jelly.', 'After 16 days from laying, the first new queen emerges and usually destroys the other queen cells.', 'She flies out to mate with drones and returns to lay eggs.'] }
  ],
  practice: [
    { id: 'u3-q1', type: 'mcq', codes: ['C3.1'], ca: true, q: 'What is the correct order of the honey bee life cycle?', options: ['Egg → pupa → larva → adult', 'Egg → larva → pupa → adult', 'Egg → nymph → adult', 'Larva → egg → pupa → adult'], answer: 1, fbOk: 'Correct. This is complete metamorphosis.', fbNo: 'Not quite. The larva hatches from the egg, then becomes a pupa. Egg → nymph → adult is incomplete metamorphosis.' },
    { id: 'u3-q2', type: 'mcq', codes: ['C3.1'], q: 'Which bee develops from an unfertilised egg?', options: ['Queen', 'Worker', 'Drone', 'All three'], answer: 2, fbOk: 'Correct. Drones hatch from unfertilised eggs.', fbNo: 'Not quite. Queens and workers come from fertilised eggs; drones from unfertilised ones.' },
    { id: 'u3-q3', type: 'tf', codes: ['C3.1'], q: 'A worker bee takes longer to develop from egg to adult than a queen.', answer: true, fbOk: 'Correct. Worker 21 days, queen 16 days.', fbNo: 'Not quite. The queen develops fastest (16 days); a worker takes 21.' },
    { id: 'u3-q4', type: 'short', m: 3, codes: ['C3.1'], ca: true, q: 'Describe the life cycle of a honey bee.', model: 'The queen lays an egg in a wax cell; it hatches in 3 days into a legless larva fed on royal jelly and then bee bread; the cell is capped and the larva becomes a pupa, which changes into an adult; the adult chews out of the cell. A worker takes about 21 days.', points: ['Egg in cell, hatches in about 3 days (1).', 'Larva fed royal jelly/bee bread (1).', 'Capped pupa becomes adult; complete metamorphosis (1).'] },
    { id: 'u3-q5', type: 'short', m: 2, codes: ['C3.1'], q: 'Write two jobs done by worker bees.', model: 'Any two: cleaning cells, feeding larvae (nursing), making wax and building comb, storing food, guarding the entrance, collecting nectar and pollen.', points: ['One mark for each correct job.'] },
    { id: 'u3-q6', type: 'mcq', codes: ['C3.2'], ca: true, q: 'Why do farmers place beehives near mustard and fruit crops?', options: ['Bees eat crop pests', 'Bees pollinate the flowers and raise the yield', 'Bees make the soil fertile', 'Bees keep the crop warm'], answer: 1, fbOk: 'Correct. More pollination means more seeds and fruit.', fbNo: 'Not quite. Bees carry pollen between flowers, which increases seed and fruit set.' },
    { id: 'u3-q7', type: 'tf', codes: ['C3.2'], q: 'Beeswax is made from flower nectar collected by drones.', answer: false, fbOk: 'Correct. Wax comes from wax glands of worker bees.', fbNo: 'Not quite. Workers make wax in glands on their abdomen; drones do not collect nectar.' },
    { id: 'u3-q8', type: 'short', m: 4, codes: ['C3.2'], ca: true, q: 'Explain the usefulness of honey bees in agriculture and human life.', model: 'Bees pollinate crops such as mustard, buckwheat, apple and vegetables, raising yields; they give honey (food), beeswax (candles, cosmetics), royal jelly and propolis; beekeeping is a low-cost source of income in villages; bee venom is used in research.', points: ['Pollination and higher crop yield (1–2).', 'At least two products and their uses (1).', 'Income or employment from beekeeping (1).'] },
    { id: 'u3-q9', type: 'mcq', codes: ['C3.2'], q: 'Which farming practice best protects bees?', options: ['Spraying pesticide on crops in full flower at midday', 'Spraying only in the evening when bees are not foraging', 'Removing all flowering weeds near hives', 'Burning old combs every month'], answer: 1, fbOk: 'Correct. Bees forage in daylight, so evening spraying exposes fewer bees.', fbNo: 'Not quite. Midday spraying on flowers kills foraging bees. Evening spraying, after foraging, is safer.' }
  ],
  tasks: [],
  revision: { codes: ['C3.1', 'C3.2'], groups: [
    { h: 'Life cycle', points: ['Egg (3 days) → larva → pupa (capped cell) → adult.', 'Queen 16, worker 21, drone 24 days.'] },
    { h: 'Castes', points: ['Queen: lays eggs. Worker: sterile female, all other jobs. Drone: male, mates.', 'Royal jelly throughout → queen.'] },
    { h: 'Uses', points: ['Pollination raises crop yield.', 'Honey, wax, royal jelly, propolis, venom; income from apiculture.'] }] }
};

IX.u3cycle = {
  title: 'Inside the brood comb: one worker’s 21 days', code: ['C3.1'], activity: ['C3-A1'], assess: ['C3-S1'],
  goal: 'Move the day slider to watch one cell from the egg to the adult bee.',
  notice: 'The larva grows hundreds of times heavier in six days, then the cell is capped and the change to an adult happens out of sight.',
  alt: '<p>Days 1–3: egg standing in the cell. Days 4–9: larva, curled and growing. Day 9 or 10: workers cap the cell with wax. Days 10–21: pupa inside the capped cell develops eyes, legs and wings. Day 21: the adult worker chews out.</p>',
  init(body) {
    body.innerHTML = '<div class="sim"></div><div class="info" aria-live="polite"></div>';
    const sim = H.$('.sim', body), info = H.$('.info', body);
    const hex = (cx, cy, r) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 3 * i + Math.PI / 6; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
    H.sliders(body, [{ k: 'd', label: 'Day after laying', min: 1, max: 21, v: 1 }], v => {
      const d = v.d; let inner = '', st = '';
      if (d <= 3) { inner = `<ellipse cx="260" cy="${150 - d}" rx="7" ry="20" fill="#fffbe9" stroke="#b9a66a"/>`; st = `**Egg** (day ${d} of 3). The egg stands upright on the cell floor and slowly leans over before hatching.`; }
      else if (d <= 9) { const s = 0.35 + (d - 4) / 5 * 0.65; inner = `<path d="M${260 - 55 * s} 150 a${55 * s} ${48 * s} 0 1 1 ${110 * s} 0" fill="none" stroke="#f7f3e6" stroke-width="${26 * s}" stroke-linecap="round"/><path d="M${260 - 55 * s} 150 a${55 * s} ${48 * s} 0 1 1 ${110 * s} 0" fill="none" stroke="#c9bfa1" stroke-width="1"/>`; st = `**Larva** (day ${d}). It is fed royal jelly for 3 days, then bee bread. It moults several times as it grows.`; }
      else if (d < 21) { inner = `<polygon points="${hex(260, 150, 92)}" fill="#e2b04a" stroke="#9a6a10" stroke-width="2"/><text x="260" y="155" text-anchor="middle" font-size="16" fill="#3a2a00">wax cap</text>`; st = `**Pupa** in a capped cell (day ${d}). Inside its cocoon, the body is rebuilt: eyes darken, then legs and wings form.`; }
      else { inner = `<ellipse cx="260" cy="150" rx="34" ry="58" fill="#c98a1b"/><path d="M228 130h64M226 152h68M230 174h60" stroke="#3a2600" stroke-width="7"/><ellipse cx="225" cy="110" rx="34" ry="14" fill="#dfeefe" opacity=".8" transform="rotate(-30 225 110)"/><ellipse cx="295" cy="110" rx="34" ry="14" fill="#dfeefe" opacity=".8" transform="rotate(30 295 110)"/><circle cx="260" cy="84" r="18" fill="#3a2600"/>`; st = '**Adult** worker (day 21). She chews through the cap and starts work by cleaning cells.'; }
      sim.innerHTML = `<svg viewBox="0 0 520 300" role="img" aria-label="Brood cell on day ${d}"><polygon points="${hex(260, 150, 110)}" fill="#f4d58a" stroke="#9a6a10" stroke-width="6"/><polygon points="${hex(260, 150, 96)}" fill="#fff3cf"/>${inner}<rect x="40" y="270" width="440" height="10" rx="5" fill="var(--surf2)"/><rect x="40" y="270" width="${(3 / 21 * 440).toFixed(0)}" height="10" rx="5" fill="#e9dca5"/><rect x="${(40 + 3 / 21 * 440).toFixed(0)}" y="270" width="${(6 / 21 * 440).toFixed(0)}" height="10" fill="#f0b45a"/><rect x="${(40 + 9 / 21 * 440).toFixed(0)}" y="270" width="${(12 / 21 * 440).toFixed(0)}" height="10" fill="#b87a1c"/><circle cx="${(40 + (d - 0.5) / 21 * 440).toFixed(0)}" cy="275" r="9" fill="var(--pri)" stroke="#fff" stroke-width="2"/><text x="40" y="262" font-size="12" fill="var(--mut)">egg</text><text x="${(40 + 4 / 21 * 440).toFixed(0)}" y="262" font-size="12" fill="var(--mut)">larva</text><text x="${(40 + 13 / 21 * 440).toFixed(0)}" y="262" font-size="12" fill="var(--mut)">pupa (capped)</text></svg>`;
      info.innerHTML = H.fmt(st);
    });
  }
};
IX.u3caste = {
  title: 'Three castes', code: ['C3.1'], activity: ['C3-A1'], assess: ['C3-S1'],
  goal: 'Compare the queen, the workers and the drones.',
  notice: 'Body shape matches job: the queen’s long abdomen holds eggs, workers have pollen baskets and stings, drones have huge eyes for finding a queen in flight.',
  alt: '<p>Queen: one per colony, fertile female, long abdomen, lays up to about 1,500 eggs a day in summer, lives 2–5 years. Workers: thousands, sterile females, pollen baskets, wax glands, barbed sting, live about 6 weeks in summer. Drones: a few hundred, males from unfertilised eggs, large eyes, no sting, die after mating and are pushed out before winter.</p>',
  init(body) { H.tabs(body, [['Queen', 'One per colony; the only fertile female.', ['Long abdomen for egg-laying; can lay about 1,500 eggs a day in summer.', 'Fed royal jelly all her life.', 'Releases chemicals (pheromones) that keep the colony together.', 'Lives 2–5 years.']], ['Worker', 'Thousands per colony; sterile females.', ['Pollen baskets on hind legs; wax glands; barbed sting.', 'Do every job except laying and mating: cleaning, nursing, building, guarding, foraging.', 'Live about 6 weeks in the busy season, longer in winter.']], ['Drone', 'A few hundred in the mating season; males.', ['Hatch from unfertilised eggs.', 'Large eyes, no sting, cannot collect food.', 'Mate with a queen in flight and then die; the rest are pushed out before winter.']]].map(t => ({ label: t[0], html: `<p><strong>${t[1]}</strong></p><ul class="l">${t[2].map(x => `<li>${x}</li>`).join('')}</ul>` }))); }
};
IX.u3jobs = {
  title: 'A worker’s jobs by age', code: ['C3.1'], assess: ['C3-S1'],
  goal: 'Slide through a worker’s adult life to see her job at each age.',
  notice: 'Jobs move from the safe centre of the hive outwards. Foraging, the most dangerous job, comes last.',
  alt: '<p>Days 1–3 cleaning cells; 3–10 nurse bee feeding larvae; 10–18 wax building, storing nectar and pollen; 18–21 guarding the entrance; from about day 21 foraging for nectar, pollen, water and resin until death at about 6 weeks.</p>',
  init(body) { const J = [[1, 3, 'Cleaning cells', 'Polishes empty cells so the queen will lay in them.'], [3, 10, 'Nurse bee', 'Her head glands make royal jelly; she feeds the larvae.'], [10, 18, 'Builder and store-keeper', 'Wax glands work best now: she builds comb and stores nectar and pollen.'], [18, 21, 'Guard', 'Checks the scent of bees at the entrance and stings intruders.'], [21, 42, 'Forager', 'Flies up to a few kilometres for nectar, pollen, water and resin until she wears out.']]; body.innerHTML = '<div class="info" aria-live="polite"></div>'; const info = H.$('.info', body); H.sliders(body, [{ k: 'a', label: 'Age of the worker', min: 1, max: 42, v: 1, unit: 'days' }], v => { const j = J.find(x => v.a >= x[0] && v.a < x[1]) || J[4]; info.innerHTML = H.barChart({ items: J.map((x, i) => ({ label: x[2], value: x[1] - x[0], text: `day ${x[0]}–${x[1]}`, color: x === j ? 'var(--acc)' : H.C[0] })), label: 'Jobs by age' }) + `<p><strong>${j[2]}.</strong> ${j[3]}</p>`; }); }
};
IX.u3uses = {
  title: 'Products or services?', code: ['C3.2'], activity: ['C3-A2', 'C3-A3'], assess: ['C3-S2'],
  goal: 'Sort each benefit into products we harvest or services bees give for free.',
  notice: 'The services, especially pollination, are worth far more than the products.',
  alt: '<p>Products: honey, beeswax, royal jelly, propolis, bee venom. Services: pollinating mustard, buckwheat and fruit trees; helping wild plants set seed; income and jobs for beekeepers.</p>',
  init(body) { H.sorter(body, { bins: [{ id: 'p', label: 'Products' }, { id: 's', label: 'Services and benefits' }], items: [['Honey', 'p'], ['Beeswax for candles', 'p'], ['Royal jelly', 'p'], ['Propolis', 'p'], ['Pollinating mustard fields', 's'], ['Higher apple yield in Jumla orchards', 's'], ['Wild plants setting seed', 's'], ['Extra income for farm families', 's']].map((x, i) => ({ id: 'b' + i, text: x[0], bin: x[1] })) }); }
};
/* ==================== UNIT 3 END ==================== */
