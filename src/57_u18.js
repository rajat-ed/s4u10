/* ==================== UNIT 18 START: Hydrocarbons and Alcohols (C18.1–C18.2, 6 hours) ==================== */
/* Structural formula drawn from a chain: n carbons, bond orders between them, carbons carrying –OH */
H.structSVG = (n, bonds, oh = []) => {
  const dx = 70, x0 = 60, y = 70, W = x0 * 2 + dx * (n - 1); let s = '';
  const at = (x, yy, t) => `<text x="${x}" y="${yy + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">${t}</text>`;
  const ln = (x1, y1, x2, y2, k = 1) => { let r = ''; for (let i = 0; i < k; i++) { const o = (i - (k - 1) / 2) * 5, h = y1 === y2; r += `<line x1="${x1 + (h ? 0 : o)}" y1="${y1 + (h ? o : 0)}" x2="${x2 + (h ? 0 : o)}" y2="${y2 + (h ? o : 0)}" stroke="var(--ink)" stroke-width="2"/>`; } return r; };
  for (let i = 0; i < n; i++) {
    const x = x0 + i * dx; s += at(x, y, 'C');
    if (i < n - 1) s += ln(x + 12, y, x + dx - 12, y, bonds[i]);
    let used = (i > 0 ? bonds[i - 1] : 0) + (i < n - 1 ? bonds[i] : 0) + (oh.includes(i) ? 1 : 0), hs = 4 - used;
    const spots = []; if (i === 0) spots.push('L'); if (i === n - 1) spots.push('R'); spots.push('U', 'D');
    if (oh.includes(i)) { s += ln(x, y + 12, x, y + 38) + at(x, y + 50, 'O') + ln(x + 10, y + 50, x + 26, y + 50) + at(x + 36, y + 50, 'H'); spots.splice(spots.indexOf('D'), 1); }
    spots.slice(0, hs).forEach(p => { if (p === 'U') s += ln(x, y - 12, x, y - 38) + at(x, y - 50, 'H'); if (p === 'D') s += ln(x, y + 12, x, y + 38) + at(x, y + 50, 'H'); if (p === 'L') s += ln(x - 12, y, x - 38, y) + at(x - 50, y, 'H'); if (p === 'R') s += ln(x + 12, y, x + 38, y) + at(x + 50, y, 'H'); });
  }
  return `<svg viewBox="-10 0 ${W + 30} 140" role="img" aria-label="Structural formula">${s}</svg>`;
};
H.HC = [
  ['methane', 'Methane', 'CH₄', 1, [], [], 'Alkane (saturated)'], ['ethane', 'Ethane', 'C₂H₆', 2, [1], [], 'Alkane (saturated)'], ['propane', 'Propane', 'C₃H₈', 3, [1, 1], [], 'Alkane (saturated)'], ['butane', 'n-Butane', 'C₄H₁₀', 4, [1, 1, 1], [], 'Alkane (saturated)'],
  ['ethene', 'Ethene', 'C₂H₄', 2, [2], [], 'Alkene (unsaturated)'], ['propene', 'Propene', 'C₃H₆', 3, [2, 1], [], 'Alkene (unsaturated)'], ['ethyne', 'Ethyne', 'C₂H₂', 2, [3], [], 'Alkyne (unsaturated)'], ['propyne', 'Propyne', 'C₃H₄', 3, [3, 1], [], 'Alkyne (unsaturated)'],
  ['methanol', 'Methanol', 'CH₃OH', 1, [], [0], 'Monohydric alcohol'], ['ethanol', 'Ethanol', 'C₂H₅OH', 2, [1], [1], 'Monohydric alcohol'], ['glycol', 'Ethane-1,2-diol (glycol)', 'C₂H₄(OH)₂', 2, [1], [0, 1], 'Dihydric alcohol'], ['glycerol', 'Propane-1,2,3-triol (glycerol)', 'C₃H₅(OH)₃', 3, [1, 1], [0, 1, 2], 'Trihydric alcohol']];

UNITS[17] = {
  n: 18, title: 'Hydrocarbons and Alcohols',
  lessons: [
    { id: 'u18-l1', num: '18.1', title: 'Saturated and unsaturated hydrocarbons', curriculum: ['C18.1'],
      keys: ['Hydrocarbons contain only carbon and hydrogen.', 'Alkanes (CₙH₂ₙ₊₂): only single C–C bonds, saturated. Alkenes (CₙH₂ₙ): a double bond. Alkynes (CₙH₂ₙ₋₂): a triple bond. Both are unsaturated.', 'Names: meth- (1 C), eth- (2), prop- (3), but- (4) + -ane, -ene or -yne.'],
      blocks: [
        { think: 'Carbon has four outer electrons and hydrogen one. How many hydrogens can one carbon hold when it is joined to nothing else? Work it out, then read on.' },
        { p: '[[Hydrocarbons]] are compounds made of only carbon and hydrogen. Carbon forms four covalent bonds by sharing its four outer electrons, and it can bond to other carbon atoms in chains, which is why there are millions of carbon compounds. In a Lewis dot diagram each shared pair of electrons is one bond.' },
        { ix: 'u18mol3D' },
        { table: { caption: 'Kinds of hydrocarbon', head: ['Family', 'Bond between carbons', 'General formula', 'Saturated?', 'Example'], rows: [['[[Alkane|Alkanes]]', 'All single (one shared pair)', 'CₙH₂ₙ₊₂', 'Saturated: every carbon holds as many H as possible', 'Methane CH₄, ethane C₂H₆'], ['[[Alkene|Alkenes]]', 'At least one double (two shared pairs)', 'CₙH₂ₙ', 'Unsaturated', 'Ethene C₂H₄'], ['[[Alkyne|Alkynes]]', 'At least one triple (three shared pairs)', 'CₙH₂ₙ₋₂', 'Unsaturated', 'Ethyne C₂H₂']] } },
        { p: 'In [[IUPAC]] names, a **prefix** gives the number of carbon atoms and a **suffix** gives the family: **meth-** 1, **eth-** 2, **prop-** 3, **but-** 4; **-ane** for alkanes, **-ene** for alkenes, **-yne** for alkynes. So C₃H₈ is prop + ane = propane. “n-Butane” is the straight-chain form of C₄H₁₀.' },
        { ix: 'u18builder' },
        { fig: 'methane_rep', h: 160, cap: 'Methane shown four ways: molecular formula, structural formula, ball-and-stick and space-filling models.' }
      ] },
    { id: 'u18-l2', num: '18.2', title: 'Uses of methane, ethane, propane and butane', curriculum: ['C18.1'],
      keys: ['Methane: biogas and natural gas for cooking, lighting and power.', 'Propane and butane: liquefied petroleum gas (LPG) for cooking; butane in lighters.', 'Ethane: raw material for ethene and plastics.'],
      blocks: [
        { think: 'Household biogas plants in the Terai turn cow dung into cooking gas. Which hydrocarbon burns in a biogas stove? Decide, then read on.' },
        { table: { caption: 'Uses of simple alkanes', head: ['Hydrocarbon', 'State at room temperature', 'Main uses'], rows: [['Methane', 'Gas', 'Main part (50–70%) of biogas from dung and kitchen waste; natural gas and CNG for cooking, heating, power stations and vehicles; making hydrogen and fertilizer'], ['Ethane', 'Gas', 'Cracked to make ethene, from which polythene and other plastics are made; fuel'], ['Propane', 'Gas (liquefies under pressure)', 'With butane, the LPG in cooking-gas cylinders; heaters and blowtorches'], ['n-Butane', 'Gas (liquefies easily)', 'LPG cooking gas; fuel in cigarette lighters and camping stoves']] } },
        { p: 'All alkanes burn in air with a hot, clean flame, giving carbon dioxide and water: **CH₄ + 2O₂ → CO₂ + 2H₂O**. With too little air they also make poisonous **carbon monoxide**, so stoves and heaters must be used only with good ventilation. LPG has a strong-smelling chemical added so that leaks can be noticed.' },
        { figs: ['butane_lighter', 'acetylene'], h: 200, cap: 'Liquid butane in a disposable lighter, and the very hot flame of burning ethyne (acetylene), used in welding.' },
        { ix: 'u18burn' }
      ] },
    { id: 'u18-l3', num: '18.3', title: 'Alcohols', curriculum: ['C18.2'],
      keys: ['Alcohols contain the functional group **–OH** (hydroxyl) in place of a hydrogen of a hydrocarbon.', 'Monohydric (one –OH): methanol, ethanol. Dihydric (two): glycol. Trihydric (three): glycerol.', 'Methanol is highly poisonous: even small amounts cause blindness or death.'],
      blocks: [
        { think: 'Hand sanitiser and antifreeze in a car radiator are both alcohols. Is every alcohol safe to drink? Decide, then read on.' },
        { p: 'A [[functional group]] is an atom or group of atoms that gives a family of compounds its typical properties. [[Alcohols]] are compounds in which one or more hydrogen atoms of a hydrocarbon are replaced by the **hydroxyl group, –OH**. Their names end in **-ol**: methane → methanol.' },
        { p: 'Alcohols are classified by the number of –OH groups in one molecule: **monohydric** (one), **dihydric** (two) and **trihydric** (three).' },
        { ix: 'u18alcohols' },
        { table: { caption: 'Four important alcohols', head: ['Alcohol', 'Formula', 'Type', 'Uses'], rows: [['Methanol (methyl alcohol)', 'CH₃OH', 'Monohydric', 'Solvent for paints and varnish; fuel; making formaldehyde and plastics. **Highly poisonous**: 10 mL can cause permanent blindness and 30 mL can kill.'], ['Ethanol (ethyl alcohol)', 'C₂H₅OH', 'Monohydric', 'Hand sanitisers and antiseptics (60–80%); solvent for medicines and perfumes; fuel and fuel blends; liquid in alcohol thermometers; present in alcoholic drinks, which harm health'], ['Ethane-1,2-diol (glycol)', 'C₂H₄(OH)₂', 'Dihydric', 'Antifreeze and coolant in vehicle radiators; making polyester fibres and PET bottles. Poisonous.'], ['Propane-1,2,3-triol (glycerol)', 'C₃H₅(OH)₃', 'Trihydric', 'Moisturisers, soaps and toothpaste; cough syrups and medicines; food sweetener; making nitroglycerine for explosives and heart medicine']] } },
        { p: 'Methanol looks and smells like ethanol. Illegally made or diluted spirits sometimes contain methanol, and such poisonings have killed people in many countries. Industrial methylated spirit is deliberately made poisonous and coloured so that it is not drunk.' },
        { ix: 'u18sort' }
      ] }
  ],
  glossary: [
    { term: 'Hydrocarbons', def: 'Compounds made of carbon and hydrogen only.', also: ['hydrocarbon'] },
    { term: 'Saturated hydrocarbon', def: 'A hydrocarbon with only single bonds between carbon atoms (an alkane).' },
    { term: 'Unsaturated hydrocarbon', def: 'A hydrocarbon with at least one double or triple bond between carbon atoms.' },
    { term: 'Alkane', def: 'A saturated hydrocarbon with general formula CₙH₂ₙ₊₂.', also: ['alkanes'] },
    { term: 'Alkene', def: 'An unsaturated hydrocarbon with a carbon–carbon double bond, CₙH₂ₙ.', also: ['alkenes'] },
    { term: 'Alkyne', def: 'An unsaturated hydrocarbon with a carbon–carbon triple bond, CₙH₂ₙ₋₂.', also: ['alkynes'] },
    { term: 'IUPAC', def: 'International Union of Pure and Applied Chemistry, which sets the rules for naming compounds.' },
    { term: 'Structural formula', def: 'A drawing showing how the atoms in a molecule are joined.' },
    { term: 'Functional group', def: 'An atom or group of atoms that gives a family of compounds its characteristic properties.' },
    { term: 'Alcohols', def: 'Compounds containing one or more hydroxyl (–OH) groups attached to carbon.', also: ['alcohol'] },
    { term: 'Hydroxyl group', def: 'The –OH functional group of alcohols.' },
    { term: 'LPG', def: 'Liquefied petroleum gas: mainly propane and butane, used for cooking.' },
    { term: 'Biogas', def: 'A fuel gas, mostly methane, made by bacteria breaking down dung and other waste without air.' }
  ],
  formulas: [
    { l: 'u18-l1', codes: ['C18.1'], name: 'General formulae', f: 'alkane CₙH₂ₙ₊₂; alkene CₙH₂ₙ; alkyne CₙH₂ₙ₋₂' },
    { l: 'u18-l1', codes: ['C18.1'], name: 'IUPAC prefixes', f: 'meth 1, eth 2, prop 3, but 4' },
    { l: 'u18-l2', codes: ['C18.1'], name: 'Burning methane', f: 'CH₄ + 2O₂ → CO₂ + 2H₂O' }
  ],
  mistakes: [
    { l: 'u18-l1', codes: ['C18.1'], title: 'Methene and methyne', text: 'A double or triple bond needs two carbon atoms, so the simplest alkene is ethene and the simplest alkyne is ethyne.' },
    { l: 'u18-l1', codes: ['C18.1'], title: 'Five bonds on carbon', text: 'Every carbon has exactly four bonds. Count each double bond as two and each triple bond as three.' },
    { l: 'u18-l3', codes: ['C18.2'], title: 'Alcohols are bases because of OH', text: 'The –OH in alcohols is a covalent hydroxyl group, not a hydroxide ion; alcohols are not alkalis.' },
    { l: 'u18-l3', codes: ['C18.2'], title: 'All alcohols are drinkable', text: 'Methanol and glycol are poisonous; even ethanol in drinks harms the liver, brain and heart.' }
  ],
  worked: [
    { title: 'Name and classify', q: 'Name and classify C₃H₈, C₃H₆ and C₂H₂.', steps: ['C₃H₈ fits CₙH₂ₙ₊₂ (n = 3): **propane**, an alkane, saturated.', 'C₃H₆ fits CₙH₂ₙ: **propene**, an alkene, unsaturated.', 'C₂H₂ fits CₙH₂ₙ₋₂: **ethyne**, an alkyne, unsaturated.'] },
    { title: 'Formula from name', q: 'Write the molecular formula of butane and of ethene.', steps: ['Butane: but = 4 C, alkane → C₄H₂ₓ₄₊₂ = **C₄H₁₀**.', 'Ethene: eth = 2 C, alkene → C₂H₂ₓ₂ = **C₂H₄**.'] },
    { title: 'Type of alcohol', q: 'Classify glycerol and explain.', steps: ['Glycerol is propane-1,2,3-triol: C₃H₅(OH)₃.', 'Each molecule has **three –OH** groups, so it is a **trihydric** alcohol.'] }
  ],
  practice: [
    { id: 'u18-q1', type: 'mcq', codes: ['C18.1'], ca: true, q: 'Which is an unsaturated hydrocarbon?', options: ['Methane', 'Propane', 'Ethene', 'Butane'], answer: 2, fbOk: 'Correct. Ethene has a C=C double bond.', fbNo: 'Not quite. Methane, propane and butane are alkanes (saturated). Ethene has a double bond.' },
    { id: 'u18-q2', type: 'short', m: 3, codes: ['C18.1'], ca: true, q: 'Write the IUPAC names and structural formulae of the alkanes with one, two and three carbon atoms.', model: 'Methane CH₄ (one C with four H); ethane C₂H₆ (H₃C–CH₃); propane C₃H₈ (H₃C–CH₂–CH₃), each drawn with all C–H bonds shown.', points: ['One mark each for name with correct structure.'] },
    { id: 'u18-q3', type: 'mcq', codes: ['C18.1'], q: 'The molecular formula of n-butane is…', options: ['C₄H₈', 'C₄H₁₀', 'C₄H₆', 'C₃H₈'], answer: 1, fbOk: 'Correct. CₙH₂ₙ₊₂ with n = 4.', fbNo: 'Not quite. Butane is an alkane: C₄H₂ₓ₄₊₂ = C₄H₁₀.' },
    { id: 'u18-q4', type: 'short', m: 2, codes: ['C18.1'], ca: true, q: 'Differentiate between saturated and unsaturated hydrocarbons with one example each.', model: 'Saturated: only single C–C bonds, general formula CₙH₂ₙ₊₂, less reactive; e.g. ethane. Unsaturated: at least one double or triple C–C bond, more reactive; e.g. ethene or ethyne.', points: ['Difference (1).', 'Examples (1).'] },
    { id: 'u18-q5', type: 'short', m: 2, codes: ['C18.1'], ca: true, q: 'Write one use each of methane, ethane, propane and butane.', model: 'Methane: biogas/natural gas fuel. Ethane: making ethene and plastics. Propane: LPG cooking gas. Butane: LPG and lighters.', points: ['Half a mark for each correct use.'] },
    { id: 'u18-q6', type: 'tf', codes: ['C18.1'], q: 'Biogas consists mainly of methane.', answer: true, fbOk: 'Correct. Usually 50–70%.', fbNo: 'Not quite. Methane makes up most of biogas.' },
    { id: 'u18-q7', type: 'mcq', codes: ['C18.2'], ca: true, q: 'Glycerol is a…', options: ['monohydric alcohol', 'dihydric alcohol', 'trihydric alcohol', 'hydrocarbon'], answer: 2, fbOk: 'Correct. Three –OH groups.', fbNo: 'Not quite. Glycerol, C₃H₅(OH)₃, has three –OH groups: trihydric.' },
    { id: 'u18-q8', type: 'short', m: 3, codes: ['C18.2'], ca: true, q: 'What is an alcohol? Write its functional group and classify alcohols with examples.', model: 'An alcohol is a compound in which one or more H atoms of a hydrocarbon are replaced by –OH. Functional group: hydroxyl (–OH). Monohydric: methanol, ethanol; dihydric: glycol; trihydric: glycerol.', points: ['Definition and –OH (1).', 'Three types (1).', 'Examples (1).'] },
    { id: 'u18-q9', type: 'short', m: 2, codes: ['C18.2'], q: 'Write one use each of ethanol and glycol.', model: 'Ethanol: hand sanitiser, solvent, fuel, thermometers. Glycol: antifreeze in radiators, making polyester.', points: ['Ethanol use (1).', 'Glycol use (1).'] },
    { id: 'u18-q10', type: 'mcq', codes: ['C18.2'], ca: true, q: 'Which alcohol can cause blindness if swallowed even in small amounts?', options: ['Glycerol', 'Ethanol', 'Methanol', 'None of them'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. Methanol is highly poisonous; it attacks the optic nerve.' }
  ],
  tasks: [],
  revision: { codes: ['C18.1', 'C18.2'], groups: [
    { h: 'Hydrocarbons', points: ['Alkane CₙH₂ₙ₊₂ (single); alkene CₙH₂ₙ (double); alkyne CₙH₂ₙ₋₂ (triple).', 'meth 1, eth 2, prop 3, but 4 + ane/ene/yne.', 'CH₄, C₂H₆, C₃H₈, C₄H₁₀; C₂H₄; C₂H₂.'] },
    { h: 'Uses', points: ['Methane: biogas, natural gas. Ethane: plastics. Propane, butane: LPG, lighters.'] },
    { h: 'Alcohols', points: ['–OH functional group; names end -ol.', 'Mono: methanol, ethanol. Di: glycol. Tri: glycerol.', 'Methanol poisonous; ethanol sanitiser; glycol antifreeze; glycerol cosmetics.'] }] }
};

IX.u18mol3D = {
  title: 'Molecules in 3D', code: ['C18.1', 'C18.2'], tag: '3D', activity: ['C18-A1', 'C18-A2'], assess: ['C18-S1'],
  goal: 'Choose a molecule and turn it to see how its atoms are arranged in space.',
  notice: 'Single-bonded carbons point their four bonds to the corners of a tetrahedron; a double bond makes a flat shape and a triple bond a straight line.',
  alt: '<p>Methane: carbon at the centre of a tetrahedron of four hydrogens (bond angle 109.5°). Ethene: flat, angles about 120°, a double bond between the carbons. Ethyne: straight line, triple bond. Alcohols have an –OH group with oxygen (red) bonded to carbon.</p>',
  init(body) {
    let cur = 'methane', setMol = null;
    const sel = `<div class="field"><label for="u18m">Molecule</label><select id="u18m">${H.HC.map(h => `<option value="${h[0]}">${h[1]} (${h[2]})</option>`).join('')}</select></div>`;
    const fallback = (el, why) => { el.innerHTML = `<p class="mut">${H.esc(why)}</p><div class="sim fb2">${H.molSVG(cur)}</div>`; };
    body.innerHTML = sel + '<div class="s3h"></div>';
    const h = Scene3D.mount(H.$('.s3h', body), { hint: 'Tap Interact, then drag to turn the molecule.', fallback, camZ: 8,
      build(THREE, root, cam, info) { setMol = name => { while (root.children.length) root.remove(root.children[0]); root.add(H.molGroup(THREE, name)); const d = H.HC.find(x => x[0] === name); info.innerHTML = `<strong>${d[1]}</strong> ${d[2]} · ${d[6]}`; }; setMol(cur); return { tick() { root.rotation.y += 0.004; }, zMin: 4, zMax: 14 }; } });
    body.addEventListener('change', e => { if (e.target.id !== 'u18m') return; cur = e.target.value; if (setMol) setMol(cur); const f = H.$('.fb2', body); if (f) f.innerHTML = H.molSVG(cur); });
    return h;
  }
};
IX.u18builder = {
  title: 'Name builder: carbons and bonds', code: ['C18.1'], activity: ['C18-A2', 'C18-A3'], assess: ['C18-S2'],
  goal: 'Choose the number of carbons and the bond type to build a hydrocarbon. Read its name, formula and structure.',
  notice: 'Each extra shared pair between the carbons removes two hydrogens. A double or triple bond needs at least two carbons.',
  alt: '<p>1 C single: methane CH₄. 2 C: ethane C₂H₆, ethene C₂H₄, ethyne C₂H₂. 3 C: propane C₃H₈, propene C₃H₆, propyne C₃H₄. 4 C single: butane C₄H₁₀.</p>',
  init(body) {
    let n = 2, b = 1;
    body.innerHTML = `${H.seg('nc', [[1, '1 carbon'], [2, '2'], [3, '3'], [4, '4']], n)} ${H.seg('bt', [[1, 'Single'], [2, 'Double'], [3, 'Triple']], b)}<div class="sim"></div><div class="out" aria-live="polite"></div>`;
    const P = ['', 'meth', 'eth', 'prop', 'but'], S = ['', 'ane', 'ene', 'yne'];
    const draw = () => {
      if (n === 1 && b > 1) { H.$('.sim', body).innerHTML = ''; H.$('.out', body).innerHTML = '<div class="fb no">A double or triple bond joins two carbon atoms, so it needs at least 2 carbons.</div>'; return; }
      if (n === 4 && b > 1) { H.$('.sim', body).innerHTML = H.structSVG(4, [b, 1, 1]); }
      else H.$('.sim', body).innerHTML = H.structSVG(n, Array.from({ length: n - 1 }, (_, i) => i === 0 ? b : 1));
      const hN = 2 * n + 2 - 2 * (b - 1), name = (n === 4 && b > 1 ? 'but-1-' : P[n]) + S[b], sub = x => String(x).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
      H.$('.out', body).innerHTML = `<dl class="kv"><dt>Name</dt><dd><strong>${n === 4 && b === 1 ? 'n-butane' : name}</strong>${n === 4 && b > 1 ? ' (beyond the curriculum)' : ''}</dd><dt>Formula</dt><dd>C${n > 1 ? sub(n) : ''}H${sub(hN)}</dd><dt>Family</dt><dd>${b === 1 ? 'Alkane: saturated' : b === 2 ? 'Alkene: unsaturated' : 'Alkyne: unsaturated'}</dd><dt>Bond</dt><dd>${n > 1 ? ['', 'single (1 shared pair)', 'double (2 shared pairs)', 'triple (3 shared pairs)'][b] : '–'}</dd></dl>`;
    };
    H.segWire(body, 'nc', v => { n = +v; draw(); }); H.segWire(body, 'bt', v => { b = +v; draw(); }); draw();
  }
};
IX.u18burn = {
  title: 'Complete or incomplete burning?', code: ['C18.1'], assess: ['C18-S2'],
  goal: 'Open the air hole of a burner and compare the flame and products.',
  notice: 'Plenty of oxygen gives a hot blue flame and only CO₂ and water. Too little gives a yellow, sooty flame and poisonous carbon monoxide.',
  alt: '<p>With the air hole open: blue flame, CH₄ + 2O₂ → CO₂ + 2H₂O. With little air: yellow sooty flame, carbon (soot) and carbon monoxide form, for example 2CH₄ + 3O₂ → 2CO + 4H₂O. Carbon monoxide is colourless, odourless and deadly in closed rooms.</p>',
  init(body) {
    body.innerHTML = '<div class="sim"></div><p class="readout" aria-live="polite"></p>';
    H.sliders(body, [{ k: 'a', label: 'Air hole opening', min: 0, max: 100, step: 10, v: 100, unit: '%' }], v => {
      const f = v.a / 100, col = `rgb(${Math.round(250 - f * 200)},${Math.round(180 - f * 40)},${Math.round(40 + f * 200)})`;
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 240" role="img" aria-label="Flame with air hole ${v.a} percent open"><rect x="240" y="160" width="40" height="70" fill="var(--mut)"/><rect x="${246}" y="190" width="${28 * f + 2}" height="10" fill="#222"/><path d="M260 ${40 + (1 - f) * 0} C ${230 - (1 - f) * 20} 110, 230 150, 260 158 C 290 150, ${290 + (1 - f) * 20} 110, 260 ${40}Z" fill="${col}" opacity=".9"/>${f < 0.5 ? Array.from({ length: 8 }, (_, i) => `<circle cx="${245 + i * 4}" cy="${30 - i * 3}" r="${3 + i % 2}" fill="#333" opacity="${(0.6 - f).toFixed(2)}"/>`).join('') : ''}</svg>`;
      H.$('.readout', body).innerHTML = f >= 0.6 ? 'Blue, hot, clean flame. <b>Complete burning</b>: CH₄ + 2O₂ → CO₂ + 2H₂O.' : `Yellow, smoky flame. <b>Incomplete burning</b>: soot and poisonous <b>carbon monoxide</b> form. Always ventilate when using gas stoves and heaters.`;
    });
  }
};
IX.u18alcohols = {
  title: 'Alcohol structures', code: ['C18.2'], activity: ['C18-A4'], assess: ['C18-S3'],
  goal: 'Open each alcohol to see its structural formula and count its –OH groups.',
  notice: 'The carbon chain is like the matching alkane; each –OH replaces one hydrogen.',
  alt: '<p>Methanol CH₃OH: one carbon with three H and one OH. Ethanol CH₃CH₂OH: two carbons, one OH. Glycol HOCH₂CH₂OH: two carbons, one OH on each. Glycerol HOCH₂CH(OH)CH₂OH: three carbons, one OH on each.</p>',
  init(body) { H.tabs(body, H.HC.slice(8).map(h => ({ label: h[1].split(' (')[0], html: `<div class="sim">${H.structSVG(h[3], h[4], h[5])}</div><p><strong>${h[1]}</strong>, ${h[2]}: ${h[6].toLowerCase()} (${h[5].length} –OH group${h[5].length > 1 ? 's' : ''}).</p>` }))); }
};
IX.u18sort = {
  title: 'Sort by formula', code: ['C18.1', 'C18.2'], assess: ['C18-S2', 'C18-S3'],
  goal: 'Put each compound in the right family.',
  notice: 'Check for oxygen first: if –OH is present it is an alcohol. Otherwise compare the H count with 2n + 2, 2n and 2n − 2.',
  alt: '<p>Alkanes: CH₄, C₂H₆, C₄H₁₀. Alkenes: C₂H₄, C₃H₆. Alkynes: C₂H₂, C₃H₄. Alcohols: CH₃OH, C₂H₅OH, C₃H₅(OH)₃.</p>',
  init(body) { H.sorter(body, { bins: [{ id: 'a', label: 'Alkane' }, { id: 'e', label: 'Alkene' }, { id: 'y', label: 'Alkyne' }, { id: 'o', label: 'Alcohol' }], items: [['CH₄', 'a'], ['C₂H₆', 'a'], ['C₄H₁₀', 'a'], ['C₂H₄', 'e'], ['C₃H₆', 'e'], ['C₂H₂', 'y'], ['C₃H₄', 'y'], ['CH₃OH', 'o'], ['C₂H₅OH', 'o'], ['C₃H₅(OH)₃', 'o']].map((x, i) => ({ id: 'h' + i, text: x[0], bin: x[1] })) }); }
};
/* ==================== UNIT 18 END ==================== */
