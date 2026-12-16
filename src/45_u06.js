/* ==================== UNIT 6 START: Nature and Environment (C6.1–C6.4, 7 hours) ==================== */
UNITS[5] = {
  n: 6, title: 'Nature and Environment',
  lessons: [
    { id: 'u6-l1', num: '6.1', title: 'Climate change: causes and effects', curriculum: ['C6.1'],
      keys: ['Climate change is the long-term change in average temperature and weather patterns.', 'Main cause now: greenhouse gases from burning fossil fuels and cutting forests. CO₂ at Mauna Loa reached 427 ppm in 2025, up from 316 ppm in 1959.', '2025 was about 1.44 °C warmer than 1850–1900 (WMO).'],
      blocks: [
        { think: 'Weather is what happens today; climate is the pattern over 30 years or more. Is one unusually cold winter evidence against global warming? Decide, then read on.' },
        { p: '[[Climate change]] is a long-term shift in temperatures and weather patterns. Natural factors such as volcanoes and changes in the Sun can change climate, but since the 1800s the main driver has been human activity, mostly burning coal, oil and gas, which adds [[greenhouse gases]] to the air. These gases trap heat, so the Earth warms ([[global warming]]).' },
        { ix: 'u6co2' },
        { h3: 'Causes' },
        { list: ['Burning fossil fuels in vehicles, factories, brick kilns and power stations releases carbon dioxide (CO₂).', 'Cutting and burning forests removes trees that absorb CO₂ and releases the carbon they stored.', 'Flooded rice fields, cattle and rotting waste in landfills release methane (CH₄).', 'Chemical fertilisers release nitrous oxide (N₂O).', 'Refrigerators and air conditioners can leak fluorinated gases that trap heat strongly.'] },
        { figs: ['fossil_fuel', 'co2_rise'], h: 220, cap: 'Burning fossil fuels releases carbon dioxide, and its concentration in the air has risen steadily since industrialisation.' },
        { h3: 'Effects, especially in Nepal' },
        { ix: 'u6effects' },
        { fig: 'glacier', h: 220, cap: 'The same glacier photographed decades apart. Himalayan glaciers are shrinking in the same way, threatening the rivers that depend on them.' }
      ] },
    { id: 'u6-l2', num: '6.2', title: 'Reducing climate change', curriculum: ['C6.2'],
      keys: ['**Mitigation** cuts greenhouse gases: clean energy, forests, efficient transport.', '**Adaptation** prepares for changes that cannot be avoided: early warning, resilient crops, water storage.', 'Nepal aims for net-zero emissions by 2045.'],
      blocks: [
        { think: 'Nepal produces a tiny share of the world’s greenhouse gases. Is there any point in Nepal cutting its emissions? Decide, then read on.' },
        { p: 'Responses to climate change are of two kinds. [[Mitigation]] reduces the cause by cutting emissions or removing CO₂ from the air. [[Adaptation]] reduces the harm by preparing people and places for the changes already under way. Both are needed.' },
        { table: { caption: 'Measures to reduce climate change', head: ['Area', 'Measure', 'Example in Nepal'], rows: [['Energy', 'Use renewable electricity instead of fossil fuels', 'Hydropower and solar supply almost all of Nepal’s grid electricity'], ['Transport', 'Electric and public transport, cycling, walking', 'Electric cars and buses on Kathmandu roads; electric trolley buses once ran there'], ['Forests', 'Plant and protect trees, which absorb CO₂', 'Community forestry has helped raise forest cover to about 45% of the country'], ['Cooking', 'Electric cooking and biogas instead of firewood and LPG', 'Induction stoves; household biogas plants in the Terai'], ['Farming', 'Less chemical fertiliser, better manure and rice-field management', 'Compost and organic farming programmes'], ['Waste', 'Reduce, reuse, recycle; compost food waste', 'Waste separation at source in municipalities'], ['Adaptation', 'Early warning, water storage, drought-tolerant crops, safer buildings', 'Glacial lake early-warning system at Tsho Rolpa; flood warnings by text message']] } },
        { p: 'Nepal has pledged to reach **net-zero emissions by 2045** and has some of the cleanest electricity in South Asia. Global action matters most, but local choices add up and reduce air pollution at the same time.' },
        { ix: 'u6actions' }
      ] },
    { id: 'u6-l3', num: '6.3', title: 'Endangered organisms of Nepal', curriculum: ['C6.3'],
      keys: ['Endangered species face a high risk of extinction in the wild.', 'Protection and anti-poaching raised Nepal’s rhinos to 752 (2021) and tigers to 355 (2022); 397 snow leopards were estimated in 2025.', 'Threats: habitat loss, poaching, over-harvesting, pollution, climate change.'],
      blocks: [
        { think: 'In 2009 Nepal had about 121 wild tigers. By 2022 it had 355. What do you think made that possible? Choose, then read on.' },
        { p: 'An [[endangered species]] is one at high risk of disappearing from the wild. Nepal’s National Parks and Wildlife Conservation Act, 2029 lists protected animals, including 27 mammals, 9 birds and 3 reptiles, that may not be hunted, traded or harmed. Many medicinal plants are also protected or controlled.' },
        { ix: 'u6species' },
        { fig: 'tiger', h: 200, cap: 'The tiger is among the world’s critically endangered and endangered vertebrates. Nepal nearly tripled its wild tiger population between 2009 and 2022.' },
        { table: { caption: 'Some endangered organisms of Nepal', head: ['Organism', 'Where found', 'Main threats'], rows: [['One-horned rhinoceros', 'Chitwan, Bardiya, Shuklaphanta, Parsa national parks', 'Poaching for horn, floods, invasive plants'], ['Bengal tiger', 'Terai national parks', 'Poaching, loss of prey, human–wildlife conflict'], ['Snow leopard', 'High Himalaya', 'Retaliatory killing, prey decline, climate change'], ['Red panda', 'Temperate forests, 2,200–4,800 m', 'Forest loss, poaching'], ['Gharial', 'Narayani and Rapti rivers', 'Dams, sand mining, fishing nets'], ['Gangetic dolphin', 'Karnali and Saptakoshi rivers', 'Dams, pollution, fishing'], ['Pangolin', 'Forests of hills and Terai', 'Illegal trade in scales'], ['Panchaunle (orchid), jatamasi, kutki', 'High mountain meadows', 'Over-harvesting for medicine trade']] } },
        { h3: 'How Nepal conserves species' },
        { list: ['A network of national parks, conservation areas and buffer zones covering about a quarter of the country.', 'Anti-poaching patrols by the Nepal Army and park staff, and strict penalties under the law.', 'Community forests and buffer-zone groups that share park income with local people.', 'Population counts (rhino census, tiger survey) to check progress.', 'Rules on collecting and trading medicinal plants, and growing them on farms.'] },
        { ix: 'u6threats' }
      ] },
    { id: 'u6-l4', num: '6.4', title: 'Traditionally used herbs', curriculum: ['C6.4'],
      keys: ['Herbs such as tulsi, ghiukumari, gurjo, ghodtapre, asuro, neem and titepati have long traditional uses.', 'Traditional use is not proof that a herb works or is safe; serious illness needs a health worker.', 'Yarsagumba is a fungus on a caterpillar; over-harvesting threatens it.'],
      blocks: [
        { think: 'Your grandmother uses titepati leaves on a small cut. Does traditional use prove a herb works? Decide, then read on.' },
        { p: 'Nepal has more than 2,000 species of plants used in traditional medicine. Many [[medicinal herbs]] contain chemicals with real effects: aspirin was first made from a willow chemical, and artemisinin, a malaria medicine, comes from an *Artemisia* plant related to titepati. Traditional use is a good starting point for research, but only careful testing shows whether, and at what dose, a herb is effective and safe.' },
        { ix: 'u6herbs' },
        { list: ['Identify a herb correctly before use: some poisonous plants look similar.', 'Herbs can interact with medicines and may be unsafe in pregnancy or for young children.', 'For fever lasting more than two days, breathing difficulty or a deep wound, see a health worker.', 'Harvest sustainably: take only part of a plant, and buy cultivated herbs where possible.'] }
      ] }
  ],
  glossary: [
    { term: 'Climate change', def: 'A long-term change in the average temperature and weather patterns of a place or the Earth.' },
    { term: 'Global warming', def: 'The rise in the Earth’s average surface temperature, mainly caused by greenhouse gases from human activity.' },
    { term: 'Greenhouse gases', def: 'Gases such as CO₂, methane and nitrous oxide that trap heat in the atmosphere.' },
    { term: 'Mitigation', def: 'Actions that reduce greenhouse gas emissions or remove them from the air.' },
    { term: 'Adaptation', def: 'Actions that reduce the harm from climate change that is already happening.' },
    { term: 'GLOF', def: 'Glacial lake outburst flood: a sudden flood when the natural dam of a glacial lake bursts.' },
    { term: 'Endangered species', def: 'A species at high risk of extinction in the wild.' },
    { term: 'Poaching', def: 'Illegal hunting or capture of wild animals.' },
    { term: 'Buffer zone', def: 'An area around a national park where local people share in managing and benefiting from conservation.' },
    { term: 'Medicinal herbs', def: 'Plants (and some fungi) used in traditional or modern medicine.' }
  ],
  mistakes: [
    { l: 'u6-l1', codes: ['C6.1'], title: 'Weather and climate', text: 'One cold winter is weather. Climate is the average over 30 years or more, and that average is rising.' },
    { l: 'u6-l1', codes: ['C6.1'], title: 'Ozone hole causes global warming', text: 'The ozone hole lets in more ultraviolet light; it is a different problem. Global warming is caused by greenhouse gases trapping heat.' },
    { l: 'u6-l2', codes: ['C6.2'], title: 'Mitigation and adaptation are the same', text: 'Mitigation tackles the cause (emissions); adaptation copes with the effects.' },
    { l: 'u6-l4', codes: ['C6.4'], title: 'Natural means safe', text: 'Many plants are poisonous and herbs can interact with medicines. “Natural” is not the same as “safe”.' }
  ],
  worked: [
    { title: 'Reading the CO₂ record', q: 'CO₂ at Mauna Loa was 316 ppm in 1959 and 427 ppm in 2025. Find the average rise per year and the percentage increase.', steps: ['Rise = 427 − 316 = **111 ppm** in 66 years.', 'Average = 111 ÷ 66 ≈ **1.7 ppm per year** (recent years are faster, about 2.5 ppm a year).', 'Percentage increase = 111 ÷ 316 × 100 ≈ **35%**.'] },
    { title: 'Tiger recovery', q: 'Nepal’s wild tigers rose from 121 (2009) to 355 (2022). By what factor?', steps: ['Factor = 355 ÷ 121 ≈ **2.9**.', 'So the population nearly **tripled** in 13 years, meeting the TX2 goal of doubling tiger numbers by 2022.'] }
  ],
  practice: [
    { id: 'u6-q1', type: 'mcq', codes: ['C6.1'], ca: true, q: 'Which human activity adds most to climate change?', options: ['Using hydropower', 'Burning fossil fuels', 'Planting trees', 'Cycling'], answer: 1, fbOk: 'Correct. Burning coal, oil and gas releases CO₂.', fbNo: 'Not quite. Hydropower, trees and cycling reduce emissions; burning fossil fuels releases most CO₂.' },
    { id: 'u6-q2', type: 'short', m: 3, codes: ['C6.1'], ca: true, q: 'Write three effects of climate change in Nepal.', model: 'Melting glaciers and growing glacial lakes with GLOF risk; erratic monsoon with floods, landslides and drought; shrinking snow and water sources; dengue spreading to the hills; crop losses; species moving uphill.', points: ['Any three correct effects.'] },
    { id: 'u6-q3', type: 'tf', codes: ['C6.1'], q: 'The past eleven years, 2015–2025, were the eleven warmest years on record.', answer: true, fbOk: 'Correct, according to the World Meteorological Organization.', fbNo: 'Not quite. WMO confirmed that 2015–2025 were the eleven warmest years in all eight datasets.' },
    { id: 'u6-q4', type: 'short', m: 2, codes: ['C6.1'], q: 'What is a GLOF and why is it a danger in Nepal?', model: 'A glacial lake outburst flood: the moraine dam of a glacial lake bursts and releases a sudden flood. Warming melts glaciers and enlarges such lakes, threatening villages and hydropower downstream.', points: ['Definition (1).', 'Link to warming and danger downstream (1).'] },
    { id: 'u6-q5', type: 'mcq', codes: ['C6.2'], ca: true, q: 'Which is an adaptation measure rather than mitigation?', options: ['Replacing diesel buses with electric buses', 'Installing an early-warning system at a glacial lake', 'Protecting community forests', 'Cooking on induction stoves'], answer: 1, fbOk: 'Correct. It reduces harm without cutting emissions.', fbNo: 'Not quite. The other three cut emissions (mitigation). An early-warning system helps people cope with effects (adaptation).' },
    { id: 'u6-q6', type: 'short', m: 3, codes: ['C6.2'], ca: true, q: 'Suggest three measures to reduce climate change.', model: 'Use renewable energy such as hydropower and solar; plant and protect forests; use public or electric transport; cook with electricity or biogas; reduce waste; use fertiliser carefully.', points: ['Any three correct measures.'] },
    { id: 'u6-q7', type: 'tf', codes: ['C6.2'], q: 'Nepal has set a target of net-zero greenhouse gas emissions by 2045.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. Nepal’s long-term strategy aims for net-zero by 2045.' },
    { id: 'u6-q8', type: 'mcq', codes: ['C6.3'], ca: true, q: 'According to the 2021 count, about how many one-horned rhinoceroses live in Nepal?', options: ['152', '452', '752', '1,752'], answer: 2, fbOk: 'Correct. The 2021 National Rhino Count found 752.', fbNo: 'Not quite. The 2021 count found 752 rhinos, up from 645 in 2015.' },
    { id: 'u6-q9', type: 'short', m: 3, codes: ['C6.3'], ca: true, q: 'Name two endangered animals of Nepal and write two ways to conserve them.', model: 'Examples: one-horned rhinoceros, tiger, snow leopard, red panda, gharial, Gangetic dolphin, pangolin. Ways: protected areas, anti-poaching patrols, strict laws, community and buffer-zone programmes, awareness, habitat restoration.', points: ['Two animals (1).', 'Two conservation ways (2).'] },
    { id: 'u6-q10', type: 'mcq', codes: ['C6.3'], q: 'Which is the main threat to pangolins?', options: ['Glacier melt', 'Illegal trade in their scales', 'Dams', 'Floods'], answer: 1, fbOk: 'Correct. Pangolins are among the most trafficked mammals.', fbNo: 'Not quite. Pangolins are hunted for their scales and meat for illegal trade.' },
    { id: 'u6-q11', type: 'mcq', codes: ['C6.4'], ca: true, q: 'Yarsagumba is…', options: ['a flowering plant of the Terai', 'a fungus growing on a caterpillar', 'a kind of moss', 'a species of bee'], answer: 1, fbOk: 'Correct. The fungus *Ophiocordyceps sinensis* grows on ghost moth caterpillars.', fbNo: 'Not quite. It is a fungus that infects a moth caterpillar underground in high meadows.' },
    { id: 'u6-q12', type: 'short', m: 2, codes: ['C6.4'], ca: true, q: 'Write the traditional uses of tulsi and ghiukumari.', model: 'Tulsi: leaves used for coughs, colds and fever, and as a religious plant. Ghiukumari (aloe vera): gel used on burns, cuts and dry skin.', points: ['Tulsi use (1).', 'Ghiukumari use (1).'] },
    { id: 'u6-q13', type: 'tf', codes: ['C6.4'], q: 'Because herbs are natural, they are always safe in any amount.', answer: false, fbOk: 'Correct. Herbs can be harmful in large doses, in pregnancy or with medicines.', fbNo: 'Not quite. Natural does not mean safe: dose, pregnancy and interactions matter.' }
  ],
  tasks: [],
  revision: { codes: ['C6.1', 'C6.2', 'C6.3', 'C6.4'], groups: [
    { h: 'Climate change', points: ['Greenhouse gases from fossil fuels, deforestation, farming.', 'CO₂ 316 ppm (1959) → 427 ppm (2025); 2025 ≈ 1.44 °C above 1850–1900.', 'Nepal: glacier melt, GLOFs, erratic monsoon, landslides, dengue uphill.'] },
    { h: 'Responses', points: ['Mitigation: clean energy, forests, transport, waste.', 'Adaptation: early warning, water storage, resilient crops. Net-zero 2045.'] },
    { h: 'Endangered species', points: ['Rhino 752 (2021), tiger 355 (2022), snow leopard 397 (2025).', 'Threats: habitat loss, poaching, trade, dams. Protection: parks, patrols, laws, communities.'] },
    { h: 'Herbs', points: ['Tulsi, ghiukumari, bojho, gurjo, ghodtapre, titepati, asuro, neem, yarsagumba.', 'Traditional ≠ proven; identify, dose, see a health worker for serious illness.'] }] }
};

IX.u6co2 = {
  title: 'Carbon dioxide in the air since 1959', code: ['C6.1'], activity: ['C6-A1'], assess: ['C6-S1'],
  goal: 'Read the measured CO₂ level for each year and the rate of rise.',
  notice: 'The line is not just rising: it is getting steeper, because emissions are still growing.',
  alt: '<p>Annual mean CO₂ at Mauna Loa (ppm): 1959 316.0; 1970 325.7; 1980 338.9; 1990 354.5; 2000 369.7; 2010 390.1; 2020 414.2; 2025 427.4. Rise per decade grew from about 10 ppm in the 1960s to about 24 ppm in the 2010s.</p>',
  init(body) { const D = [[1959, 316.0], [1970, 325.7], [1980, 338.9], [1990, 354.5], [2000, 369.7], [2010, 390.1], [2020, 414.2], [2025, 427.4]]; body.innerHTML = H.lineChart({ series: [{ name: 'CO₂ (ppm)', pts: D }], x: { label: 'Year', min: 1955, max: 2030, step: 10, fmt: v => v }, y: { label: 'CO₂ (parts per million)', min: 300, max: 440, step: 20 }, src: 'NOAA Global Monitoring Laboratory, Mauna Loa annual means (2025: 427.35 ppm)', label: 'CO₂ rising from 316 ppm in 1959 to 427 ppm in 2025' }) + `<div class="tbl" tabindex="0"><table><caption class="vh">Rise per decade</caption><thead><tr><th scope="col">Period</th><th scope="col">Rise (ppm)</th><th scope="col">Per year</th></tr></thead><tbody>${D.slice(1).map((d, i) => `<tr><td>${D[i][0]}–${d[0]}</td><td>${(d[1] - D[i][1]).toFixed(1)}</td><td>${((d[1] - D[i][1]) / (d[0] - D[i][0])).toFixed(2)}</td></tr>`).join('')}</tbody></table></div>`; }
};
IX.u6effects = {
  title: 'Effects of climate change in Nepal', code: ['C6.1'], activity: ['C6-A1'], assess: ['C6-S1'],
  goal: 'Open each area to see how a warming climate affects Nepal.',
  notice: 'Mountains warm faster than the global average, so the Himalaya and the people downstream feel the effects early.',
  alt: '<p>Ice and water: glaciers in the Hindu Kush Himalaya lost mass 65% faster in 2011–2020 than in 2000–2009 (ICIMOD 2023); glacial lakes such as Tsho Rolpa and Imja have grown. Weather: more intense rain, floods and landslides, longer winter droughts and forest fires. Farming: unpredictable monsoon affects rice planting; apple growing moving uphill. Health: dengue, once found only in the lowlands, has spread to hill districts including Kathmandu. Nature: species and tree lines moving upward.</p>',
  init(body) { H.tabs(body, [['Ice and water', ['Glaciers in the Hindu Kush Himalaya lost mass 65% faster in 2011–2020 than in the decade before (ICIMOD, 2023).', 'Glacial lakes such as Tsho Rolpa and Imja Tsho have grown, raising the risk of glacial lake outburst floods ([[GLOF|GLOFs]]).', 'Springs in the middle hills are drying up, so villages must fetch water from further away.']], ['Weather and disasters', ['Heavier bursts of monsoon rain cause floods and landslides.', 'Longer dry winters bring more forest fires and smoke.', 'Heat waves in the Terai are becoming more frequent.']], ['Farming and food', ['A late or patchy monsoon delays rice planting and lowers yields.', 'Apple orchards are moving to higher altitudes as lower areas warm.', 'New pests and diseases reach crops at higher altitudes.']], ['Health', ['Dengue, once found only in the lowlands, has spread to hill districts including Kathmandu, with large outbreaks in 2019, 2022 and 2023.', 'Heat stress affects outdoor workers.']], ['Plants and animals', ['Tree lines and many species are moving uphill.', 'Snow leopard and red panda habitats are shrinking.']]].map(t => ({ label: t[0], html: `<ul class="l">${t[1].map(x => `<li>${H.fmt(x)}</li>`).join('')}</ul>` }))); }
};
IX.u6actions = {
  title: 'Mitigation or adaptation?', code: ['C6.2'], activity: ['C6-A2'], assess: ['C6-S1'],
  goal: 'Sort each action.',
  notice: 'If the action reduces greenhouse gases, it is mitigation. If it protects people from effects, it is adaptation.',
  alt: '<p>Mitigation: electric buses, community forests, solar panels, induction cooking, composting food waste. Adaptation: glacial lake early warning, drought-tolerant rice, rainwater ponds, building on safer ground away from rivers.</p>',
  init(body) { H.sorter(body, { bins: [{ id: 'm', label: 'Mitigation' }, { id: 'a', label: 'Adaptation' }], items: [['Electric buses', 'm'], ['Protecting community forests', 'm'], ['Rooftop solar panels', 'm'], ['Cooking with induction instead of LPG', 'm'], ['Composting food waste', 'm'], ['Early warning at a glacial lake', 'a'], ['Drought-tolerant rice varieties', 'a'], ['Rainwater collection ponds', 'a'], ['Building homes away from flood-prone river banks', 'a']].map((x, i) => ({ id: 'a' + i, text: x[0], bin: x[1] })) }); }
};
IX.u6species = {
  title: 'Counting Nepal’s big animals', code: ['C6.3'], activity: ['C6-A3'], assess: ['C6-S2', 'C6-S3'],
  goal: 'Read how rhino and tiger numbers changed with protection.',
  notice: 'Both populations rose steeply once anti-poaching and habitat protection were strengthened; numbers are surveyed every few years to check.',
  alt: '<p>One-horned rhinoceros (national counts): 2011 534, 2015 645, 2021 752. Wild tigers (national surveys): 2009 121, 2013 198, 2018 235, 2022 355. Snow leopard: 397 estimated in 2025 (first national estimate).</p>',
  init(body) { body.innerHTML = H.lineChart({ series: [{ name: 'Rhinoceros', pts: [[2011, 534], [2015, 645], [2021, 752]] }, { name: 'Tiger', pts: [[2009, 121], [2013, 198], [2018, 235], [2022, 355]] }], x: { label: 'Year of count', min: 2008, max: 2024, step: 4, fmt: v => v }, y: { label: 'Number in Nepal', min: 0, max: 800, step: 200 }, src: 'Department of National Parks and Wildlife Conservation: National Rhino Count 2021; Status of Tigers and Prey in Nepal 2022', label: 'Rhino and tiger numbers rising in Nepal' }) + '<p>Snow leopard: <strong>397</strong> individuals, Nepal’s first national estimate (2025), about a tenth of the world’s snow leopards on about 2% of their range.</p>'; }
};
IX.u6threats = {
  title: 'Match the threat to a solution', code: ['C6.3'], activity: ['C6-A3'], assess: ['C6-S3'],
  goal: 'Choose the most direct conservation measure for each threat.',
  notice: 'Good conservation targets the specific cause: poaching needs patrols and courts; habitat loss needs protected land and corridors.',
  alt: '<p>Rhino horn poaching: anti-poaching patrols and strict penalties. Over-harvesting of panchaunle: harvest rules and farming the plant. Gharial eggs lost to floods and sand mining: hatching eggs in a breeding centre and releasing young. Snow leopards killed after attacking livestock: predator-proof corrals and livestock insurance. Forest loss for red pandas: community forest protection and corridors.</p>',
  init(body) { const O = ['Anti-poaching patrols and strict penalties', 'Harvest rules and growing it on farms', 'Hatching eggs in a breeding centre and releasing young', 'Predator-proof corrals and livestock insurance', 'Community forest protection and corridors']; H.fillTable(body, { head: ['Threat', 'Best measure'], rows: [['Rhinos killed for their horns', { a: O[0], o: O }], ['Panchaunle dug up for trade', { a: O[1], o: O }], ['Gharial nests lost to floods and sand mining', { a: O[2], o: O }], ['Snow leopards killed after attacking livestock', { a: O[3], o: O }], ['Red panda forests cleared', { a: O[4], o: O }]] }); }
};
IX.u6herbs = {
  title: 'Herb identification cards', code: ['C6.4'], activity: ['C6-A4'], assess: ['C6-S4'],
  goal: 'Choose a herb to see how to recognise it, its traditional use and the caution that goes with it.',
  notice: 'Each card gives a feature you can check, so you can tell the herb apart from look-alikes.',
  alt: '<p>Tulsi (Ocimum tenuiflorum): fragrant toothed leaves, purple-green stems; coughs and colds. Ghiukumari (Aloe vera): thick spiny-edged fleshy leaves with clear gel; burns and dry skin. Bojho (Acorus calamus): sword-like leaves in wet places, aromatic rhizome; cough and voice. Gurjo (Tinospora cordifolia): climber with heart-shaped leaves; fever. Ghodtapre (Centella asiatica): creeping, kidney-shaped leaves; wounds, memory. Titepati (Artemisia): grey-white underside, strong smell; cuts and insect repellent. Asuro (Justicia adhatoda): shrub with large lance leaves, white flowers; cough. Neem (Azadirachta indica): tree with toothed leaflets, bitter; skin, insect repellent. Yarsagumba (Ophiocordyceps sinensis): fungus on caterpillar in high meadows; tonic, high price, over-harvested.</p>',
  init(body) {
    const D = [['Tulsi', 'Ocimum tenuiflorum', 'Small bush with fragrant, toothed oval leaves and purple-green stems; spikes of small flowers.', 'Leaves boiled in tea for coughs, colds and mild fever; planted at home and in temples.', 'Not a treatment for serious fever or breathing problems.'], ['Ghiukumari', 'Aloe vera', 'Thick, fleshy, spiny-edged leaves in a rosette; clear gel inside.', 'Gel soothes minor burns, sunburn and dry skin.', 'The yellow sap just under the skin is a strong laxative; do not swallow it.'], ['Bojho', 'Acorus calamus', 'Grows in marshy places; sword-like leaves; strong-smelling underground stem (rhizome).', 'Rhizome chewed for cough, sore throat and voice.', 'Some varieties contain a substance harmful to the liver; use only small amounts.'], ['Gurjo', 'Tinospora cordifolia', 'Climbing vine with heart-shaped leaves; stems with papery bark.', 'Stem used in traditional remedies for fever and as a tonic.', 'Can lower blood sugar; people on diabetes medicine should be careful.'], ['Ghodtapre', 'Centella asiatica', 'Creeping plant of damp ground; kidney-shaped leaves on long stalks.', 'Leaves used for wounds, skin problems and believed to improve memory.', 'Collect only from clean places; it absorbs pollutants from dirty water.'], ['Titepati', 'Artemisia indica', 'Bushy plant with deeply cut leaves, grey-white underneath, strong bitter smell.', 'Leaves pressed on small cuts; burnt or hung to repel insects; used in festivals.', 'Bitter and strong; not to be drunk in large amounts.'], ['Asuro', 'Justicia adhatoda', 'Shrub with large lance-shaped leaves and white two-lipped flowers.', 'Leaf juice for cough, cold and asthma-like symptoms; source of the drug vasicine.', 'Avoid in pregnancy.'], ['Neem', 'Azadirachta indica', 'Tree with feathery leaves of toothed leaflets; very bitter taste.', 'Twigs as toothbrushes; leaves for skin problems; seed oil as insect repellent.', 'Neem oil is poisonous if swallowed, especially for children.'], ['Yarsagumba', 'Ophiocordyceps sinensis', 'A fungus: a dark stalk growing from the head of a dead caterpillar in alpine meadows above about 3,000 m.', 'Sold as a tonic; one of Nepal’s most valuable natural products.', 'Heavy collection is reducing its numbers; collection is regulated.']];
    body.innerHTML = `<div class="field"><label for="u6h">Herb</label><select id="u6h">${D.map((d, i) => `<option value="${i}">${d[0]}</option>`).join('')}</select></div><div class="out" aria-live="polite"></div>`;
    const show = i => { const d = D[i]; H.$('.out', body).innerHTML = `<div class="panel"><h4>${d[0]} <span class="mut">(<em>${d[1]}</em>)</span></h4><dl class="kv"><dt>Recognise it</dt><dd>${d[2]}</dd><dt>Traditional use</dt><dd>${d[3]}</dd><dt>Caution</dt><dd>${d[4]}</dd></dl></div>`; };
    body.addEventListener('change', e => { if (e.target.id === 'u6h') show(+e.target.value); }); show(0);
  }
};
/* ==================== UNIT 6 END ==================== */
