/* ==================== UNIT 9 START: Heat (C9.1–C9.4, 10 hours) ==================== */
UNITS[8] = {
  n: 9, title: 'Heat',
  lessons: [
    { id: 'u9-l1', num: '9.1', title: 'Thermal energy, temperature and heat', curriculum: ['C9.1'],
      keys: ['**Thermal energy**: the total kinetic energy of all the molecules of a body (J).', '**Temperature**: a measure of the average kinetic energy of the molecules (°C or K).', '**Heat**: thermal energy that flows from a hotter body to a colder one because of a temperature difference (J).'],
      blocks: [
        { think: 'A cup of tea at 80 °C and a full bucket of bath water at 40 °C: which has the higher temperature, and which has more thermal energy? Decide, then read on.' },
        { p: 'All matter is made of molecules in constant motion. The faster they move, the more kinetic energy they have.' },
        { table: { caption: 'Thermal energy, temperature and heat', head: ['Quantity', 'Meaning', 'Unit', 'Depends on'], rows: [['[[Thermal energy]]', 'Sum of the kinetic energies of all molecules in a body', 'joule (J)', 'Temperature, mass and material'], ['[[Temperature]]', 'Degree of hotness; indicates the average kinetic energy of the molecules', '°C or kelvin (K)', 'Average speed of molecules only, not the amount'], ['[[Heat]]', 'Energy transferred from a hotter to a colder body because of a temperature difference', 'joule (J)', 'Temperature difference; flows until temperatures are equal']] } },
        { p: 'So the tea has the higher temperature, but the bucket of bath water, with many more molecules, has more thermal energy. Think of money: temperature is like the average money each person in a village has, thermal energy is the total money in the village, and heat is money passed from one person to another.' },
        { ix: 'u9flow' }
      ] },
    { id: 'u9-l2', num: '9.2', title: 'Heat and the volume of matter', curriculum: ['C9.2'],
      keys: ['Heating makes molecules move faster and farther apart, so matter expands.', 'Gases expand most, then liquids, then solids.', 'Gaps in railway tracks and bridges, and sagging wires in summer, allow for expansion.'],
      blocks: [
        { think: 'Electricity wires between poles sag more in summer than in winter. Why? Choose, then read on.' },
        { p: 'When a substance is heated, its molecules gain kinetic energy. In a solid they vibrate harder about their fixed positions and push each other a little farther apart; in liquids and gases they move faster and spread out. The result is [[thermal expansion]]: an increase in length, area or volume. Cooling reverses it (contraction).' },
        { ix: 'u9particles' },
        { list: ['Railway tracks and concrete bridges have small **expansion gaps** so they do not buckle on hot days.', 'Overhead wires are hung with some **sag** so they do not snap when they contract in winter.', 'A tight metal lid on a glass jar loosens if dipped in hot water, because the metal expands more than the glass.', 'A **bimetallic strip** of two metals that expand by different amounts bends when heated; it switches irons, kettles and fire alarms on and off.', 'Liquid-in-glass thermometers work because the liquid expands evenly with temperature.'] },
        { fig: 'bimetal', h: 230, cap: 'A bimetallic strip bends when heated, because one metal expands more than the other.' }
      ] },
    { id: 'u9-l3', num: '9.3', title: 'Anomalous expansion of water', curriculum: ['C9.2'],
      keys: ['Between 0 °C and 4 °C water **contracts** when heated and expands when cooled: anomalous expansion.', 'Water is densest at 4 °C (about 1.000 g cm⁻³). Ice (0.917 g cm⁻³) is less dense, so it floats.', 'Lakes freeze from the top; fish survive in 4 °C water below.'],
      blocks: [
        { think: 'Water in the high lakes of Nepal, like Gosaikunda, freezes over in winter. Does the ice form at the top or at the bottom, and does it matter for the fish? Decide, then read on.' },
        { p: 'Most liquids contract steadily as they cool. Water behaves differently: it contracts as it cools down to **4 °C**, then **expands** as it cools further from 4 °C to 0 °C. This unusual behaviour is the [[anomalous expansion of water]]. Water therefore has its maximum density at 4 °C. When it freezes it expands by about 9%, so ice is less dense than water and floats.' },
        { ix: 'u9water' },
        { h3: 'Why it matters' },
        { list: ['**Aquatic life survives winter**: as a lake cools, water at 4 °C sinks to the bottom. Colder water stays on top and freezes. The layer of ice insulates the water below, which stays near 4 °C.', '**Water pipes burst** in very cold places when water inside freezes and expands; pipes in the high hills are buried or drained in winter.', '**Rocks break up**: water in cracks expands as it freezes, slowly splitting rocks in the Himalaya (frost weathering) and helping form soil.', '**Bottles of water** placed in a freezer can crack.'] }
      ] },
    { id: 'u9-l4', num: '9.4', title: 'Specific heat capacity', curriculum: ['C9.3'],
      keys: ['Specific heat capacity c: heat needed to raise 1 kg of a substance by 1 °C (J kg⁻¹ °C⁻¹).', 'Q = mcΔT.', 'Water has a very high c (4200 J kg⁻¹ °C⁻¹): it heats up and cools down slowly.'],
      blocks: [
        { think: 'On a sunny day beside the Trishuli, the sand burns your feet but the river water feels cool. In the evening the sand is cold and the water feels warm. Why? Decide, then read on.' },
        { p: 'Equal masses of different substances need different amounts of heat for the same rise in temperature. The [[specific heat capacity]] of a substance is **the amount of heat needed to raise the temperature of 1 kg of it by 1 °C (or 1 K)**. Its SI unit is J kg⁻¹ °C⁻¹ (or J kg⁻¹ K⁻¹).' },
        { p: 'The heat taken in or given out is **Q = m c ΔT**, where m is the mass (kg), c the specific heat capacity and ΔT the change in temperature.' },
        { table: { caption: 'Specific heat capacities', head: ['Substance', 'c (J kg⁻¹ °C⁻¹)'], rows: [['Water', '4200'], ['Ice', '2100'], ['Kerosene', '2100'], ['Mustard and other cooking oils', 'about 2000'], ['Aluminium', '900'], ['Dry sand', 'about 800'], ['Glass', '670'], ['Iron', '450'], ['Copper', '390']] } },
        { ix: 'u9lab' },
        { h3: 'Explaining everyday observations' },
        { list: ['**River and sand**: water’s c is about five times that of sand, so in sunlight the sand warms much faster; at night it also cools faster.', '**Wok and water**: an iron wok (c = 450) heats far faster than the water in it (c = 4200), so the wok gets hotter first.', '**Spices burn in oil, not water**: oil has about half the c of water, so it heats up quickly, and it does not boil until well above 200 °C. Water cannot rise above its boiling point (about 100 °C, and lower in the hills), so spices in water never get hot enough to burn.'] },
        { fig: 'heatcap', h: 200, cap: 'A larger pan has a larger heat capacity than a smaller pan of the same metal: it takes more heat for the same rise in temperature.' },
        { h3: 'Uses of water’s high specific heat capacity' },
        { list: ['Coolant in car and motorcycle radiators: it carries away a lot of heat for a small rise in temperature.', 'Hot-water bags stay warm for a long time.', 'Seas and large lakes keep nearby climates mild.', 'Our bodies, about 60% water, resist sudden changes in temperature.', 'Farmers flood nurseries on frosty nights; the water gives out heat slowly and protects seedlings.'] },
        { ix: 'u9calc' }
      ] },
    { id: 'u9-l5', num: '9.5', title: 'Thermometers and calibration', curriculum: ['C9.4'],
      keys: ['Liquid-in-glass: a liquid expands evenly up a narrow tube. Digital: a sensor whose resistance changes with temperature. Radiation (infrared): measures the infrared given off, without touching.', 'Calibration: mark two fixed points (melting ice 0 °C, steam at standard pressure 100 °C) and divide the gap into 100 equal parts.'],
      blocks: [
        { think: 'Water boils at about 95 °C in Kathmandu. If you calibrated a thermometer there by marking “100” at the boiling point, what would go wrong? Decide, then read on.' },
        { p: 'A [[thermometer]] uses a physical property that changes steadily with temperature, called a **thermometric property**: the length of a liquid column, the electrical resistance of a sensor, or the infrared radiation a body gives out.' },
        { ix: 'u9thermo' },
        { fig: 'thermom', h: 230, cap: 'An alcohol thermometer, in which red-dyed liquid expands up a narrow tube, and a bimetallic coil thermometer.' },
        { h3: 'Calibrating a thermometer' },
        { p: '[[Calibration]] means marking a scale on a thermometer so its readings match the agreed temperature scale. Two [[fixed points]] are used because water changes state at these exact temperatures at standard atmospheric pressure (101.3 kPa):' },
        { list: ['**Lower fixed point (0 °C)**: the thermometer bulb is placed in pure melting ice.', '**Upper fixed point (100 °C)**: the bulb is placed in the steam above pure boiling water at standard pressure.', 'The distance between the two marks is divided into 100 equal parts, each 1 °C.'] },
        { p: 'Boiling point falls as air pressure falls. In Kathmandu (about 1,400 m) water boils at about 95 °C, so the upper fixed point must be corrected for pressure, or found where the pressure is standard.' },
        { ix: 'u9calibrate' },
        { fig: 'tempscales', h: 260, cap: 'The Fahrenheit, Celsius and kelvin scales compared at the fixed points of water.' }
      ] }
  ],
  glossary: [
    { term: 'Thermal energy', def: 'The total kinetic energy of all the molecules of a body.' },
    { term: 'Temperature', def: 'The degree of hotness of a body; a measure of the average kinetic energy of its molecules.' },
    { term: 'Heat', def: 'Energy transferred from a hotter body to a colder one because of a temperature difference.' },
    { term: 'Thermal expansion', def: 'The increase in size of a substance when it is heated.' },
    { term: 'Anomalous expansion of water', def: 'Water contracts when heated from 0 °C to 4 °C and expands when cooled from 4 °C to 0 °C, so it is densest at 4 °C.' },
    { term: 'Specific heat capacity', def: 'The heat needed to raise the temperature of 1 kg of a substance by 1 °C; unit J kg⁻¹ °C⁻¹.' },
    { term: 'Thermometer', def: 'An instrument that measures temperature using a property that changes steadily with temperature.' },
    { term: 'Calibration', def: 'Marking a scale on an instrument so its readings match a standard.' },
    { term: 'Fixed points', def: 'Standard temperatures used for calibration: melting ice (0 °C) and steam at standard pressure (100 °C).', also: ['fixed point'] },
    { term: 'Thermistor', def: 'A sensor whose electrical resistance changes with temperature, used in digital thermometers.' },
    { term: 'Bimetallic strip', def: 'Two different metals joined together, which bends when heated because they expand by different amounts.' }
  ],
  formulas: [
    { l: 'u9-l4', codes: ['C9.3'], name: 'Heat equation', f: 'Q = m c ΔT' },
    { l: 'u9-l4', codes: ['C9.3'], name: 'Mixing (no heat lost)', f: 'heat lost by hot body = heat gained by cold body' },
    { l: 'u9-l5', codes: ['C9.4'], name: 'Temperature from a calibrated length', f: 'θ = (L − L₀) / (L₁₀₀ − L₀) × 100 °C' },
    { l: 'u9-l5', codes: ['C9.4'], name: 'Scale conversions', f: 'K = °C + 273; °F = 9/5 °C + 32' }
  ],
  mistakes: [
    { l: 'u9-l1', codes: ['C9.1'], title: 'Heat and temperature are the same', text: 'Temperature is the average molecular kinetic energy; heat is energy that flows because of a temperature difference. A spark is very hot but carries little heat.' },
    { l: 'u9-l3', codes: ['C9.2'], title: 'Water is densest at 0 °C', text: 'Water is densest at 4 °C. Ice at 0 °C is the least dense, which is why it floats.' },
    { l: 'u9-l4', codes: ['C9.3'], title: 'Forgetting to use kilograms', text: 'In Q = mcΔT with c in J kg⁻¹ °C⁻¹, the mass must be in kilograms: 500 g = 0.5 kg.' },
    { l: 'u9-l5', codes: ['C9.4'], title: 'Using local boiling water as 100 °C', text: 'Water boils at 100 °C only at standard pressure. In the hills it boils lower, so the upper fixed point must be corrected.' }
  ],
  worked: [
    { title: 'Heating water', q: 'How much heat is needed to warm 2 kg of water from 20 °C to 80 °C? (c = 4200 J kg⁻¹ °C⁻¹)', steps: ['ΔT = 80 − 20 = 60 °C.', 'Q = mcΔT = 2 × 4200 × 60.', 'Q = **504,000 J = 504 kJ**.'] },
    { title: 'Finding specific heat capacity', q: '5000 J of heat raises the temperature of 0.5 kg of a metal from 25 °C to 47 °C. Find c and name a likely metal.', steps: ['ΔT = 47 − 25 = 22 °C.', 'c = Q ÷ (mΔT) = 5000 ÷ (0.5 × 22) = **455 J kg⁻¹ °C⁻¹**.', 'This is close to **iron** (450).'] },
    { title: 'Mixing hot and cold water', q: '1 kg of water at 80 °C is mixed with 3 kg at 20 °C. Find the final temperature, assuming no heat is lost.', steps: ['Heat lost by hot water = heat gained by cold water.', '1 × 4200 × (80 − θ) = 3 × 4200 × (θ − 20).', '80 − θ = 3θ − 60 → 4θ = 140.', 'θ = **35 °C**.'] },
    { title: 'Reading an uncalibrated thermometer', q: 'The mercury thread is 2.0 cm long in melting ice and 22.0 cm in steam at standard pressure. In a liquid it is 9.0 cm. Find the temperature.', steps: ['100 °C corresponds to 22.0 − 2.0 = 20.0 cm, so 1 °C = 0.2 cm.', 'Rise above the ice point = 9.0 − 2.0 = 7.0 cm.', 'θ = 7.0 ÷ 20.0 × 100 = **35 °C**.'] }
  ],
  practice: [
    { id: 'u9-q1', type: 'short', m: 3, codes: ['C9.1'], ca: true, q: 'Define thermal energy, temperature and heat.', model: 'Thermal energy: the total kinetic energy of all the molecules of a body. Temperature: the degree of hotness, a measure of the average kinetic energy of the molecules. Heat: energy that flows from a hotter body to a colder one because of a temperature difference.', points: ['One mark for each correct definition.'] },
    { id: 'u9-q2', type: 'mcq', codes: ['C9.1'], ca: true, q: 'A bucket of water at 40 °C and a cup of tea at 80 °C. Which statement is true?', options: ['The tea has more thermal energy', 'The bucket has a higher temperature', 'The bucket has more thermal energy', 'Both have equal thermal energy'], answer: 2, fbOk: 'Correct. Far more molecules give the bucket more total energy, though its temperature is lower.', fbNo: 'Not quite. The tea has the higher temperature (average energy), but the bucket, with many more molecules, has more thermal energy (total).' },
    { id: 'u9-q3', type: 'tf', codes: ['C9.1'], q: 'Heat flows from a body with more thermal energy to one with less, even if both are at the same temperature.', answer: false, fbOk: 'Correct. Heat flows only because of a temperature difference.', fbNo: 'Not quite. Heat flows from higher to lower temperature; at equal temperatures there is no flow.' },
    { id: 'u9-q4', type: 'short', m: 2, codes: ['C9.2'], ca: true, q: 'What effect does heating have on the molecules and the volume of a substance?', model: 'Molecules gain kinetic energy and move or vibrate faster, so they move farther apart; the substance expands (its volume increases).', points: ['Molecules move faster/farther apart (1).', 'Volume increases (1).'] },
    { id: 'u9-q5', type: 'mcq', codes: ['C9.2'], ca: true, q: 'At what temperature does water have its maximum density?', options: ['0 °C', '4 °C', '37 °C', '100 °C'], answer: 1, fbOk: 'Correct. About 1.000 g cm⁻³ at 4 °C.', fbNo: 'Not quite. Water is densest at 4 °C; below that it expands as it cools.' },
    { id: 'u9-q6', type: 'short', m: 3, codes: ['C9.2'], ca: true, q: 'What is the anomalous expansion of water? Give one importance of it.', model: 'Water contracts when heated from 0 °C to 4 °C and expands when cooled from 4 °C to 0 °C (instead of the usual opposite), so it is densest at 4 °C. Importance: lakes freeze from the top while water at 4 °C stays below, so fish survive winter.', points: ['Definition (2).', 'One importance (1).'] },
    { id: 'u9-q7', type: 'short', m: 2, codes: ['C9.2'], q: 'Give reason: ice floats on water.', model: 'When water freezes it expands, so ice (about 0.92 g cm⁻³) is less dense than water (1.00 g cm⁻³); the upthrust on it is greater than its weight when submerged, so it floats.', points: ['Water expands on freezing (1).', 'Ice less dense, so it floats (1).'] },
    { id: 'u9-q8', type: 'mcq', codes: ['C9.3'], ca: true, q: 'How much heat is needed to raise 0.5 kg of water by 10 °C? (c = 4200 J kg⁻¹ °C⁻¹)', options: ['2,100 J', '21,000 J', '42,000 J', '210,000 J'], answer: 1, fbOk: 'Correct. Q = 0.5 × 4200 × 10 = 21,000 J.', fbNo: 'Not quite. Q = mcΔT = 0.5 × 4200 × 10 = 21,000 J.' },
    { id: 'u9-q9', type: 'short', m: 3, codes: ['C9.3'], ca: true, q: 'In the sun, the water of a pond is cooler than the stones beside it, but in the evening the opposite is true. Explain.', model: 'Water has a much higher specific heat capacity than stone. With the same heat from the sun, the stones’ temperature rises much more, so they are hotter by day. In the evening both lose heat, but the stones’ temperature falls faster, while the water releases heat slowly and stays warmer.', points: ['Water has high c (1).', 'Stones heat faster by day (1).', 'Stones cool faster in the evening (1).'] },
    { id: 'u9-q10', type: 'short', m: 2, codes: ['C9.3'], ca: true, q: 'Why do spices burn in oil but not in water?', model: 'Oil has a lower specific heat capacity and a much higher boiling point, so it quickly reaches temperatures above 150–200 °C that burn spices; water cannot rise above its boiling point (about 100 °C), which is too low to burn them.', points: ['Oil heats faster/lower c (1).', 'Oil reaches higher temperature; water limited by boiling point (1).'] },
    { id: 'u9-q11', type: 'short', m: 3, codes: ['C9.3'], q: '2 kg of water at 90 °C is mixed with 2 kg of water at 30 °C. Find the final temperature.', model: '2 × 4200 × (90 − θ) = 2 × 4200 × (θ − 30) → 90 − θ = θ − 30 → θ = 60 °C.', points: ['Heat lost = heat gained (1).', 'Correct equation (1).', '60 °C (1).'] },
    { id: 'u9-q12', type: 'mcq', codes: ['C9.3'], q: 'Why is water used in car radiators?', options: ['It has a low boiling point', 'It has a high specific heat capacity', 'It is a good conductor of electricity', 'It expands when it freezes'], answer: 1, fbOk: 'Correct. It absorbs much heat for a small temperature rise.', fbNo: 'Not quite. Its high specific heat capacity lets it carry away a lot of heat while warming only a little.' },
    { id: 'u9-q13', type: 'short', m: 2, codes: ['C9.4'], ca: true, q: 'What is calibration of a thermometer? How are fixed points chosen?', model: 'Calibration is marking a scale on a thermometer so its readings match the standard temperature scale. Fixed points are temperatures that never change under standard conditions: the melting point of pure ice (0 °C) and the boiling point of pure water / steam at standard pressure (100 °C).', points: ['Meaning of calibration (1).', 'Two fixed points at standard pressure (1).'] },
    { id: 'u9-q14', type: 'mcq', codes: ['C9.4'], ca: true, q: 'Which thermometer measures temperature without touching the body?', options: ['Mercury-in-glass', 'Alcohol-in-glass', 'Digital clinical (thermistor)', 'Infrared radiation thermometer'], answer: 3, fbOk: 'Correct. It detects the infrared radiation the body gives out.', fbNo: 'Not quite. Liquid-in-glass and digital clinical thermometers must touch the body; the infrared thermometer measures radiation from a distance.' },
    { id: 'u9-q15', type: 'short', m: 3, codes: ['C9.4'], q: 'A thermometer’s liquid thread is 4 cm at the ice point and 24 cm at the steam point. What temperature does a thread of 13 cm show?', model: '20 cm = 100 °C, so 1 cm = 5 °C. Rise = 13 − 4 = 9 cm → 9 × 5 = 45 °C.', points: ['Scale: 20 cm for 100 °C (1).', 'Rise 9 cm (1).', '45 °C (1).'] }
  ],
  tasks: [],
  revision: { codes: ['C9.1', 'C9.2', 'C9.3', 'C9.4'], groups: [
    { h: 'Basics', points: ['Thermal energy = total KE (J); temperature = average KE (°C, K); heat = energy flowing because of ΔT (J).'] },
    { h: 'Expansion', points: ['Heat → faster molecules → expansion; gases > liquids > solids.', 'Gaps, sagging wires, bimetallic strips.', 'Water densest at 4 °C; ice floats; lakes freeze from the top; pipes burst; rocks split.'] },
    { h: 'Specific heat', points: ['Q = mcΔT; water 4200, sand ~800, iron 450.', 'Sand vs river, wok vs water, spices in oil; radiators, hot-water bags.'] },
    { h: 'Thermometers', points: ['Liquid-in-glass, digital (thermistor), infrared.', 'Fixed points 0 °C and 100 °C at standard pressure; 100 equal parts.'] }] }
};

IX.u9flow = {
  title: 'Heat flows until temperatures are equal', code: ['C9.1'], activity: ['C9-A1'], assess: ['C9-S1'],
  goal: 'Put a hot metal block into cold water and watch the temperatures and the heat transferred.',
  notice: 'Heat stops flowing when both reach the same temperature. The final temperature is closer to the water’s because water needs much more heat to change temperature.',
  alt: '<p>A 0.5 kg iron block at 100 °C placed in 1 kg of water at 20 °C: final temperature about 23.9 °C; heat transferred about 17 kJ. The block cools by 76 °C while the water warms by only 3.9 °C.</p>',
  init(body) {
    body.innerHTML = '<div class="plot"></div><div class="readout" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'tb', label: 'Iron block temperature', min: 40, max: 200, step: 10, v: 100, unit: '°C' }, { k: 'mb', label: 'Iron block mass', min: 0.1, max: 2, step: 0.1, v: 0.5, unit: 'kg', fmt: x => x.toFixed(1) }, { k: 'mw', label: 'Mass of water', min: 0.2, max: 3, step: 0.1, v: 1, unit: 'kg', fmt: x => x.toFixed(1) }], v => {
      const cb = 450, cw = 4200, tw = 20, Tf = (v.mb * cb * v.tb + v.mw * cw * tw) / (v.mb * cb + v.mw * cw), Q = v.mb * cb * (v.tb - Tf), k = 0.25 * (1 / (v.mb * cb) + 1 / (v.mw * cw)) * 600;
      const pb = [], pw = []; for (let t = 0; t <= 20; t++) { const f = Math.exp(-k * t); pb.push([t, +(Tf + (v.tb - Tf) * f).toFixed(1)]); pw.push([t, +(Tf + (tw - Tf) * f).toFixed(1)]); }
      H.$('.plot', body).innerHTML = H.lineChart({ series: [{ name: 'Iron block', pts: pb, color: H.C[4], dots: false }, { name: 'Water', pts: pw, color: H.C[0], dots: false }], x: { label: 'Time (minutes)', min: 0, max: 20, step: 5 }, y: { label: 'Temperature (°C)', min: 0, max: 200, step: 40 }, label: 'Temperatures of block and water meeting' });
      H.$('.readout', body).innerHTML = `Final temperature: <b>${Tf.toFixed(1)} °C</b> · Heat passed from block to water: <b>${H.num(Q / 1000, 1)} kJ</b>`;
    });
  }
};
IX.u9particles = {
  title: 'Molecules and expansion', code: ['C9.2'], activity: ['C9-A2'], assess: ['C9-S2'],
  goal: 'Raise the temperature and watch the particles of a solid, then a liquid, then a gas.',
  notice: 'Particles always move. Heating makes them move faster and push farther apart, so the substance takes up more space.',
  alt: '<p>At low temperature particles vibrate about fixed positions close together (solid). As temperature rises they vibrate more and the spacing grows slightly. Above the melting point they slide past each other (liquid). Above the boiling point they move freely and far apart (gas).</p>',
  init(body) {
    const cv = H.canvas(body, 520, 260, 'Animated particles'); const N = 64, P = [];
    for (let i = 0; i < N; i++) P.push({ hx: 60 + (i % 8) * 26, hy: 70 + Math.floor(i / 8) * 22, x: 0, y: 0, vx: (Math.random() - 0.5), vy: (Math.random() - 0.5) });
    P.forEach(p => { p.x = p.hx; p.y = p.hy; });
    let T = 20; const info = document.createElement('p'); info.className = 'readout'; body.appendChild(info);
    const frame = () => {
      const g = cv.g, sp = Math.sqrt((T + 273) / 273), state = T < 0 ? 0 : T < 100 ? 1 : 2, ink = cv.css('--pri'); g.clearRect(0, 0, 520, 260); g.strokeStyle = cv.css('--line'); g.strokeRect(20, 20, 480, 220);
      const scale = state === 0 ? 1 + (T + 40) / 2000 : 1;
      P.forEach(p => {
        if (state === 0) { const hx = 260 + (p.hx - 151) * scale, hy = 140 + (p.hy - 147) * scale; p.x = hx + (Math.random() - 0.5) * 2 * sp; p.y = hy + (Math.random() - 0.5) * 2 * sp; }
        else { const s = state === 1 ? 1.2 * sp : 4 * sp; p.x += p.vx * s; p.y += p.vy * s; if (state === 1 && p.y < 110) { p.vy = Math.abs(p.vy); } if (p.x < 28 || p.x > 492) p.vx *= -1; if (p.y < 28 || p.y > 232) p.vy *= -1; p.x = Math.max(28, Math.min(492, p.x)); p.y = Math.max(28, Math.min(232, p.y)); }
        g.beginPath(); g.arc(p.x, p.y, 8, 0, 7); g.fillStyle = ink; g.fill();
      });
    };
    H.sliders(body, [{ k: 't', label: 'Temperature', min: -40, max: 200, step: 5, v: 20, unit: '°C' }], v => { T = v.t; info.innerHTML = `State: <b>${T < 0 ? 'solid (ice)' : T < 100 ? 'liquid (water)' : 'gas (steam)'}</b> · Particle speed rises with temperature`; if (H.reduce()) frame(0); });
    if (H.reduce()) frame(); else cv.run(frame);
    return { destroy() { cv.destroy(); } };
  }
};
IX.u9water = {
  title: 'The odd behaviour of water', code: ['C9.2'], activity: ['C9-A3'], assess: ['C9-S2'],
  goal: 'Read the density of water from 0 °C to 10 °C, then cool a lake and watch where the ice forms.',
  notice: 'The density curve peaks at 4 °C. In a cooling lake the 4 °C water sinks, so the coldest water stays at the top and freezes there.',
  alt: '<p>Density of water (g/cm³): 0 °C 0.99984; 2 °C 0.99994; 4 °C 0.99997 (maximum); 6 °C 0.99994; 8 °C 0.99985; 10 °C 0.99970. Ice at 0 °C: 0.9167. In a lake at an air temperature below 0 °C the surface freezes while the bottom stays at about 4 °C.</p>',
  init(body) {
    const D = [[0, 0.99984], [1, 0.9999], [2, 0.99994], [3, 0.99997], [4, 0.99997], [5, 0.99996], [6, 0.99994], [7, 0.9999], [8, 0.99985], [9, 0.99978], [10, 0.9997]];
    body.innerHTML = H.lineChart({ series: [{ name: 'Density', pts: D }], x: { label: 'Temperature (°C)', min: 0, max: 10, step: 2 }, y: { label: 'Density (g/cm³)', min: 0.9996, max: 1.0001, step: 0.0001 }, marks: [{ x: 4, label: 'maximum at 4 °C' }], src: 'Standard density of pure water (CRC Handbook)', label: 'Density of water peaks at 4 degrees Celsius' }) + '<div class="sim"></div><p class="info" aria-live="polite"></p>';
    H.sliders(body, [{ k: 'a', label: 'Air temperature above the lake', min: -15, max: 15, v: 10, unit: '°C' }], v => {
      const top = Math.max(0, v.a), layers = []; for (let i = 0; i < 6; i++) { const t = v.a >= 4 ? Math.max(4, v.a - i * (v.a - 4) / 5) : Math.min(4, top + i * (4 - top) / 5); layers.push(t); }
      const ice = v.a < 0 ? Math.min(40, -v.a * 3) : 0;
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 220" role="img" aria-label="Lake layers"><path d="M20 40 Q260 230 500 40Z" fill="#9ec5f0"/>${layers.map((t, i) => `<text x="260" y="${70 + i * 22}" text-anchor="middle" font-size="13" fill="#0b2a55">${t.toFixed(1)} °C</text>`).join('')}${ice ? `<rect x="40" y="36" width="440" height="${ice / 3 + 6}" fill="#eef6ff" stroke="#9bb"/><text x="260" y="${32}" text-anchor="middle" font-size="13" fill="var(--ink)">ice ${ice.toFixed(0)} cm</text>` : ''}<text x="500" y="20" text-anchor="end" font-size="13" fill="var(--ink)">air ${v.a} °C</text></svg>`;
      H.$('.info', body).textContent = v.a < 0 ? 'Ice forms at the top and insulates the water. The bottom stays near 4 °C, where fish survive.' : v.a < 4 ? 'The cold surface water is lighter than 4 °C water, so it stays on top and cools further.' : 'Cooling surface water sinks until the whole lake reaches about 4 °C.';
    });
  }
};
IX.u9lab = {
  title: 'Virtual lab: water, oil and sand on the same stove', code: ['C9.3'], activity: ['C9-A4'], assess: ['C9-S3', 'C9-S4'],
  goal: 'Heat equal masses of water, mustard oil and sand with the same heater and compare the temperature–time graphs.',
  notice: 'With the same heat each second, the substance with the lowest specific heat capacity heats fastest. Water rises slowest and stops at its boiling point.',
  alt: '<p>0.5 kg of each, 500 W heater, starting at 20 °C, no heat loss: after 2 minutes (60 kJ) water is about 48.6 °C, oil about 80 °C, sand about 170 °C. Water levels off at its boiling point.</p>',
  init(body) {
    const S = [['Water', 4200, 100, H.C[0]], ['Mustard oil', 2000, 300, H.C[1]], ['Dry sand', 800, 999, H.C[5]]];
    body.innerHTML = '<div class="plot"></div><div class="readout" aria-live="polite"></div>';
    H.sliders(body, [{ k: 't', label: 'Heating time', min: 0, max: 180, step: 10, v: 120, unit: 's' }, { k: 'bp', label: 'Boiling point of water here', min: 92, max: 100, v: 100, unit: '°C' }], v => {
      const P = 500, m = 0.5, ser = S.map(s => ({ name: s[0], color: s[3], dots: false, pts: Array.from({ length: 19 }, (_, i) => { const t = i * 10; return [t, +Math.min(s[0] === 'Water' ? v.bp : s[2], 20 + P * t / (m * s[1])).toFixed(1)]; }) }));
      H.$('.plot', body).innerHTML = H.lineChart({ series: ser, x: { label: 'Time (s)', min: 0, max: 180, step: 30 }, y: { label: 'Temperature (°C)', min: 0, max: 250, step: 50 }, marks: [{ x: v.t, label: `${v.t} s` }], label: 'Temperature against time for water, oil and sand' });
      H.$('.readout', body).innerHTML = S.map(s => `${s[0]}: <b>${Math.min(s[0] === 'Water' ? v.bp : s[2], 20 + P * v.t / (m * s[1])).toFixed(0)} °C</b>`).join(' · ');
    });
  }
};
IX.u9calc = {
  title: 'Heat calculator: Q = mcΔT', code: ['C9.3'], assess: ['C9-S3'],
  goal: 'Choose a substance and enter mass and temperatures to find the heat needed.',
  notice: 'Heating water takes far more energy than heating the same mass of metal through the same temperature rise.',
  alt: '<p>Q = m × c × (final − initial). Example: 1.5 kg water from 15 °C to 95 °C: 504 kJ. The same mass of iron: 54 kJ.</p>',
  init(body) {
    const C = [['Water', 4200], ['Ice', 2100], ['Cooking oil', 2000], ['Aluminium', 900], ['Dry sand', 800], ['Iron', 450], ['Copper', 390]];
    body.innerHTML = `<div class="field"><label for="u9s">Substance</label><select id="u9s">${C.map((c, i) => `<option value="${i}">${c[0]} (c = ${c[1]})</option>`).join('')}</select></div><div class="cc"></div>`;
    let ci = 0; const run = () => H.calc(H.$('.cc', body), [{ k: 'm', label: 'Mass', v: 1.5, unit: 'kg' }, { k: 'a', label: 'Initial temperature', v: 15, unit: '°C' }, { k: 'b', label: 'Final temperature', v: 95, unit: '°C' }], v => { const Q = v.m * C[ci][1] * (v.b - v.a); return `<p>Q = ${v.m} × ${C[ci][1]} × (${v.b} − ${v.a})</p><p class="fx" style="font-size:1.2rem">Q = ${H.num(Q, 0)} J = ${H.num(Q / 1000, 1)} kJ${Q < 0 ? ' (heat given out)' : ''}</p>`; });
    body.addEventListener('change', e => { if (e.target.id === 'u9s') { ci = +e.target.value; run(); } }); run();
  }
};
IX.u9thermo = {
  title: 'Three kinds of thermometer', code: ['C9.4'], activity: ['C9-A5'], assess: ['C9-S5'],
  goal: 'Compare how each thermometer senses temperature.',
  notice: 'Each one relies on a property that changes steadily and predictably with temperature.',
  alt: '<p>Liquid-in-glass: mercury or coloured alcohol in a bulb expands up a narrow capillary tube; clinical versions have a kink to hold the reading and range 35–42 °C. Digital clinical: a thermistor whose resistance changes with temperature; a chip converts it to a number; fast, safe, beeps when steady. Infrared (radiation): a lens focuses infrared from the forehead or object onto a sensor; reads in about a second without contact.</p>',
  init(body) { H.tabs(body, [['Liquid-in-glass', ['A thin glass bulb holds mercury or alcohol (dyed red) and opens into a very narrow tube (capillary).', 'As temperature rises the liquid expands evenly up the tube; a printed scale gives the temperature.', 'Clinical versions read 35–42 °C and have a kink that stops the thread falling back until shaken. Normal body temperature is about 37 °C.', 'Mercury is toxic, so mercury thermometers are being replaced worldwide under the Minamata Convention.']], ['Digital clinical', ['A small sensor called a **thermistor** sits in the tip. Its electrical resistance changes with temperature.', 'A chip measures the resistance and shows the temperature as a number.', 'Fast, unbreakable, no mercury; beeps when the reading is steady.']], ['Radiation (infrared)', ['Every warm body gives out infrared radiation; hotter bodies give out more.', 'A lens focuses this radiation onto a sensor, which converts it to a temperature.', 'Measures without contact in about a second, so it is used at airports, clinics and for very hot objects such as furnaces.', 'Readings depend on distance and the surface, so it must be used as instructed.']]].map(t => ({ label: t[0], html: `<ul class="l">${t[1].map(x => `<li>${H.fmt(x)}</li>`).join('')}</ul>` }))); }
};
IX.u9calibrate = {
  title: 'Calibrate a blank thermometer', code: ['C9.4'], activity: ['C9-A5', 'C9-A6'], assess: ['C9-S5'],
  goal: 'Mark the two fixed points on a blank thermometer, then use your scale to read an unknown temperature.',
  notice: 'Only two marks are needed; the gap between them is split into 100 equal degrees. Using the local boiling point in the hills makes every reading wrong.',
  alt: '<p>Thread lengths: melting ice 3.0 cm; steam at standard pressure 23.0 cm; so 1 °C = 0.2 cm. A thread of 10.4 cm means 37 °C. If boiling water in Kathmandu (about 95 °C) were wrongly marked as 100 °C, the scale would read about 5% too high.</p>',
  init(body) {
    const L0 = 3.0, L100 = 23.0, Lx = 10.4; let step = 0, kathmandu = false;
    body.innerHTML = `${H.seg('cal', [['std', 'Steam at standard pressure'], ['ktm', 'Boiling water in Kathmandu']], 'std')}<div class="sim"></div><div class="ctl"><button type="button" class="btn pri" data-a="next">Next</button><button type="button" class="btn" data-a="reset">Start again</button></div><p class="info" aria-live="polite"></p>`;
    const draw = () => {
      const up = kathmandu ? L0 + 0.95 * (L100 - L0) : L100, len = step === 0 ? L0 : step === 1 ? up : Lx, y = L => 230 - L * 9, marks = [];
      if (step >= 1) marks.push([L0, '0']); if (step >= 2) marks.push([up, '100']);
      const T = (Lx - L0) / (up - L0) * 100;
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="Blank thermometer being calibrated"><rect x="240" y="${y(25)}" width="20" height="${25 * 9}" rx="10" fill="#fff" stroke="var(--ink)"/><circle cx="250" cy="238" r="16" fill="#c23b3b"/><rect x="246" y="${y(len)}" width="8" height="${len * 9 + 2}" fill="#c23b3b"/>${marks.map(m => `<line x1="262" x2="290" y1="${y(m[0])}" y2="${y(m[0])}" stroke="var(--ink)" stroke-width="2"/><text x="296" y="${y(m[0]) + 5}" font-size="14" fill="var(--ink)">${m[1]} °C (${m[0].toFixed(1)} cm)</text>`).join('')}<text x="40" y="40" font-size="14" fill="var(--ink)">${['In melting ice', kathmandu ? 'In boiling water, Kathmandu' : 'In steam, standard pressure', 'In the unknown liquid'][step]}</text><text x="40" y="62" font-size="13" fill="var(--mut)">thread length ${len.toFixed(1)} cm</text></svg>`;
      H.$('.info', body).innerHTML = step === 0 ? 'The thread stops at 3.0 cm in melting ice. Press Next to mark it and move to the upper fixed point.' : step === 1 ? `The thread stops at ${up.toFixed(1)} cm. Press Next to mark 100 and measure the unknown liquid.` : `Thread 10.4 cm → θ = (10.4 − 3.0) ÷ (${up.toFixed(1)} − 3.0) × 100 = <b>${T.toFixed(1)} °C</b>${kathmandu ? '. The true value is 37.0 °C: marking local boiling water as 100 °C makes the scale wrong.' : '. This is body temperature.'}`;
    };
    H.segWire(body, 'cal', v => { kathmandu = v === 'ktm'; step = 0; draw(); });
    body.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (!a) return; step = a.dataset.a === 'reset' ? 0 : Math.min(2, step + 1); draw(); }); draw();
  }
};
/* ==================== UNIT 9 END ==================== */
