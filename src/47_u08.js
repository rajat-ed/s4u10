/* ==================== UNIT 8 START: Pressure (C8.1–C8.3, 5 hours) ==================== */
UNITS[7] = {
  n: 8, title: 'Pressure',
  lessons: [
    { id: 'u8-l1', num: '8.1', title: 'Pascal’s law and hydraulic machines', curriculum: ['C8.1'],
      keys: ['Pascal’s law: pressure applied to an enclosed liquid is transmitted equally in all directions.', 'Hydraulic machines: F₁/A₁ = F₂/A₂, so a small force on a small piston gives a large force on a large piston.', 'Liquids cannot be compressed; gases can.'],
      blocks: [
        { think: 'A mechanic in a Kathmandu workshop lifts a whole car with one hand pumping a small lever. Where does the extra force come from? Decide, then read on.' },
        { p: '[[Pressure]] is force per unit area: **P = F / A**, measured in pascals (1 Pa = 1 N m⁻²). In a liquid the molecules are already packed closely together, so pushing on a liquid hardly changes its volume: liquids are almost **incompressible**. In a gas the molecules are far apart, so a gas can be squeezed into a smaller volume.' },
        { ix: 'u8squeeze' },
        { p: 'In 1653 Blaise Pascal stated [[Pascal’s law]]: **when pressure is applied to a liquid in a closed container, it is transmitted equally and undiminished to every part of the liquid and to the walls of the container.**' },
        { h3: 'The hydraulic press' },
        { p: 'Two cylinders of different areas are joined by a tube full of oil. A small force F₁ on the small piston (area A₁) creates pressure P = F₁/A₁. By Pascal’s law the same pressure acts on the large piston (area A₂), giving F₂ = P × A₂. So **F₁ / A₁ = F₂ / A₂**. If A₂ is 50 times A₁, the output force is 50 times the input.' },
        { fig: 'hydraulic', h: 280, cap: 'A hydraulic system: the same pressure acts on both pistons, so the larger piston receives the larger force.' },
        { ix: 'u8press' },
        { p: 'Energy is not created: the small piston must move 50 times farther than the large one rises, so the work in equals the work out.' },
        { h3: 'Uses of Pascal’s law' },
        { list: ['Hydraulic brakes in cars, buses and motorcycles: one foot press stops all four wheels at once.', 'Hydraulic jacks and lifts in vehicle service centres.', 'Excavators, JCBs and tipper trucks used in road building.', 'Hydraulic presses for baling, shaping metal and extracting oil.', 'Adjustable dentist’s and barber’s chairs.'] },
        { fig: 'brakes', h: 230, cap: 'Hydraulic brakes: the pedal pushes a small master piston, and the pressure is passed through brake fluid to larger pistons at every wheel.' }
      ] },
    { id: 'u8-l2', num: '8.2', title: 'Upthrust', curriculum: ['C8.2'],
      keys: ['Upthrust (buoyant force) is the upward force a fluid exerts on a body in it.', 'It arises because pressure increases with depth: the bottom of the body is pushed up harder than the top is pushed down.', 'Upthrust acts in liquids and in gases.'],
      blocks: [
        { think: 'A bucket of water feels lighter while it is still under the water in a well, and heavier once it leaves the water. Why? Choose, then read on.' },
        { p: 'Any body in a fluid (liquid or gas) is pushed upwards by a force called [[upthrust]] or buoyant force. It makes a body seem lighter in water: its **apparent weight** = true weight − upthrust.' },
        { h3: 'Why upthrust happens' },
        { p: 'Pressure in a fluid increases with depth (P = hρg). The bottom face of a submerged body is deeper than its top face, so the fluid pushes up on the bottom harder than it pushes down on the top. The sideways pushes cancel out. The difference is a net upward force.' },
        { ix: 'u8why' },
        { fig: 'anchor', h: 230, cap: 'Even objects that sink, like an anchor, are partly supported by water. A submarine adjusts its weight with water tanks to rise or dive.' },
        { fig: 'balloon', h: 220, cap: 'Upthrust also acts in air. Hot air is less dense than the cool air around it, so the upthrust on the balloon is greater than its weight.' }
      ] },
    { id: 'u8-l3', num: '8.3', title: 'Archimedes’ principle', curriculum: ['C8.3'],
      keys: ['Archimedes’ principle: upthrust = weight of fluid displaced.', 'A body floats if it can displace its own weight of fluid before it is fully under (law of flotation).', 'Relative density = weight in air ÷ loss of weight in water: used to test gold, milk and other materials.'],
      blocks: [
        { think: 'A steel ship weighing thousands of tonnes floats, but a steel nail sinks. How? Decide, then read on.' },
        { p: '[[Archimedes’ principle]]: **when a body is fully or partly immersed in a fluid, it experiences an upthrust equal to the weight of the fluid it displaces.** The Greek scientist Archimedes (about 287–212 BCE) is said to have discovered it while asked to test whether a king’s crown was pure gold.' },
        { ix: 'u8lab' },
        { h3: 'Sinking and floating' },
        { list: ['If the body’s weight is **more** than the upthrust when fully immersed, it sinks (its density is greater than the fluid’s).', 'If the weight is **less** than the upthrust when fully immersed, it rises and floats with part above the surface. At rest, it displaces exactly its own weight of fluid: the [[law of flotation]].', 'A steel ship floats because its hollow shape displaces a huge volume of water, so the upthrust can equal its weight.', 'Ice (0.92 g cm⁻³) floats with about 92% under water; in salt water a body floats higher because the water is denser.'] },
        { ix: 'u8float' },
        { h3: 'Uses of Archimedes’ principle' },
        { list: ['Designing ships, boats and submarines.', 'Hydrometers measure the density of liquids; a **lactometer** checks whether milk has been mixed with water.', 'Hot-air balloons and weather balloons rise through air.', 'Testing the purity of gold and other metals by finding their density.', 'Life jackets add volume so the wearer displaces more water.'] },
        { ix: 'u8gold' }
      ] }
  ],
  glossary: [
    { term: 'Pressure', def: 'Force acting per unit area: P = F/A, in pascals (N m⁻²).' },
    { term: 'Pascal’s law', def: 'Pressure applied to an enclosed liquid is transmitted equally in all directions.', also: ['pascals law'] },
    { term: 'Hydraulic machine', def: 'A machine that uses Pascal’s law and a liquid to multiply force, such as a jack, brake or press.' },
    { term: 'Upthrust', def: 'The upward force exerted by a fluid on a body immersed in it; also called buoyant force.' },
    { term: 'Apparent weight', def: 'The weight of a body when it is in a fluid: true weight minus upthrust.' },
    { term: 'Archimedes’ principle', def: 'A body in a fluid experiences an upthrust equal to the weight of fluid it displaces.', also: ['archimedes principle'] },
    { term: 'Law of flotation', def: 'A floating body displaces fluid equal to its own weight.' },
    { term: 'Density', def: 'Mass per unit volume, ρ = m/V, in kg m⁻³ or g cm⁻³.' },
    { term: 'Relative density', def: 'Density of a substance divided by the density of water; equals weight in air ÷ loss of weight in water.' },
    { term: 'Lactometer', def: 'A hydrometer used to test the density, and so the purity, of milk.' }
  ],
  formulas: [
    { l: 'u8-l1', codes: ['C8.1'], name: 'Pressure', f: 'P = F / A' },
    { l: 'u8-l1', codes: ['C8.1'], name: 'Hydraulic press', f: 'F₁ / A₁ = F₂ / A₂' },
    { l: 'u8-l2', codes: ['C8.2'], name: 'Upthrust from readings', f: 'upthrust = weight in air − weight in liquid' },
    { l: 'u8-l3', codes: ['C8.3'], name: 'Archimedes’ principle', f: 'upthrust = weight of fluid displaced = V ρ_fluid g' },
    { l: 'u8-l3', codes: ['C8.3'], name: 'Relative density', f: 'R.D. = weight in air ÷ (weight in air − weight in water)' }
  ],
  mistakes: [
    { l: 'u8-l1', codes: ['C8.1'], title: 'Hydraulics create energy', text: 'The output force is bigger, but the large piston moves a shorter distance. Work out equals work in (less friction).' },
    { l: 'u8-l2', codes: ['C8.2'], title: 'Only floating things feel upthrust', text: 'Sinking bodies feel upthrust too; it is just smaller than their weight.' },
    { l: 'u8-l3', codes: ['C8.3'], title: 'Upthrust depends on the body’s weight', text: 'Upthrust depends on the volume of fluid displaced and the fluid’s density, not on what the body is made of.' },
    { l: 'u8-l3', codes: ['C8.3'], title: 'Heavy things always sink', text: 'Sinking depends on density, not weight. A huge steel ship floats; a small stone sinks.' }
  ],
  worked: [
    { title: 'Hydraulic jack', q: 'The small piston of a jack has area 4 cm² and the large one 400 cm². What force on the small piston lifts a car of weight 12,000 N?', steps: ['F₁/A₁ = F₂/A₂ → F₁ = F₂ × A₁/A₂.', 'F₁ = 12,000 × 4/400.', 'F₁ = **120 N**, about the weight of a 12 kg bag.'] },
    { title: 'Upthrust and volume', q: 'A stone weighs 5.0 N in air and 3.0 N in water. Find the upthrust, the volume of the stone and its relative density. (density of water 1000 kg m⁻³, g = 10 m s⁻²)', steps: ['Upthrust = 5.0 − 3.0 = **2.0 N** = weight of water displaced.', 'Mass of water displaced = 2.0/10 = 0.2 kg → volume = 0.2/1000 = **2 × 10⁻⁴ m³** (200 cm³), equal to the stone’s volume.', 'Relative density = 5.0 ÷ 2.0 = **2.5**.'] },
    { title: 'Is the bangle pure gold?', q: 'A bangle weighs 0.386 N in air and 0.366 N in water. Pure gold has relative density 19.3. Is it pure?', steps: ['Loss of weight = 0.386 − 0.366 = 0.020 N.', 'R.D. = 0.386 ÷ 0.020 = **19.3**.', 'This equals the R.D. of pure gold, so the bangle is very likely **pure gold**. A lower value would mean a lighter metal has been mixed in.'] }
  ],
  practice: [
    { id: 'u8-q1', type: 'short', m: 2, codes: ['C8.1'], ca: true, q: 'State Pascal’s law and give one use.', model: 'Pressure applied to an enclosed liquid is transmitted equally in all directions throughout the liquid. Use: hydraulic brakes, jack, lift or press.', points: ['Statement (1).', 'One correct use (1).'] },
    { id: 'u8-q2', type: 'mcq', codes: ['C8.1'], ca: true, q: 'In a hydraulic press the small piston has area 10 cm² and the large one 500 cm². A force of 20 N on the small piston gives what force on the large piston?', options: ['20 N', '100 N', '400 N', '1000 N'], answer: 3, fbOk: 'Correct. F₂ = 20 × 500/10 = 1000 N.', fbNo: 'Not quite. F₂ = F₁ × A₂/A₁ = 20 × 500/10 = 1000 N.' },
    { id: 'u8-q3', type: 'short', m: 2, codes: ['C8.1'], q: 'Why can liquids not be compressed easily while gases can?', model: 'Liquid molecules are already very close together, so there is almost no space to squeeze them into; gas molecules are far apart with large spaces between them.', points: ['Liquid molecules close (1).', 'Gas molecules far apart (1).'] },
    { id: 'u8-q4', type: 'tf', codes: ['C8.1'], q: 'A hydraulic jack gives out more energy than is put into it.', answer: false, fbOk: 'Correct. It multiplies force, not energy.', fbNo: 'Not quite. The large piston moves a much shorter distance, so work out ≤ work in.' },
    { id: 'u8-q5', type: 'mcq', codes: ['C8.2'], ca: true, q: 'Upthrust on a submerged body is caused by…', options: ['the weight of the body', 'greater fluid pressure on its lower surface than on its upper surface', 'air trapped inside the body', 'the sideways pressure of the fluid'], answer: 1, fbOk: 'Correct. Pressure increases with depth.', fbNo: 'Not quite. Sideways pressures cancel. The bottom face is deeper, so it is pushed up harder than the top is pushed down.' },
    { id: 'u8-q6', type: 'short', m: 2, codes: ['C8.2'], ca: true, q: 'Why does a bucket of water feel lighter while it is under water in a well?', model: 'The water exerts an upthrust on the bucket and the water in it, so its apparent weight is less than its true weight.', points: ['Upthrust from surrounding water (1).', 'Apparent weight = weight − upthrust (1).'] },
    { id: 'u8-q7', type: 'tf', codes: ['C8.2'], q: 'Upthrust acts in gases as well as in liquids.', answer: true, fbOk: 'Correct. That is why balloons filled with hot air or helium rise.', fbNo: 'Not quite. Air also exerts upthrust; it lifts balloons.' },
    { id: 'u8-q8', type: 'mcq', codes: ['C8.3'], ca: true, q: 'A block displaces 0.3 kg of water when fully immersed. The upthrust on it is about (g = 10 m s⁻²)…', options: ['0.3 N', '3 N', '30 N', 'It depends on the block’s material'], answer: 1, fbOk: 'Correct. Upthrust = weight of water displaced = 0.3 × 10 = 3 N.', fbNo: 'Not quite. By Archimedes’ principle, upthrust = weight of displaced water = 0.3 kg × 10 = 3 N, whatever the block is made of.' },
    { id: 'u8-q9', type: 'short', m: 3, codes: ['C8.3'], ca: true, q: 'State Archimedes’ principle and explain why a ship made of steel floats.', model: 'A body fully or partly immersed in a fluid experiences an upthrust equal to the weight of the fluid it displaces. A ship is hollow, so it displaces a large volume of water; it sinks only until the weight of water displaced equals its own weight, and then floats.', points: ['Statement (1).', 'Hollow shape displaces large volume (1).', 'Upthrust equals weight → floats (1).'] },
    { id: 'u8-q10', type: 'short', m: 4, codes: ['C8.3'], ca: true, q: 'How can the purity of gold in jewellery be tested using Archimedes’ principle?', model: 'Weigh the jewellery in air (W₁) and then fully immersed in water (W₂). The loss of weight W₁ − W₂ equals the weight of water displaced. Relative density = W₁/(W₁ − W₂). Pure gold has relative density about 19.3; a smaller value shows that lighter metals such as copper or silver are mixed in.', points: ['Weigh in air and in water (1).', 'Loss = weight of water displaced (1).', 'R.D. = W₁/(W₁ − W₂) (1).', 'Compare with 19.3 (1).'] },
    { id: 'u8-q11', type: 'mcq', codes: ['C8.3'], q: 'Why does a body float higher in salt water than in fresh water?', options: ['Salt water has lower density', 'Salt water is denser, so less volume must be displaced to equal the body’s weight', 'Salt makes the body lighter', 'Salt water has no upthrust'], answer: 1, fbOk: 'Correct. Each cm³ of salt water weighs more.', fbNo: 'Not quite. Salt water is denser, so a smaller displaced volume gives an upthrust equal to the weight.' }
  ],
  tasks: [],
  revision: { codes: ['C8.1', 'C8.2', 'C8.3'], groups: [
    { h: 'Pascal’s law', points: ['P = F/A; liquids incompressible.', 'Pressure in enclosed liquid passes equally everywhere.', 'F₁/A₁ = F₂/A₂: brakes, jacks, lifts, excavators.'] },
    { h: 'Upthrust', points: ['Pressure increases with depth → net upward force.', 'Apparent weight = weight − upthrust. Acts in liquids and gases.'] },
    { h: 'Archimedes', points: ['Upthrust = weight of fluid displaced.', 'Floats if density < fluid; floating body displaces its own weight.', 'R.D. = W_air ÷ (W_air − W_water); gold 19.3; lactometer for milk.'] }] }
};

IX.u8squeeze = {
  title: 'Squeeze a syringe', code: ['C8.1'], activity: ['C8-A1'], assess: ['C8-S1'],
  goal: 'Push the plunger of a sealed syringe filled with air, then with water.',
  notice: 'Air compresses into a smaller volume; the water hardly changes at all, because its molecules have no space to move closer.',
  alt: '<p>Sealed syringe of 20 mL air: doubling the pressure halves the volume to 10 mL (Boyle’s law). Sealed syringe of 20 mL water: doubling the pressure changes the volume by about 0.0009 mL.</p>',
  init(body) {
    let fill = 'air';
    body.innerHTML = `${H.seg('sq', [['air', 'Filled with air'], ['water', 'Filled with water']], 'air')}<div class="sim"></div><div class="readout" aria-live="polite"></div><div class="sl-h"></div>`;
    let p = 1;
    const draw = () => { const V = fill === 'air' ? 20 / p : 20 * (1 - 4.6e-5 * (p - 1)), w = V / 20 * 300; let dots = ''; const n = 40; for (let i = 0; i < n; i++) { const x = 70 + ((i * 53) % 97) / 97 * (w - 20) + 8, y = 80 + ((i * 37) % 89) / 89 * 64; dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${fill === 'air' ? 3 : 7}" fill="${fill === 'air' ? '#7aa7ef' : '#2f6fd0'}"/>`; } H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 220" role="img" aria-label="Syringe of ${fill} at ${p} times atmospheric pressure"><rect x="60" y="70" width="320" height="84" rx="6" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="40" y="104" width="20" height="16" fill="var(--ink)"/>${fill === 'water' ? `<rect x="62" y="72" width="${w}" height="80" fill="#cfe2ff"/>` : ''}${dots}<rect x="${62 + w}" y="72" width="10" height="80" fill="var(--mut)"/><rect x="${72 + w}" y="106" width="${300 - w + 60}" height="12" fill="var(--mut)"/><text x="60" y="190" font-size="14" fill="var(--ink)">Volume: ${V.toFixed(fill === 'air' ? 1 : 4)} mL</text></svg>`; H.$('.readout', body).innerHTML = `Pressure: <b>${p.toFixed(1)} ×</b> atmospheric · Volume: <b>${V.toFixed(fill === 'air' ? 1 : 4)} mL</b> of 20 mL`; };
    H.sliders(H.$('.sl-h', body), [{ k: 'p', label: 'Push on plunger (pressure)', min: 1, max: 4, step: 0.1, v: 1, fmt: x => x.toFixed(1) + ' ×' }], v => { p = v.p; draw(); });
    H.segWire(body, 'sq', v => { fill = v; draw(); });
  }
};
IX.u8press = {
  title: 'Hydraulic press simulator', code: ['C8.1'], activity: ['C8-A2'], assess: ['C8-S1'],
  goal: 'Change the piston areas and the input force, and read the output force and distances.',
  notice: 'The pressure is the same on both pistons. Force grows with area, but the large piston moves only a small distance.',
  alt: '<p>F₂ = F₁ × A₂/A₁. With A₁ = 5 cm², A₂ = 250 cm² and F₁ = 100 N: pressure 200,000 Pa, F₂ = 5,000 N. If the small piston moves 10 cm, the large one moves 0.2 cm. Work in = 10 J = work out.</p>',
  init(body) {
    body.innerHTML = '<div class="sim"></div><div class="calcout" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'f', label: 'Force on small piston', min: 10, max: 300, step: 10, v: 100, unit: 'N' }, { k: 'a', label: 'Small piston area', min: 2, max: 20, v: 5, unit: 'cm²' }, { k: 'b', label: 'Large piston area', min: 50, max: 500, step: 10, v: 250, unit: 'cm²' }], v => {
      const P = v.f / (v.a * 1e-4), F2 = P * v.b * 1e-4, d1 = 10, d2 = d1 * v.a / v.b, w1 = Math.sqrt(v.a) * 14, w2 = Math.sqrt(v.b) * 9;
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 240" role="img" aria-label="Hydraulic press"><path d="M${100 - w1 / 2} 60 V200 H${380 + w2 / 2} V60 M${100 + w1 / 2} 60 V170 H${380 - w2 / 2} V60" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="${100 - w1 / 2 + 2}" y="90" width="${w1 - 4}" height="108" fill="#f3d58a"/><rect x="${100 + w1 / 2}" y="172" width="${280 - w1 / 2 - w2 / 2}" height="26" fill="#f3d58a"/><rect x="${380 - w2 / 2 + 2}" y="90" width="${w2 - 4}" height="108" fill="#f3d58a"/><rect x="${100 - w1 / 2}" y="80" width="${w1}" height="10" fill="var(--mut)"/><rect x="${380 - w2 / 2}" y="80" width="${w2}" height="10" fill="var(--mut)"/>${H.arrow(100, 20, 100, 76, 'var(--acc)', 3)}${H.arrow(380, 76, 380, 22, 'var(--ok)', 3 + Math.min(6, F2 / 2000))}<text x="112" y="40" font-size="13" fill="var(--ink)">F₁ = ${v.f} N</text><text x="392" y="40" font-size="13" fill="var(--ink)">F₂ = ${H.num(F2, 0)} N</text><text x="200" y="225" font-size="13" fill="var(--mut)">oil: same pressure everywhere</text></svg>`;
      H.$('.calcout', body).innerHTML = `<p>Pressure in the oil: P = F₁/A₁ = <b>${H.num(P, 0)} Pa</b></p><p>Output force: F₂ = P × A₂ = <b>${H.num(F2, 0)} N</b> (${H.num(v.b / v.a, 1)} times F₁)</p><p>If the small piston moves ${d1} cm, the large piston rises <b>${H.num(d2, 2)} cm</b>. Work in = ${H.num(v.f * 0.1, 2)} J; work out = ${H.num(F2 * d2 / 100, 2)} J.</p>`;
    });
  }
};
IX.u8why = {
  title: 'Where does upthrust come from?', code: ['C8.2'], activity: ['C8-A3'], assess: ['C8-S2'],
  goal: 'Lower a block into water and compare the push on its top and bottom faces.',
  notice: 'Both pushes grow as the block goes deeper, but their difference, the upthrust, stays the same once the block is fully under.',
  alt: '<p>A 10 cm cube in water: pressure at depth h is hρg. With its top 5 cm below the surface, the top face gets about 4.9 N downwards and the bottom face about 14.7 N upwards; the difference, 9.8 N, equals the weight of 1 litre of water.</p>',
  init(body) {
    body.innerHTML = '<div class="sim"></div><div class="readout" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'd', label: 'Depth of top face', min: -10, max: 30, v: 5, unit: 'cm' }], v => {
      const a = 0.01, rg = 1000 * 9.8, top = Math.max(0, v.d) / 100, bot = Math.max(0, v.d + 10) / 100, Ft = rg * top * a, Fb = rg * bot * a, y0 = 60 + v.d * 4;
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="Block in water"><rect x="0" y="60" width="520" height="200" fill="#cfe2ff"/><line x1="0" y1="60" x2="520" y2="60" stroke="#2f6fd0" stroke-width="2"/><rect x="220" y="${y0}" width="80" height="40" fill="#b07a3c" stroke="#5a3a14"/>${Ft > 0 ? H.arrow(260, y0 - 8 - Ft * 3, 260, y0 - 2, 'var(--bad)', 3) : ''}${Fb > 0 ? H.arrow(260, y0 + 48 + Fb * 3, 260, y0 + 42, 'var(--ok)', 3) : ''}<text x="320" y="${y0 + 10}" font-size="13" fill="var(--ink)">down on top ${Ft.toFixed(1)} N</text><text x="320" y="${y0 + 40}" font-size="13" fill="var(--ink)">up on bottom ${Fb.toFixed(1)} N</text></svg>`;
      H.$('.readout', body).innerHTML = `Upthrust = ${Fb.toFixed(1)} − ${Ft.toFixed(1)} = <b>${(Fb - Ft).toFixed(1)} N</b>${v.d + 10 <= 0 ? ' (block above water)' : v.d < 0 ? ' (block partly under)' : ' (fully under: constant)'}`;
    });
  }
};
IX.u8lab = {
  title: 'Virtual lab: test Archimedes’ principle', code: ['C8.3'], activity: ['C8-A4'], assess: ['C8-S3'],
  goal: 'Hang a body from a spring balance, lower it into an overflow can, and compare the loss of weight with the weight of liquid that overflows.',
  notice: 'For every body and liquid, the loss of weight equals the weight of the liquid displaced.',
  alt: '<p>Each body has volume 100 cm³. In water (1.00 g cm⁻³): weight of water displaced 0.98 N. Iron (7.87 g cm⁻³): 7.71 N in air, 6.73 N in water. Aluminium (2.70): 2.65 N, 1.67 N. Stone (2.60): 2.55 N, 1.57 N. In kerosene (0.80) the loss is 0.78 N; in salt water (1.03) 1.01 N. Wood (0.60) floats, displacing 60 cm³ of water.</p>',
  init(body) {
    const M = { iron: ['Iron', 7.87], al: ['Aluminium', 2.70], stone: ['Stone', 2.60], wood: ['Pine wood', 0.60] }, Lq = { water: ['Water', 1.00], salt: ['Salt water', 1.03], ker: ['Kerosene', 0.80] };
    let m = 'iron', l = 'water', dip = 0; const V = 100, g = 9.8;
    body.innerHTML = `<div class="filters"><div class="field"><label for="u8m">Body (volume 100 cm³)</label><select id="u8m">${Object.keys(M).map(k => `<option value="${k}">${M[k][0]}</option>`).join('')}</select></div><div class="field"><label for="u8l">Liquid</label><select id="u8l">${Object.keys(Lq).map(k => `<option value="${k}">${Lq[k][0]}</option>`).join('')}</select></div></div><div class="sim"></div><div class="sl-h"></div><div class="tbl res"></div>`;
    const draw = () => {
      const W = M[m][1] * V / 1000 * g, rl = Lq[l][1], maxSub = Math.min(V, M[m][1] * V / rl), sub = Math.min(V * dip / 100, maxSub), up = sub * rl / 1000 * g, read = Math.max(0, W - up), floats = M[m][1] < rl && dip >= M[m][1] / rl * 100;
      const by = 70 + dip * 1.1, spr = 30 + Math.min(60, read * 5);
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 280" role="img" aria-label="Spring balance and overflow can"><line x1="160" y1="10" x2="160" y2="${spr}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 3"/><rect x="140" y="${spr}" width="40" height="16" rx="3" fill="var(--mut)"/><text x="190" y="${spr + 12}" font-size="13" fill="var(--ink)">${read.toFixed(2)} N</text><line x1="160" y1="${spr + 16}" x2="160" y2="${by}" stroke="var(--ink)"/><rect x="135" y="${by}" width="50" height="50" fill="${m === 'wood' ? '#c8955a' : m === 'iron' ? '#6d6f73' : m === 'al' ? '#b7bcc4' : '#8d8170'}" stroke="#333"/><path d="M90 140 V260 H230 V140 M230 160 H290 V175" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="92" y="160" width="136" height="98" fill="#cfe2ff" opacity=".85"/><rect x="290" y="200" width="70" height="60" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="292" y="${258 - sub * 0.5}" width="66" height="${sub * 0.5}" fill="#cfe2ff"/><text x="290" y="195" font-size="12" fill="var(--mut)">overflow: ${sub.toFixed(0)} cm³</text></svg>`;
      H.$('.res', body).innerHTML = `<table><caption class="vh">Readings</caption><tbody><tr><th scope="row">Weight in air</th><td>${W.toFixed(2)} N</td></tr><tr><th scope="row">Reading now</th><td>${read.toFixed(2)} N${floats ? ' (floating: balance slack)' : ''}</td></tr><tr><th scope="row">Loss of weight (upthrust)</th><td><strong>${up.toFixed(2)} N</strong></td></tr><tr><th scope="row">Liquid displaced</th><td>${sub.toFixed(0)} cm³ = ${(sub * rl).toFixed(0)} g, weight <strong>${up.toFixed(2)} N</strong></td></tr></tbody></table>`;
    };
    H.sliders(H.$('.sl-h', body), [{ k: 'd', label: 'Lower the body', min: 0, max: 100, step: 5, v: 0, unit: '% under' }], v => { dip = v.d; draw(); });
    body.addEventListener('change', e => { if (e.target.id === 'u8m') m = e.target.value; if (e.target.id === 'u8l') l = e.target.value; draw(); });
  }
};
IX.u8float = {
  title: 'Float or sink?', code: ['C8.3'], activity: ['C8-A4'], assess: ['C8-S3'],
  goal: 'Choose a material and a liquid. Predict, then see how deep it floats or whether it sinks.',
  notice: 'The fraction under the surface equals (density of body) ÷ (density of liquid). Above 1, it sinks.',
  alt: '<p>Ice 0.92 in water 1.00: floats 92% under. Ice in kerosene 0.80: sinks. Pine wood 0.60 in water: 60% under. Human body about 0.98: floats low in fresh water, higher in salt water. Candle wax 0.90 in water: 90% under. Aluminium 2.70: sinks in all three.</p>',
  init(body) {
    const B = [['Ice', 0.92], ['Pine wood', 0.60], ['Candle wax', 0.90], ['Human body', 0.98], ['Aluminium', 2.70], ['Mustard oil drop', 0.91]], L = [['Fresh water', 1.00], ['Salt water', 1.03], ['Kerosene', 0.80]];
    let b = 0, l = 0;
    body.innerHTML = `<div class="filters"><div class="field"><label for="fb">Body</label><select id="fb">${B.map((x, i) => `<option value="${i}">${x[0]} (${x[1]} g/cm³)</option>`).join('')}</select></div><div class="field"><label for="fl">Liquid</label><select id="fl">${L.map((x, i) => `<option value="${i}">${x[0]} (${x[1]} g/cm³)</option>`).join('')}</select></div></div><div class="sim"></div><p class="info" aria-live="polite"></p>`;
    const draw = () => { const f = B[b][1] / L[l][1], sink = f > 1, y = sink ? 190 : 100 - 60 + f * 60; H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 240" role="img" aria-label="${B[b][0]} in ${L[l][0]}"><rect x="60" y="100" width="400" height="130" fill="${l === 2 ? '#f6e7b4' : '#cfe2ff'}"/><line x1="60" y1="100" x2="460" y2="100" stroke="#2f6fd0" stroke-width="2"/><rect x="220" y="${y - 60}" width="80" height="60" fill="#b07a3c" opacity=".85" stroke="#333"/></svg>`; H.$('.info', body).innerHTML = sink ? `<strong>Sinks.</strong> Its density is ${f.toFixed(2)} times the liquid’s, so even fully under, upthrust is less than its weight.` : `<strong>Floats</strong> with ${(f * 100).toFixed(0)}% of its volume under the surface, displacing its own weight of liquid.`; };
    body.addEventListener('change', e => { if (e.target.id === 'fb') b = +e.target.value; if (e.target.id === 'fl') l = +e.target.value; draw(); }); draw();
  }
};
IX.u8gold = {
  title: 'Gold purity tester', code: ['C8.3'], activity: ['C8-A4'], assess: ['C8-S4'],
  goal: 'Enter the weight of a piece of jewellery in air and in water to find its relative density and estimate its gold content.',
  notice: 'Pure gold has a relative density of 19.3. Mixing in copper (8.96) or silver (10.5) lowers it, and the bigger the drop, the less gold.',
  alt: '<p>Relative density = W_air ÷ (W_air − W_water). Estimate of gold fraction by mass for a gold–copper alloy: from 1/ρ = x/19.3 + (1 − x)/8.96. A 22-carat piece (91.7% gold) with copper has relative density about 17.7.</p>',
  init(body) { H.calc(body, [{ k: 'a', label: 'Weight in air', v: 0.386, unit: 'N', step: 0.001 }, { k: 'w', label: 'Weight in water', v: 0.366, unit: 'N', step: 0.001 }], v => { const loss = v.a - v.w; if (loss <= 0) return '<p>The weight in water must be less than the weight in air.</p>'; const rd = v.a / loss, x = (1 / rd - 1 / 8.96) / (1 / 19.3 - 1 / 8.96), pc = Math.max(0, Math.min(100, x * 100)); return `<p>Loss of weight = ${loss.toFixed(3)} N</p><p>Relative density = ${v.a} ÷ ${loss.toFixed(3)} = <b>${rd.toFixed(1)}</b></p><p>${rd > 19.6 ? 'Higher than pure gold: check the readings.' : `If the other metal is copper, about <b>${pc.toFixed(0)}% gold</b> by mass (about ${(pc * 24 / 100).toFixed(0)} carat).`}</p>`; }, 'Real assay offices use the same principle with very sensitive balances. Values: gold 19.3, silver 10.5, copper 8.96.'); }
};
/* ==================== UNIT 8 END ==================== */
