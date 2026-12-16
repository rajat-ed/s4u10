/* ==================== UNIT 7 START: Gravitation and Motion (C7.1–C7.4, 10 hours) ==================== */
UNITS[6] = {
  n: 7, title: 'Gravitation and Motion',
  lessons: [
    { id: 'u7-l1', num: '7.1', title: 'Newton’s law of gravitation', curriculum: ['C7.1'],
      keys: ['Every two masses attract: F = G m₁m₂ / d².', 'G = 6.67 × 10⁻¹¹ N m² kg⁻², the same everywhere in the universe.', 'Double the distance → one quarter of the force (inverse-square law).'],
      blocks: [
        { think: 'You and the person sitting next to you are both masses. Do you pull on each other? If so, why don’t you slide together? Decide, then read on.' },
        { p: 'In 1687 Isaac Newton proposed that the force that makes an apple fall is the same force that keeps the Moon in its orbit. His [[law of gravitation]] states: **every body in the universe attracts every other body with a force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centres.**' },
        { p: 'F ∝ m₁m₂ and F ∝ 1/d², so **F = G m₁m₂ / d²**, where G is the [[universal gravitational constant]]. Its value, 6.67 × 10⁻¹¹ N m² kg⁻², was first measured by Henry Cavendish in 1798 using a sensitive torsion balance.' },
        { fig: 'cavendish', h: 260, cap: 'Cavendish’s torsion balance: large lead spheres pull small ones, twisting a fine wire by a tiny measurable angle.' },
        { p: 'Because G is so small, the pull between everyday objects is tiny: two students of 50 kg sitting 1 m apart attract each other with only about 1.7 × 10⁻⁷ N, far less than friction with the bench. The force becomes large only when at least one mass is enormous, like a planet.' },
        { ix: 'u7grav' }
      ] },
    { id: 'u7-l2', num: '7.2', title: 'Gravity, weight and g', curriculum: ['C7.2'],
      keys: ['Gravity is the Earth’s pull on a body; weight W = mg, in newtons.', 'g = GM/R² ≈ 9.8 m s⁻² on the Earth’s surface.', 'g is smaller farther from the centre: higher on mountains and at the equator. Mass never changes.'],
      blocks: [
        { think: 'A porter carries a 30 kg load from Lukla up to Everest Base Camp. Does the mass of the load change? Does its weight? Decide, then read on.' },
        { p: '[[Gravity]] is the gravitational force with which the Earth pulls a body towards its centre. The [[weight]] of a body is this force, measured in newtons with a spring balance. [[Mass]] is the amount of matter in the body, measured in kilograms with a beam balance; it is the same everywhere.' },
        { h3: 'Proving W = mg' },
        { olist: ['A body of mass m lies on the Earth’s surface. The Earth has mass M and radius R.', 'By the law of gravitation, the Earth pulls it with F = GMm / R².', 'This force is its weight W, and it gives the body an acceleration g when it falls: F = mg (Newton’s second law).', 'So mg = GMm / R², which gives **g = GM / R²** and **W = mg**.'] },
        { p: 'Putting M = 6.0 × 10²⁴ kg and R = 6.4 × 10⁶ m gives g ≈ 9.8 m s⁻². This [[acceleration due to gravity]] does not depend on the mass of the falling body.' },
        { h3: 'Why g changes from place to place' },
        { list: ['**Height**: g = GM/(R + h)², so it falls as you climb. At the summit of Sagarmatha (8,849 m) g is about 0.03 m s⁻² less than in the Terai.', '**Shape of the Earth**: the Earth bulges at the equator, so the poles are about 21 km closer to the centre. g is about 9.83 m s⁻² at the poles and 9.78 m s⁻² at the equator.', '**Rotation** also reduces the effective g slightly at the equator.'] },
        { p: 'So a body weighs slightly more in the Terai than high in the Himalaya, though its mass is unchanged.' },
        { ix: 'u7weight' },
        { fig: 'everest', h: 230, cap: 'At the top of Sagarmatha, about 8.85 km farther from the Earth’s centre than sea level, a climber weighs about 0.3% less, but has exactly the same mass.' }
      ] },
    { id: 'u7-l3', num: '7.3', title: 'Free fall', curriculum: ['C7.3'],
      keys: ['Free fall: falling under gravity alone, with no air resistance.', 'All bodies in free fall have the same acceleration g, whatever their mass.', 'From rest: v = gt, h = ½gt², v² = 2gh.'],
      blocks: [
        { think: 'Drop a coin and a flat piece of paper together: the coin lands first. Now crumple the paper into a tight ball and try again in your head. What changes? Decide, then read on.' },
        { p: 'A body is in [[free fall]] when gravity is the only force on it. In free fall every body, heavy or light, has the same acceleration g. On Earth, air resistance usually spoils this, so a feather falls slowly. In a vacuum tube a coin and a feather fall side by side. In 1971 the astronaut David Scott dropped a hammer and a falcon feather on the airless Moon, and they landed together.' },
        { fig: 'hammer_feather', h: 220, cap: 'Without air resistance a hammer and a feather fall with the same acceleration and land together.' },
        { h3: 'Equations of free fall' },
        { p: 'Use the equations of motion with acceleration a = g and distance s = h. For a body dropped from rest, u = 0:' },
        { table: { caption: 'Equations of motion for free fall', head: ['General', 'Free fall from rest'], rows: [['v = u + at', 'v = gt'], ['s = ut + ½at²', 'h = ½gt²'], ['v² = u² + 2as', 'v² = 2gh']] } },
        { fig: 'freefall_ball', h: 320, cap: 'A ball in free fall photographed at equal time intervals: the gaps grow, because its speed increases by about 9.8 m s⁻¹ every second.' },
        { ix: 'u7fall' }
      ] },
    { id: 'u7-l4', num: '7.4', title: 'Falling through air', curriculum: ['C7.4'],
      keys: ['Air resistance grows with speed; when it equals weight the body falls at a steady **terminal velocity**.', 'Large area and low weight give a low terminal velocity: parachutes, fluffy simal seeds, falling leaves.'],
      blocks: [
        { think: 'Why can a skydiver who jumps from 4,000 m land safely with a parachute, while a raindrop falling from 2,000 m does not hit you dangerously hard either? Decide, then read on.' },
        { p: 'A falling body pushes air out of its way, and the air pushes back: [[air resistance]] (drag). Drag is small at low speed and grows rapidly as speed increases. At first the weight is larger, so the body speeds up. As speed rises, drag rises until **drag = weight**. The net force is then zero and the body falls at a constant [[terminal velocity]].' },
        { list: ['A skydiver falling belly-down reaches about 55 m s⁻¹ (about 200 km/h).', 'Opening the parachute increases the area hugely; drag jumps, the diver slows, and a new terminal velocity of about 5 m s⁻¹ is reached, safe for landing.', 'Large raindrops reach only about 9 m s⁻¹.', 'The fluffy hairs on simal (silk-cotton) seeds and the wings of pine seeds give a very low terminal velocity, so the wind can carry them far from the parent tree.'] },
        { ix: 'u7drag' },
        { h3: 'Uses and drawbacks of air resistance' },
        { table: { caption: 'Air resistance in daily life', head: ['Useful', 'A drawback'], rows: [['Parachutes for soldiers, skydivers and dropping relief supplies to remote districts', 'Vehicles burn more fuel at high speed'], ['Seed dispersal by wind', 'Cyclists and runners are slowed'], ['Air brakes on aircraft wings', 'Planes and fast trains need streamlined shapes']] } }
      ] }
  ],
  glossary: [
    { term: 'Law of gravitation', def: 'Every two bodies attract with a force proportional to the product of their masses and inversely proportional to the square of the distance between their centres.' },
    { term: 'Universal gravitational constant', def: 'G = 6.67 × 10⁻¹¹ N m² kg⁻², the force between two 1 kg masses 1 m apart.', also: ['G'] },
    { term: 'Gravity', def: 'The gravitational force with which the Earth (or another planet) pulls a body towards its centre.' },
    { term: 'Weight', def: 'The force of gravity on a body: W = mg, in newtons. It changes from place to place.' },
    { term: 'Mass', def: 'The amount of matter in a body, in kilograms. It is the same everywhere.' },
    { term: 'Acceleration due to gravity', def: 'The acceleration of a freely falling body, g ≈ 9.8 m s⁻² near the Earth’s surface.', also: ['g'] },
    { term: 'Free fall', def: 'Motion of a body under gravity alone, with no air resistance.' },
    { term: 'Air resistance', def: 'The force of air opposing the motion of a body through it.' },
    { term: 'Terminal velocity', def: 'The constant velocity reached when air resistance equals the weight of a falling body.' }
  ],
  formulas: [
    { l: 'u7-l1', codes: ['C7.1'], name: 'Law of gravitation', f: 'F = G m₁m₂ / d²', note: 'G = 6.67 × 10⁻¹¹ N m² kg⁻²' },
    { l: 'u7-l2', codes: ['C7.2'], name: 'Weight', f: 'W = mg' },
    { l: 'u7-l2', codes: ['C7.2'], name: 'Acceleration due to gravity', f: 'g = GM / R²; at height h: g = GM / (R + h)²' },
    { l: 'u7-l3', codes: ['C7.3'], name: 'Free fall from rest', f: 'v = gt; h = ½gt²; v² = 2gh' }
  ],
  mistakes: [
    { l: 'u7-l2', codes: ['C7.2'], title: 'Mass and weight in the same unit', text: 'Mass is in kilograms; weight is a force in newtons. A 50 kg student weighs about 490 N.' },
    { l: 'u7-l3', codes: ['C7.3'], title: 'Heavy things fall faster', text: 'Without air resistance all bodies fall with the same acceleration. Differences in air are caused by drag, not by mass.' },
    { l: 'u7-l1', codes: ['C7.1'], title: 'Halving distance halves force', text: 'Gravity follows an inverse square: halving the distance makes the force four times larger.' },
    { l: 'u7-l3', codes: ['C7.3'], title: 'Using g = 0 at the top', text: 'At the highest point of a ball thrown up, its velocity is zero but its acceleration is still g downwards.' },
    { l: 'u7-l2', codes: ['C7.2'], title: 'Astronauts float because there is no gravity', text: 'At the International Space Station’s height g is still about 8.7 m s⁻². Astronauts float because they and the station are falling together around the Earth.' }
  ],
  worked: [
    { title: 'Force between the Earth and the Moon', q: 'Find the gravitational force between the Earth (6.0 × 10²⁴ kg) and the Moon (7.35 × 10²² kg) 3.84 × 10⁸ m apart.', steps: ['F = G m₁m₂ / d².', 'F = 6.67 × 10⁻¹¹ × 6.0 × 10²⁴ × 7.35 × 10²² ÷ (3.84 × 10⁸)².', 'Numerator: 6.67 × 6.0 × 7.35 = 294.1, so 2.94 × 10³⁷. Denominator: 1.47 × 10¹⁷.', 'F ≈ **2.0 × 10²⁰ N**. This force keeps the Moon in orbit and raises the ocean tides.'] },
    { title: 'Weight on the Moon', q: 'A student of mass 50 kg stands on the Moon, where g = 1.62 m s⁻². Find her mass and weight there, and her weight on Earth.', steps: ['Mass does not change: **50 kg**.', 'Weight on the Moon = mg = 50 × 1.62 = **81 N**.', 'Weight on Earth = 50 × 9.8 = **490 N**, about six times more.'] },
    { title: 'A stone dropped down a well', q: 'A stone dropped into a dry well hits the bottom after 2.5 s. Find the depth of the well and the stone’s final speed (g = 9.8 m s⁻²).', steps: ['u = 0, t = 2.5 s, a = g.', 'h = ½gt² = ½ × 9.8 × 2.5² = **30.6 m**.', 'v = gt = 9.8 × 2.5 = **24.5 m s⁻¹**.'] },
    { title: 'Doubling the distance', q: 'Two bodies attract with 36 N. What is the force if the distance between them is tripled?', steps: ['F ∝ 1/d².', 'Tripling d multiplies d² by 9.', 'New force = 36 ÷ 9 = **4 N**.'] }
  ],
  practice: [
    { id: 'u7-q1', type: 'mcq', codes: ['C7.1'], ca: true, q: 'If the distance between two bodies is doubled, the gravitational force between them becomes…', options: ['double', 'half', 'one quarter', 'four times'], answer: 2, fbOk: 'Correct. F ∝ 1/d², so 1/2² = 1/4.', fbNo: 'Not quite. Force depends on 1/d². Doubling d divides the force by 4.' },
    { id: 'u7-q2', type: 'short', m: 3, codes: ['C7.1'], ca: true, q: 'Calculate the gravitational force between two bodies of 60 kg and 40 kg placed 2 m apart. (G = 6.67 × 10⁻¹¹ N m² kg⁻²)', model: 'F = G m₁m₂/d² = 6.67 × 10⁻¹¹ × 60 × 40 ÷ 2² = 6.67 × 10⁻¹¹ × 600 = 4.0 × 10⁻⁸ N.', points: ['Formula (1).', 'Substitution (1).', 'Answer 4.0 × 10⁻⁸ N with unit (1).'] },
    { id: 'u7-q3', type: 'short', m: 2, codes: ['C7.1'], ca: true, q: 'State Newton’s law of gravitation.', model: 'Every body in the universe attracts every other body with a force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centres.', points: ['Proportional to product of masses (1).', 'Inversely proportional to square of distance (1).'] },
    { id: 'u7-q4', type: 'tf', codes: ['C7.1'], q: 'The value of G is different on the Moon from its value on the Earth.', answer: false, fbOk: 'Correct. G is a universal constant; g is what changes.', fbNo: 'Not quite. G is the same everywhere; it is g that differs from place to place.' },
    { id: 'u7-q5', type: 'mcq', codes: ['C7.2'], ca: true, q: 'Why is a body’s weight slightly greater in the Terai than at the top of the Himalaya?', options: ['Its mass is greater in the Terai', 'g is greater because the Terai is closer to the Earth’s centre', 'Air is thinner in the Terai', 'The Terai is warmer'], answer: 1, fbOk: 'Correct. g = GM/(R + h)² decreases with height.', fbNo: 'Not quite. Mass does not change. The Terai is closer to the Earth’s centre, so g and weight are larger there.' },
    { id: 'u7-q6', type: 'short', m: 4, codes: ['C7.2'], ca: true, q: 'Prove that W = mg and show that g does not depend on the mass of the falling body.', model: 'By the law of gravitation, the force on mass m at the Earth’s surface is F = GMm/R². This force is the weight and gives acceleration g, so F = mg. Equating: mg = GMm/R², so g = GM/R², which contains only G, M and R, not m. Hence W = mg and g is independent of m.', points: ['F = GMm/R² (1).', 'F = mg from Newton’s second law (1).', 'g = GM/R² (1).', 'Conclusion: no m in the expression (1).'] },
    { id: 'u7-q7', type: 'short', m: 2, codes: ['C7.2'], ca: true, q: 'While climbing Sagarmatha, do the mass and the weight of a load change? Give reasons.', model: 'Mass stays the same because the amount of matter does not change. Weight decreases slightly because g decreases with height above the Earth’s centre.', points: ['Mass constant with reason (1).', 'Weight falls because g falls with height (1).'] },
    { id: 'u7-q8', type: 'mcq', codes: ['C7.2'], q: 'What is the weight of a 20 kg bag on Earth (g = 9.8 m s⁻²)?', options: ['20 N', '2.04 N', '196 N', '9.8 N'], answer: 2, fbOk: 'Correct. W = mg = 20 × 9.8 = 196 N.', fbNo: 'Not quite. Use W = mg: 20 × 9.8 = 196 N.' },
    { id: 'u7-q9', type: 'mcq', codes: ['C7.3'], ca: true, q: 'A stone is dropped from rest. What is its speed after 3 s? (g = 9.8 m s⁻²)', options: ['9.8 m s⁻¹', '19.6 m s⁻¹', '29.4 m s⁻¹', '44.1 m s⁻¹'], answer: 2, fbOk: 'Correct. v = gt = 9.8 × 3 = 29.4 m s⁻¹.', fbNo: 'Not quite. v = gt = 9.8 × 3 = 29.4 m s⁻¹. 44.1 m is the distance fallen, not the speed.' },
    { id: 'u7-q10', type: 'short', m: 3, codes: ['C7.3'], ca: true, q: 'A ball dropped from a building takes 2 s to reach the ground. Find the height of the building and the speed with which it hits the ground. (g = 9.8 m s⁻²)', model: 'h = ½gt² = ½ × 9.8 × 4 = 19.6 m. v = gt = 9.8 × 2 = 19.6 m s⁻¹.', points: ['Height with formula (2).', 'Speed (1).'] },
    { id: 'u7-q11', type: 'short', m: 2, codes: ['C7.3'], ca: true, q: 'Write two characteristics of free fall.', model: 'Only gravity acts; all bodies fall with the same acceleration g regardless of mass; velocity increases uniformly by about 9.8 m s⁻¹ each second; it happens fully only in a vacuum.', points: ['Any two correct characteristics.'] },
    { id: 'u7-q12', type: 'tf', codes: ['C7.3'], q: 'In a vacuum, a feather and a coin dropped together reach the ground together.', answer: true, fbOk: 'Correct. Without air resistance both fall with acceleration g.', fbNo: 'Not quite. In a vacuum there is no air resistance, so both fall with the same acceleration.' },
    { id: 'u7-q13', type: 'mcq', codes: ['C7.4'], ca: true, q: 'Why do soldiers use parachutes when jumping from an aircraft?', options: ['Parachutes reduce their mass', 'Parachutes increase air resistance and lower their terminal velocity', 'Parachutes reduce gravity', 'Parachutes make them fall in a vacuum'], answer: 1, fbOk: 'Correct. A large area gives large drag at low speed, so they land slowly.', fbNo: 'Not quite. Mass and gravity are unchanged. The parachute’s large area increases air resistance, giving a safe low terminal velocity.' },
    { id: 'u7-q14', type: 'short', m: 2, codes: ['C7.4'], ca: true, q: 'How does the fluff help in spreading the seeds of the simal tree?', model: 'The fluff gives the light seed a large surface area, so air resistance quickly balances its small weight; it falls very slowly (low terminal velocity) and the wind can carry it far from the parent tree.', points: ['Large area, more air resistance, slow fall (1).', 'Wind carries it far, dispersal (1).'] },
    { id: 'u7-q15', type: 'tf', codes: ['C7.4'], q: 'At terminal velocity, the net force on a falling body is zero.', answer: true, fbOk: 'Correct. Drag equals weight, so it no longer accelerates.', fbNo: 'Not quite. At terminal velocity drag equals weight; the net force is zero and the speed is constant.' }
  ],
  tasks: [],
  revision: { codes: ['C7.1', 'C7.2', 'C7.3', 'C7.4'], groups: [
    { h: 'Gravitation', points: ['F = Gm₁m₂/d², G = 6.67 × 10⁻¹¹ N m² kg⁻².', 'Inverse square: 2d → F/4; 3d → F/9.'] },
    { h: 'Gravity and weight', points: ['W = mg (N); mass in kg is constant.', 'g = GM/R² ≈ 9.8; smaller with height and at the equator.', 'Moon g = 1.62 (about 1/6).'] },
    { h: 'Free fall', points: ['Same g for all masses (no air).', 'v = gt, h = ½gt², v² = 2gh.'] },
    { h: 'Air resistance', points: ['Drag rises with speed; drag = weight → terminal velocity.', 'Parachutes, simal seeds: large area, slow fall.'] }] }
};

IX.u7grav = {
  title: 'Gravitational force calculator', code: ['C7.1'], activity: ['C7-A1', 'C7-A2'], assess: ['C7-S1'],
  goal: 'Choose a pair of bodies or set your own masses and distance, and watch how the force changes.',
  notice: 'Doubling one mass doubles the force; doubling the distance cuts it to a quarter.',
  alt: '<p>F = G m₁m₂/d². Earth–Moon: 2.0 × 10²⁰ N. Earth–Sun (1.99 × 10³⁰ kg, 1.50 × 10¹¹ m): 3.5 × 10²² N. Two 50 kg students 1 m apart: 1.7 × 10⁻⁷ N. Earth and a 50 kg student on the surface: 490 N.</p>',
  init(body) {
    const G = 6.67e-11, P = { s: ['Two students', 50, 50, 1], e: ['Earth and a 50 kg student', 6.0e24, 50, 6.4e6], m: ['Earth and Moon', 6.0e24, 7.35e22, 3.84e8], u: ['Earth and Sun', 6.0e24, 1.99e30, 1.5e11] };
    let base = P.s;
    body.innerHTML = `${H.seg('gp', Object.keys(P).map(k => [k, P[k][0]]), 's')}<div class="sl-h"></div><div class="calcout" aria-live="polite"></div>`;
    const sh = H.$('.sl-h', body), out = H.$('.calcout', body);
    const mk = () => { sh.innerHTML = ''; H.sliders(sh, [{ k: 'a', label: 'Multiply mass 1 by', min: 1, max: 4, v: 1, fmt: x => '× ' + x }, { k: 'b', label: 'Multiply mass 2 by', min: 1, max: 4, v: 1, fmt: x => '× ' + x }, { k: 'd', label: 'Multiply distance by', min: 1, max: 4, v: 1, fmt: x => '× ' + x }], v => { const m1 = base[1] * v.a, m2 = base[2] * v.b, d = base[3] * v.d, F = G * m1 * m2 / (d * d), F0 = G * base[1] * base[2] / (base[3] * base[3]); out.innerHTML = `<p>m₁ = ${H.num(m1)} kg, m₂ = ${H.num(m2)} kg, d = ${H.num(d)} m</p><p class="fx" style="font-size:1.2rem">F = ${H.num(F, 3)} N</p><p>${F === F0 ? 'This is the starting force.' : `The force is <strong>${H.num(F / F0, 3)} times</strong> the starting force (${v.a} × ${v.b} ÷ ${v.d}² = ${H.num(v.a * v.b / (v.d * v.d), 3)}).`}</p>`; }); };
    H.segWire(body, 'gp', k => { base = P[k]; mk(); }); mk();
  }
};
IX.u7weight = {
  title: 'Same mass, different weight', code: ['C7.2'], activity: ['C7-A3'], assess: ['C7-S2', 'C7-S3'],
  goal: 'Set a mass and compare its weight in different places.',
  notice: 'The mass column never changes. Weight follows g: slightly less on Sagarmatha, much less on the Moon, much more on Jupiter.',
  alt: '<p>g values: Terai near sea level 9.791; Kathmandu (1,400 m) 9.787; summit of Sagarmatha (8,849 m) 9.764; poles 9.832; equator 9.780; International Space Station orbit (400 km) about 8.7; Moon 1.62; Mars 3.71; Jupiter 24.79 m s⁻². A 50 kg body weighs 490 N in the Terai and 81 N on the Moon.</p>',
  init(body) {
    const L = [['Terai (near sea level, 27–28° N)', 9.791], ['Kathmandu (1,400 m)', 9.787], ['Sagarmatha summit (8,849 m)', 9.764], ['North Pole', 9.832], ['Equator', 9.780], ['Space Station orbit (400 km)', 8.69], ['Moon', 1.62], ['Mars', 3.71], ['Jupiter (cloud tops)', 24.79]];
    body.innerHTML = '<div class="out" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'm', label: 'Mass', min: 1, max: 100, v: 50, unit: 'kg' }], v => { H.$('.out', body).innerHTML = `<div class="tbl" tabindex="0"><table><caption class="vh">Weight of a ${v.m} kg body</caption><thead><tr><th scope="col">Place</th><th scope="col">g (m s⁻²)</th><th scope="col">Mass (kg)</th><th scope="col">Weight (N)</th></tr></thead><tbody>${L.map(l => `<tr><td>${l[0]}</td><td>${l[1]}</td><td>${v.m}</td><td><strong>${(v.m * l[1]).toFixed(1)}</strong></td></tr>`).join('')}</tbody></table></div><p class="src">g on Earth from the international normal-gravity formula with a height correction; planets from NASA planetary fact sheets.</p>`; });
  }
};
IX.u7fall = {
  title: 'Drop test: with and without air', code: ['C7.3', 'C7.4'], activity: ['C7-A4', 'C7-A5'], assess: ['C7-S4'],
  goal: 'Drop a coin and a feather from the chosen height, in air or in a vacuum, and compare the times.',
  notice: 'In a vacuum both land together, at the time given by h = ½gt². In air the feather reaches a low terminal velocity almost at once.',
  alt: '<p>From 2 m: in a vacuum both take 0.64 s (v = 6.3 m s⁻¹). In air the coin takes about 0.64 s and the feather, with a terminal velocity of about 0.5 m s⁻¹, takes about 4 s. From 10 m in a vacuum: 1.43 s, 14 m s⁻¹.</p>',
  init(body) {
    const g = 9.8, B = { coin: { k: 0.00004, m: 0.005, c: '#d4a017' }, feather: { k: 0.000784, m: 0.00002, c: 'var(--mut)' } };
    let air = true, raf = 0;
    body.innerHTML = `${H.seg('fa', [['air', 'In air'], ['vac', 'In a vacuum tube']], 'air')}<div class="sl-h"></div><div class="sim"></div><div class="ctl"><button type="button" class="btn pri" data-a="drop">Drop both</button></div><div class="readout" aria-live="polite"></div>`;
    let h = 2; H.sliders(H.$('.sl-h', body), [{ k: 'h', label: 'Drop height', min: 1, max: 10, step: 0.5, v: 2, unit: 'm', fmt: x => x.toFixed(1) }], v => { h = v.h; draw(0, 0); H.$('.readout', body).innerHTML = `Free-fall prediction: t = √(2h/g) = <b>${Math.sqrt(2 * h / g).toFixed(2)} s</b>`; });
    function sim(b) { let y = 0, v = 0, t = 0; const dt = 0.002; const pts = []; while (y < h && t < 30) { const a = air ? g - (B[b].k / B[b].m) * v * v : g; v += a * dt; y += v * dt; t += dt; if (Math.round(t / dt) % 20 === 0) pts.push([t, y]); } pts.push([t, h]); return { t, v, pts }; }
    function draw(yc, yf) { const sc = 220 / h; H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 280" role="img" aria-label="Coin and feather falling"><rect x="120" y="10" width="280" height="250" rx="16" fill="${air ? 'var(--surf)' : 'var(--surf2)'}" stroke="var(--line)"/><text x="130" y="30" font-size="13" fill="var(--mut)">${air ? 'air' : 'vacuum'}</text><circle cx="200" cy="${(30 + yc * sc).toFixed(1)}" r="10" fill="${B.coin.c}" stroke="#7a5b00"/><path d="M320 ${(30 + yf * sc).toFixed(1)} q14 -26 4 -40 q-18 10 -4 40z" fill="#eee" stroke="var(--mut)"/><line x1="120" y1="252" x2="400" y2="252" stroke="var(--ink)" stroke-width="3"/><text x="200" y="275" text-anchor="middle" font-size="12" fill="var(--ink)">coin</text><text x="320" y="275" text-anchor="middle" font-size="12" fill="var(--ink)">feather</text></svg>`; }
    H.segWire(body, 'fa', v => { air = v === 'air'; cancelAnimationFrame(raf); draw(0, 0); });
    body.addEventListener('click', e => { if (!e.target.closest('[data-a="drop"]')) return; cancelAnimationFrame(raf); const c = sim('coin'), f = sim('feather'); const at = (s, t) => { if (t >= s.t) return h; let p = s.pts[0]; for (const q of s.pts) { if (q[0] > t) break; p = q; } return p[1]; }; const done = () => { draw(h, h); H.$('.readout', body).innerHTML = `Coin: <b>${c.t.toFixed(2)} s</b>, landing speed ${c.v.toFixed(1)} m s⁻¹ · Feather: <b>${f.t.toFixed(2)} s</b>, landing speed ${f.v.toFixed(1)} m s⁻¹`; }; if (H.reduce()) { done(); return; } const t0 = performance.now(), T = Math.max(c.t, f.t); const step = now => { const t = (now - t0) / 1000; draw(at(c, t), at(f, t)); if (t < T) raf = requestAnimationFrame(step); else done(); }; raf = requestAnimationFrame(step); });
    draw(0, 0);
    return { destroy() { cancelAnimationFrame(raf); } };
  }
};
IX.u7drag = {
  title: 'Skydive: weight, drag and terminal velocity', code: ['C7.4'], activity: ['C7-A6'], assess: ['C7-S4'],
  goal: 'Step through a jump and open the parachute at the right moment. Watch the speed–time graph.',
  notice: 'Speed rises until drag equals weight, then stays level. Opening the parachute makes drag bigger than weight, so the diver slows to a new, lower terminal velocity.',
  alt: '<p>An 80 kg skydiver accelerates at 9.8 m s⁻² at first; drag grows with speed until, at about 55 m s⁻¹ after about 15 s, it balances the weight of 784 N. Opening the parachute increases the drag area about 100 times; speed drops within a few seconds to about 5 m s⁻¹.</p>',
  init(body) {
    const m = 80, g = 9.8, k1 = m * g / (55 * 55), k2 = m * g / (5 * 5);
    let open = 25;
    body.innerHTML = '<div class="plot"></div><div class="readout" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'o', label: 'Open parachute at', min: 5, max: 40, v: 25, unit: 's' }], v => {
      open = v.o; let t = 0, s = 0; const pts = []; const dt = 0.05;
      while (t <= 50) { const k = t < open ? k1 : k2; const a = g - (k / m) * s * Math.abs(s); s += a * dt; t += dt; if (Math.abs(t - Math.round(t)) < dt / 2) pts.push([+t.toFixed(0), +s.toFixed(1)]); }
      H.$('.plot', body).innerHTML = H.lineChart({ series: [{ name: 'Speed', pts, dots: false }], x: { label: 'Time (s)', min: 0, max: 50, step: 10 }, y: { label: 'Speed (m s⁻¹)', min: 0, max: 60, step: 10 }, marks: [{ x: open, label: 'parachute opens' }], label: 'Speed of a skydiver against time' });
      const vt = pts.find(p => p[0] === Math.min(50, open)) || pts[pts.length - 1];
      H.$('.readout', body).innerHTML = `Speed when the parachute opens: <b>${vt[1]} m s⁻¹</b> · Landing speed: <b>${pts[pts.length - 1][1]} m s⁻¹</b>${open < 12 ? ' · The diver had not yet reached terminal velocity.' : ''}`;
    });
  }
};
/* ==================== UNIT 7 END ==================== */
