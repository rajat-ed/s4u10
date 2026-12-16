/* ==================== UNIT 12 START: The Universe (C12.1–C12.4, 5 hours) ==================== */
UNITS[11] = {
  n: 12, title: 'The Universe',
  lessons: [
    { id: 'u12-l1', num: '12.1', title: 'Gravity holds the universe together', curriculum: ['C12.1'],
      keys: ['Gravity keeps satellites round the Earth, planets round the Sun, the Sun round the centre of the Milky Way, and galaxies in clusters.', 'An orbiting body is falling all the time, but moving sideways fast enough to keep missing the planet.'],
      blocks: [
        { think: 'The International Space Station is only about 400 km up, where gravity is still about 90% as strong as on the ground. Why doesn’t it fall? Decide, then read on.' },
        { p: 'Nothing in space “floats” freely. Every body moves under the gravitational pull of others. Without gravity the Moon would fly off in a straight line; with gravity alone and no sideways motion it would fall straight into the Earth. Its sideways speed and the Earth’s pull together bend its path into a closed **orbit**.' },
        { fig: 'newton_cannon', h: 260, cap: 'Newton’s thought experiment: a cannonball fired faster and faster from a mountain lands farther away, until it falls round the whole Earth and never lands. That is an orbit.' },
        { ix: 'u12orbit' },
        { list: ['**Satellites**: about 7.7 km s⁻¹ keeps a satellite in low orbit. Nepal’s first satellite, NepaliSat-1, built by Nepali engineers, orbited the Earth from 2019.', '**The Moon** circles the Earth once in about 27.3 days.', '**Planets** orbit the Sun, which holds 99.8% of the mass of the solar system.', '**The Sun** and about 100–400 billion other stars orbit the centre of the Milky Way; one circuit takes about 230 million years.', '**Galaxies** are held together in groups and clusters by gravity.'] },
        { fig: 'milkyway', h: 300, cap: 'The Milky Way, our galaxy: a spiral of stars, gas and dust held together by gravity. The Sun lies in one of the spiral arms.' }
      ] },
    { id: 'u12-l2', num: '12.2', title: 'The Big Bang', curriculum: ['C12.2'],
      keys: ['About 13.8 billion years ago the universe was extremely hot and dense, and it has been expanding and cooling ever since.', 'Evidence: galaxies moving apart, the cosmic microwave background, and the amounts of hydrogen and helium.'],
      blocks: [
        { think: 'If the universe is getting bigger, what would it have looked like if you could run time backwards? Decide, then read on.' },
        { p: 'The [[Big Bang theory]] says the universe began about **13.8 billion years ago** in an extremely hot, dense state and has been expanding and cooling ever since. It was not an explosion of matter into empty space: space itself has been stretching.' },
        { ix: 'u12time' },
        { fig: 'bigbang', h: 330, cap: 'The universe expanding and cooling from a hot, dense beginning to the galaxies we see today.' },
        { h3: 'Evidence for the Big Bang' },
        { list: ['**Galaxies are moving apart** (Hubble’s discovery): run the expansion backwards and everything was once together.', '**Cosmic microwave background (CMB)**: faint microwave radiation from every direction, discovered by Arno Penzias and Robert Wilson in 1965. It is the cooled glow released about 380,000 years after the Big Bang, now at just 2.7 K.', '**Light elements**: the Big Bang predicts that the early universe made about 75% hydrogen and 25% helium by mass, which matches what is measured in the oldest stars and gas clouds.'] },
        { fig: 'cmb', h: 200, cap: 'A map of the cosmic microwave background. The tiny temperature differences (about one part in 100,000) were the seeds of galaxies.' }
      ] },
    { id: 'u12-l3', num: '12.3', title: 'Hubble’s discovery: the universe is expanding', curriculum: ['C12.3'],
      keys: ['Edwin Hubble (1929): distant galaxies are moving away from us, and the farther they are, the faster they recede.', 'Hubble’s law: v = H₀ d, with H₀ about 70 km s⁻¹ per megaparsec.', 'Conclusion: the universe is expanding.'],
      blocks: [
        { think: 'If every galaxy is moving away from us, does that mean we are at the centre of the universe? Decide, then read on.' },
        { p: 'In the 1920s the American astronomer **Edwin Hubble** measured the distances of galaxies using special stars, and their speeds from the spectra of their light. The light of almost every galaxy is shifted towards the red end of the spectrum (**redshift**), which shows it is moving away. In 1929 he found that a galaxy’s speed of recession is proportional to its distance: [[Hubble’s law]], **v = H₀ d**.' },
        { p: 'The Hubble constant H₀ is about **70 km s⁻¹ per megaparsec** (1 megaparsec ≈ 3.26 million light-years). So a galaxy 100 Mpc away recedes at about 7,000 km s⁻¹. Hubble’s conclusion: **the universe is expanding**. Every galaxy sees all the others moving away, just as raisins in rising bread all move apart, so no galaxy is at the centre.' },
        { ix: 'u12hubble' },
        { fig: 'galaxies_line', h: 140, cap: 'Galaxies on a line: speeds relative to the Milky Way are proportional to distance.' },
        { p: 'Dividing distance by speed gives a rough age: 1/H₀ ≈ 14 billion years, close to the 13.8 billion years found from the microwave background.' }
      ] },
    { id: 'u12-l4', num: '12.4', title: 'The future of the universe', curriculum: ['C12.4'],
      keys: ['Gravity tries to slow the expansion. Whether it wins depends on the density of the universe compared with a critical density.', 'Closed (density above critical): expansion stops and reverses (Big Crunch). Flat (equal): expansion slows forever towards zero. Open (below): expands forever.', 'Measurements show the universe is very nearly flat, and its expansion is now speeding up.'],
      blocks: [
        { think: 'Throw a ball upward: it may fall back, or, if thrown fast enough, escape the Earth forever. How might that compare with the expanding universe? Decide, then read on.' },
        { p: 'Gravity between all the matter in the universe pulls back against the expansion, like gravity pulling on a ball thrown upwards. The outcome depends on the average density of the universe compared with a **critical density** (only about 5–6 hydrogen atoms per cubic metre).' },
        { table: { caption: 'Possible futures of the universe', head: ['Model', 'Density', 'Shape of space', 'Future'], rows: [['Closed universe', 'Greater than critical', 'Curved like the surface of a sphere', 'Expansion slows, stops and reverses; ends in a “Big Crunch”'], ['Flat universe', 'Equal to critical', 'Flat', 'Expansion slows forever but never quite stops'], ['Open universe', 'Less than critical', 'Curved like a saddle', 'Expands forever']] } },
        { ix: 'u12fate' },
        { fig: 'curvature', h: 170, cap: 'The three possible shapes of space: closed (like a sphere), flat, and open (like a saddle).' },
        { p: 'Observations of the microwave background show the universe is very close to **flat**. But in 1998 astronomers discovered that the expansion is **accelerating**, driven by an unknown “dark energy”. Ordinary matter is only about 5% of the universe; dark matter is about 27% and dark energy about 68%. If dark energy keeps acting, the universe will expand forever, growing colder and darker.' },
        { fig: 'piechart', h: 220, cap: 'What the universe is made of: ordinary matter is only about 5%.' }
      ] }
  ],
  glossary: [
    { term: 'Orbit', def: 'The curved path of a body around another, caused by gravity and sideways motion.' },
    { term: 'Satellite', def: 'A body that orbits a planet; natural (the Moon) or artificial.' },
    { term: 'Galaxy', def: 'A huge system of billions of stars, gas and dust held together by gravity.' },
    { term: 'Big Bang theory', def: 'The theory that the universe began about 13.8 billion years ago in a hot, dense state and has expanded ever since.' },
    { term: 'Cosmic microwave background', def: 'Faint microwave radiation filling the universe, left over from the hot early universe.', also: ['CMB'] },
    { term: 'Redshift', def: 'The shift of light from a receding object towards longer (redder) wavelengths.' },
    { term: 'Hubble’s law', def: 'A galaxy’s speed of recession is proportional to its distance: v = H₀d.', also: ['hubbles law'] },
    { term: 'Hubble constant', def: 'H₀ ≈ 70 km s⁻¹ Mpc⁻¹, the rate at which the universe expands.' },
    { term: 'Critical density', def: 'The density at which the universe would be exactly flat.' },
    { term: 'Light-year', def: 'The distance light travels in one year, about 9.46 × 10¹⁵ m.' },
    { term: 'Dark energy', def: 'The unknown cause of the accelerating expansion of the universe.' }
  ],
  formulas: [
    { l: 'u12-l3', codes: ['C12.3'], name: 'Hubble’s law', f: 'v = H₀ d, H₀ ≈ 70 km s⁻¹ Mpc⁻¹' },
    { l: 'u12-l3', codes: ['C12.3'], name: 'Age estimate', f: 't ≈ 1 / H₀ ≈ 14 billion years' }
  ],
  mistakes: [
    { l: 'u12-l2', codes: ['C12.2'], title: 'The Big Bang happened at one point in space', text: 'The Big Bang happened everywhere at once: space itself has been expanding, carrying galaxies apart.' },
    { l: 'u12-l1', codes: ['C12.1'], title: 'There is no gravity in orbit', text: 'Gravity in orbit is still strong. Astronauts feel weightless because they and their spacecraft are falling together.' },
    { l: 'u12-l3', codes: ['C12.3'], title: 'We are at the centre', text: 'Every galaxy sees the others moving away from it. Expansion has no centre.' }
  ],
  worked: [
    { title: 'Speed from Hubble’s law', q: 'A galaxy is 200 Mpc away. Using H₀ = 70 km s⁻¹ Mpc⁻¹, how fast is it receding?', steps: ['v = H₀ d = 70 × 200.', 'v = **14,000 km s⁻¹**, nearly 5% of the speed of light.'] },
    { title: 'Age of the universe from H₀', q: 'Estimate the age of the universe from H₀ = 70 km s⁻¹ Mpc⁻¹. (1 Mpc = 3.09 × 10¹⁹ km, 1 year = 3.15 × 10⁷ s)', steps: ['1/H₀ = 1 Mpc ÷ 70 km s⁻¹ = 3.09 × 10¹⁹ ÷ 70 s = 4.41 × 10¹⁷ s.', 'In years: 4.41 × 10¹⁷ ÷ 3.15 × 10⁷ ≈ **1.4 × 10¹⁰ years**, about 14 billion years.'] }
  ],
  practice: [
    { id: 'u12-q1', type: 'short', m: 3, codes: ['C12.1'], ca: true, q: 'Explain the importance of gravitational force in the universe.', model: 'Gravity keeps the Moon and satellites in orbit around the Earth, the planets around the Sun, the Sun and stars around the centre of the galaxy, and galaxies together in clusters. It also pulled gas together to form stars and planets. Without it these bodies would fly apart in straight lines.', points: ['Orbits of satellites/planets (1).', 'Holds stars in galaxies and galaxies in clusters (1).', 'Forms stars and planets / without it bodies fly apart (1).'] },
    { id: 'u12-q2', type: 'mcq', codes: ['C12.1'], ca: true, q: 'Why doesn’t the Moon fall onto the Earth?', options: ['There is no gravity in space', 'Its sideways speed keeps it falling around the Earth', 'The Sun pulls it away', 'It is held by the Earth’s magnetic field'], answer: 1, fbOk: 'Correct. It is always falling but keeps missing.', fbNo: 'Not quite. Gravity pulls it constantly; its sideways motion turns the fall into an orbit.' },
    { id: 'u12-q3', type: 'tf', codes: ['C12.1'], q: 'The Sun orbits the centre of the Milky Way galaxy.', answer: true, fbOk: 'Correct. One orbit takes about 230 million years.', fbNo: 'Not quite. The Sun takes about 230 million years to circle the galaxy’s centre.' },
    { id: 'u12-q4', type: 'short', m: 3, codes: ['C12.2'], ca: true, q: 'Describe the origin of the universe according to the Big Bang theory.', model: 'About 13.8 billion years ago the universe was extremely hot and dense. It began to expand and cool. Within minutes protons and neutrons formed hydrogen and helium nuclei; after about 380,000 years atoms formed and light could travel freely; later gravity gathered gas into stars and galaxies. It is still expanding today.', points: ['Hot dense start about 13.8 billion years ago (1).', 'Expansion and cooling; light elements (1).', 'Stars and galaxies formed; still expanding (1).'] },
    { id: 'u12-q5', type: 'mcq', codes: ['C12.2'], q: 'Which is evidence for the Big Bang?', options: ['The Moon’s phases', 'The cosmic microwave background', 'The seasons on Earth', 'Solar eclipses'], answer: 1, fbOk: 'Correct. It is the leftover glow of the hot early universe.', fbNo: 'Not quite. Moon phases, seasons and eclipses are local events. The cosmic microwave background comes from the early universe.' },
    { id: 'u12-q6', type: 'tf', codes: ['C12.2'], q: 'According to current measurements, the universe is about 13.8 billion years old.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. Measurements of the microwave background give about 13.8 billion years.' },
    { id: 'u12-q7', type: 'short', m: 2, codes: ['C12.3'], ca: true, q: 'What did Hubble conclude from his study of galaxies?', model: 'Galaxies are moving away from us, and the farther away a galaxy is, the faster it recedes (v = H₀d); therefore the universe is expanding.', points: ['Speed proportional to distance (1).', 'Universe expanding (1).'] },
    { id: 'u12-q8', type: 'mcq', codes: ['C12.3'], ca: true, q: 'Using H₀ = 70 km s⁻¹ Mpc⁻¹, a galaxy 50 Mpc away recedes at…', options: ['70 km s⁻¹', '350 km s⁻¹', '3,500 km s⁻¹', '35,000 km s⁻¹'], answer: 2, fbOk: 'Correct. v = 70 × 50 = 3,500 km s⁻¹.', fbNo: 'Not quite. v = H₀ × d = 70 × 50 = 3,500 km s⁻¹.' },
    { id: 'u12-q9', type: 'mcq', codes: ['C12.3'], q: 'Redshift in the light of a galaxy shows that it is…', options: ['very hot', 'moving away from us', 'moving towards us', 'made of iron'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. A shift to longer (redder) wavelengths means the source is receding.' },
    { id: 'u12-q10', type: 'short', m: 3, codes: ['C12.4'], ca: true, q: 'Explain the open, flat and closed models of the future of the universe.', model: 'If the density is greater than the critical density, gravity will stop the expansion and the universe will collapse (closed, Big Crunch). If it equals the critical density, the expansion slows forever towards zero (flat). If it is less, the universe expands forever (open).', points: ['Closed (1).', 'Flat (1).', 'Open (1).'] },
    { id: 'u12-q11', type: 'mcq', codes: ['C12.4'], ca: true, q: 'In a closed universe, the expansion…', options: ['continues forever at constant speed', 'slows, stops and reverses', 'speeds up forever', 'never started'], answer: 1, fbOk: 'Correct. It ends in a Big Crunch.', fbNo: 'Not quite. With density above critical, gravity wins: expansion stops and reverses.' },
    { id: 'u12-q12', type: 'tf', codes: ['C12.4'], q: 'Observations show that the expansion of the universe is currently speeding up.', answer: true, fbOk: 'Correct. This was discovered in 1998 and is linked to dark energy.', fbNo: 'Not quite. Since 1998 we have known the expansion is accelerating.' }
  ],
  tasks: [],
  revision: { codes: ['C12.1', 'C12.2', 'C12.3', 'C12.4'], groups: [
    { h: 'Gravity', points: ['Holds satellites, Moon, planets, stars in galaxies, galaxies in clusters.', 'Orbit = falling while moving sideways.'] },
    { h: 'Big Bang', points: ['13.8 billion years ago, hot and dense; expanding and cooling.', 'Evidence: receding galaxies, CMB (2.7 K), 75% H / 25% He.'] },
    { h: 'Hubble', points: ['v = H₀d, H₀ ≈ 70 km s⁻¹ Mpc⁻¹; redshift.', 'Universe expanding; 1/H₀ ≈ 14 billion years.'] },
    { h: 'Future', points: ['Closed (Big Crunch), flat (slows forever), open (forever).', 'Nearly flat; expansion accelerating (dark energy).'] }] }
};

IX.u12orbit = {
  title: 'Newton’s cannon: from falling to orbiting', code: ['C12.1'], activity: ['C12-A1'], assess: ['C12-S1'],
  goal: 'Choose a launch speed from a very high mountain and launch. Find the speed that makes an orbit.',
  notice: 'Below about 7.9 km s⁻¹ the ball falls back. At about 7.9 km s⁻¹ it circles the Earth. Faster gives an oval orbit; above about 11.2 km s⁻¹ it escapes.',
  alt: '<p>Launched horizontally just above the Earth’s surface (ignoring air): 4 km/s falls back after about a quarter of the way round; 7.9 km/s gives a circular orbit taking about 84 minutes; 9 km/s gives an elliptical orbit; 11.2 km/s or more escapes the Earth.</p>',
  init(body) {
    const cv = H.canvas(body, 520, 420, 'Orbit simulation'); let v0 = 7.9, st = null;
    body.insertAdjacentHTML('beforeend', '<div class="sl-h"></div><div class="ctl"><button type="button" class="btn pri" data-a="go">Launch</button></div><p class="readout" aria-live="polite"></p>');
    H.sliders(H.$('.sl-h', body), [{ k: 'v', label: 'Launch speed', min: 2, max: 12, step: 0.1, v: 7.9, unit: 'km/s', fmt: x => x.toFixed(1) }], v => { v0 = v.v; });
    const GM = 3.986e14, R = 6.371e6, sc = 110 / R, cx = 260, cy = 220;
    const bg = () => { const g = cv.g; g.clearRect(0, 0, 520, 420); g.fillStyle = '#0d1524'; g.fillRect(0, 0, 520, 420); g.beginPath(); g.arc(cx, cy, R * sc, 0, 7); g.fillStyle = '#2f6fd0'; g.fill(); g.fillStyle = '#3e8e57'; g.beginPath(); g.arc(cx - 30, cy - 20, 40, 0, 7); g.fill(); g.beginPath(); g.moveTo(cx - 8, cy - R * sc + 2); g.lineTo(cx, cy - R * sc - 14); g.lineTo(cx + 8, cy - R * sc + 2); g.fillStyle = '#ddd'; g.fill(); };
    const run = () => { st = { x: 0, y: R + 1e5, vx: v0 * 1000, vy: 0, t: 0, path: [], done: '' }; };
    const stepSim = n => { for (let k = 0; k < n; k++) { const r = Math.hypot(st.x, st.y), a = -GM / (r * r * r); st.vx += a * st.x * 10; st.vy += a * st.y * 10; st.x += st.vx * 10; st.y += st.vy * 10; st.t += 10; if (r < R) { st.done = `Fell back to Earth after ${(st.t / 60).toFixed(0)} minutes.`; break; } if (r > 9 * R) { st.done = 'Escaped from the Earth.'; break; } if (st.t > 3600 * 3) { st.done = v0 < 8.1 && v0 > 7.7 ? 'Circular orbit: one lap takes about 84–90 minutes.' : 'Stays in a closed (oval) orbit.'; break; } } st.path.push([st.x, st.y]); };
    const frame = () => { if (!st) { bg(); return; } if (!st.done) stepSim(6); const g = cv.g; bg(); g.strokeStyle = '#f6c445'; g.lineWidth = 2; g.beginPath(); st.path.forEach((p, i) => { const X = cx + p[0] * sc, Y = cy - p[1] * sc; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.stroke(); const p = st.path[st.path.length - 1]; if (p) { g.beginPath(); g.arc(cx + p[0] * sc, cy - p[1] * sc, 5, 0, 7); g.fillStyle = '#fff'; g.fill(); } if (st.done) H.$('.readout', body).textContent = st.done; };
    body.addEventListener('click', e => { if (!e.target.closest('[data-a="go"]')) return; run(); H.$('.readout', body).textContent = ''; if (H.reduce()) { while (!st.done) stepSim(6); frame(); } });
    if (H.reduce()) frame(); else cv.run(frame);
    return { destroy() { cv.destroy(); } };
  }
};
IX.u12time = {
  title: 'A short history of the universe', code: ['C12.2'], activity: ['C12-A2'], assess: ['C12-S2'],
  goal: 'Step from the Big Bang to today.',
  notice: 'Almost everything happened very early or very late: atoms formed after 380,000 years, but the Sun is only 4.6 billion years old.',
  alt: '<p>0: hot, dense beginning. First second: protons and neutrons form. First 3 minutes: hydrogen and helium nuclei form. 380,000 years: atoms form; light travels freely (the CMB). About 200 million years: first stars. About 1 billion years: galaxies. 9.2 billion years after the Big Bang (4.6 billion years ago): Sun and Earth form. 13.8 billion years: today.</p>',
  init(body) { const S = [['Time zero', 'The universe is unimaginably hot and dense. Space begins to expand.'], ['First second', 'It cools enough for protons and neutrons to form.'], ['First 3 minutes', 'Protons and neutrons join into nuclei of hydrogen and helium: about 75% and 25% by mass.'], ['380,000 years', 'It has cooled to about 3,000 °C. Electrons join nuclei to make atoms, and light can travel freely for the first time. This light is the cosmic microwave background we detect today.'], ['About 200 million years', 'Gravity pulls clumps of gas together; the first stars ignite.'], ['About 1 billion years', 'Stars gather into galaxies. Stars make heavier elements such as carbon, oxygen and iron and scatter them when they die.'], ['9.2 billion years (4.6 billion years ago)', 'The Sun and its planets, including the Earth, form from a cloud of gas and dust containing those heavier elements.'], ['13.8 billion years: today', 'The universe is still expanding, and the expansion is speeding up.']]; H.stepper(body, S.map((s, i) => ({ t: s[0], html: `<div class="sim"><svg viewBox="0 0 520 60" role="img" aria-label="Timeline position ${i + 1} of ${S.length}"><rect x="10" y="26" width="500" height="8" rx="4" fill="var(--surf2)"/><circle cx="${10 + i / (S.length - 1) * 500}" cy="30" r="10" fill="var(--acc)"/></svg></div><p>${s[1]}</p>` }))); }
};
IX.u12hubble = {
  title: 'Expanding raisin bread: measure the speeds', code: ['C12.3'], activity: ['C12-A3'], assess: ['C12-S3'],
  goal: 'Pick any galaxy as “home”, let the universe expand for one step, and see how fast every other galaxy moves away from it.',
  notice: 'Whichever galaxy you stand on, the others recede with speed proportional to distance. That is Hubble’s law, and it means there is no centre.',
  alt: '<p>Galaxies placed on a grid. When space stretches by 10%, a galaxy 1 unit away moves 0.1 units, 2 units away 0.2 units, 5 units away 0.5 units, whichever galaxy is chosen as home. Speed ÷ distance is the same for all: the Hubble constant of this model.</p>',
  init(body) {
    const G = [[60, 70], [150, 50], [250, 90], [360, 60], [450, 100], [100, 170], [200, 200], [310, 170], [420, 210], [260, 260], [140, 280], [380, 290]];
    let home = 6;
    body.innerHTML = '<p class="mut">Tap a galaxy to stand on it.</p><div class="sim"></div><div class="plot"></div>';
    const draw = () => {
      const h = G[home], k = 1.1, rows = [];
      let s = '<rect width="520" height="340" rx="10" fill="#0d1524"/>';
      G.forEach((g, i) => { const nx = h[0] + (g[0] - h[0]) * k, ny = h[1] + (g[1] - h[1]) * k, d = Math.hypot(g[0] - h[0], g[1] - h[1]) / 50, v = d * 0.1 * 100; if (i !== home) { s += `<line x1="${g[0]}" y1="${g[1]}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#f6c445" stroke-width="2"/>`; rows.push([+d.toFixed(2), +v.toFixed(1)]); } s += `<g data-g="${i}" tabindex="0" role="button" aria-label="Galaxy ${i + 1}${i === home ? ', home' : ''}" style="cursor:pointer"><circle cx="${g[0]}" cy="${g[1]}" r="${i === home ? 12 : 8}" fill="${i === home ? '#7fe0ff' : '#cfd8ea'}"/></g>`; });
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 340" role="img" aria-label="Galaxies moving apart">${s}</svg>`;
      H.$('.plot', body).innerHTML = H.lineChart({ series: [{ name: 'Galaxies', pts: rows.sort((a, b) => a[0] - b[0]) }], x: { label: 'Distance from home (units)', min: 0, max: 9, step: 1 }, y: { label: 'Speed of recession (units per step × 100)', min: 0, max: 90, step: 15 }, label: 'Speed against distance: a straight line through the origin' });
    };
    body.addEventListener('click', e => { const g = e.target.closest('[data-g]'); if (g) { home = +g.dataset.g; draw(); } });
    body.addEventListener('keydown', e => { const g = e.target.closest('[data-g]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); home = +g.dataset.g; draw(); } });
    draw();
  }
};
IX.u12fate = {
  title: 'Three possible futures', code: ['C12.4'], activity: ['C12-A4'], assess: ['C12-S4'],
  goal: 'Change the density of the universe compared with the critical density and watch how its size changes with time.',
  notice: 'Above the critical density the curve turns over and falls (Big Crunch). At or below it the universe grows forever. The real universe has a fourth twist: dark energy makes it speed up.',
  alt: '<p>Size of the universe against time in matter-only models: density ratio Ω = 2 (closed) rises then falls back to zero; Ω = 1 (flat) rises ever more slowly; Ω = 0.3 (open) keeps rising. With dark energy (measured universe) the curve bends upwards: accelerating expansion.</p>',
  init(body) {
    body.innerHTML = '<div class="plot"></div><p class="readout" aria-live="polite"></p>';
    const model = (Om, OL) => { let a = 0.01, t = 0, da = 0; const pts = [[0, 0]]; const dt = 0.002; let rising = true; for (let i = 0; i < 4000 && a > 0.005; i++) { const H2 = Om / (a * a * a) + OL + (1 - Om - OL) / (a * a); if (H2 <= 0) rising = false; const Hh = Math.sqrt(Math.max(0, H2)) * (rising ? 1 : -1); a += a * Hh * dt; t += dt; if (i % 40 === 0) pts.push([+t.toFixed(2), +Math.max(0, a).toFixed(3)]); if (t > 3.5) break; } return pts; };
    H.sliders(body, [{ k: 'o', label: 'Density ÷ critical density', min: 0.2, max: 3, step: 0.1, v: 1, fmt: x => x.toFixed(1) }], v => {
      const kind = v.o > 1.05 ? 'Closed' : v.o < 0.95 ? 'Open' : 'Flat';
      H.$('.plot', body).innerHTML = H.lineChart({ series: [{ name: `${kind} universe (matter only)`, pts: model(v.o, 0), dots: false }, { name: 'Measured universe (with dark energy)', pts: model(0.31, 0.69), dots: false, dash: true }], x: { label: 'Time (in units of 1/H₀ ≈ 14 billion years)', min: 0, max: 3.5, step: 0.5 }, y: { label: 'Relative size of the universe', min: 0, max: 4, step: 1 }, label: 'Size of the universe against time' });
      H.$('.readout', body).innerHTML = `<b>${kind}</b>: ${kind === 'Closed' ? 'gravity wins, the expansion stops and reverses into a Big Crunch.' : kind === 'Flat' ? 'the expansion slows forever, approaching but never reaching zero.' : 'gravity is too weak to stop it; the universe expands forever.'}`;
    });
  }
};
/* ==================== UNIT 12 END ==================== */
