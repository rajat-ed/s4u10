/* ==================== UNIT 15 START: Chemical Reactions (C15.1–C15.2, 6 hours) ==================== */
UNITS[14] = {
  n: 15, title: 'Chemical Reactions',
  lessons: [
    { id: 'u15-l1', num: '15.1', title: 'Types of chemical reaction', curriculum: ['C15.1'],
      keys: ['Combination: A + B → AB. Decomposition: AB → A + B.', 'Displacement: a more reactive element pushes a less reactive one out of its compound: A + BC → AC + B.', 'Acid–base (neutralization): acid + base → salt + water.'],
      blocks: [
        { think: 'Builders mix quicklime (chuna) with water before whitewashing, and it gets very hot. Is a new substance forming? Decide, then read on.' },
        { p: 'In a [[chemical reaction]] the starting substances, the **reactants**, change into new substances, the **products**, with different properties. Signs of a reaction include a colour change, a gas given off, a precipitate, or heat and light. Reactions are written as balanced equations, for example 2Mg + O₂ → 2MgO.' },
        { ix: 'u15model' },
        { table: { caption: 'Types of chemical reaction', head: ['Type', 'General pattern', 'Examples'], rows: [
          ['[[Combination reaction]]', 'Two or more substances join to make one: A + B → AB', '2Mg + O₂ → 2MgO (magnesium burns with a white light); CaO + H₂O → Ca(OH)₂ (slaking quicklime for whitewash); C + O₂ → CO₂'],
          ['[[Decomposition reaction]]', 'One substance breaks into two or more: AB → A + B', 'CaCO₃ → CaO + CO₂ (heating limestone in lime kilns and cement factories); 2H₂O → 2H₂ + O₂ (electrolysis); 2KClO₃ → 2KCl + 3O₂'],
          ['[[Displacement reaction]]', 'A more reactive element replaces a less reactive one: A + BC → AC + B', 'Fe + CuSO₄ → FeSO₄ + Cu (an iron nail turns brown in blue copper sulfate); Zn + 2HCl → ZnCl₂ + H₂'],
          ['[[Acid–base reaction]] (neutralization)', 'Acid + base → salt + water', 'HCl + NaOH → NaCl + H₂O; stomach acid neutralized by an antacid; acid soil treated with lime']] } },
        { figs: ['electrolysis', 'match'], h: 200, cap: 'Electrolysis decomposes water into hydrogen and oxygen; a burning match is a combination of fuel with oxygen.' },
        { ix: 'u15types' }
      ] },
    { id: 'u15-l2', num: '15.2', title: 'Rate of reaction and collisions', curriculum: ['C15.2'],
      keys: ['Rate of reaction: how fast reactants are used up or products form, per unit time.', 'Particles must collide with enough energy (activation energy) to react.', 'Anything that makes more particles collide, or collide harder, speeds up the reaction.'],
      blocks: [
        { think: 'Iron rusts over months; a firework explodes in a fraction of a second. Both are reactions with oxygen. What could make one so much faster? Decide, then read on.' },
        { p: 'The [[rate of reaction]] is the change in the amount of a reactant or product in unit time, for example millilitres of gas per second. It can be measured by collecting gas, timing a colour change or weighing the loss of mass.' },
        { h3: 'What makes a reaction happen' },
        { list: ['The particles of the reactants must **collide** with each other.', 'They must collide with at least a minimum energy, the [[activation energy]], so that old bonds can break.', 'They must hit in a suitable direction, so new bonds can form.', 'Suitable surroundings are needed: some reactions need heat, light or a catalyst to start.'] },
        { ix: 'u15collide' },
        { fig: 'h2o2_rate', h: 200, cap: 'The concentration of hydrogen peroxide falls quickly at first and then more slowly as the reactant is used up, so the rate decreases with time.' }
      ] },
    { id: 'u15-l3', num: '15.3', title: 'Factors that affect the rate', curriculum: ['C15.2'],
      keys: ['Higher temperature: particles move faster and collide harder; many reactions roughly double their rate for each 10 °C rise.', 'Larger surface area (powder), higher pressure (gases), a catalyst and light (for some reactions) all increase the rate.', 'A catalyst speeds a reaction without being used up, by lowering the activation energy.'],
      blocks: [
        { think: 'Small pieces of firewood catch fire faster than a big log. Dal cooks faster in a pressure cooker. Which factor is at work in each case? Decide, then read on.' },
        { ix: 'u15lab' },
        { table: { caption: 'Factors affecting the rate of reaction', head: ['Factor', 'Effect', 'Why', 'Daily-life example'], rows: [
          ['Temperature', 'Higher → faster', 'Particles move faster; more collisions and more of them have enough energy', 'Food spoils faster in summer, so we keep it in a refrigerator; a pressure cooker raises the boiling point so dal cooks faster, which matters in the hills'],
          ['Surface area', 'More surface (smaller pieces) → faster', 'More particles are exposed to collisions', 'Kindling burns faster than logs; powdered medicine acts faster; flour and coal dust can explode'],
          ['Pressure (gases)', 'Higher → faster', 'Gas particles are crowded closer and collide more often', 'Making ammonia (Haber process) at high pressure'],
          ['Catalyst', 'Present → faster', 'Gives a route with lower activation energy; it is not used up', 'Enzymes digest food; MnO₂ speeds up H₂O₂ decomposition; iron catalyst for ammonia; catalytic converters in vehicles'],
          ['Light', 'Light → faster for light-sensitive reactions', 'Light energy breaks bonds', 'Photosynthesis; old photographic film; hydrogen and chlorine explode in sunlight; medicines kept in brown bottles']] } },
        { p: 'The **concentration** of a solution has the same effect as pressure for gases: a stronger acid has more particles in each cubic centimetre, so collisions are more frequent. Sometimes we want reactions slower: food is kept cool, dry and away from light; iron is painted to slow rusting; inhibitors are added to some products.' },
        { ix: 'u15predict' }
      ] }
  ],
  glossary: [
    { term: 'Chemical reaction', def: 'A change in which new substances with new properties are formed.' },
    { term: 'Reactant', def: 'A substance that takes part in a reaction and is changed by it.' },
    { term: 'Product', def: 'A new substance formed in a reaction.' },
    { term: 'Combination reaction', def: 'A reaction in which two or more substances join to form one product.' },
    { term: 'Decomposition reaction', def: 'A reaction in which one substance breaks down into two or more simpler substances.' },
    { term: 'Displacement reaction', def: 'A reaction in which a more reactive element replaces a less reactive one in a compound.' },
    { term: 'Acid–base reaction', def: 'A reaction between an acid and a base giving a salt and water (neutralization).', also: ['neutralization', 'acid base reaction'] },
    { term: 'Rate of reaction', def: 'The change in amount of a reactant or product per unit time.' },
    { term: 'Activation energy', def: 'The minimum energy colliding particles need for a reaction to occur.' },
    { term: 'Catalyst', def: 'A substance that speeds up a reaction without being used up, by lowering the activation energy.' },
    { term: 'Enzyme', def: 'A protein that acts as a catalyst in living things.' }
  ],
  formulas: [
    { l: 'u15-l2', codes: ['C15.2'], name: 'Average rate', f: 'rate = change in amount ÷ time taken' },
    { l: 'u15-l3', codes: ['C15.2'], name: 'Rule of thumb for temperature', f: 'many reactions roughly double in rate for each 10 °C rise' }
  ],
  mistakes: [
    { l: 'u15-l1', codes: ['C15.1'], title: 'Every reaction with two reactants is combination', text: 'Fe + CuSO₄ has two reactants but two products: it is displacement. Combination ends with a single product.' },
    { l: 'u15-l1', codes: ['C15.1'], title: 'Any metal displaces any other', text: 'Only a more reactive metal displaces a less reactive one. Copper does not displace iron from iron sulfate.' },
    { l: 'u15-l3', codes: ['C15.2'], title: 'A catalyst is used up', text: 'A catalyst is unchanged in amount at the end and can be reused.' },
    { l: 'u15-l3', codes: ['C15.2'], title: 'Bigger lumps react faster', text: 'The same mass in smaller pieces has more surface, so it reacts faster.' }
  ],
  worked: [
    { title: 'Name the type', q: 'Classify: (a) 2H₂ + O₂ → 2H₂O (b) CaCO₃ → CaO + CO₂ (c) Zn + CuSO₄ → ZnSO₄ + Cu (d) H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O.', steps: ['(a) Two substances form one product: **combination**.', '(b) One substance gives two: **decomposition**.', '(c) Zinc, more reactive, replaces copper: **displacement**.', '(d) Acid + base → salt + water: **acid–base (neutralization)**.'] },
    { title: 'Average rate', q: '60 cm³ of carbon dioxide is collected in the first 30 s and a further 20 cm³ in the next 30 s. Find the average rates and explain the difference.', steps: ['First 30 s: 60 ÷ 30 = **2 cm³ s⁻¹**.', 'Next 30 s: 20 ÷ 30 ≈ **0.67 cm³ s⁻¹**.', 'The rate falls because the acid is being used up: fewer acid particles, fewer collisions.'] }
  ],
  practice: [
    { id: 'u15-q1', type: 'mcq', codes: ['C15.1'], ca: true, q: 'Fe + CuSO₄ → FeSO₄ + Cu is an example of…', options: ['combination', 'decomposition', 'displacement', 'neutralization'], answer: 2, fbOk: 'Correct. Iron displaces copper.', fbNo: 'Not quite. Iron, being more reactive, replaces copper in its compound: displacement.' },
    { id: 'u15-q2', type: 'mcq', codes: ['C15.1'], q: 'Which is a decomposition reaction?', options: ['CaO + H₂O → Ca(OH)₂', 'CaCO₃ → CaO + CO₂', 'HCl + NaOH → NaCl + H₂O', 'Zn + 2HCl → ZnCl₂ + H₂'], answer: 1, fbOk: 'Correct. One substance breaks into two.', fbNo: 'Not quite. Only CaCO₃ → CaO + CO₂ has one reactant breaking into two products.' },
    { id: 'u15-q3', type: 'short', m: 4, codes: ['C15.1'], ca: true, q: 'Write one balanced example each of combination, decomposition, displacement and acid–base reactions.', model: 'Combination: 2Mg + O₂ → 2MgO. Decomposition: CaCO₃ → CaO + CO₂. Displacement: Zn + 2HCl → ZnCl₂ + H₂. Acid–base: HCl + NaOH → NaCl + H₂O.', points: ['One mark for each correct, balanced example.'] },
    { id: 'u15-q4', type: 'tf', codes: ['C15.1'], q: 'In a neutralization reaction, an acid and a base react to form a salt and water.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. Acid + base → salt + water is the definition of neutralization.' },
    { id: 'u15-q5', type: 'short', m: 2, codes: ['C15.2'], ca: true, q: 'Define rate of a chemical reaction.', model: 'The rate of reaction is the amount of reactant used up or product formed per unit time.', points: ['Change in amount (1).', 'Per unit time (1).'] },
    { id: 'u15-q6', type: 'short', m: 2, codes: ['C15.2'], ca: true, q: 'Write two conditions necessary for a chemical reaction to occur.', model: 'Reactant particles must collide; they must collide with energy at least equal to the activation energy (and in a suitable orientation); suitable conditions such as heat, light or catalyst.', points: ['Any two correct conditions.'] },
    { id: 'u15-q7', type: 'mcq', codes: ['C15.2'], ca: true, q: 'Why does powdered calcium carbonate react faster with acid than a lump of the same mass?', options: ['Powder has more mass', 'Powder has a larger surface area, so more collisions', 'Powder is a catalyst', 'Powder is hotter'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. The mass is the same; the powder exposes far more surface to acid particles.' },
    { id: 'u15-q8', type: 'short', m: 3, codes: ['C15.2'], ca: true, q: 'Explain how temperature and a catalyst each affect the rate of reaction.', model: 'Higher temperature makes particles move faster, so they collide more often and more of the collisions have energy above the activation energy: rate increases. A catalyst provides a different route with lower activation energy, so more collisions are successful; it speeds up the reaction without being used up.', points: ['Temperature: faster particles, more energetic collisions (1–2).', 'Catalyst lowers activation energy, not used up (1).'] },
    { id: 'u15-q9', type: 'mcq', codes: ['C15.2'], q: 'Why are some medicines stored in dark brown bottles?', options: ['To keep them warm', 'Light can speed up reactions that break them down', 'Brown glass is a catalyst', 'To increase surface area'], answer: 1, fbOk: 'Correct. Light provides energy for decomposition.', fbNo: 'Not quite. Some substances decompose in light; brown glass blocks much of it.' },
    { id: 'u15-q10', type: 'tf', codes: ['C15.2'], q: 'Keeping food in a refrigerator slows the reactions that spoil it.', answer: true, fbOk: 'Correct. Lower temperature, slower reactions.', fbNo: 'Not quite. Lower temperature slows the chemical and microbial reactions that spoil food.' }
  ],
  tasks: [],
  revision: { codes: ['C15.1', 'C15.2'], groups: [
    { h: 'Types', points: ['Combination A + B → AB (2Mg + O₂ → 2MgO).', 'Decomposition AB → A + B (CaCO₃ → CaO + CO₂).', 'Displacement A + BC → AC + B (Fe + CuSO₄).', 'Acid + base → salt + water.'] },
    { h: 'Rate', points: ['Rate = change in amount ÷ time.', 'Collide, with activation energy, right orientation.', 'Faster with: higher temperature, larger surface area, higher pressure/concentration, catalyst, light (some reactions).'] }] }
};

IX.u15model = {
  title: 'Particle pictures of the four types', code: ['C15.1'], activity: ['C15-A1', 'C15-A2'], assess: ['C15-S1'],
  goal: 'Step through each reaction type shown with coloured particles.',
  notice: 'Atoms are rearranged, never created or destroyed: the same coloured circles appear on both sides.',
  alt: '<p>Combination: a red pair and a blue pair join into a red–blue pair. Decomposition: a red–blue pair splits. Displacement: a green atom swaps in for a blue atom joined to red. Acid–base: H⁺ from the acid and OH⁻ from the base join to make water, leaving the salt.</p>',
  init(body) {
    const c = (x, y, col, t) => `<circle cx="${x}" cy="${y}" r="18" fill="${col}" stroke="#333"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${t}</text>`;
    const ar = '<path d="M235 100 h50" stroke="var(--ink)" stroke-width="3" marker-end="url(#ah)"/>';
    const defs = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--ink)"/></marker></defs>';
    const S = [['Combination: A + B → AB', c(80, 100, '#d23b2f', 'A') + c(160, 100, '#2f6fd0', 'B') + ar + c(360, 100, '#d23b2f', 'A') + c(396, 100, '#2f6fd0', 'B'), 'Like joining a red button and a blue button: 2Mg + O₂ → 2MgO.'], ['Decomposition: AB → A + B', c(100, 100, '#d23b2f', 'A') + c(136, 100, '#2f6fd0', 'B') + ar + c(340, 100, '#d23b2f', 'A') + c(430, 100, '#2f6fd0', 'B'), 'One compound breaks apart: CaCO₃ → CaO + CO₂.'], ['Displacement: A + BC → AC + B', c(60, 100, '#1f8a5b', 'A') + c(140, 100, '#2f6fd0', 'B') + c(176, 100, '#c2620a', 'C') + ar + c(330, 100, '#1f8a5b', 'A') + c(366, 100, '#c2620a', 'C') + c(450, 100, '#2f6fd0', 'B'), 'The more reactive A pushes B out: Fe + CuSO₄ → FeSO₄ + Cu.'], ['Acid–base: H⁺ + OH⁻ → H₂O', c(70, 80, '#d23b2f', 'H⁺') + c(70, 130, '#777', 'Cl⁻') + c(160, 80, '#2f6fd0', 'OH⁻') + c(160, 130, '#a23ab0', 'Na⁺') + ar + c(330, 80, '#d23b2f', 'H') + c(366, 80, '#2f6fd0', 'OH') + c(330, 140, '#a23ab0', 'Na⁺') + c(366, 140, '#777', 'Cl⁻'), 'Acid and base cancel to make water and a salt: HCl + NaOH → NaCl + H₂O.']];
    H.stepper(body, S.map(s => ({ t: s[0], html: `<div class="sim"><svg viewBox="0 0 520 200" role="img" aria-label="${H.esc(s[0])}">${defs}${s[1]}</svg></div><p>${s[2]}</p>` })));
  }
};
IX.u15types = {
  title: 'Classify the reactions', code: ['C15.1'], activity: ['C15-A3'], assess: ['C15-S1'],
  goal: 'Sort each equation into its type.',
  notice: 'Count the reactants and products first: one product means combination; one reactant means decomposition.',
  alt: '<p>Combination: 2Mg + O₂ → 2MgO; CaO + H₂O → Ca(OH)₂; N₂ + 3H₂ → 2NH₃. Decomposition: CaCO₃ → CaO + CO₂; 2H₂O₂ → 2H₂O + O₂. Displacement: Fe + CuSO₄ → FeSO₄ + Cu; Mg + 2HCl → MgCl₂ + H₂. Acid–base: HCl + NaOH → NaCl + H₂O; H₂SO₄ + 2NH₃ → (NH₄)₂SO₄.</p>',
  init(body) { H.sorter(body, { bins: [{ id: 'c', label: 'Combination' }, { id: 'd', label: 'Decomposition' }, { id: 's', label: 'Displacement' }, { id: 'n', label: 'Acid–base' }], items: [['2Mg + O₂ → 2MgO', 'c'], ['CaO + H₂O → Ca(OH)₂', 'c'], ['N₂ + 3H₂ → 2NH₃', 'c'], ['CaCO₃ → CaO + CO₂', 'd'], ['2H₂O₂ → 2H₂O + O₂', 'd'], ['Fe + CuSO₄ → FeSO₄ + Cu', 's'], ['Mg + 2HCl → MgCl₂ + H₂', 's'], ['HCl + NaOH → NaCl + H₂O', 'n'], ['H₂SO₄ + 2NH₃ → (NH₄)₂SO₄', 'n', 'Ammonia acts as a base, giving the fertilizer ammonium sulfate.']].map((x, i) => ({ id: 'r' + i, text: x[0], bin: x[1], why: x[2] || '' })) }); }
};
IX.u15collide = {
  title: 'Collision theory in action', code: ['C15.2'], activity: ['C15-A5'], assess: ['C15-S3'],
  goal: 'Change the temperature and add a catalyst. Watch how many collisions succeed.',
  notice: 'Raising the temperature increases collisions a little but successful collisions a lot. A catalyst lowers the energy bar, so more collisions succeed at the same temperature.',
  alt: '<p>At 20 °C about 10% of collisions have enough energy; at 60 °C about 30%; with a catalyst at 20 °C about 35%. Successful collisions flash orange and make product particles.</p>',
  init(body) {
    const cv = H.canvas(body, 520, 260, 'Moving particles colliding'); const N = 36, P = []; let T = 20, cat = false, ok = 0, all = 0, t0 = performance.now();
    for (let i = 0; i < N; i++) P.push({ x: 30 + Math.random() * 460, y: 30 + Math.random() * 200, a: Math.random() * 6.28, kind: i % 2, flash: 0 });
    body.insertAdjacentHTML('beforeend', '<div class="ctl"><button type="button" class="btn" data-cat aria-pressed="false">Add catalyst</button></div><div class="sl-h"></div><p class="readout" aria-live="polite"></p>');
    H.sliders(H.$('.sl-h', body), [{ k: 't', label: 'Temperature', min: 0, max: 100, step: 10, v: 20, unit: '°C' }], v => { T = v.t; ok = 0; all = 0; t0 = performance.now(); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = !cat; b.setAttribute('aria-pressed', String(cat)); b.textContent = cat ? 'Remove catalyst' : 'Add catalyst'; ok = 0; all = 0; t0 = performance.now(); });
    const Ea = () => cat ? 0.75 : 1.6;
    const frame = () => {
      const g = cv.g, sp = 1 + T / 40; g.fillStyle = cv.css('--surf'); g.fillRect(0, 0, 520, 260);
      P.forEach(p => { p.x += Math.cos(p.a) * sp; p.y += Math.sin(p.a) * sp; if (p.x < 12 || p.x > 508) p.a = Math.PI - p.a; if (p.y < 12 || p.y > 248) p.a = -p.a; });
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const a = P[i], b = P[j]; if (a.kind === b.kind || a.kind === 2 || b.kind === 2) continue; if (Math.hypot(a.x - b.x, a.y - b.y) < 18) { all++; const e = -Math.log(Math.random()) * (T + 273) / 293; if (e > Ea()) { ok++; a.kind = 2; b.kind = 2; a.flash = b.flash = 12; } a.a += Math.PI / 2; b.a -= Math.PI / 2; } }
      P.forEach(p => { g.beginPath(); g.arc(p.x, p.y, 9, 0, 7); g.fillStyle = p.flash > 0 ? '#f08a24' : p.kind === 2 ? '#1f8a5b' : p.kind ? '#2f6fd0' : '#d23b2f'; g.fill(); if (p.flash > 0) p.flash--; });
      if (P.filter(p => p.kind === 2).length > N * 0.7) P.forEach((p, i) => { p.kind = i % 2; });
      const sec = (performance.now() - t0) / 1000; H.$('.readout', body).innerHTML = `Collisions: <b>${all}</b> · successful: <b>${ok}</b> (${all ? Math.round(ok / all * 100) : 0}%) in ${sec.toFixed(0)} s`;
    };
    if (H.reduce()) { frame(); H.$('.readout', body).textContent = 'Animation is off in Lite mode. At higher temperature, or with a catalyst, a larger share of collisions succeed.'; } else cv.run(frame);
    return { destroy() { cv.destroy(); } };
  }
};
IX.u15lab = {
  title: 'Virtual lab: how fast is the gas made?', code: ['C15.2'], activity: ['C15-A4', 'C15-A6'], assess: ['C15-S2', 'C15-S4'],
  goal: 'Choose an experiment and conditions, run it, and compare the gas–time curves. Earlier runs stay on the graph.',
  notice: 'A steeper start means a faster rate. With the same amount of reactant the curves end at the same volume; only the speed changes.',
  alt: '<p>Experiment 1: 2 g calcium carbonate with excess dilute hydrochloric acid, collecting about 480 cm³ CO₂. Powder reacts about 6 times faster than a lump; raising the temperature from 20 °C to 40 °C about quadruples the rate. Experiment 2: hydrogen peroxide decomposes very slowly alone; adding manganese(IV) oxide makes oxygen form in under a minute, and the catalyst is not used up.</p>',
  init(body) {
    let ex = 'A', runs = [];
    body.innerHTML = `${H.seg('lx', [['A', 'Marble chips and acid'], ['B', 'Hydrogen peroxide and catalyst']], 'A')}<div class="cfg"></div><div class="ctl"><button type="button" class="btn pri" data-a="run">Run</button><button type="button" class="btn" data-a="clr">Clear graph</button></div><div class="plot"></div><p class="readout" aria-live="polite"></p>`;
    let st = {};
    const cfg = () => { const c = H.$('.cfg', body); c.innerHTML = ex === 'A' ? `<div class="field"><span class="lbl">Calcium carbonate as</span>${H.seg('sz', [['lump', 'One lump'], ['chips', 'Small chips'], ['powder', 'Powder']], 'chips')}</div><div class="slh"></div>` : `<div class="field"><span class="lbl">Catalyst</span>${H.seg('cat', [['none', 'None'], ['mno2', 'Manganese(IV) oxide'], ['liver', 'Fresh potato (enzyme catalase)']], 'none')}</div><div class="slh"></div>`; st = ex === 'A' ? { sz: 'chips', T: 20, c: 1 } : { cat: 'none', T: 20 }; H.sliders(H.$('.slh', c), ex === 'A' ? [{ k: 'T', label: 'Temperature', min: 10, max: 60, step: 10, v: 20, unit: '°C' }, { k: 'c', label: 'Acid concentration', min: 0.5, max: 2, step: 0.5, v: 1, unit: 'mol/dm³', fmt: x => x.toFixed(1) }] : [{ k: 'T', label: 'Temperature', min: 10, max: 50, step: 10, v: 20, unit: '°C' }], v => Object.assign(st, v)); H.segWire(c, 'sz', v => { st.sz = v; }); H.segWire(c, 'cat', v => { st.cat = v; }); };
    const plot = () => { H.$('.plot', body).innerHTML = runs.length ? H.lineChart({ series: runs.map((r, i) => ({ name: r.name, pts: r.pts, dots: false, color: H.C[i % 7], dash: i < runs.length - 1 })), x: { label: 'Time (s)', min: 0, max: 300, step: 60 }, y: { label: 'Gas collected (cm³)', min: 0, max: 500, step: 100 }, label: 'Gas volume against time' }) : ''; };
    H.segWire(body, 'lx', v => { ex = v; runs = []; cfg(); plot(); H.$('.readout', body).textContent = ''; });
    body.addEventListener('click', e => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'clr') { runs = []; plot(); return; }
      let k, V, name;
      if (ex === 'A') { const sa = { lump: 1, chips: 3, powder: 18 }[st.sz]; k = 0.004 * sa * st.c * Math.pow(2, (st.T - 20) / 10); V = 480; name = `${st.sz}, ${st.T} °C, ${st.c.toFixed(1)} M`; }
      else { const f = { none: 0.02, mno2: 6, liver: 3 }[st.cat]; k = 0.004 * f * Math.pow(2, (st.T - 20) / 10); V = 240; name = `${({ none: 'no catalyst', mno2: 'MnO₂', liver: 'potato' })[st.cat]}, ${st.T} °C`; }
      const pts = []; for (let t = 0; t <= 300; t += 10) pts.push([t, +(V * (1 - Math.exp(-k * t))).toFixed(1)]);
      runs.push({ name, pts }); if (runs.length > 5) runs.shift(); plot();
      H.$('.readout', body).innerHTML = `Rate in the first 10 s: <b>${(pts[1][1] / 10).toFixed(1)} cm³/s</b> · gas after 60 s: <b>${pts[6][1]} cm³</b>`;
    });
    cfg();
  }
};
IX.u15predict = {
  title: 'Predict the faster reaction', code: ['C15.2'], activity: ['C15-A6'], assess: ['C15-S4'],
  goal: 'For each pair, choose the faster reaction and the factor responsible.',
  notice: 'Every answer comes back to collisions: more frequent, or more energetic, or an easier path.',
  alt: '<p>Powdered sugar dissolves faster than a sugar cube (surface area). Milk sours faster in summer (temperature). Hydrogen peroxide releases oxygen faster with MnO₂ (catalyst). Dal cooks faster in a pressure cooker (higher temperature from higher pressure). A newspaper yellows faster in sunlight (light).</p>',
  init(body) { H.mcqSet(body, [
    { q: 'Which dissolves and reacts faster in your stomach: a whole tablet or the same tablet crushed?', options: ['Whole tablet, because of surface area', 'Crushed tablet, because of surface area', 'Whole tablet, because of temperature', 'They are the same'], answer: 1, why: 'Crushing increases the surface exposed to stomach fluids.' },
    { q: 'Milk left out sours in one day in Biratnagar’s summer but lasts longer in Jumla’s winter. Why?', options: ['Light', 'Temperature', 'Catalyst', 'Pressure'], answer: 1, why: 'Higher temperature speeds up the reactions of the bacteria that sour milk.' },
    { q: 'Dal cooks faster in a pressure cooker, especially in Kathmandu, mainly because…', options: ['pressure increases the surface area of the dal', 'higher pressure raises the boiling point, so the water is hotter', 'the steel is a catalyst', 'light enters the cooker'], answer: 1, why: 'Water boils at about 95 °C in Kathmandu but about 115–120 °C inside a pressure cooker; the higher temperature speeds up cooking.' },
    { q: 'Hydrogen peroxide barely fizzes, but bubbles rapidly when a pinch of manganese(IV) oxide is added. The MnO₂ is…', options: ['a reactant used up', 'a catalyst', 'a product', 'an inhibitor'], answer: 1, why: 'It speeds up the decomposition and can be recovered unchanged.' },
    { q: 'An old newspaper left in sunlight turns yellow faster than one in a drawer. The factor is…', options: ['Light', 'Pressure', 'Catalyst', 'Concentration'], answer: 0, why: 'Light provides the energy for reactions in the paper fibres.' }
  ]); }
};
/* ==================== UNIT 15 END ==================== */
