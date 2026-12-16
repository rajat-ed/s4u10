/* ==================== UNIT 16 START: Gases (C16.1–C16.3, 8 hours) ==================== */
UNITS[15] = {
  n: 16, title: 'Gases',
  lessons: [
    { id: 'u16-l1', num: '16.1', title: 'Carbon dioxide: preparation, properties, uses', curriculum: ['C16.1'],
      keys: ['Lab preparation: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂; collected by upward delivery (it is heavier than air).', 'Test: turns lime water milky: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O.', 'Uses: fire extinguishers, soft drinks, dry ice, photosynthesis.'],
      blocks: [
        { think: 'Why is the gas jar for carbon dioxide kept upright, with the delivery tube reaching to the bottom? Decide, then read on.' },
        { p: '[[Carbon dioxide]] (CO₂) makes up about 0.04% of air (427 ppm at Mauna Loa in 2025). In the laboratory it is made by adding **dilute hydrochloric acid** to **marble chips** (calcium carbonate) at room temperature:' },
        { p: '**CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑**' },
        { ix: 'u16co2' },
        { h3: 'Precautions' },
        { list: ['The lower end of the thistle funnel must dip below the acid, or the gas escapes through it.', 'All corks and joints must be airtight.', 'Do not use dilute sulfuric acid: it forms insoluble calcium sulfate, which coats the chips and stops the reaction.', 'The delivery tube should reach the bottom of the gas jar, so CO₂ (heavier than air) pushes the air out upwards.'] },
        { h3: 'Properties' },
        { table: { caption: 'Properties of carbon dioxide', head: ['Physical', 'Chemical'], rows: [['Colourless, odourless gas', 'Acidic oxide: dissolves in water to form weak carbonic acid, CO₂ + H₂O ⇌ H₂CO₃, which turns blue litmus red'], ['About 1.5 times as dense as air', 'Turns lime water milky: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O; excess CO₂ makes it clear again: CaCO₃ + H₂O + CO₂ → Ca(HCO₃)₂'], ['Fairly soluble in water, more so under pressure', 'Does not burn or support ordinary burning, but burning magnesium continues in it: 2Mg + CO₂ → 2MgO + C'], ['Solid CO₂ (dry ice) sublimes at −78.5 °C', 'Reacts with alkalis: CO₂ + 2NaOH → Na₂CO₃ + H₂O']] } },
        { figs: ['dry_ice', 'fizzy'], h: 190, cap: 'Dry ice turning straight into gas, and carbon dioxide escaping from an opened fizzy drink.' },
        { h3: 'Uses' },
        { list: ['Fire extinguishers: heavier than air and does not support burning, so it smothers fires, especially electrical fires.', 'Soft drinks and soda water: dissolved under pressure.', 'Dry ice keeps food and vaccines cold during transport.', 'Plants use it in photosynthesis; it is added to commercial greenhouses.'] }
      ] },
    { id: 'u16-l2', num: '16.2', title: 'Ammonia: preparation, properties, uses', curriculum: ['C16.1'],
      keys: ['Lab preparation: 2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃ (heated); dried over quicklime; collected by downward delivery (it is lighter than air).', 'Tests: pungent smell; turns moist red litmus blue; dense white fumes with HCl.', 'Uses: fertilizers, refrigeration, cleaning agents.'],
      blocks: [
        { think: 'Ammonia is collected in a jar held upside down. Why would that be the right way for this gas? Decide, then read on.' },
        { p: '[[Ammonia]] (NH₃) is made in the laboratory by gently heating a mixture of **ammonium chloride** and **calcium hydroxide** (slaked lime):' },
        { p: '**2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃↑**' },
        { ix: 'u16nh3' },
        { h3: 'Precautions' },
        { list: ['Clamp the test tube with its mouth slightly downward, so water formed does not run back onto the hot glass and crack it.', 'Dry the gas with quicklime (CaO). Concentrated sulfuric acid and anhydrous calcium chloride cannot be used: both react with ammonia.', 'Collect by downward delivery (inverted jar), because ammonia is lighter than air; it is too soluble to collect over water.', 'Do not smell ammonia directly; waft it gently. Work in a well-ventilated room.'] },
        { h3: 'Properties' },
        { table: { caption: 'Properties of ammonia', head: ['Physical', 'Chemical'], rows: [['Colourless gas with a sharp, choking smell', 'Basic: dissolves in water to form ammonium hydroxide, NH₃ + H₂O ⇌ NH₄OH, which turns red litmus blue'], ['Lighter than air (about 0.6 times as dense)', 'Reacts with acids to form ammonium salts: NH₃ + HCl → NH₄Cl (dense white fumes); 2NH₃ + H₂SO₄ → (NH₄)₂SO₄'], ['Extremely soluble in water (about 700 volumes in 1 volume)', 'Burns in oxygen with a yellowish flame: 4NH₃ + 3O₂ → 2N₂ + 6H₂O'], ['Easily liquefied under pressure', 'Does not burn in air']] } },
        { fig: 'ammonia_use', h: 200, cap: 'Ammonia applied directly to farmland as fertilizer, and as a household cleaner.' },
        { h3: 'Uses' },
        { list: ['Making fertilizers such as urea, ammonium sulfate and ammonium nitrate. Nepal imports all its chemical fertilizer, mostly urea made from ammonia.', 'Refrigerant in cold stores and ice factories, because liquid ammonia absorbs a lot of heat as it evaporates.', 'Window and glass cleaners.', 'Making nitric acid, plastics, explosives and dyes.'] },
        { ix: 'u16compare' }
      ] },
    { id: 'u16-l3', num: '16.3', title: 'The greenhouse effect', curriculum: ['C16.2'],
      keys: ['Sunlight passes through the air and warms the Earth; the warm Earth gives out infrared, which greenhouse gases absorb and send back down.', 'The natural greenhouse effect keeps the Earth about 33 °C warmer (about +15 °C instead of −18 °C).', 'Extra greenhouse gases from human activity enhance it, causing global warming.'],
      blocks: [
        { think: 'Inside a plastic greenhouse used for off-season tomatoes, it can be 10 °C warmer than outside. Where does the extra warmth come from? Decide, then read on.' },
        { p: 'A glass or plastic greenhouse lets sunlight in. The plants and soil absorb it and give out heat as long-wave infrared radiation, which cannot easily escape through the plastic, and the warm air is trapped inside. The Earth’s atmosphere acts in a similar way. Some gases, such as **water vapour, carbon dioxide, methane, nitrous oxide** and **CFCs**, let sunlight through but absorb infrared radiation from the warm ground and send part of it back down. This is the [[greenhouse effect]].' },
        { fig: 'ghg', h: 260, cap: 'Greenhouse gases trap part of the heat the Earth radiates, keeping the planet warm enough for life.' },
        { ix: 'u16green' },
        { h3: 'Causes, effects and reduction' },
        { table: { caption: 'Enhanced greenhouse effect', head: ['Causes', 'Effects', 'Reduction'], rows: [['Burning coal, oil, gas and firewood (CO₂)', 'Global warming; heat waves', 'Renewable electricity; electric transport'], ['Deforestation', 'Melting glaciers and snow; rising sea level', 'Protect and plant forests'], ['Flooded rice fields, cattle and landfills (CH₄)', 'Changing rainfall: floods and droughts', 'Better rice-field and waste management; biogas'], ['Chemical fertilizers (N₂O)', 'Spread of diseases such as dengue to new areas', 'Careful fertilizer use; compost'], ['Leaking refrigerants (CFCs and HFCs)', 'Loss of species and crop damage', 'Recover old refrigerants; ozone-safe alternatives']] } }
      ] },
    { id: 'u16-l4', num: '16.4', title: 'Acid rain', curriculum: ['C16.3'],
      keys: ['Clean rain is slightly acidic (pH about 5.6) because CO₂ dissolves: CO₂ + H₂O → H₂CO₃.', 'Sulfur dioxide from burning fuels forms sulfurous and sulfuric acids: SO₂ + H₂O → H₂SO₃; 2SO₂ + O₂ → 2SO₃; SO₃ + H₂O → H₂SO₄.', 'Acid rain corrodes buildings, metals and monuments and harms forests, soil and lakes.'],
      blocks: [
        { think: 'Some carved stone and metal at old temples look worn and dull. Could rain be partly to blame? Decide, then read on.' },
        { p: 'Even clean rain is slightly acidic because carbon dioxide dissolves in it to form weak **carbonic acid**: CO₂ + H₂O → H₂CO₃, giving a pH of about 5.6. [[Acid rain]] is rain, snow or fog with a pH below about 5.6, made more acidic by sulfur dioxide (and nitrogen oxides) from burning coal, diesel and other fuels in factories, brick kilns, vehicles and power stations.' },
        { ix: 'u16acid' },
        { figs: ['acid_rain', 'acid_forest'], h: 200, cap: 'Acid rain weathers stone statues and damages trees and forests.' },
        { h3: 'Effects' },
        { list: ['**Buildings and monuments**: acid reacts with marble and limestone: CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂. Stone carvings wear away and metal roofs and statues corrode and lose their lustre, a concern for heritage sites such as those of the Kathmandu Valley.', '**Forests**: leaves are damaged and nutrients are washed from the soil, so trees weaken.', '**Lakes and rivers**: water becomes acidic, killing fish eggs and other aquatic life.', '**Soil**: important nutrients such as calcium and magnesium are washed away, reducing crop growth.', '**Health**: the same polluted air causes breathing problems.'] },
        { h3: 'Reduction' },
        { list: ['Use less coal and diesel; switch to hydroelectricity, solar and electric vehicles.', 'Use low-sulfur fuels.', 'Fit scrubbers that remove SO₂ from factory chimneys.', 'Use cleaner brick-kiln designs (such as zigzag kilns).', 'Add lime to acidified lakes and soils to neutralize them.'] }
      ] }
  ],
  glossary: [
    { term: 'Carbon dioxide', def: 'CO₂, a colourless, heavier-than-air, acidic gas that turns lime water milky.' },
    { term: 'Ammonia', def: 'NH₃, a colourless, pungent, lighter-than-air, very soluble basic gas.' },
    { term: 'Lime water', def: 'A clear solution of calcium hydroxide that turns milky with carbon dioxide.' },
    { term: 'Upward delivery', def: 'Collecting a gas denser than air in an upright jar, pushing air out upwards.' },
    { term: 'Downward delivery', def: 'Collecting a gas lighter than air in an inverted jar, pushing air out downwards.' },
    { term: 'Drying agent', def: 'A substance that removes water vapour from a gas without reacting with it; quicklime for ammonia.' },
    { term: 'Dry ice', def: 'Solid carbon dioxide, which turns directly into gas at −78.5 °C.' },
    { term: 'Greenhouse effect', def: 'Warming of the Earth’s surface because greenhouse gases absorb and re-emit infrared radiation.' },
    { term: 'Acid rain', def: 'Rain with a pH below about 5.6, made acidic mainly by sulfur and nitrogen oxides.' },
    { term: 'pH', def: 'A scale of acidity from 0 to 14; 7 is neutral, below 7 acidic, above 7 basic.' }
  ],
  formulas: [
    { l: 'u16-l1', codes: ['C16.1'], name: 'Preparing CO₂', f: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂' },
    { l: 'u16-l1', codes: ['C16.1'], name: 'Lime-water test', f: 'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O' },
    { l: 'u16-l2', codes: ['C16.1'], name: 'Preparing NH₃', f: '2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃' },
    { l: 'u16-l2', codes: ['C16.1'], name: 'White fumes test', f: 'NH₃ + HCl → NH₄Cl' },
    { l: 'u16-l4', codes: ['C16.3'], name: 'Acid rain reactions', f: 'CO₂ + H₂O → H₂CO₃; SO₂ + H₂O → H₂SO₃; 2SO₂ + O₂ → 2SO₃; SO₃ + H₂O → H₂SO₄' }
  ],
  mistakes: [
    { l: 'u16-l1', codes: ['C16.1'], title: 'Using sulfuric acid for CO₂', text: 'Dilute H₂SO₄ forms insoluble CaSO₄ that coats the marble and stops the reaction. Use dilute HCl.' },
    { l: 'u16-l2', codes: ['C16.1'], title: 'Drying ammonia with sulfuric acid', text: 'Ammonia is basic and reacts with sulfuric acid and with calcium chloride. Use quicklime (CaO).' },
    { l: 'u16-l2', codes: ['C16.1'], title: 'Collecting ammonia over water', text: 'Ammonia is extremely soluble; it would dissolve. It is collected by downward delivery.' },
    { l: 'u16-l3', codes: ['C16.2'], title: 'The greenhouse effect is bad', text: 'The natural greenhouse effect makes Earth habitable. The problem is the extra (enhanced) effect from human emissions.' }
  ],
  worked: [
    { title: 'Volume of CO₂ from marble', q: 'How many grams of calcium carbonate are needed to make 2.2 g of carbon dioxide? (Ca = 40, C = 12, O = 16)', steps: ['CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂: 1 mol CaCO₃ (100 g) gives 1 mol CO₂ (44 g).', '2.2 g CO₂ = 2.2 ÷ 44 = 0.05 mol.', 'CaCO₃ needed = 0.05 × 100 = **5 g**.'] },
    { title: 'Identify the gas', q: 'A gas turns moist red litmus blue and gives white fumes with a glass rod dipped in concentrated HCl. Name it and write the equation.', steps: ['Turning red litmus blue shows it is basic.', 'White fumes with HCl: ammonium chloride forms.', 'The gas is **ammonia**: NH₃ + HCl → NH₄Cl.'] }
  ],
  practice: [
    { id: 'u16-q1', type: 'short', m: 4, codes: ['C16.1'], ca: true, q: 'Describe the laboratory preparation of carbon dioxide with a labelled diagram, the equation and two precautions.', model: 'Marble chips in a flask (Woulfe’s bottle) with dilute HCl added through a thistle funnel; gas passes through a delivery tube and is collected by upward displacement of air in an upright gas jar. CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Precautions: thistle funnel end dips below the acid; airtight joints; use HCl, not H₂SO₄.', points: ['Diagram/apparatus (1).', 'Equation (1).', 'Collection method (1).', 'Two precautions (1).'] },
    { id: 'u16-q2', type: 'mcq', codes: ['C16.1'], ca: true, q: 'Carbon dioxide is collected by upward delivery because it is…', options: ['lighter than air', 'heavier than air', 'insoluble in water', 'coloured'], answer: 1, fbOk: 'Correct. About 1.5 times as dense as air.', fbNo: 'Not quite. CO₂ is heavier than air, so it sinks to the bottom of an upright jar.' },
    { id: 'u16-q3', type: 'mcq', codes: ['C16.1'], ca: true, q: 'Which drying agent is used for ammonia?', options: ['Concentrated sulfuric acid', 'Anhydrous calcium chloride', 'Quicklime (CaO)', 'Phosphorus pentoxide'], answer: 2, fbOk: 'Correct. Quicklime does not react with ammonia.', fbNo: 'Not quite. Acidic drying agents and calcium chloride react with ammonia; quicklime does not.' },
    { id: 'u16-q4', type: 'short', m: 3, codes: ['C16.1'], ca: true, q: 'Compare any three properties of carbon dioxide and ammonia.', model: 'Smell: CO₂ odourless, NH₃ pungent. Density: CO₂ heavier than air, NH₃ lighter. Nature: CO₂ acidic (blue litmus red), NH₃ basic (red litmus blue). Solubility: CO₂ fairly soluble, NH₃ extremely soluble. Test: CO₂ turns lime water milky; NH₃ gives white fumes with HCl.', points: ['Three correct comparisons.'] },
    { id: 'u16-q5', type: 'short', m: 2, codes: ['C16.1'], q: 'Write two uses each of carbon dioxide and ammonia.', model: 'CO₂: fire extinguishers, soft drinks, dry ice, photosynthesis. NH₃: fertilizers, refrigeration, cleaning agents, making nitric acid.', points: ['Two CO₂ uses (1).', 'Two NH₃ uses (1).'] },
    { id: 'u16-q6', type: 'tf', codes: ['C16.1'], q: 'If excess carbon dioxide is passed through milky lime water, it becomes clear again.', answer: true, fbOk: 'Correct. Soluble calcium hydrogencarbonate forms.', fbNo: 'Not quite. Excess CO₂ forms soluble Ca(HCO₃)₂, so the milkiness disappears.' },
    { id: 'u16-q7', type: 'short', m: 3, codes: ['C16.2'], ca: true, q: 'What is the greenhouse effect? Write its cause and one effect.', model: 'Greenhouse gases in the atmosphere let sunlight through but absorb infrared radiation emitted by the warm Earth and re-emit part of it downwards, warming the surface. Cause of the enhanced effect: rising CO₂, methane etc. from burning fossil fuels, deforestation, agriculture. Effect: global warming, melting glaciers, extreme weather.', points: ['Explanation (1).', 'Cause (1).', 'Effect (1).'] },
    { id: 'u16-q8', type: 'mcq', codes: ['C16.2'], q: 'Without any greenhouse effect, the Earth’s average surface temperature would be about…', options: ['+33 °C', '+15 °C', '−18 °C', '−100 °C'], answer: 2, fbOk: 'Correct. The natural greenhouse effect raises it by about 33 °C to +15 °C.', fbNo: 'Not quite. Without it the average would be about −18 °C instead of about +15 °C.' },
    { id: 'u16-q9', type: 'short', m: 3, codes: ['C16.3'], ca: true, q: 'Write the chemical reactions that cause acid rain from CO₂ and SO₂.', model: 'CO₂ + H₂O → H₂CO₃; SO₂ + H₂O → H₂SO₃; 2SO₂ + O₂ → 2SO₃ and SO₃ + H₂O → H₂SO₄.', points: ['Carbonic acid (1).', 'Sulfurous acid (1).', 'Sulfuric acid via SO₃ (1).'] },
    { id: 'u16-q10', type: 'short', m: 3, codes: ['C16.3'], ca: true, q: 'List the effects of acid rain and two measures to reduce it.', model: 'Effects: corrodes buildings, monuments and metals; damages forests; acidifies lakes and kills fish; washes nutrients from soil. Measures: less fossil fuel, low-sulfur fuel, scrubbers on chimneys, cleaner brick kilns, electric transport, liming lakes.', points: ['Effects (1–2).', 'Two measures (1).'] },
    { id: 'u16-q11', type: 'mcq', codes: ['C16.3'], q: 'Why do marble statues wear away in acid rain?', options: ['Marble dissolves in pure water', 'Acid reacts with calcium carbonate in marble', 'Sunlight melts marble', 'Marble absorbs CO₂'], answer: 1, fbOk: 'Correct. CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂.', fbNo: 'Not quite. Marble is calcium carbonate, which reacts with acids.' }
  ],
  tasks: [],
  revision: { codes: ['C16.1', 'C16.2', 'C16.3'], groups: [
    { h: 'Carbon dioxide', points: ['CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂; upward delivery; thistle funnel under acid; no H₂SO₄.', 'Lime water milky; acidic; heavier than air; extinguishers, drinks, dry ice.'] },
    { h: 'Ammonia', points: ['2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃ (heat); dry over CaO; downward delivery.', 'Pungent; red litmus blue; white fumes with HCl; fertilizers, refrigeration.'] },
    { h: 'Greenhouse and acid rain', points: ['GHGs trap infrared; natural +33 °C; enhanced → global warming.', 'Acid rain pH < 5.6: H₂CO₃, H₂SO₃, H₂SO₄; corrodes, harms forests and lakes; reduce SO₂.'] }] }
};

IX.u16co2 = {
  title: 'Apparatus for preparing carbon dioxide', code: ['C16.1'], activity: ['C16-A1'], assess: ['C16-S1', 'C16-S2'],
  goal: 'Tap each numbered part of the apparatus, then run the lime-water test.',
  notice: 'The thistle funnel dips into the acid; the delivery tube reaches the bottom of an upright jar; the gas turns lime water milky.',
  alt: '<p>Apparatus: Woulfe’s bottle (or conical flask) containing marble chips; thistle funnel with its lower end below the dilute hydrochloric acid; delivery tube from the flask to the bottom of an upright gas jar covered by a lid. Test: bubbling the gas through lime water turns it milky.</p>',
  init(body) {
    const cfg = { vb: '0 0 520 300', label: 'Carbon dioxide apparatus', art: `<rect x="60" y="130" width="140" height="140" rx="18" fill="#e8f2ff" stroke="var(--ink)" stroke-width="2"/><rect x="62" y="200" width="136" height="68" rx="14" fill="#cfe2ff"/>${[80, 105, 130, 155, 175].map((x, i) => `<rect x="${x}" y="${245 - (i % 2) * 8}" width="18" height="14" rx="4" fill="#e6e0d4" stroke="#9a8f7a"/>`).join('')}<path d="M100 40 q-25 -10 -25 15 q0 25 25 25 L100 240" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M95 40 h10 M100 80 v160" stroke="var(--ink)" stroke-width="3"/><path d="M170 130 V90 H330 V280" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="290" y="150" width="90" height="135" rx="6" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="284" y="142" width="102" height="8" fill="var(--mut)"/>`, parts: [{ id: 'f', name: 'Thistle funnel', x: 88, y: 55, lx: 40, ly: 30, info: 'Dilute hydrochloric acid is poured in here. Its lower end dips below the acid so the gas cannot escape through it.' }, { id: 'b', name: 'Woulfe’s bottle (flask)', x: 190, y: 160, lx: 230, ly: 200, info: 'Holds the marble chips (calcium carbonate). The acid reacts with them: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.' }, { id: 'm', name: 'Marble chips', x: 120, y: 250, lx: 40, ly: 290, info: 'Calcium carbonate. Chips, not powder, give a steady stream of gas.' }, { id: 'd', name: 'Delivery tube', x: 250, y: 90, lx: 250, ly: 60, info: 'Carries the gas into the jar, reaching right to the bottom.' }, { id: 'j', name: 'Gas jar (upright)', x: 360, y: 220, lx: 450, ly: 220, info: 'CO₂ is heavier than air, so it collects at the bottom and pushes the air out at the top: upward delivery.' }] };
    body.innerHTML = `<div class="stage">${H.diagram(cfg)}</div><div class="info" aria-live="polite">Tap a numbered spot.</div><div class="ctl"><button type="button" class="btn pri" data-a="test">Bubble the gas through lime water</button></div><div class="lw"></div>`;
    H.explore(body, cfg, H.$('.info', body));
    body.addEventListener('click', e => { const b = e.target.closest('[data-a="test"]'); if (!b) return; let k = 0; const steps = ['clear', 'milky', 'milky', 'clear again']; const go = () => { const st = steps[k]; H.$('.lw', body).innerHTML = `<div class="sim"><svg viewBox="0 0 520 160" role="img" aria-label="Lime water ${st}"><rect x="210" y="20" width="100" height="130" rx="10" fill="${st === 'milky' ? '#eef0f2' : '#eaf5ff'}" stroke="var(--ink)" stroke-width="2"/><rect x="212" y="${st === 'milky' ? 60 : 60}" width="96" height="88" rx="8" fill="${st === 'milky' ? '#f6f6f2' : '#d7ecff'}"/><path d="M260 10 V120" stroke="var(--ink)" stroke-width="3"/>${[0, 1, 2, 3].map(i => `<circle cx="${258 + (i % 2) * 6}" cy="${125 - i * 15}" r="4" fill="#fff" stroke="#9ab"/>`).join('')}<text x="330" y="90" font-size="14" fill="var(--ink)">${st === 'milky' ? 'turns milky: CaCO₃ forms' : st === 'clear' ? 'clear lime water' : 'clear again: Ca(HCO₃)₂'}</text></svg></div>`; k++; if (k < steps.length && !H.reduce()) setTimeout(go, 1300); }; go(); });
  }
};
IX.u16nh3 = {
  title: 'Apparatus for preparing ammonia', code: ['C16.1'], activity: ['C16-A2'], assess: ['C16-S1', 'C16-S2'],
  goal: 'Tap each numbered part, then try the two tests for ammonia.',
  notice: 'The tube points slightly down; the gas passes through quicklime; the jar is upside down because ammonia is lighter than air.',
  alt: '<p>Apparatus: hard-glass test tube with a mixture of ammonium chloride and calcium hydroxide, clamped mouth slightly downward and heated; gas passes through a drying tower of quicklime and up into an inverted gas jar (downward delivery). Tests: moist red litmus turns blue; a glass rod dipped in concentrated hydrochloric acid gives dense white fumes of ammonium chloride.</p>',
  init(body) {
    const cfg = { vb: '0 0 520 300', label: 'Ammonia apparatus', art: `<path d="M40 210 L170 180" stroke="var(--ink)" stroke-width="22" stroke-linecap="round"/><path d="M40 210 L170 180" stroke="#f2f6fb" stroke-width="18" stroke-linecap="round"/><path d="M48 208 L110 194" stroke="#d9d4c8" stroke-width="14" stroke-linecap="round"/><path d="M80 260 q10 -30 20 0 q10 -30 20 0" fill="#f6a623" stroke="#c2620a"/><rect x="200" y="140" width="50" height="110" rx="10" fill="#efe8da" stroke="var(--ink)" stroke-width="2"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${212 + (i % 3) * 13}" cy="${160 + Math.floor(i / 3) * 22}" r="6" fill="#fff" stroke="#bbb"/>`).join('')}<path d="M172 180 H200 M250 160 H330 V60" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="290" y="30" width="90" height="135" rx="6" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="284" y="165" width="102" height="8" fill="var(--mut)"/>`, parts: [{ id: 't', name: 'Hard-glass test tube', x: 120, y: 190, lx: 60, ly: 150, info: 'Contains ammonium chloride and calcium hydroxide. It is clamped with the mouth slightly downwards so water formed does not run back and crack the hot glass.' }, { id: 'h', name: 'Burner', x: 100, y: 255, lx: 40, ly: 290, info: 'Gentle heating is needed: 2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃.' }, { id: 'q', name: 'Drying tower of quicklime', x: 225, y: 200, lx: 240, ly: 280, info: 'Quicklime (CaO) removes water vapour without reacting with the basic gas.' }, { id: 'j', name: 'Inverted gas jar', x: 335, y: 100, lx: 440, ly: 100, info: 'Ammonia is lighter than air, so it rises into the upturned jar and pushes air out at the bottom: downward delivery.' }] };
    body.innerHTML = `<div class="stage">${H.diagram(cfg)}</div><div class="info" aria-live="polite">Tap a numbered spot.</div><div class="ctl"><button type="button" class="btn" data-a="lit">Moist red litmus test</button><button type="button" class="btn" data-a="hcl">Glass rod with HCl test</button></div><div class="tt" aria-live="polite"></div>`;
    H.explore(body, cfg, H.$('.info', body));
    body.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || !b.dataset.a.match(/lit|hcl/)) return; H.$('.tt', body).innerHTML = b.dataset.a === 'lit' ? `<div class="sim"><svg viewBox="0 0 520 120" role="img" aria-label="Litmus paper turns from red to blue"><rect x="150" y="30" width="80" height="60" rx="6" fill="#e57373"/><text x="190" y="110" text-anchor="middle" font-size="13" fill="var(--ink)">before</text><path d="M250 60 h40" stroke="var(--ink)" stroke-width="3"/><rect x="310" y="30" width="80" height="60" rx="6" fill="#5c8fd6"/><text x="350" y="110" text-anchor="middle" font-size="13" fill="var(--ink)">in ammonia</text></svg></div><p>Moist red litmus turns <strong>blue</strong>: ammonia is basic (NH₃ + H₂O ⇌ NH₄OH).</p>` : `<div class="sim"><svg viewBox="0 0 520 120" role="img" aria-label="Dense white fumes form at the mouth of the jar"><rect x="220" y="40" width="80" height="80" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M260 0 V60" stroke="var(--ink)" stroke-width="4"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${240 + (i * 17) % 44}" cy="${30 + (i * 11) % 30}" r="${8 + i % 4}" fill="#f3f3f3" opacity=".9"/>`).join('')}</svg></div><p>Dense <strong>white fumes</strong> of ammonium chloride: NH₃ + HCl → NH₄Cl.</p>`; });
  }
};
IX.u16compare = {
  title: 'Carbon dioxide and ammonia compared', code: ['C16.1'], assess: ['C16-S3'],
  goal: 'Complete the comparison table, then check.',
  notice: 'The two gases are opposites in almost every way: one acidic and heavy, the other basic and light.',
  alt: '<p>Smell: CO₂ none, NH₃ pungent. Density: CO₂ heavier than air, NH₃ lighter. Solubility: CO₂ fairly soluble, NH₃ extremely soluble. Litmus: CO₂ blue to red, NH₃ red to blue. Collection: CO₂ upward delivery, NH₃ downward delivery. Test: CO₂ lime water milky, NH₃ white fumes with HCl.</p>',
  init(body) { const p = (a, b) => [a, b]; H.fillTable(body, { head: ['Property', 'Carbon dioxide', 'Ammonia'], rows: [['Smell', { a: 'None', o: p('None', 'Pungent') }, { a: 'Pungent', o: p('None', 'Pungent') }], ['Density compared with air', { a: 'Heavier', o: p('Heavier', 'Lighter') }, { a: 'Lighter', o: p('Heavier', 'Lighter') }], ['Solubility in water', { a: 'Fairly soluble', o: p('Fairly soluble', 'Extremely soluble') }, { a: 'Extremely soluble', o: p('Fairly soluble', 'Extremely soluble') }], ['Effect on litmus', { a: 'Blue to red', o: p('Blue to red', 'Red to blue') }, { a: 'Red to blue', o: p('Blue to red', 'Red to blue') }], ['Collected by', { a: 'Upward delivery', o: p('Upward delivery', 'Downward delivery') }, { a: 'Downward delivery', o: p('Upward delivery', 'Downward delivery') }], ['Test', { a: 'Lime water turns milky', o: p('Lime water turns milky', 'White fumes with HCl') }, { a: 'White fumes with HCl', o: p('Lime water turns milky', 'White fumes with HCl') }]] }); }
};
IX.u16green = {
  title: 'Greenhouse gases and the energy balance', code: ['C16.2'], activity: ['C16-A4'], assess: ['C16-S4'],
  goal: 'Raise the carbon dioxide level and watch how much infrared escapes to space and the expected long-term warming.',
  notice: 'More CO₂ absorbs more of the outgoing infrared. Each doubling of CO₂ leads to roughly 3 °C of long-term warming (best estimate of the IPCC).',
  alt: '<p>Pre-industrial CO₂ 280 ppm. 427 ppm (2025): equilibrium warming about 1.8 °C (observed so far about 1.4 °C). 560 ppm (doubling): about 3 °C. 840 ppm: about 4.8 °C. Using the IPCC best estimate of equilibrium climate sensitivity, 3 °C per doubling.</p>',
  init(body) {
    body.innerHTML = '<div class="sim"></div><p class="readout" aria-live="polite"></p>';
    H.sliders(body, [{ k: 'c', label: 'CO₂ in the air', min: 280, max: 840, step: 10, v: 430, unit: 'ppm' }], v => {
      const dT = 3 * Math.log2(v.c / 280), trap = Math.min(0.9, 0.55 + dT / 20);
      let s = '<rect width="520" height="280" rx="12" fill="#0d1524"/><circle cx="470" cy="40" r="26" fill="#f6c445"/><rect x="0" y="220" width="520" height="60" fill="#3e8e57"/><rect x="0" y="70" width="520" height="70" fill="rgba(160,190,255,' + (0.08 + trap * 0.25).toFixed(2) + ')"/><text x="10" y="90" font-size="12" fill="#cfe2ff">greenhouse gases</text>';
      for (let i = 0; i < 4; i++) s += H.arrow(430 - i * 30, 60, 300 - i * 50, 218, '#f6c445', 3);
      for (let i = 0; i < 6; i++) { const x = 80 + i * 40, esc = i / 6 > trap; s += `<path d="M${x} 218 q8 -20 0 -40 q-8 -20 0 -40" fill="none" stroke="#ff7a59" stroke-width="2.5"/>`; s += esc ? H.arrow(x, 138, x, 30, '#ff7a59', 2.5) : `<path d="M${x} 138 q14 -10 0 20 q-14 20 0 40" fill="none" stroke="#ff7a59" stroke-width="2.5"/>` + H.arrow(x + 4, 150, x + 4, 200, '#ff7a59', 2); }
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 280" role="img" aria-label="Sunlight in, infrared out, part trapped">${s}</svg>`;
      H.$('.readout', body).innerHTML = `CO₂ ${v.c} ppm (${(v.c / 280).toFixed(2)} × pre-industrial) → long-term warming about <b>${dT.toFixed(1)} °C</b> above pre-industrial${v.c >= 420 && v.c <= 440 ? ' · today’s level' : v.c === 560 ? ' · a doubling' : ''}`;
    });
  }
};
IX.u16acid = {
  title: 'How acid rain forms, and the pH scale', code: ['C16.3'], activity: ['C16-A5'], assess: ['C16-S4'],
  goal: 'Step through the reactions, then compare the pH of rain with everyday liquids.',
  notice: 'Each pH unit is ten times more acidic. Rain of pH 4.6 is ten times more acidic than clean rain at 5.6.',
  alt: '<p>Reactions: CO₂ + H₂O → H₂CO₃ (clean rain, pH about 5.6). SO₂ + H₂O → H₂SO₃. 2SO₂ + O₂ → 2SO₃, SO₃ + H₂O → H₂SO₄ (acid rain, pH 4–5). pH of common liquids: lemon juice about 2, vinegar about 3, acid rain about 4.3, clean rain 5.6, pure water 7, baking soda solution 8.3, ammonia cleaner about 11.</p>',
  init(body) {
    body.innerHTML = '<div class="s"></div><div class="p"></div>';
    H.stepper(H.$('.s', body), [['Fuel burns', 'Coal, diesel and other fuels contain sulfur. Burning makes sulfur dioxide: S + O₂ → SO₂. Burning also makes CO₂.'], ['Carbonic acid', 'CO₂ + H₂O → H₂CO₃. This weak acid is present even in clean rain, giving pH about 5.6.'], ['Sulfurous acid', 'SO₂ + H₂O → H₂SO₃.'], ['Sulfuric acid', 'In the air, SO₂ is oxidized: 2SO₂ + O₂ → 2SO₃; then SO₃ + H₂O → H₂SO₄, a strong acid. Rain becomes pH 4–5 or lower.'], ['Damage', 'The acid falls with rain or fog. It reacts with marble and limestone: CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂, and corrodes metals.']].map(s => ({ t: s[0], html: `<p class="fx">${s[1]}</p>` })));
    H.$('.p', body).innerHTML = H.barChart({ items: [['Lemon juice', 2], ['Vinegar', 3], ['Acid rain', 4.3], ['Clean rain', 5.6], ['Pure water', 7], ['Baking soda solution', 8.3], ['Ammonia cleaner', 11]].map((x, i) => ({ label: x[0], value: x[1], text: 'pH ' + x[1], color: x[1] < 7 ? ['#c23b3b', '#d35a2a', '#e07b1f', '#e0a21f'][Math.min(3, i)] : x[1] === 7 ? '#1f8a5b' : '#2f6fd0' })), max: 14, label: 'pH of common liquids', src: 'Typical values; each unit is a tenfold change in acidity' });
  }
};
/* ==================== UNIT 16 END ==================== */
