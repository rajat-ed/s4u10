/* ==================== UNIT 1 START: Scientific Study (C1.1–C1.2, 5 hours) ==================== */
UNITS[0] = {
  n: 1, title: 'Scientific Study',
  lessons: [
    { id: 'u1-l1', num: '1.1', title: 'Variables in a scientific investigation', curriculum: ['C1.1'],
      keys: ['The **independent variable** is the one you change on purpose.', 'The **dependent variable** is the one you measure to see the effect.', '**Controlled variables** are kept the same so the test is fair.'],
      blocks: [
        { think: 'A student wants to know whether the length of a pendulum changes how long one swing takes. She changes the length and the mass of the bob at the same time. Can she tell which change made the difference? Decide, then read on.' },
        { p: 'A scientific investigation asks how one thing affects another. Many factors can affect a result, so a scientist changes **one factor at a time** and keeps the others the same. Each factor that can change is a [[variable]].' },
        { h3: 'Three kinds of variable' },
        { table: { caption: 'Kinds of variable', head: ['Variable', 'What you do with it', 'Pendulum example'], rows: [
          ['[[Independent variable]]', 'Change it on purpose, in steps', 'Length of the string: 20 cm, 40 cm, 60 cm, 80 cm'],
          ['[[Dependent variable]]', 'Measure it after each change', 'Time for one full swing (the period)'],
          ['[[Controlled variable]]', 'Keep it the same in every trial', 'Mass of the bob, starting angle, the place (same g), the stopwatch method']] } },
        { p: 'Results are written as a table with the independent variable in the first column and the dependent variable in the next. On a graph, the independent variable goes on the **x-axis** and the dependent variable on the **y-axis**.' },
        { ix: 'u1pendulum' },
        { h3: 'Why control variables?' },
        { p: 'If two factors change together, any change in the result could come from either of them. Controlling every other variable makes the test **fair**: the only possible cause left is the independent variable. Repeating each measurement and taking the mean also reduces the effect of random errors, such as starting the stopwatch a little late.' },
        { list: ['Timing 10 swings and dividing by 10 gives a more accurate period than timing one swing.', 'A control set-up, such as a plant given no fertiliser, shows what happens when the independent variable is absent.', 'Only one independent variable is changed in a fair test, even when several are worth studying.'] },
        { ix: 'u1sorter' },
        { ix: 'u1scen' }
      ] },
    { id: 'u1-l2', num: '1.2', title: 'Fundamental and derived units', curriculum: ['C1.2'],
      keys: ['Seven **fundamental (base) units** are defined independently: m, kg, s, A, K, mol, cd.', '**Derived units** are made by multiplying or dividing fundamental units: m s⁻¹, N = kg m s⁻², J = kg m² s⁻².'],
      blocks: [
        { think: 'Speed is measured in metres per second. Is the metre per second a unit on its own, or is it made from other units? Choose, then check below.' },
        { p: 'Every measured quantity has a number and a [[unit]]. The International System of Units (SI) is built on seven [[fundamental units]]. Every other unit is a [[derived unit]], made by multiplying or dividing fundamental units.' },
        { table: { caption: 'The seven SI fundamental units', head: ['Quantity', 'Unit', 'Symbol'], rows: [['Length', 'metre', 'm'], ['Mass', 'kilogram', 'kg'], ['Time', 'second', 's'], ['Electric current', 'ampere', 'A'], ['Temperature', 'kelvin', 'K'], ['Amount of substance', 'mole', 'mol'], ['Luminous intensity', 'candela', 'cd']] } },
        { p: 'Since 2019 all seven are defined from fixed constants of nature. The second, for example, is set by the frequency of a particular vibration of the caesium-133 atom, so a second measured in Kathmandu is identical to one measured anywhere else.' },
        { h3: 'Finding the fundamental units inside a derived unit' },
        { p: 'Write the formula for the quantity, then replace each quantity by its unit. For force: F = m × a, so the unit is kg × m s⁻² = **kg m s⁻²**, which is given the name newton (N). Pressure is force ÷ area: kg m s⁻² ÷ m² = **kg m⁻¹ s⁻²**, named the pascal (Pa).' },
        { ix: 'u1units' },
        { fig: 'freefall_ball', h: 300, cap: 'A ball photographed at equal time intervals as it falls. Distance (m) and time (s) are fundamental; the velocity (m s⁻¹) and acceleration (m s⁻²) worked out from them are derived.' },
        { ix: 'u1fund' }
      ] },
    { id: 'u1-l3', num: '1.3', title: 'Checking equations by unit analysis', curriculum: ['C1.2'],
      keys: ['Every term in a correct equation has the **same units**.', 'Unit analysis can show an equation is wrong, but it cannot prove the numbers in it are right.'],
      blocks: [
        { think: 'Someone writes v = u + at². Without doing any experiment, how could you show this is wrong? Pick an idea, then read on.' },
        { p: 'You can only add, subtract or equate quantities that have the same units: 2 m + 3 m makes sense, but 2 m + 3 s does not. So in a valid equation, **every term on both sides must have the same units**. Checking this is called [[unit analysis]] (or dimensional analysis).' },
        { h3: 'A worked check: v² = u² + 2as' },
        { olist: ['Left side: v² has units (m s⁻¹)² = **m² s⁻²**.', 'First term on the right: u² = (m s⁻¹)² = **m² s⁻²**.', 'Second term: 2as. The number 2 has no unit; a × s = m s⁻² × m = **m² s⁻²**.', 'All three terms are m² s⁻², so the equation is **consistent**.'] },
        { p: 'Unit analysis has limits. Numbers such as 2 or ½ have no units, so v² = u² + as would also pass the test even though it is wrong. A unit check can prove an equation **wrong**, but a correct-looking result still needs experiments or derivation.' },
        { ix: 'u1check' }
      ] }
  ],
  glossary: [
    { term: 'Variable', def: 'Any factor that can change or be changed in an investigation.' },
    { term: 'Independent variable', def: 'The variable the investigator changes on purpose, in steps, to see its effect.' },
    { term: 'Dependent variable', def: 'The variable that is measured after each change of the independent variable.' },
    { term: 'Controlled variable', def: 'A variable kept the same in every trial so that the test is fair.', also: ['controlled variables'] },
    { term: 'Fair test', def: 'An investigation in which only the independent variable changes and all other variables are controlled.' },
    { term: 'Unit', def: 'An agreed standard amount used to measure a quantity, such as the metre for length.' },
    { term: 'Fundamental units', def: 'The seven SI base units (m, kg, s, A, K, mol, cd) that are defined independently of each other.', also: ['fundamental unit'] },
    { term: 'Derived unit', def: 'A unit formed by multiplying or dividing fundamental units, such as m s⁻¹ or kg m s⁻² (newton).', also: ['derived units'] },
    { term: 'Unit analysis', def: 'Checking an equation by confirming that every term has the same units.' },
    { term: 'Period', def: 'The time for one complete swing (oscillation) of a pendulum.' }
  ],
  formulas: [
    { l: 'u1-l2', name: 'Force (newton)', f: 'F = ma → kg m s⁻²' },
    { l: 'u1-l2', name: 'Pressure (pascal)', f: 'P = F/A → kg m⁻¹ s⁻²' },
    { l: 'u1-l2', name: 'Work and energy (joule)', f: 'W = Fs → kg m² s⁻²' },
    { l: 'u1-l3', name: 'Rule for a valid equation', f: 'units of every term are equal', note: 'Pure numbers such as 2 or ½ have no units and cannot be checked this way.' }
  ],
  mistakes: [
    { l: 'u1-l1', codes: ['C1.1'], title: 'Changing two things at once', text: 'If two variables change together you cannot tell which one caused the result. Change only the independent variable.' },
    { l: 'u1-l1', codes: ['C1.1'], title: 'Mixing up dependent and independent', text: 'The independent variable is what you choose; the dependent variable is what you measure. “Time taken depends on length”: time is dependent.' },
    { l: 'u1-l2', codes: ['C1.2'], title: 'Calling the gram or the litre fundamental', text: 'The SI base unit of mass is the **kilogram**, not the gram. The litre is a derived unit of volume (1 L = 10⁻³ m³).' },
    { l: 'u1-l3', codes: ['C1.2'], title: 'Thinking a unit check proves an equation right', text: 'A unit check cannot see pure numbers. v² = u² + as passes the unit test but is wrong; the correct equation has 2as.' }
  ],
  worked: [
    { title: 'Units of kinetic energy', q: 'Kinetic energy is E = ½mv². Find its units in fundamental units and show they match the joule.', steps: ['½ has no unit.', 'm has units **kg**; v² has units (m s⁻¹)² = **m² s⁻²**.', 'So E has units kg × m² s⁻² = **kg m² s⁻²**.', 'A joule is a newton metre: kg m s⁻² × m = kg m² s⁻². The units match.'] },
    { title: 'Is s = ut + ½at² consistent?', q: 'Check the units of each term.', steps: ['Left: s is a distance, units **m**.', 'ut: m s⁻¹ × s = **m**.', '½at²: m s⁻² × s² = **m**.', 'Every term is in metres, so the equation is consistent.'] },
    { title: 'Planning a fair test', q: 'A farmer in Chitwan wants to know whether more urea gives taller maize plants. Name the variables.', steps: ['Independent: the mass of urea given to each plot (for example 0, 50, 100 and 150 g per square metre).', 'Dependent: the height of the maize plants after a fixed number of weeks.', 'Controlled: maize variety, plot size, water, sunlight, sowing date, soil type and the day of measuring.', 'The plot with no urea is the control, to compare against.'] }
  ],
  practice: [
    { id: 'u1-q1', type: 'mcq', codes: ['C1.1'], ca: true, q: 'In an investigation of how the temperature of water affects the time sugar takes to dissolve, which is the dependent variable?', options: ['Temperature of the water', 'Time for the sugar to dissolve', 'Mass of sugar', 'Volume of water'], answer: 1, fbOk: 'Correct. The time is measured after each change of temperature.', fbNo: 'Not quite. Temperature is changed on purpose (independent). Mass of sugar and volume of water are kept the same (controlled). The time is measured, so it is dependent.' },
    { id: 'u1-q2', type: 'mcq', codes: ['C1.1'], ca: true, q: 'A student tests whether the angle of a ramp affects how fast a ball rolls. Which must she keep the same?', options: ['The angle of the ramp', 'The speed of the ball', 'The ball used and the length of the ramp', 'The time recorded'], answer: 2, fbOk: 'Correct. The ball and ramp length are controlled variables.', fbNo: 'Not quite. The angle is the independent variable and the speed or time is what she measures. The same ball and ramp length must be used each time.' },
    { id: 'u1-q3', type: 'tf', codes: ['C1.1'], q: 'In a fair test, the independent variable and one controlled variable may be changed together if both are recorded.', answer: false, fbOk: 'Correct. Only the independent variable changes; otherwise the cause is unclear.', fbNo: 'Not quite. Changing a second variable, even if recorded, makes it impossible to say which one caused the change.' },
    { id: 'u1-q4', type: 'short', m: 2, codes: ['C1.1'], ca: true, q: 'Why is it important to control variables in an experiment?', model: 'So that only the independent variable can be the cause of any change in the dependent variable, making the test fair and the conclusion valid.', points: ['Only one factor is changed at a time.', 'Any change in the result can then be linked to that factor (fair test, valid conclusion).'] },
    { id: 'u1-q5', type: 'short', m: 3, codes: ['C1.1'], ca: true, q: 'Seeds of the same kind are kept in five dishes at 10, 15, 20, 25 and 30 °C and the number that germinate in 7 days is counted. Identify the independent, dependent and two controlled variables.', model: 'Independent: temperature. Dependent: number of seeds that germinate in 7 days. Controlled: number and type of seeds, amount of water, light, type of dish or cotton, time of 7 days.', points: ['Independent: temperature (1 mark).', 'Dependent: number of seeds germinated (1 mark).', 'Any two controlled variables (1 mark).'] },
    { id: 'u1-q6', type: 'mcq', codes: ['C1.2'], ca: true, q: 'Which of these is a fundamental SI unit?', options: ['Newton', 'Joule', 'Ampere', 'Watt'], answer: 2, fbOk: 'Correct. The ampere (electric current) is one of the seven base units.', fbNo: 'Not quite. Newton (kg m s⁻²), joule (kg m² s⁻²) and watt (kg m² s⁻³) are all derived units. The ampere is fundamental.' },
    { id: 'u1-q7', type: 'mcq', codes: ['C1.2'], q: 'What are the fundamental units in one pascal?', options: ['kg m s⁻²', 'kg m⁻¹ s⁻²', 'kg m² s⁻²', 'kg m⁻² s⁻¹'], answer: 1, fbOk: 'Correct. Pa = N m⁻² = kg m s⁻² ÷ m² = kg m⁻¹ s⁻².', fbNo: 'Not quite. Pressure = force ÷ area = kg m s⁻² ÷ m² = kg m⁻¹ s⁻². kg m s⁻² is the newton and kg m² s⁻² is the joule.' },
    { id: 'u1-q8', type: 'tf', codes: ['C1.2'], q: 'The kilogram, not the gram, is the SI fundamental unit of mass.', answer: true, fbOk: 'Correct. It is the only base unit with a prefix in its name.', fbNo: 'Not quite. The SI base unit of mass is the kilogram.' },
    { id: 'u1-q9', type: 'short', m: 2, codes: ['C1.2'], ca: true, q: 'Write the fundamental units contained in the unit of work.', model: 'Work = force × distance, so its unit is kg m s⁻² × m = kg m² s⁻² (joule).', points: ['Work = force × distance (1 mark).', 'kg m² s⁻² (1 mark).'] },
    { id: 'u1-q10', type: 'mcq', codes: ['C1.2'], ca: true, q: 'Which equation is NOT consistent by unit analysis? (v and u are speeds, a is acceleration, t is time, s is distance)', options: ['v = u + at', 's = ut + ½at²', 'v² = u² + 2as', 's = vt + at'], answer: 3, fbOk: 'Correct. at has units m s⁻¹, but s and vt are in metres.', fbNo: 'Not quite. Check each term: in s = vt + at, the term at has units m s⁻² × s = m s⁻¹, not m. The other three equations have matching units in every term.' },
    { id: 'u1-q11', type: 'short', m: 3, codes: ['C1.2'], ca: true, q: 'Show by unit analysis that the equation v = u + at is consistent.', model: 'v and u have units m s⁻¹. at has units m s⁻² × s = m s⁻¹. All terms are m s⁻¹, so the equation is consistent.', points: ['Units of v and u: m s⁻¹ (1 mark).', 'Units of at: m s⁻² × s = m s⁻¹ (1 mark).', 'Conclusion that all terms match (1 mark).'] },
    { id: 'u1-q12', type: 'tf', codes: ['C1.2'], q: 'If an equation passes the unit check, it must be correct.', answer: false, fbOk: 'Correct. Pure numbers like 2 or ½ cannot be checked by units.', fbNo: 'Not quite. v² = u² + as passes the check but is wrong. Unit analysis can only prove an equation wrong.' }
  ],
  tasks: [],
  revision: { codes: ['C1.1', 'C1.2'], groups: [
    { h: 'Variables', points: ['Independent: changed on purpose (x-axis).', 'Dependent: measured (y-axis).', 'Controlled: kept the same for a fair test.', 'Repeat and average to reduce random error.'] },
    { h: 'Units', points: ['7 base units: m, kg, s, A, K, mol, cd.', 'Derived: N = kg m s⁻², J = kg m² s⁻², Pa = kg m⁻¹ s⁻², W = kg m² s⁻³.'] },
    { h: 'Unit analysis', points: ['Every term in a valid equation has the same units.', 'Can prove an equation wrong; cannot check pure numbers.'] }] }
};

/* ---- Unit 1 interactives ---- */
IX.u1pendulum = {
  title: 'Virtual lab: what changes a pendulum’s swing?', code: ['C1.1'], activity: ['C1-A1', 'C1-A3'], assess: ['C1-S1'],
  goal: 'Choose one independent variable, keep the others controlled, and time 10 swings for each value.',
  notice: 'Only the length changes the period. Mass makes no difference, and small starting angles make almost none, so they can be controlled easily.',
  alt: '<p>A pendulum of length L has period T = 2π√(L/g). With g = 9.79 m s⁻² in Kathmandu: L = 0.20 m gives T ≈ 0.90 s; 0.40 m gives 1.27 s; 0.60 m gives 1.56 s; 0.80 m gives 1.80 s. Changing the mass from 50 g to 200 g leaves T unchanged. Changing the angle from 5° to 20° increases T by less than 1%.</p>',
  init(body) {
    const g = 9.79; let iv = 'L', rows = [], ang = 0, t0 = 0, run = false;
    body.innerHTML = `<p class="mut">Pick the variable to change. The other two stay at their controlled values (length 50 cm, mass 100 g, angle 10°).</p>${H.seg('iv', [['L', 'Length'], ['m', 'Mass'], ['a', 'Starting angle']], iv)}<div class="sim"></div><div class="sl-host"></div><div class="ctl"><button type="button" class="btn pri" data-a="time">Time 10 swings</button><button type="button" class="btn" data-a="clear">Clear table</button></div><div class="tbl res"></div><div class="plot"></div>`;
    const sim = H.$('.sim', body), sh = H.$('.sl-host', body);
    let v = { L: 50, m: 100, a: 10 };
    const defs = { L: { k: 'L', label: 'Length', min: 20, max: 100, step: 10, v: 50, unit: 'cm' }, m: { k: 'm', label: 'Mass of bob', min: 50, max: 250, step: 50, v: 100, unit: 'g' }, a: { k: 'a', label: 'Starting angle', min: 5, max: 30, step: 5, v: 10, unit: '°' } };
    const period = () => { const L = v.L / 100, th = v.a * Math.PI / 180; return 2 * Math.PI * Math.sqrt(L / g) * (1 + th * th / 16); };
    const draw = th => { const L = 60 + v.L * 2.2, x = 260 + L * Math.sin(th), y = 30 + L * Math.cos(th), r = 8 + v.m / 25; sim.innerHTML = `<svg viewBox="0 0 520 300" role="img" aria-label="Pendulum of length ${v.L} centimetres"><rect x="160" y="18" width="200" height="12" rx="3" fill="var(--mut)"/><line x1="260" y1="30" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--ink)" stroke-width="2"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${H.C[0]}" stroke="var(--ink)"/><path d="M260 30 L${(260 + 40 * Math.sin(v.a * Math.PI / 180)).toFixed(1)} ${(30 + 40 * Math.cos(v.a * Math.PI / 180)).toFixed(1)}" stroke="var(--acc)" stroke-dasharray="4 3"/><text x="16" y="286" font-size="14" fill="var(--mut)">g = 9.79 m s⁻² (Kathmandu)</text></svg>`; };
    const sliders = () => { sh.innerHTML = ''; v = { L: 50, m: 100, a: 10 }; H.sliders(sh, [defs[iv]], vals => { v[iv] = vals[iv]; if (!run) draw(v.a * Math.PI / 180); }); };
    const table = () => {
      const lab = { L: 'Length (cm)', m: 'Mass (g)', a: 'Angle (°)' }[iv];
      H.$('.res', body).innerHTML = rows.length ? `<table><caption class="vh">Results</caption><thead><tr><th scope="col">${lab} (independent)</th><th scope="col">Time for 10 swings (s)</th><th scope="col">Period T (s) (dependent)</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.x}</td><td>${r.t10.toFixed(2)}</td><td>${(r.t10 / 10).toFixed(3)}</td></tr>`).join('')}</tbody></table>` : '';
      if (rows.length > 1) { const xs = rows.map(r => r.x), ys = rows.map(r => r.t10 / 10); const xmin = Math.min(...xs), xmax = Math.max(...xs); H.$('.plot', body).innerHTML = H.lineChart({ series: [{ name: 'Period', pts: rows.slice().sort((a, b) => a.x - b.x).map(r => [r.x, +(r.t10 / 10).toFixed(3)]) }], x: { label: lab, min: xmin, max: xmax === xmin ? xmin + 1 : xmax, step: Math.max(1, (xmax - xmin) / 4) }, y: { label: 'Period T (s)', min: 0, max: 2.2, step: 0.5 }, label: 'Graph of period against ' + lab }); } else H.$('.plot', body).innerHTML = '';
    };
    let raf = 0;
    const animate = t => { if (!run) return; const T = period(), th = v.a * Math.PI / 180 * Math.cos(2 * Math.PI * (t - t0) / 1000 / T); draw(th); if ((t - t0) / 1000 < Math.min(3 * T, 5)) raf = requestAnimationFrame(animate); else { run = false; draw(v.a * Math.PI / 180); } };
    H.segWire(body, 'iv', x => { iv = x; rows = []; sliders(); table(); });
    body.addEventListener('click', e => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'clear') { rows = []; table(); return; }
      const T = period(), err = (Math.sin(rows.length * 12.9898 + v[iv]) * 0.5) * 0.12;
      rows = rows.filter(r => r.x !== v[iv]); rows.push({ x: v[iv], t10: T * 10 + err }); table();
      H.say(`Time for 10 swings: ${(T * 10 + err).toFixed(2)} seconds.`);
      if (!H.reduce()) { run = true; t0 = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(animate); }
    });
    sliders(); table();
    return { destroy() { run = false; cancelAnimationFrame(raf); } };
  }
};
IX.u1sorter = {
  title: 'Sort the variables: does fertiliser make spinach grow taller?', code: ['C1.1'], activity: ['C1-A2'], assess: ['C1-S1'],
  goal: 'Put each factor into the right box for this investigation.',
  notice: 'Only one factor is changed. Everything that could also affect height is controlled.',
  alt: '<p>Independent: amount of compost fertiliser per pot. Dependent: height of spinach after 4 weeks. Controlled: spinach variety, pot size, soil type, water per day, sunlight, temperature, day of sowing.</p>',
  init(body) {
    H.sorter(body, { hint: 'Investigation: four pots of spinach get 0, 10, 20 and 30 g of compost. Tap a card, then a box.', bins: [{ id: 'i', label: 'Independent' }, { id: 'd', label: 'Dependent' }, { id: 'c', label: 'Controlled' }],
      items: [{ id: 'a', text: 'Mass of compost per pot', bin: 'i', why: 'This is what is changed on purpose.' }, { id: 'b', text: 'Height after 4 weeks', bin: 'd', why: 'This is measured.' }, { id: 'c', text: 'Amount of water each day', bin: 'c' }, { id: 'd', text: 'Spinach variety', bin: 'c' }, { id: 'e', text: 'Hours of sunlight', bin: 'c' }, { id: 'f', text: 'Size of pot and type of soil', bin: 'c' }] });
  }
};
IX.u1scen = {
  title: 'Spot the variables', code: ['C1.1'], assess: ['C1-S1'],
  goal: 'Name the variable asked for in each real investigation.',
  notice: 'Ask “what is changed on purpose?” for the independent variable and “what is measured?” for the dependent one.',
  alt: '<p>Five investigations, each asking for one kind of variable, with feedback after each answer.</p>',
  init(body) {
    H.mcqSet(body, [
      { q: 'Students measure how far a toy car travels down a ramp at heights of 10, 20 and 30 cm, using the same car and floor. What is the **independent** variable?', options: ['Distance travelled', 'Height of the ramp', 'The car', 'The floor surface'], answer: 1, why: 'The height is chosen and changed in steps.' },
      { q: 'The boiling point of water is measured in Biratnagar (about 70 m above sea level), Kathmandu (about 1,400 m) and Namche (about 3,440 m). What is the **dependent** variable?', options: ['Altitude', 'Boiling point', 'Amount of water', 'The thermometer used'], answer: 1, why: 'Boiling point is measured at each altitude. It falls as altitude rises, to about 95 °C in Kathmandu.' },
      { q: 'An investigation tests whether the colour of light changes how fast pondweed makes bubbles. Which should be **controlled**?', options: ['Colour of light', 'Number of bubbles per minute', 'Distance of the lamp from the plant', 'None, all can vary'], answer: 2, why: 'Light intensity depends on distance, so the distance must stay the same.' },
      { q: 'In testing how thick a copper wire must be to carry current without heating, which is **dependent**?', options: ['Thickness of wire', 'Rise in temperature of the wire', 'Current', 'Length of wire'], answer: 1, why: 'The temperature rise is measured for each thickness. Current and length are controlled.' },
      { q: 'Why does a student repeat each timing three times and take the mean?', options: ['To change the independent variable', 'To reduce the effect of random errors', 'To control the dependent variable', 'To make the experiment longer'], answer: 1, why: 'Averaging repeated readings reduces random errors such as reaction time.' }
    ]);
  }
};
IX.u1units = {
  title: 'Inside a derived unit', code: ['C1.2'], activity: ['C1-A4'], assess: ['C1-S2'],
  goal: 'Choose a quantity and see how its unit is built from fundamental units.',
  notice: 'Each derived unit is a product of powers of m, kg, s and A. Names such as newton and joule are short ways of writing these products.',
  alt: '<p>Speed m s⁻¹; acceleration m s⁻²; force N = kg m s⁻²; pressure Pa = kg m⁻¹ s⁻²; work J = kg m² s⁻²; power W = kg m² s⁻³; density kg m⁻³; charge C = A s; voltage V = kg m² s⁻³ A⁻¹.</p>',
  init(body) {
    const Q = [
      ['Speed', 'v = distance ÷ time', 'm ÷ s', 'm s⁻¹', '', { m: 1, s: -1 }],
      ['Acceleration', 'a = change in velocity ÷ time', 'm s⁻¹ ÷ s', 'm s⁻²', '', { m: 1, s: -2 }],
      ['Force', 'F = m × a', 'kg × m s⁻²', 'kg m s⁻²', 'newton (N)', { kg: 1, m: 1, s: -2 }],
      ['Pressure', 'P = F ÷ A', 'kg m s⁻² ÷ m²', 'kg m⁻¹ s⁻²', 'pascal (Pa)', { kg: 1, m: -1, s: -2 }],
      ['Work or energy', 'W = F × s', 'kg m s⁻² × m', 'kg m² s⁻²', 'joule (J)', { kg: 1, m: 2, s: -2 }],
      ['Power', 'P = W ÷ t', 'kg m² s⁻² ÷ s', 'kg m² s⁻³', 'watt (W)', { kg: 1, m: 2, s: -3 }],
      ['Density', 'ρ = m ÷ V', 'kg ÷ m³', 'kg m⁻³', '', { kg: 1, m: -3 }],
      ['Electric charge', 'Q = I × t', 'A × s', 'A s', 'coulomb (C)', { A: 1, s: 1 }],
      ['Potential difference', 'V = W ÷ Q', 'kg m² s⁻² ÷ A s', 'kg m² s⁻³ A⁻¹', 'volt (V)', { kg: 1, m: 2, s: -3, A: -1 }]];
    body.innerHTML = `<div class="field"><label for="u1q">Quantity</label><select id="u1q">${Q.map((q, i) => `<option value="${i}">${q[0]}</option>`).join('')}</select></div><div class="out"></div>`;
    const show = i => { const q = Q[i]; const bars = ['kg', 'm', 's', 'A'].map(u => { const p = q[5][u] || 0; return `<span class="chip" style="${p ? 'background:var(--pri-soft)' : 'color:var(--mut);border-style:dashed'}">${u}<sup>${p}</sup></span>`; }).join(' '); H.$('.out', body).innerHTML = `<dl class="kv"><dt>Formula</dt><dd>${q[1]}</dd><dt>Units in</dt><dd>${q[2]}</dd><dt>Fundamental units</dt><dd class="fx"><strong>${q[3]}</strong></dd>${q[4] ? `<dt>Named unit</dt><dd>${q[4]}</dd>` : ''}<dt>Powers</dt><dd>${bars}</dd></dl>`; };
    body.addEventListener('change', e => { if (e.target.id === 'u1q') show(+e.target.value); }); show(0);
  }
};
IX.u1fund = {
  title: 'Fundamental or derived?', code: ['C1.2'], assess: ['C1-S2'],
  goal: 'Sort each unit into the right box.',
  notice: 'Only seven units are fundamental. Any unit that can be written using others is derived.',
  alt: '<p>Fundamental: kilogram, second, kelvin, ampere, mole. Derived: newton, joule, pascal, metre per second, litre, watt.</p>',
  init(body) { H.sorter(body, { bins: [{ id: 'f', label: 'Fundamental' }, { id: 'd', label: 'Derived' }], items: [['kilogram', 'f'], ['second', 'f'], ['kelvin', 'f'], ['ampere', 'f'], ['mole', 'f'], ['newton', 'd', 'kg m s⁻²'], ['joule', 'd', 'kg m² s⁻²'], ['pascal', 'd', 'kg m⁻¹ s⁻²'], ['metre per second', 'd', 'm s⁻¹'], ['litre', 'd', '10⁻³ m³'], ['watt', 'd', 'kg m² s⁻³']].map((x, i) => ({ id: 'u' + i, text: x[0], bin: x[1], why: x[2] ? `It equals ${x[2]}.` : '' })) }); }
};
IX.u1check = {
  title: 'Unit analysis checker', code: ['C1.2'], activity: ['C1-A5'], assess: ['C1-S3'],
  goal: 'Pick an equation, step through the units of each term, then decide whether it is consistent.',
  notice: 'A single term with different units is enough to show an equation is wrong.',
  alt: '<p>v = u + at: all terms m s⁻¹, consistent. s = ut + ½at²: all m, consistent. v² = u² + 2as: all m² s⁻², consistent. v = u + at²: at² is m, not m s⁻¹, inconsistent. P = F × A: right side is kg m³ s⁻², not kg m⁻¹ s⁻², inconsistent.</p>',
  init(body) {
    const E = [
      ['v = u + at', [['v', 'm s⁻¹'], ['u', 'm s⁻¹'], ['at', 'm s⁻² × s = m s⁻¹']], true],
      ['s = ut + ½at²', [['s', 'm'], ['ut', 'm s⁻¹ × s = m'], ['½at²', 'm s⁻² × s² = m']], true],
      ['v² = u² + 2as', [['v²', 'm² s⁻²'], ['u²', 'm² s⁻²'], ['2as', 'm s⁻² × m = m² s⁻²']], true],
      ['v = u + at²', [['v', 'm s⁻¹'], ['u', 'm s⁻¹'], ['at²', 'm s⁻² × s² = m']], false],
      ['P = F × A', [['P', 'kg m⁻¹ s⁻²'], ['F × A', 'kg m s⁻² × m² = kg m³ s⁻²']], false],
      ['W = mgh', [['W', 'kg m² s⁻²'], ['mgh', 'kg × m s⁻² × m = kg m² s⁻²']], true]];
    let i = 0, k = 0;
    body.innerHTML = `<div class="field"><label for="u1e">Equation</label><select id="u1e">${E.map((e, j) => `<option value="${j}">${e[0]}</option>`).join('')}</select></div><div class="out"></div>`;
    const draw = () => { const e = E[i]; H.$('.out', body).innerHTML = `<p class="fx" style="font-size:1.4rem">${e[0]}</p><ol class="l">${e[1].slice(0, k).map(t => `<li>Units of <strong>${t[0]}</strong>: ${t[1]}</li>`).join('')}</ol><div class="ctl">${k < e[1].length ? '<button type="button" class="btn pri" data-a="next">Show next term</button>' : '<span class="mut">Is it consistent?</span><button type="button" class="btn" data-a="yes">Consistent</button><button type="button" class="btn" data-a="no">Not consistent</button>'}</div><div class="fbx" aria-live="polite"></div>`; };
    body.addEventListener('change', e => { if (e.target.id === 'u1e') { i = +e.target.value; k = 0; draw(); } });
    body.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (!a) return; if (a.dataset.a === 'next') { k++; draw(); return; } const ok = (a.dataset.a === 'yes') === E[i][2]; H.$('.fbx', body).innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : 'Not quite.'} ${E[i][2] ? 'Every term has the same units.' : 'One term has different units, so the equation cannot be right.'}</div>`; });
    draw();
  }
};
/* ==================== UNIT 1 END ==================== */
