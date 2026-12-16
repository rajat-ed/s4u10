/* ==================== UNIT 14 START: Classification of Elements (C14.1–C14.4, 9 hours) ==================== */
H.EL = 'H Hydrogen,He Helium,Li Lithium,Be Beryllium,B Boron,C Carbon,N Nitrogen,O Oxygen,F Fluorine,Ne Neon,Na Sodium,Mg Magnesium,Al Aluminium,Si Silicon,P Phosphorus,S Sulfur,Cl Chlorine,Ar Argon,K Potassium,Ca Calcium,Sc Scandium,Ti Titanium,V Vanadium,Cr Chromium,Mn Manganese,Fe Iron,Co Cobalt,Ni Nickel,Cu Copper,Zn Zinc,Ga Gallium,Ge Germanium,As Arsenic,Se Selenium,Br Bromine,Kr Krypton,Rb Rubidium,Sr Strontium,Y Yttrium,Zr Zirconium,Nb Niobium,Mo Molybdenum,Tc Technetium,Ru Ruthenium,Rh Rhodium,Pd Palladium,Ag Silver,Cd Cadmium,In Indium,Sn Tin,Sb Antimony,Te Tellurium,I Iodine,Xe Xenon,Cs Caesium,Ba Barium,La Lanthanum,Ce Cerium,Pr Praseodymium,Nd Neodymium,Pm Promethium,Sm Samarium,Eu Europium,Gd Gadolinium,Tb Terbium,Dy Dysprosium,Ho Holmium,Er Erbium,Tm Thulium,Yb Ytterbium,Lu Lutetium,Hf Hafnium,Ta Tantalum,W Tungsten,Re Rhenium,Os Osmium,Ir Iridium,Pt Platinum,Au Gold,Hg Mercury,Tl Thallium,Pb Lead,Bi Bismuth,Po Polonium,At Astatine,Rn Radon,Fr Francium,Ra Radium,Ac Actinium,Th Thorium,Pa Protactinium,U Uranium,Np Neptunium,Pu Plutonium,Am Americium,Cm Curium,Bk Berkelium,Cf Californium,Es Einsteinium,Fm Fermium,Md Mendelevium,No Nobelium,Lr Lawrencium,Rf Rutherfordium,Db Dubnium,Sg Seaborgium,Bh Bohrium,Hs Hassium,Mt Meitnerium,Ds Darmstadtium,Rg Roentgenium,Cn Copernicium,Nh Nihonium,Fl Flerovium,Mc Moscovium,Lv Livermorium,Ts Tennessine,Og Oganesson'.split(',').map((x, i) => { const [s, n] = x.split(' '); return { z: i + 1, s, n }; });
(() => { /* period, group, row and column in the 18-column layout; f-block in rows 9 and 10 */
  H.EL.forEach(e => {
    const z = e.z; let p, c, row;
    if (z <= 2) { p = 1; c = z === 1 ? 1 : 18; }
    else if (z <= 18) { p = z <= 10 ? 2 : 3; const k = z - (p === 2 ? 3 : 11); c = k < 2 ? k + 1 : k + 11; }
    else if (z <= 54) { p = z <= 36 ? 4 : 5; c = z - (p === 4 ? 18 : 36); }
    else { p = z <= 86 ? 6 : 7; const k = z - (p === 6 ? 54 : 86); if (k <= 2) c = k; else if (k <= 17) { e.f = 1; row = p === 6 ? 9 : 10; c = k + 1; } else c = k - 14; }
    e.p = p; e.row = row || p; e.col = c; e.g = e.f ? null : c;
    e.block = e.f ? 'f' : (c <= 2 || z === 2) ? 's' : c >= 13 ? 'p' : 'd';
  });
  const metalloid = [5, 14, 32, 33, 51, 52], non = [1, 2, 6, 7, 8, 9, 10, 15, 16, 17, 18, 34, 35, 36, 53, 54, 86, 118];
  H.EL.forEach(e => { e.type = metalloid.includes(e.z) ? 'Metalloid' : non.includes(e.z) ? (e.col === 18 ? 'Noble gas' : 'Non-metal') : 'Metal'; });
})();
H.shells = z => { const out = [], cap = [2, 8, 8, 2]; let n = z; for (const c of cap) { if (n <= 0) break; out.push(Math.min(c, n)); n -= c; } return out; };
H.subshells = z => { const ord = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2]], r = []; let n = z; for (const [o, c] of ord) { if (n <= 0) break; const k = Math.min(c, n); r.push(`${o}<sup>${k}</sup>`); n -= k; } return r.join(' '); };
H.valency = z => { const sh = H.shells(z), v = sh[sh.length - 1]; if (z === 2 || (v === 8)) return 0; if (z === 1) return 1; return v <= 4 ? v : 8 - v; };

UNITS[13] = {
  n: 14, title: 'Classification of Elements',
  lessons: [
    { id: 'u14-l1', num: '14.1', title: 'From Mendeleev to the modern periodic law', curriculum: ['C14.1'],
      keys: ['Mendeleev’s periodic law (1869): properties of elements are a periodic function of their **atomic masses**.', 'Modern periodic law: properties are a periodic function of their **atomic numbers**.', 'The modern table has 7 periods (rows) and 18 groups (columns); 118 elements are known.'],
      blocks: [
        { think: 'In 1869 Mendeleev left empty boxes in his table and predicted the properties of elements nobody had found. How could he predict an element he had never seen? Decide, then read on.' },
        { p: 'By the 1860s about 63 elements were known. Chemists noticed families with similar properties, such as lithium, sodium and potassium. In 1869 the Russian chemist **Dmitri Mendeleev** arranged elements in order of atomic mass, in rows, so that elements with similar properties fell in the same columns. His [[Mendeleev’s periodic law|periodic law]] stated: *the physical and chemical properties of elements are a periodic function of their atomic masses.*' },
        { fig: 'mendeleev', h: 230, cap: 'Dmitri Mendeleev and his first periodic table (1869).' },
        { p: 'He boldly left gaps and predicted the properties of missing elements. “Eka-silicon”, predicted with atomic mass about 72 and density about 5.5 g cm⁻³, was discovered in 1886 as **germanium** (72.6, 5.3 g cm⁻³). But his table had problems: some elements had to be placed out of mass order (tellurium before iodine), and isotopes did not fit.' },
        { p: 'In 1913 **Henry Moseley** showed that each element has a definite number of protons, its [[atomic number]]. Ordering by atomic number fixed all the problems. The [[modern periodic law]]: *the physical and chemical properties of elements are a periodic function of their atomic numbers.*' },
        { h3: 'Structure of the modern table' },
        { list: ['**7 periods** (horizontal rows). The period number is the number of electron shells.', '**18 groups** (vertical columns). Elements in a group have the same number of valence electrons and similar properties.', 'Groups 1 and 2 and 13–18 are the **main groups**; groups 3–12 are the **transition elements**.', 'The **lanthanides** and **actinides** are placed in two rows below the main table.', 'Named families: alkali metals (group 1), alkaline earth metals (group 2), halogens (group 17), noble or inert gases (group 18).'] },
        { fig: 'ptable', h: 300, cap: 'The modern periodic table with its main families.' }
      ] },
    { id: 'u14-l2', num: '14.2', title: 'Electronic configuration and position', curriculum: ['C14.2'],
      keys: ['Shells fill in order K (2), L (8), M (8), then N for the first 20 elements: calcium is 2, 8, 8, 2.', 'Period = number of shells. Group = number of valence electrons (1, 2) or valence electrons + 10 (3–8 → groups 13–18).', 'The last subshell filled gives the block: s, p, d or f.'],
      blocks: [
        { think: 'Sodium has 11 electrons. How many are in its outer shell, and which other elements might behave like it? Work it out, then read on.' },
        { p: 'Electrons are arranged in shells around the nucleus, named K, L, M, N (n = 1, 2, 3, 4). A shell can hold at most 2n² electrons, but for the first 20 elements the pattern is **2, 8, 8, 2**: after 8 electrons in the M shell, the next two go into N. The way electrons are arranged is the [[electronic configuration]].' },
        { ix: 'u14config' },
        { h3: 'Finding the position from the configuration' },
        { list: ['**Period** = number of occupied shells. Chlorine 2, 8, 7 has 3 shells → period 3.', '**Group** = number of valence (outer-shell) electrons for 1 or 2 → groups 1, 2; for 3 to 8 → add 10 → groups 13–18. Chlorine has 7 → group 17.', '**Valency** = valence electrons (if 1–4) or 8 minus valence electrons (if 5–8). Chlorine: 8 − 7 = 1.'] },
        { h3: 'Subshells and blocks' },
        { p: 'Each shell is divided into **subshells**: s (holds 2), p (6), d (10) and f (14). They fill in order of energy: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p … The table is divided into four [[block|blocks]] according to the subshell that receives the last electron: **s-block** (groups 1–2 and helium), **p-block** (groups 13–18), **d-block** (transition elements, groups 3–12) and **f-block** (lanthanides and actinides).' },
        { ix: 'u14atom3D' }
      ] },
    { id: 'u14-l3', num: '14.3', title: 'Metals, non-metals and metalloids', curriculum: ['C14.3'],
      keys: ['Metals are on the left and centre (about four-fifths of all elements).', 'Non-metals are on the upper right; noble gases at the far right.', 'Metalloids (B, Si, Ge, As, Sb, Te) lie along the zigzag line between them.'],
      blocks: [
        { think: 'Silicon is used in solar panels because it conducts electricity only a little, more than glass but much less than copper. Where on the table would you expect to find it? Decide, then read on.' },
        { ix: 'u14table' },
        { table: { caption: 'Metals, non-metals and metalloids', head: ['Type', 'Position', 'Properties', 'Examples'], rows: [['Metals', 'Left and centre', 'Shiny, good conductors, malleable, lose electrons to form positive ions', 'Na, Mg, Al, Fe, Cu, Au'], ['Non-metals', 'Upper right', 'Dull, poor conductors (except graphite), brittle solids or gases, gain or share electrons', 'H, C, N, O, S, Cl'], ['Metalloids', 'Along the zigzag line', 'Properties in between; semiconductors', 'B, Si, Ge, As, Sb, Te'], ['Noble gases', 'Group 18', 'Full outer shell; very unreactive', 'He, Ne, Ar']] } },
        { fig: 'ptable_mnm', h: 300, cap: 'Metals, metalloids and non-metals in the periodic table.' }
      ] },
    { id: 'u14-l4', num: '14.4', title: 'Trends in groups and periods', curriculum: ['C14.4'],
      keys: ['Across a period: atoms get smaller, electronegativity rises, electropositivity falls; valency rises to 4 then falls to 0.', 'Down a group: atoms get bigger, electropositivity rises, electronegativity falls.', 'Reactivity: metals become MORE reactive down a group (Li < Na < K); non-metals become LESS reactive down a group (F > Cl > Br > I).'],
      blocks: [
        { think: 'Lithium fizzes gently in water, sodium skates around and melts, potassium bursts into a lilac flame. Why should the metal lower in the group be more violent? Decide, then read on.' },
        { h3: 'Atomic size' },
        { p: '**Across a period** (left to right) electrons go into the same shell while the nuclear charge increases, so the nucleus pulls them in more strongly: [[atomic size]] **decreases** (Na 186 pm → Cl 99 pm). **Down a group** a new shell is added each period, so size **increases** (Li 152 pm → Cs 265 pm).' },
        { ix: 'u14trends' },
        { table: { caption: 'Trends in the periodic table', head: ['Property', 'Across a period (→)', 'Down a group (↓)', 'Reason'], rows: [['Atomic size', 'Decreases', 'Increases', 'More protons pulling the same shell; extra shells down a group'], ['[[Electropositivity]] (tendency to lose electrons)', 'Decreases', 'Increases', 'Outer electrons are held more tightly across; more loosely down'], ['[[Electronegativity]] (pull on shared electrons)', 'Increases', 'Decreases', 'Same reasons, opposite effect; fluorine is highest (3.98)'], ['Valency (period 3)', 'Na 1, Mg 2, Al 3, Si 4, P 3, S 2, Cl 1, Ar 0', 'Same down a group', 'Depends on valence electrons'], ['Reactivity of metals', 'Decreases', 'Increases', 'Easier to lose electrons from larger atoms'], ['Reactivity of non-metals', 'Increases (to group 17)', 'Decreases', 'Harder for larger atoms to attract an extra electron']] } },
        { ix: 'u14react' },
        { fig: 'radii', h: 280, cap: 'Atomic radius plotted against atomic number: peaks at the alkali metals at the start of each period, falling across each period.' },
        { h3: 's-block and p-block elements compared' },
        { ix: 'u14blocks' }
      ] }
  ],
  glossary: [
    { term: 'Mendeleev’s periodic law', def: 'The properties of elements are a periodic function of their atomic masses.', also: ['mendeleevs periodic law'] },
    { term: 'Modern periodic law', def: 'The properties of elements are a periodic function of their atomic numbers.' },
    { term: 'Atomic number', def: 'The number of protons in the nucleus of an atom (Z).' },
    { term: 'Period', def: 'A horizontal row of the periodic table; its number equals the number of electron shells.' },
    { term: 'Group', def: 'A vertical column of the periodic table; elements in it have the same number of valence electrons.' },
    { term: 'Electronic configuration', def: 'The arrangement of electrons in the shells and subshells of an atom.' },
    { term: 'Valence electrons', def: 'Electrons in the outermost shell of an atom.' },
    { term: 'Valency', def: 'The combining capacity of an element: the number of electrons lost, gained or shared to reach a stable outer shell.' },
    { term: 'Block', def: 'Part of the periodic table (s, p, d, f) named after the subshell receiving the last electron.', also: ['blocks'] },
    { term: 'Metalloid', def: 'An element with properties between those of metals and non-metals, such as silicon.' },
    { term: 'Atomic size', def: 'The distance from the nucleus to the outermost electrons (atomic radius).' },
    { term: 'Electropositivity', def: 'The tendency of an atom to lose electrons and form positive ions.' },
    { term: 'Electronegativity', def: 'The ability of an atom to attract shared electrons towards itself.' },
    { term: 'Alkali metals', def: 'Group 1 metals (Li, Na, K …): soft, very reactive, valency 1.' },
    { term: 'Halogens', def: 'Group 17 non-metals (F, Cl, Br, I): very reactive, valency 1.' },
    { term: 'Noble gases', def: 'Group 18 elements with full outer shells; very unreactive (inert).' }
  ],
  formulas: [
    { l: 'u14-l2', codes: ['C14.2'], name: 'Shell filling (Z ≤ 20)', f: 'K 2, L 8, M 8, N 2; max 2n² per shell' },
    { l: 'u14-l2', codes: ['C14.2'], name: 'Position from configuration', f: 'period = shells; group = valence e⁻ (1–2) or valence e⁻ + 10 (3–8)' },
    { l: 'u14-l2', codes: ['C14.2'], name: 'Valency', f: 'valence e⁻ if 1–4; 8 − valence e⁻ if 5–8' }
  ],
  mistakes: [
    { l: 'u14-l1', codes: ['C14.1'], title: 'Mendeleev used atomic number', text: 'Mendeleev ordered by atomic mass. Atomic number came from Moseley in 1913.' },
    { l: 'u14-l2', codes: ['C14.2'], title: 'Putting 9 electrons in the M shell of potassium', text: 'For Z ≤ 20 the M shell takes 8 before N starts: K is 2, 8, 8, 1 (not 2, 8, 9).' },
    { l: 'u14-l4', codes: ['C14.4'], title: 'Atoms get bigger across a period', text: 'More protons pull the same shell in harder, so atoms get smaller across a period.' },
    { l: 'u14-l4', codes: ['C14.4'], title: 'All elements get more reactive down a group', text: 'Metals do, but non-metals become less reactive down a group: fluorine is the most reactive halogen.' }
  ],
  worked: [
    { title: 'Position of an element', q: 'Element X has atomic number 16. Write its configuration and find its period, group, block and valency.', steps: ['Shells: 2, 8, 6. Subshells: 1s² 2s² 2p⁶ 3s² 3p⁴.', '3 shells → **period 3**.', '6 valence electrons → 6 + 10 = **group 16**.', 'Last electron in 3p → **p-block**. Valency = 8 − 6 = **2**. X is sulfur.'] },
    { title: 'Which is more reactive?', q: 'Which is more reactive, sodium (Z = 11) or potassium (Z = 19)? Explain.', steps: ['Na: 2, 8, 1 (3 shells). K: 2, 8, 8, 1 (4 shells).', 'Both have 1 valence electron, but in K it is farther from the nucleus and more shielded.', 'K loses it more easily, so **potassium is more reactive**.'] }
  ],
  practice: [
    { id: 'u14-q1', type: 'short', m: 2, codes: ['C14.1'], ca: true, q: 'State Mendeleev’s periodic law and the modern periodic law.', model: 'Mendeleev: the properties of elements are a periodic function of their atomic masses. Modern: the properties of elements are a periodic function of their atomic numbers.', points: ['Mendeleev’s law (1).', 'Modern law (1).'] },
    { id: 'u14-q2', type: 'mcq', codes: ['C14.1'], ca: true, q: 'How many groups and periods does the modern periodic table have?', options: ['8 groups, 7 periods', '18 groups, 7 periods', '18 groups, 8 periods', '7 groups, 18 periods'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. There are 18 vertical groups and 7 horizontal periods.' },
    { id: 'u14-q3', type: 'tf', codes: ['C14.1'], q: 'Mendeleev predicted the properties of germanium before it was discovered.', answer: true, fbOk: 'Correct. He called it eka-silicon.', fbNo: 'Not quite. Germanium (“eka-silicon”) was predicted in 1871 and found in 1886.' },
    { id: 'u14-q4', type: 'mcq', codes: ['C14.2'], ca: true, q: 'What is the electronic configuration of calcium (Z = 20)?', options: ['2, 8, 10', '2, 8, 8, 2', '2, 8, 9, 1', '2, 18'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. For the first 20 elements the shells fill 2, 8, 8, then N: Ca is 2, 8, 8, 2.' },
    { id: 'u14-q5', type: 'short', m: 3, codes: ['C14.2'], ca: true, q: 'An element has atomic number 13. Write its configuration and find its period, group and valency.', model: '2, 8, 3 (1s² 2s² 2p⁶ 3s² 3p¹). Period 3, group 13, valency 3 (aluminium).', points: ['Configuration (1).', 'Period and group (1).', 'Valency (1).'] },
    { id: 'u14-q6', type: 'mcq', codes: ['C14.2'], q: 'In which block is chlorine (Z = 17)?', options: ['s', 'p', 'd', 'f'], answer: 1, fbOk: 'Correct. Its last electron enters 3p.', fbNo: 'Not quite. 1s² 2s² 2p⁶ 3s² 3p⁵: the last electron is in a p subshell.' },
    { id: 'u14-q7', type: 'mcq', codes: ['C14.3'], ca: true, q: 'Which element is a metalloid?', options: ['Sodium', 'Silicon', 'Sulfur', 'Argon'], answer: 1, fbOk: 'Correct. Silicon is a semiconductor.', fbNo: 'Not quite. Sodium is a metal, sulfur a non-metal and argon a noble gas. Silicon is a metalloid.' },
    { id: 'u14-q8', type: 'short', m: 2, codes: ['C14.3'], q: 'Where are metals and non-metals placed in the periodic table?', model: 'Metals on the left and in the centre; non-metals on the upper right; metalloids along the zigzag line between them; noble gases in group 18.', points: ['Metals left/centre (1).', 'Non-metals upper right (1).'] },
    { id: 'u14-q9', type: 'short', m: 3, codes: ['C14.4'], ca: true, q: 'Why does the reactivity of alkali metals increase down the group?', model: 'Down the group the number of shells increases, so the atomic size increases and the single valence electron is farther from the nucleus and more shielded; it is held less tightly and lost more easily, so reactivity increases (Li < Na < K).', points: ['More shells, larger size (1).', 'Valence electron held less tightly (1).', 'Lost more easily, more reactive (1).'] },
    { id: 'u14-q10', type: 'mcq', codes: ['C14.4'], ca: true, q: 'Which halogen is the most reactive?', options: ['Fluorine', 'Chlorine', 'Bromine', 'Iodine'], answer: 0, fbOk: 'Correct. Its small atom attracts an extra electron most strongly.', fbNo: 'Not quite. Non-metal reactivity decreases down the group; fluorine, at the top, is most reactive.' },
    { id: 'u14-q11', type: 'tf', codes: ['C14.4'], q: 'Atomic size decreases from left to right across a period.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. The increasing nuclear charge pulls the same shell inwards, so size decreases.' },
    { id: 'u14-q12', type: 'short', m: 3, codes: ['C14.4'], ca: true, q: 'Write three differences between s-block and p-block elements.', model: 's-block: last electron in s subshell; groups 1–2; all metals (except H, He); 1–2 valence electrons; very electropositive, form positive ions. p-block: last electron in p; groups 13–18; include metals, metalloids, non-metals and noble gases; 3–8 valence electrons; more electronegative.', points: ['Any three correct differences.'] },
    { id: 'u14-q13', type: 'mcq', codes: ['C14.4'], q: 'Which element has the highest electronegativity?', options: ['Oxygen', 'Chlorine', 'Fluorine', 'Caesium'], answer: 2, fbOk: 'Correct. Fluorine: 3.98 on the Pauling scale.', fbNo: 'Not quite. Electronegativity rises across a period and falls down a group; fluorine is highest.' }
  ],
  tasks: [],
  revision: { codes: ['C14.1', 'C14.2', 'C14.3', 'C14.4'], groups: [
    { h: 'Periodic law', points: ['Mendeleev (1869): atomic mass; gaps, predicted Ge.', 'Modern (Moseley 1913): atomic number. 7 periods, 18 groups.'] },
    { h: 'Configuration', points: ['K 2, L 8, M 8, N 2 (Z ≤ 20).', 'Period = shells; group = valence (1–2) or valence + 10.', 'Blocks s, p, d, f by last subshell.'] },
    { h: 'Types', points: ['Metals left/centre; non-metals upper right; metalloids B, Si, Ge, As, Sb, Te; noble gases group 18.'] },
    { h: 'Trends', points: ['Across →: size ↓, electronegativity ↑, electropositivity ↓.', 'Down ↓: size ↑, electropositivity ↑, electronegativity ↓.', 'Metals more reactive down; non-metals less reactive down.'] }] }
};

IX.u14config = {
  title: 'Shell model builder', code: ['C14.2'], activity: ['C14-A3', 'C14-A5'], assess: ['C14-S2'],
  goal: 'Choose an atomic number from 1 to 20 to see its electrons in shells and subshells, and its place in the table.',
  notice: 'Every time a new shell starts, a new period begins. Elements with the same number of outer electrons share a group.',
  alt: '<p>Examples: H 1 (period 1, group 1); C 2,4 (period 2, group 14, valency 4); Na 2,8,1 (period 3, group 1); Cl 2,8,7 (period 3, group 17, valency 1); Ar 2,8,8 (group 18, valency 0); K 2,8,8,1; Ca 2,8,8,2.</p>',
  init(body) {
    body.innerHTML = '<div class="sim"></div><div class="out" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'z', label: 'Atomic number Z', min: 1, max: 20, v: 11, fmt: x => `${x} (${H.EL[x - 1].s})` }], v => {
      const z = v.z, e = H.EL[z - 1], sh = H.shells(z); let s = `<circle cx="260" cy="130" r="22" fill="#d23b2f"/><text x="260" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${z}p</text>`;
      sh.forEach((n, i) => { const r = 42 + i * 26; s += `<circle cx="260" cy="130" r="${r}" fill="none" stroke="var(--line)" stroke-width="2"/>`; for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / n + i * 0.3; s += `<circle cx="${(260 + r * Math.cos(a)).toFixed(1)}" cy="${(130 + r * Math.sin(a)).toFixed(1)}" r="6" fill="${i === sh.length - 1 ? 'var(--acc)' : 'var(--pri)'}"/>`; } });
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="Shell diagram of ${e.n}: ${sh.join(', ')}">${s}</svg>`;
      const grp = e.g, val = H.valency(z);
      H.$('.out', body).innerHTML = `<dl class="kv"><dt>Element</dt><dd><strong>${e.n} (${e.s})</strong></dd><dt>Shells</dt><dd>${['K', 'L', 'M', 'N'].slice(0, sh.length).map((k, i) => `${k} ${sh[i]}`).join(', ')}</dd><dt>Subshells</dt><dd class="fx">${H.subshells(z)}</dd><dt>Period</dt><dd>${e.p} (${sh.length} shell${sh.length > 1 ? 's' : ''})</dd><dt>Group</dt><dd>${grp}</dd><dt>Block</dt><dd>${e.block}-block</dd><dt>Valency</dt><dd>${val}</dd><dt>Type</dt><dd>${e.type}</dd></dl>`;
    });
  }
};
IX.u14atom3D = {
  title: 'Atom in 3D: shells around a nucleus', code: ['C14.2'], tag: '3D', activity: ['C14-A3'], assess: ['C14-S2'],
  goal: 'Turn the atom and change the element to see its electrons move in their shells.',
  notice: 'Outer-shell electrons (orange) are the ones that take part in reactions. The shell model is a simplified picture: real electrons occupy fuzzy orbitals.',
  alt: '<p>A nucleus with electrons circling in up to four tilted shells: 2 in K, up to 8 in L, up to 8 in M, up to 2 in N for elements 1 to 20. Outer electrons are highlighted.</p>',
  init(body) {
    let Z = 11, rebuild = null;
    const fallback = (el, why) => { el.innerHTML = `<p class="mut">${H.esc(why)}</p><p>Use the shell model builder above to see the same arrangement in 2D.</p>`; };
    body.innerHTML = `<div class="field"><label for="u14z">Element</label><select id="u14z">${H.EL.slice(0, 20).map(e => `<option value="${e.z}"${e.z === Z ? ' selected' : ''}>${e.z} ${e.n}</option>`).join('')}</select></div><div class="s3h"></div>`;
    const h = Scene3D.mount(H.$('.s3h', body), {
      hint: 'Tap Interact, then drag to turn the atom.', fallback, camZ: 10,
      build(THREE, root, cam, info) {
        const elec = [];
        rebuild = () => { while (root.children.length) { const o = root.children.pop(); if (o.geometry) o.geometry.dispose(); } elec.length = 0; const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 24), new THREE.MeshPhysicalMaterial({ color: 0xd23b2f, roughness: 0.4, clearcoat: 0.6 })); root.add(nuc); const sh = H.shells(Z); sh.forEach((n, i) => { const r = 1.3 + i * 0.9, ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.015, 8, 96), new THREE.MeshBasicMaterial({ color: 0x8899aa })); const tilt = [0.2, 1.0, -0.6, 0.5][i]; ring.rotation.x = Math.PI / 2 + tilt; root.add(ring); for (let k = 0; k < n; k++) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), new THREE.MeshStandardMaterial({ color: i === sh.length - 1 ? 0xf08a24 : 0x3a6fd8, emissive: i === sh.length - 1 ? 0x331a00 : 0x000000 })); e.userData = { r, ph: k * 2 * Math.PI / n, tilt, sp: 0.9 / (i + 1) }; root.add(e); elec.push(e); } }); info.innerHTML = `<strong>${H.EL[Z - 1].n}</strong>: ${sh.join(', ')}`; };
        rebuild();
        return { tick(t) { elec.forEach(e => { const u = e.userData, a = u.ph + t * 0.001 * u.sp; const x = u.r * Math.cos(a), y = u.r * Math.sin(a); e.position.set(x, y * Math.sin(-u.tilt), y * Math.cos(-u.tilt) * -1); e.position.applyAxisAngle(new THREE.Vector3(1, 0, 0), 0); }); }, zMin: 5, zMax: 16 };
      }
    });
    body.addEventListener('change', e => { if (e.target.id === 'u14z') { Z = +e.target.value; if (rebuild) rebuild(); } });
    return h;
  }
};
IX.u14table = {
  title: 'Interactive periodic table', code: ['C14.1', 'C14.3'], activity: ['C14-A4'], assess: ['C14-S1', 'C14-S3'],
  goal: 'Colour the table by type or by block, then tap any element to see its details.',
  notice: 'Metals fill most of the table. The metalloids form a staircase that separates metals from non-metals.',
  alt: '<p>Periodic table of 118 elements in 7 periods and 18 groups. Colouring by type shows metals on the left and centre, non-metals and noble gases upper right, metalloids B, Si, Ge, As, Sb, Te on the staircase. Colouring by block shows s (groups 1–2), p (13–18), d (3–12) and f (lanthanides and actinides).</p>',
  init(body) {
    const col = { type: { Metal: '#9ec5f0', 'Non-metal': '#f6c99a', Metalloid: '#c9e7a7', 'Noble gas': '#e2c4f0' }, block: { s: '#f4a9a8', p: '#f6d58a', d: '#9ec5f0', f: '#c9e7a7' } };
    let mode = 'type', sel = 11;
    body.innerHTML = `${H.seg('pt', [['type', 'Metals and non-metals'], ['block', 'Blocks']], 'type')}<div class="ptab" role="group" aria-label="Periodic table"></div><div class="legend-row"></div><div class="out" aria-live="polite"></div>`;
    const draw = () => {
      const cells = []; H.EL.forEach(ee => { cells.push(`<button type="button" data-z="${ee.z}" style="grid-row:${ee.row};grid-column:${ee.col};background:${col[mode][mode === 'type' ? ee.type : ee.block]};color:#13201e" aria-pressed="${ee.z === sel}" aria-label="${ee.s}${ee.z}: ${ee.n}"><b>${ee.s}</b>${ee.z}</button>`); }); cells.push('<span class="gap" style="grid-row:8;grid-column:1;height:6px" aria-hidden="true"></span>');
      H.$('.ptab', body).innerHTML = cells.join('');
      H.$('.legend-row', body).innerHTML = Object.keys(col[mode]).map(k => `<span><span class="sw" style="background:${col[mode][k]}"></span>${mode === 'block' ? k + '-block' : k}</span>`).join('');
      const e = H.EL[sel - 1];
      H.$('.out', body).innerHTML = `<dl class="kv"><dt>${e.n} (${e.s})</dt><dd>Atomic number ${e.z} · period ${e.p}${e.g ? ` · group ${e.g}` : ' · f-block row'} · ${e.block}-block · ${e.type.toLowerCase()}${e.z <= 20 ? ` · shells ${H.shells(e.z).join(', ')} · valency ${H.valency(e.z)}` : ''}</dd></dl>`;
    };
    H.segWire(body, 'pt', v => { mode = v; draw(); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b) { sel = +b.dataset.z; draw(); const nb = H.$(`[data-z="${sel}"]`, body); if (nb) nb.focus(); } });
    draw();
  }
};
IX.u14trends = {
  title: 'Trends in size and electronegativity', code: ['C14.4'], activity: ['C14-A6'], assess: ['C14-S4'],
  goal: 'Switch between a group and a period, and between atomic size and electronegativity.',
  notice: 'Size and electronegativity move in opposite directions: small atoms hold electrons tightly and attract shared ones strongly.',
  alt: '<p>Atomic radius (pm): group 1 Li 152, Na 186, K 227, Rb 248, Cs 265; group 17 F 64, Cl 99, Br 114, I 133; period 3 Na 186, Mg 160, Al 143, Si 117, P 110, S 104, Cl 99. Pauling electronegativity: period 2 Li 0.98, Be 1.57, B 2.04, C 2.55, N 3.04, O 3.44, F 3.98; group 17 F 3.98, Cl 3.16, Br 2.96, I 2.66; group 1 Li 0.98, Na 0.93, K 0.82.</p>',
  init(body) {
    const D = { 'Group 1 size (pm)': [['Li', 152], ['Na', 186], ['K', 227], ['Rb', 248], ['Cs', 265]], 'Group 17 size (pm)': [['F', 64], ['Cl', 99], ['Br', 114], ['I', 133]], 'Period 3 size (pm)': [['Na', 186], ['Mg', 160], ['Al', 143], ['Si', 117], ['P', 110], ['S', 104], ['Cl', 99]], 'Period 2 electronegativity': [['Li', 0.98], ['Be', 1.57], ['B', 2.04], ['C', 2.55], ['N', 3.04], ['O', 3.44], ['F', 3.98]], 'Group 17 electronegativity': [['F', 3.98], ['Cl', 3.16], ['Br', 2.96], ['I', 2.66]], 'Group 1 electronegativity': [['Li', 0.98], ['Na', 0.93], ['K', 0.82]] };
    const keys = Object.keys(D);
    body.innerHTML = `<div class="field"><label for="u14t">Show</label><select id="u14t">${keys.map((k, i) => `<option value="${i}">${k}</option>`).join('')}</select></div><div class="out"></div>`;
    const show = i => { const k = keys[i], isEN = /electro/.test(k); H.$('.out', body).innerHTML = H.barChart({ items: D[k].map(d => ({ label: d[0], value: d[1], text: isEN ? d[1].toFixed(2) : d[1] + ' pm' })), max: isEN ? 4 : 280, label: k, src: isEN ? 'Pauling electronegativity values' : 'Atomic (metallic or covalent) radii, standard reference values' }); };
    body.addEventListener('change', e => { if (e.target.id === 'u14t') show(+e.target.value); }); show(0);
  }
};
IX.u14react = {
  title: 'Alkali metals in water', code: ['C14.4'], activity: ['C14-A6'], assess: ['C14-S4'],
  goal: 'Drop a small piece of lithium, sodium or potassium into water and compare the reactions.',
  notice: 'All three make hydrogen and an alkaline solution, but the reaction gets faster and more violent down the group.',
  alt: '<p>2M + 2H₂O → 2MOH + H₂. Lithium: floats, fizzes steadily. Sodium: melts into a silvery ball that skates over the water, fizzing. Potassium: melts, catches fire with a lilac flame, may spit and explode. These reactions are dangerous and are shown here only as a simulation.</p>',
  init(body) {
    const M = { Li: ['Lithium', 0.25, 'Floats and fizzes steadily; slowly gets smaller.', '#c0c4c8'], Na: ['Sodium', 0.6, 'Melts into a shiny ball that darts across the water, fizzing and hissing.', '#d9dde0'], K: ['Potassium', 1, 'Melts instantly, catches fire with a lilac flame and may spit or explode.', '#e1e4ee'] };
    let m = 'Li', raf = 0, t0 = 0;
    body.innerHTML = `<p class="mut"><strong>Simulation only.</strong> These metals react dangerously with water and are handled only by trained teachers behind a safety screen.</p>${H.seg('am', Object.keys(M).map(k => [k, M[k][0]]), 'Li')}<div class="sim"></div><p class="info" aria-live="polite"></p>`;
    const draw = t => { const r = M[m][1], x = 260 + Math.sin(t * 0.002 * (1 + r * 4)) * 150 * r, bub = Array.from({ length: Math.round(6 + r * 30) }, (_, i) => { const bx = x + ((i * 37) % 60) - 30, by = 120 - ((t * 0.05 * (1 + r) + i * 13) % 40); return `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${2 + (i % 3)}" fill="#fff" opacity=".8"/>`; }).join(''); H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 220" role="img" aria-label="${M[m][0]} reacting with water"><rect x="40" y="110" width="440" height="100" rx="8" fill="#9ec5f0"/><ellipse cx="${x.toFixed(1)}" cy="112" rx="${16 - r * 4}" ry="7" fill="${M[m][3]}" stroke="#555"/>${bub}${m === 'K' ? `<path d="M${x - 10} 104 q10 -${30 + (t % 300) / 15} 20 0z" fill="#b27ee8" opacity=".85"/>` : ''}</svg>`; };
    const loop = t => { draw(t - t0); raf = requestAnimationFrame(loop); };
    const set = () => { cancelAnimationFrame(raf); H.$('.info', body).innerHTML = `<strong>${M[m][0]}:</strong> ${M[m][2]} Equation: 2${m} + 2H₂O → 2${m}OH + H₂`; if (H.reduce()) draw(500); else { t0 = performance.now(); raf = requestAnimationFrame(loop); } };
    H.segWire(body, 'am', v => { m = v; set(); }); set();
    return { destroy() { cancelAnimationFrame(raf); } };
  }
};
IX.u14blocks = {
  title: 's-block or p-block?', code: ['C14.4'], assess: ['C14-S3'],
  goal: 'Complete the comparison table.',
  notice: 'The most reactive metals are in the s-block; the most reactive non-metals are in the p-block.',
  alt: '<p>s-block: last electron in s; groups 1 and 2; 1–2 valence electrons; all metals except H and He; strongly electropositive, form positive ions. p-block: last electron in p; groups 13–18; 3–8 valence electrons; metals, metalloids, non-metals and noble gases; more electronegative, many form negative ions.</p>',
  init(body) { const O = (a, b) => [a, b]; H.fillTable(body, { head: ['Basis', 's-block', 'p-block'], rows: [['Last electron enters', { a: 's subshell', o: O('s subshell', 'p subshell') }, { a: 'p subshell', o: O('s subshell', 'p subshell') }], ['Groups', { a: '1 and 2', o: O('1 and 2', '13 to 18') }, { a: '13 to 18', o: O('1 and 2', '13 to 18') }], ['Valence electrons', { a: '1 or 2', o: O('1 or 2', '3 to 8') }, { a: '3 to 8', o: O('1 or 2', '3 to 8') }], ['Kinds of element', { a: 'Reactive metals', o: O('Reactive metals', 'Metals, metalloids, non-metals, noble gases') }, { a: 'Metals, metalloids, non-metals, noble gases', o: O('Reactive metals', 'Metals, metalloids, non-metals, noble gases') }], ['Usually form', { a: 'Positive ions', o: O('Positive ions', 'Negative ions or shared bonds') }, { a: 'Negative ions or shared bonds', o: O('Positive ions', 'Negative ions or shared bonds') }]] }); }
};
/* ==================== UNIT 14 END ==================== */
