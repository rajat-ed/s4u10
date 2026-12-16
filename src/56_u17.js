/* ==================== UNIT 17 START: Metals (C17.1–C17.2, 5 hours) ==================== */
UNITS[16] = {
  n: 17, title: 'Metals',
  lessons: [
    { id: 'u17-l1', num: '17.1', title: 'Minerals and ores', curriculum: ['C17.1'],
      keys: ['A mineral is a naturally occurring element or compound in the Earth’s crust.', 'An ore is a mineral from which a metal can be extracted conveniently and profitably. All ores are minerals; not all minerals are ores.', 'Gold is found free (native) because it is very unreactive.'],
      blocks: [
        { think: 'Clay contains aluminium, yet aluminium is never extracted from clay. Why not? Decide, then read on.' },
        { p: 'Metals in the Earth’s crust are found either **free** (as the element) or **combined** as oxides, sulfides, carbonates or chlorides. A naturally occurring substance with a definite composition is a [[mineral]]. A mineral that contains enough metal, in a form that can be extracted cheaply, is an [[ore]]. So **all ores are minerals, but not all minerals are ores**: clay contains aluminium, but extracting it would cost too much, so bauxite is used instead.' },
        { table: { caption: 'Main ores', head: ['Metal', 'Main ores'], rows: [['Iron', 'Haematite, magnetite, siderite, iron pyrites'], ['Copper', 'Copper pyrites (chalcopyrite), copper glance, cuprite, malachite'], ['Silver', 'Argentite (silver glance), horn silver'], ['Aluminium', 'Bauxite (main ore), cryolite, corundum']] } },
        { ix: 'u17ores' },
        { h3: 'Why gold is found free' },
        { p: 'Gold is one of the least reactive metals. It does not combine with oxygen, water or most acids, so over millions of years it stays as the metal. As rocks wear away, tiny gold particles wash into rivers. In Nepal, communities such as the Sonaha of the Karnali have traditionally panned gold from river sand, as people also do along the Kali Gandaki and Mahakali. Very reactive metals such as sodium and potassium are never found free.' },
        { ix: 'u17series' }
      ] },
    { id: 'u17-l2', num: '17.2', title: 'How metals are extracted and refined', curriculum: ['C17.2'],
      keys: ['Steps: mining → crushing and grinding → concentration → roasting (or calcination) → smelting → refining.', 'Concentration removes rock and sand (gangue); smelting melts out the metal; electro-refining purifies it.'],
      blocks: [
        { think: 'A rock from a copper mine may contain less than 1% copper. How do you get almost pure copper wire from it? Decide, then read on.' },
        { p: 'The extraction of metals from their ores is called [[metallurgy]]. The general steps are the same for most metals.' },
        { ix: 'u17process' },
        { table: { caption: 'General steps of metallurgy', head: ['Step', 'What happens'], rows: [['Mining', 'Ore is dug from open pits or underground mines and broken by blasting.'], ['Crushing and grinding', 'Big lumps are crushed in jaw crushers and ground to powder in ball mills, so the ore can be separated from rock.'], ['Concentration', 'Unwanted earthy material ([[gangue]]) is removed: washing with water (heavy ore sinks), froth flotation (sulfide ores float in oily froth), or magnetic separation (magnetic ores).'], ['Roasting or calcination', 'The concentrated ore is heated strongly: in air for sulfide ores (roasting) or without air for carbonate ores (calcination), to turn it into an oxide and drive off impurities.'], ['Smelting', 'The ore is heated with a reducing agent such as coke in a furnace until it melts; the metal separates from the impurities, which form a light liquid slag.'], ['Refining (electro-refining)', 'Impure metal is purified by electrolysis: a block of impure metal is the anode, a thin sheet of pure metal is the cathode, and a solution of a salt of the metal is the electrolyte. Pure metal builds up on the cathode.']] } },
        { ix: 'u17refine' }
      ] }
  ],
  glossary: [
    { term: 'Mineral', def: 'A naturally occurring element or compound with a definite composition found in the Earth’s crust.' },
    { term: 'Ore', def: 'A mineral from which a metal can be extracted conveniently and profitably.' },
    { term: 'Native metal', def: 'A metal found free, uncombined, in nature, such as gold.' },
    { term: 'Metallurgy', def: 'The science and process of extracting metals from their ores and refining them.' },
    { term: 'Gangue', def: 'The unwanted rock, sand and earthy material mixed with an ore.' },
    { term: 'Concentration', def: 'Removing gangue to increase the proportion of the useful mineral in an ore.' },
    { term: 'Roasting', def: 'Heating a concentrated (usually sulfide) ore strongly in air.' },
    { term: 'Calcination', def: 'Heating a concentrated (usually carbonate) ore strongly in little or no air.' },
    { term: 'Smelting', def: 'Heating an ore with a reducing agent until it melts, so the metal separates.' },
    { term: 'Slag', def: 'The light molten waste that floats on the metal during smelting.' },
    { term: 'Electro-refining', def: 'Purifying a metal by electrolysis, with the impure metal as anode and pure metal as cathode.' }
  ],
  mistakes: [
    { l: 'u17-l1', codes: ['C17.1'], title: 'All minerals are ores', text: 'Only minerals that give the metal cheaply are ores. Clay is a mineral containing aluminium but not an ore of it.' },
    { l: 'u17-l1', codes: ['C17.1'], title: 'Bauxite is an ore of iron', text: 'Bauxite is the main ore of aluminium. Haematite and magnetite are iron ores.' },
    { l: 'u17-l2', codes: ['C17.2'], title: 'Roasting and calcination are the same', text: 'Roasting heats ore in plenty of air (sulfide ores); calcination heats in little or no air (carbonate ores).' }
  ],
  worked: [
    { title: 'Mineral or ore?', q: 'Explain why bauxite is called an ore of aluminium but clay is not.', steps: ['Both are minerals containing aluminium compounds.', 'Bauxite contains a high percentage of aluminium oxide and it can be extracted economically.', 'Clay contains aluminium silicates from which extraction would cost more than the metal is worth.', 'So bauxite is an **ore**; clay is only a **mineral**.'] },
    { title: 'Order the steps', q: 'Arrange: smelting, mining, electro-refining, concentration, crushing, roasting.', steps: ['Mining → crushing (and grinding) → concentration → roasting → smelting → electro-refining.'] }
  ],
  practice: [
    { id: 'u17-q1', type: 'short', m: 2, codes: ['C17.1'], ca: true, q: 'Write two differences between a mineral and an ore.', model: 'A mineral is any naturally occurring substance in the crust; an ore is a mineral from which metal can be extracted profitably. All ores are minerals but all minerals are not ores. Ores have a high percentage of metal; minerals may have little.', points: ['Two correct differences.'] },
    { id: 'u17-q2', type: 'mcq', codes: ['C17.1'], ca: true, q: 'Which is an ore of aluminium?', options: ['Haematite', 'Bauxite', 'Argentite', 'Malachite'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Haematite is iron, argentite silver and malachite copper; bauxite is aluminium.' },
    { id: 'u17-q3', type: 'short', m: 2, codes: ['C17.1'], ca: true, q: 'Why is gold found in the free state in nature?', model: 'Gold is very unreactive (a noble metal); it does not react with oxygen, water or most other substances, so it remains uncombined.', points: ['Very unreactive (1).', 'Does not combine with air/water (1).'] },
    { id: 'u17-q4', type: 'mcq', codes: ['C17.1'], q: 'Argentite is an ore of…', options: ['iron', 'silver', 'copper', 'gold'], answer: 1, fbOk: 'Correct. Argentite (silver glance) is silver sulfide.', fbNo: 'Not quite. “Argentum” is Latin for silver: argentite is a silver ore.' },
    { id: 'u17-q5', type: 'tf', codes: ['C17.1'], q: 'All minerals are ores, but not all ores are minerals.', answer: false, fbOk: 'Correct. It is the other way round.', fbNo: 'Not quite. All ores are minerals, but not all minerals are ores.' },
    { id: 'u17-q6', type: 'short', m: 4, codes: ['C17.2'], ca: true, q: 'Explain the general methods of metal processing.', model: 'Mining: ore dug out. Crushing and grinding: broken to powder. Concentration: gangue removed by washing, froth flotation or magnetic separation. Roasting/calcination: heated strongly to form oxide and remove impurities. Smelting: heated with reducing agent until molten; metal separates from slag. Electro-refining: impure metal anode, pure metal cathode, metal salt electrolyte; pure metal deposits on cathode.', points: ['Mining and grinding (1).', 'Concentration (1).', 'Roasting and smelting (1).', 'Electro-refining (1).'] },
    { id: 'u17-q7', type: 'mcq', codes: ['C17.2'], ca: true, q: 'In electro-refining of copper, the pure copper collects at…', options: ['the anode', 'the cathode', 'the bottom as anode mud', 'the surface as slag'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Copper dissolves from the impure anode and deposits as pure metal on the cathode.' },
    { id: 'u17-q8', type: 'mcq', codes: ['C17.2'], q: 'Removing sand and rock from a crushed ore is called…', options: ['smelting', 'concentration', 'refining', 'roasting'], answer: 1, fbOk: 'Correct. The unwanted material is called gangue.', fbNo: 'Not quite. Separating the ore from gangue is concentration.' },
    { id: 'u17-q9', type: 'tf', codes: ['C17.2'], q: 'In smelting, the impurities form a light liquid called slag that floats on the molten metal.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. Slag is light and floats, so it can be run off separately.' }
  ],
  tasks: [],
  revision: { codes: ['C17.1', 'C17.2'], groups: [
    { h: 'Minerals and ores', points: ['Mineral: natural substance in crust. Ore: profitable source of metal.', 'Fe: haematite, magnetite. Cu: copper pyrites, malachite. Ag: argentite. Al: bauxite.', 'Gold free: very unreactive.'] },
    { h: 'Metallurgy', points: ['Mining → crushing/grinding → concentration → roasting/calcination → smelting → electro-refining.', 'Electro-refining: impure anode, pure cathode, metal salt electrolyte.'] }] }
};

IX.u17ores = {
  title: 'Match the ore to its metal', code: ['C17.1'], activity: ['C17-A1'], assess: ['C17-S1'],
  goal: 'Choose the metal for each ore.',
  notice: 'Some names give clues: argent- means silver, cupr- means copper.',
  alt: '<p>Haematite, magnetite, siderite: iron. Copper pyrites, malachite, cuprite: copper. Argentite, horn silver: silver. Bauxite, cryolite: aluminium.</p>',
  init(body) { const M = ['Iron', 'Copper', 'Silver', 'Aluminium']; H.fillTable(body, { head: ['Ore', 'Metal'], rows: [['Haematite', { a: 'Iron', o: M }], ['Bauxite', { a: 'Aluminium', o: M }], ['Copper pyrites (chalcopyrite)', { a: 'Copper', o: M }], ['Argentite (silver glance)', { a: 'Silver', o: M }], ['Magnetite', { a: 'Iron', o: M }], ['Malachite', { a: 'Copper', o: M }], ['Cryolite', { a: 'Aluminium', o: M }], ['Horn silver', { a: 'Silver', o: M }], ['Cuprite', { a: 'Copper', o: M }], ['Siderite', { a: 'Iron', o: M }]] }); }
};
IX.u17series = {
  title: 'Reactivity decides how a metal is found', code: ['C17.1'], activity: ['C17-A2'], assess: ['C17-S2'],
  goal: 'Choose a metal from the reactivity series to see how it occurs in nature and how it is extracted.',
  notice: 'The more reactive the metal, the more tightly it is combined, and the more energy is needed to extract it.',
  alt: '<p>Reactivity series from most to least reactive: potassium, sodium, calcium, magnesium, aluminium (combined; extracted by electrolysis of molten compounds), zinc, iron, lead (combined as oxides and sulfides; extracted by heating with carbon), copper, silver (sometimes free; extracted by heating or electrolysis), gold, platinum (found free).</p>',
  init(body) {
    const S = [['K', 'Potassium', 'Always combined (chlorides)', 'Electrolysis of the molten compound'], ['Na', 'Sodium', 'Always combined (rock salt, sea water)', 'Electrolysis of molten sodium chloride'], ['Ca', 'Calcium', 'Combined (limestone, gypsum)', 'Electrolysis of molten compound'], ['Mg', 'Magnesium', 'Combined (magnesite, sea water)', 'Electrolysis'], ['Al', 'Aluminium', 'Combined (bauxite)', 'Electrolysis of alumina in molten cryolite'], ['Zn', 'Zinc', 'Combined (zinc blende)', 'Roasting, then heating with carbon'], ['Fe', 'Iron', 'Combined (haematite, magnetite)', 'Smelting with coke in a blast furnace'], ['Pb', 'Lead', 'Combined (galena)', 'Roasting and heating with carbon'], ['Cu', 'Copper', 'Mostly combined (pyrites); occasionally free', 'Roasting, smelting, then electro-refining'], ['Ag', 'Silver', 'Combined (argentite) and sometimes free', 'Chemical extraction and electro-refining'], ['Au', 'Gold', 'Free, as grains and nuggets', 'Panning, washing and chemical extraction; no reduction needed']];
    body.innerHTML = `<div class="hbars" style="display:flex;flex-wrap:wrap;gap:6px">${S.map((s, i) => `<button type="button" class="btn sm" data-i="${i}" style="background:hsl(${10 + i * 4},${80 - i * 5}%,${55 + i * 2}%);color:#13201e">${s[0]}</button>`).join('')}</div><p class="mut">Most reactive ← → least reactive</p><div class="out" aria-live="polite"></div>`;
    const show = i => { const s = S[i]; H.$('.out', body).innerHTML = `<dl class="kv"><dt>${s[1]}</dt><dd></dd><dt>In nature</dt><dd>${s[2]}</dd><dt>Extracted by</dt><dd>${s[3]}</dd></dl>`; };
    body.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) show(+b.dataset.i); }); show(10);
  }
};
IX.u17process = {
  title: 'From rock to pure metal: put the steps in order', code: ['C17.2'], activity: ['C17-A3'], assess: ['C17-S3'],
  goal: 'Tap the six steps in the order they happen, then step through each one.',
  notice: 'Each step makes the material purer: from less than 1% metal in rock to 99.99% copper after electro-refining.',
  alt: '<p>Order: mining, crushing and grinding, concentration, roasting or calcination, smelting, electro-refining. Copper ore with about 0.5–2% copper is concentrated to 20–30%, smelted to about 99%, and electro-refined to 99.99%.</p>',
  init(body) {
    const S = [['Mining', 'Ore is blasted and dug from the ground.', '<0.5–2% copper in the rock'], ['Crushing and grinding', 'Rock is crushed and ground to a fine powder.', 'Same percentage, smaller pieces'], ['Concentration', 'Froth flotation: copper sulfide particles stick to oily bubbles and float; rock sinks.', 'About 20–30% copper'], ['Roasting', 'The concentrate is heated in air to remove sulfur and other impurities.', 'Copper oxides and sulfides'], ['Smelting', 'Heated until molten; copper collects at the bottom, slag floats on top.', 'About 98–99% copper'], ['Electro-refining', 'Impure copper anode dissolves; pure copper builds on the cathode.', '99.99% pure copper']];
    let picked = [];
    const order = H.shuffle(S.map((s, i) => i), 11);
    body.innerHTML = '<div class="pool"></div><ol class="l picked"></ol><div class="out" aria-live="polite"></div><div class="st"></div>';
    const draw = () => { H.$('.pool', body).innerHTML = order.filter(i => !picked.includes(i)).map(i => `<button type="button" class="card" data-p="${i}">${S[i][0]}</button>`).join(''); H.$('.picked', body).innerHTML = picked.map(i => `<li>${S[i][0]}</li>`).join(''); if (picked.length === S.length) { const ok = picked.every((v, k) => v === k); H.$('.out', body).innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : 'Not quite.'} The order is: ${S.map(s => s[0]).join(' → ')}.</div><div class="ctl"><button type="button" class="btn" data-r>Try again</button></div>`; H.stepper(H.$('.st', body), S.map((s, k) => ({ t: `${k + 1}. ${s[0]}`, html: `<p>${s[1]}</p><p class="mut">Purity after this step: ${s[2]}</p>` }))); } };
    body.addEventListener('click', e => { const p = e.target.closest('[data-p]'); if (p) { picked.push(+p.dataset.p); draw(); return; } if (e.target.closest('[data-r]')) { picked = []; H.$('.out', body).innerHTML = ''; H.$('.st', body).innerHTML = ''; draw(); } });
    draw();
  }
};
IX.u17refine = {
  title: 'Electro-refining of copper', code: ['C17.2'], activity: ['C17-A3'], assess: ['C17-S3'],
  goal: 'Run the cell for longer and watch the anode, the cathode and the anode mud.',
  notice: 'The anode gets thinner and the cathode thicker by the same mass of copper. Silver and gold impurities do not dissolve; they fall as valuable anode mud.',
  alt: '<p>Cell: impure copper anode connected to the positive terminal, thin pure copper cathode to the negative terminal, copper sulfate solution as electrolyte. As current flows, copper dissolves from the anode and deposits on the cathode; impurities such as silver and gold collect below the anode as anode mud.</p>',
  init(body) {
    body.innerHTML = '<div class="sim"></div><p class="readout" aria-live="polite"></p>';
    H.sliders(body, [{ k: 't', label: 'Time the current has flowed', min: 0, max: 10, v: 0, unit: 'days' }], v => {
      const f = v.t / 10, aw = 46 - 30 * f, cw = 6 + 30 * f;
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 280" role="img" aria-label="Electro-refining cell after ${v.t} days"><rect x="100" y="80" width="320" height="180" rx="8" fill="#9ec5f0" opacity=".7" stroke="var(--ink)" stroke-width="2"/><rect x="${180 - aw / 2}" y="40" width="${aw}" height="190" fill="#b87333" stroke="#6b3d14"/><rect x="${340 - cw / 2}" y="40" width="${cw}" height="190" fill="#d58b4a" stroke="#6b3d14"/><text x="180" y="30" text-anchor="middle" font-size="13" fill="var(--ink)">+ impure anode</text><text x="340" y="30" text-anchor="middle" font-size="13" fill="var(--ink)">− pure cathode</text>${f > 0 ? `<ellipse cx="180" cy="252" rx="${20 + f * 30}" ry="${3 + f * 5}" fill="#5c5c5c"/><text x="180" y="276" text-anchor="middle" font-size="12" fill="var(--ink)">anode mud (Ag, Au)</text>` : ''}${f > 0 ? H.arrow(210, 150, 310, 150, '#1f4fa3', 2.5) : ''}<text x="260" y="140" text-anchor="middle" font-size="12" fill="#0b2a55">Cu²⁺ ions</text><text x="400" y="250" font-size="12" fill="#0b2a55">CuSO₄ solution</text></svg>`;
      H.$('.readout', body).innerHTML = v.t ? `After ${v.t} days the anode has lost about <b>${Math.round(f * 65)}%</b> of its copper, now on the cathode as <b>99.99% pure</b> copper.` : 'Switch on and let time pass.';
    });
  }
};
/* ==================== UNIT 17 END ==================== */
