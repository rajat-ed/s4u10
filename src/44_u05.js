/* ==================== UNIT 5 START: Body Structure and Life Processes (C5.1–C5.3, 12 hours) ==================== */
UNITS[4] = {
  n: 5, title: 'Body Structure and Life Processes',
  lessons: [
    { id: 'u5-l1', num: '5.1', title: 'Blood: plasma and blood cells', curriculum: ['C5.1'],
      keys: ['Blood = plasma (about 55%) + cells (about 45%). An adult has about 5 litres.', 'Red cells carry oxygen; white cells fight infection; platelets help clotting.'],
      blocks: [
        { think: 'Why does a cut on your finger stop bleeding after a few minutes? Choose an idea, then read on.' },
        { p: '[[Blood]] is a liquid tissue that carries oxygen, food, wastes, hormones and heat around the body. When blood is spun in a centrifuge it separates into straw-coloured **plasma** on top and the **blood cells** below.' },
        { figs: ['blood_comp', 'blood_cells'], h: 220, cap: 'Spun blood: plasma above, a thin layer of white cells and platelets, red cells below. Right: a real red cell, platelet and white cell under an electron microscope.' },
        { table: { caption: 'Parts of blood', head: ['Part', 'Description', 'Number (per mm³)', 'Function'], rows: [
          ['[[Plasma]]', 'Pale yellow liquid: about 90% water with proteins, glucose, salts, urea, hormones', '–', 'Carries dissolved food, CO₂, wastes and hormones; spreads heat'],
          ['[[Red blood cells]] (erythrocytes)', 'Biconcave discs, no nucleus, full of haemoglobin; live about 120 days; made in bone marrow', 'About 4.5–5.5 million', 'Carry oxygen from lungs to tissues'],
          ['[[White blood cells]] (leucocytes)', 'Larger, with a nucleus, no colour; several kinds', 'About 4,000–11,000', 'Destroy germs and make antibodies'],
          ['[[Platelets]] (thrombocytes)', 'Tiny cell fragments, no nucleus; live about 7–10 days', 'About 150,000–400,000', 'Help blood clot at a wound']] } },
        { p: 'At a cut, platelets stick to the damaged vessel and release chemicals that turn the plasma protein fibrinogen into threads of **fibrin**. The threads trap blood cells and form a clot.' }
      ] },
    { id: 'u5-l2', num: '5.2', title: 'Blood vessels', curriculum: ['C5.1'],
      keys: ['**Arteries** carry blood away from the heart: thick, elastic walls, high pressure.', '**Veins** bring blood back: thinner walls, valves, low pressure.', '**Capillaries**: walls one cell thick, where exchange happens.'],
      blocks: [
        { think: 'When blood is taken for a test, the needle goes into a vein, not an artery. Why might that be? Choose, then read on.' },
        { p: 'Blood travels in a closed network of [[blood vessels]] about 100,000 km long in an adult.' },
        { ix: 'u5vessels' },
        { table: { caption: 'Arteries, veins and capillaries', head: ['Basis', 'Artery', 'Vein', 'Capillary'], rows: [['Direction', 'Away from the heart', 'Towards the heart', 'Joins arteries to veins'], ['Wall', 'Thick, muscular and elastic', 'Thinner, less muscle', 'One cell thick'], ['Lumen', 'Narrow', 'Wide', 'Very narrow: red cells pass in single file'], ['Valves', 'None (except at the heart)', 'Present, stop backflow', 'None'], ['Blood', 'Oxygenated (except pulmonary artery)', 'Deoxygenated (except pulmonary veins)', 'Exchanges O₂, food and CO₂ with cells'], ['Pressure', 'High, in pulses', 'Low, steady', 'Falls along its length']] } },
        { fig: 'bp_graph', h: 260, cap: 'Blood pressure falls as blood moves from the aorta through arteries and capillaries into the veins. The pulse (the up-and-down swing) is seen only in arteries.' }
      ] },
    { id: 'u5-l3', num: '5.3', title: 'The human heart', curriculum: ['C5.1'],
      keys: ['Four chambers: two atria (receive) and two ventricles (pump).', 'Valves (tricuspid, bicuspid, semilunar) keep blood moving one way.', 'The left ventricle has the thickest wall because it pumps blood to the whole body.'],
      blocks: [
        { think: 'Your heart is a muscle, but you never get tired of it beating. About how many times does it beat in a day? Estimate, then read on.' },
        { p: 'The [[heart]] is a hollow muscular pump about the size of a fist, lying between the lungs and tilted to the left. It is wrapped in a double membrane, the **pericardium**. Beating about 72 times a minute at rest, it beats over 100,000 times a day and pumps about 5 litres of blood a minute.' },
        { fig: 'heart_int', h: 380, cap: 'Inside the heart: right and left atria above, right and left ventricles below, separated by a wall (septum). Valves guard each exit.' },
        { table: { caption: 'Parts of the heart', head: ['Part', 'Job'], rows: [['Right atrium', 'Receives deoxygenated blood from the body through the venae cavae'], ['Right ventricle', 'Pumps it to the lungs through the pulmonary artery'], ['Left atrium', 'Receives oxygenated blood from the lungs through the pulmonary veins'], ['Left ventricle', 'Pumps it to the whole body through the aorta; thickest wall'], ['Tricuspid valve', 'Between right atrium and right ventricle'], ['Bicuspid (mitral) valve', 'Between left atrium and left ventricle'], ['Semilunar valves', 'At the start of the pulmonary artery and the aorta'], ['Septum', 'Wall that keeps oxygenated and deoxygenated blood apart']] } },
        { ix: 'u5heart3D' }
      ] },
    { id: 'u5-l4', num: '5.4', title: 'Double circulation', curriculum: ['C5.1'],
      keys: ['Blood passes through the heart **twice** in one round: pulmonary circulation (heart ↔ lungs) and systemic circulation (heart ↔ body).', 'Right side: deoxygenated blood. Left side: oxygenated blood.'],
      blocks: [
        { think: 'A red cell leaves the left ventricle. Before it gets back to the left ventricle, how many times will it pass through the heart? Decide, then read on.' },
        { p: 'Humans have [[double circulation]]. In the **pulmonary circulation**, the right ventricle sends blood to the lungs to collect oxygen and give up carbon dioxide; it returns to the left atrium. In the **systemic circulation**, the left ventricle sends oxygen-rich blood to every organ; it returns to the right atrium. Keeping the two separate means body tissues always receive fully oxygenated blood at high pressure.' },
        { fig: 'dual_circ', h: 400, cap: 'Pulmonary circuit (heart and lungs) and systemic circuit (heart and body). Blue: deoxygenated blood; red: oxygenated blood.' },
        { ix: 'u5flow' }
      ] },
    { id: 'u5-l5', num: '5.5', title: 'Blood groups', curriculum: ['C5.1'],
      keys: ['ABO groups depend on antigens A and B on red cells and antibodies in plasma.', 'O negative can be given to anyone in an emergency; AB positive can receive from any group.', 'Rh factor: Rh-positive if the D antigen is present.'],
      blocks: [
        { think: 'Your friend’s blood group is B. Could your blood save them in an accident? What would you need to know? Decide, then read on.' },
        { p: 'In 1901 Karl Landsteiner found that mixing blood from two people sometimes made the red cells clump together. Red cells carry marker molecules called [[antigens]]; plasma carries [[antibodies]] that attack foreign antigens. The ABO system has four groups.' },
        { table: { caption: 'ABO blood groups', head: ['Group', 'Antigen on red cells', 'Antibody in plasma', 'Can receive red cells from'], rows: [['A', 'A', 'anti-B', 'A, O'], ['B', 'B', 'anti-A', 'B, O'], ['AB', 'A and B', 'none', 'A, B, AB, O (universal recipient)'], ['O', 'none', 'anti-A and anti-B', 'O only (universal donor)']] } },
        { fig: 'abo', h: 300, cap: 'The ABO blood groups: antigens on the red cells and antibodies in the plasma.' },
        { p: 'Blood is also **Rh-positive** (about 85% or more of people) or **Rh-negative**, depending on the D antigen. Blood group is found by mixing drops of blood with anti-A, anti-B and anti-D serum and watching for clumping (agglutination).' },
        { ix: 'u5bloodtest' },
        { ix: 'u5donor' }
      ] },
    { id: 'u5-l6', num: '5.6', title: 'Heartbeat and pulse', curriculum: ['C5.1'],
      keys: ['Each beat sends a pressure wave along the arteries: the **pulse**.', 'Normal resting pulse for teenagers and adults: about 60–100 beats per minute.', 'Exercise, fever and fear raise it; rest and fitness lower it.'],
      blocks: [
        { think: 'Is your pulse rate the same as your heart rate? Choose, then read on.' },
        { p: 'Each time the ventricles contract (systole) they push blood into the arteries, which stretch and then recoil. This wave can be felt where an artery lies near the surface: the [[pulse]]. Because one beat makes one wave, the **pulse rate equals the heart rate**. A doctor listens to the heartbeat with a stethoscope: the “lub” is the closing of the tricuspid and bicuspid valves, the “dub” the closing of the semilunar valves.' },
        { fig: 'pulse_sites', h: 330, cap: 'Pulse points. The radial artery at the wrist and the carotid artery in the neck are the easiest to find.' },
        { h3: 'How to measure a pulse' },
        { olist: ['Sit still for five minutes.', 'Place two fingers (not the thumb, which has its own pulse) on the wrist below the thumb.', 'Count the beats for 30 seconds with a watch and multiply by 2. Counting a full 60 seconds is more accurate.', 'Note whether the beats are regular.'] },
        { ix: 'u5pulse' }
      ] },
    { id: 'u5-l7', num: '5.7', title: 'Blood pressure, blood sugar and uric acid', curriculum: ['C5.2'],
      keys: ['High blood pressure: 140/90 mmHg or more. In Nepal, 1 adult in 4 has raised blood pressure (STEPS 2019).', 'Diabetes: fasting blood glucose 126 mg/dL (7.0 mmol/L) or more.', 'High uric acid can form crystals in joints (gout).'],
      blocks: [
        { think: 'A person can have very high blood pressure for years and feel completely well. If there are no symptoms, how would anyone find out? Decide, then read on.' },
        { note: { title: 'For learning, not diagnosis', text: 'These ranges help you understand test results. Only a health worker can diagnose a condition from them.', care: false } },
        { p: '[[Blood pressure]] is the push of blood on artery walls, measured in millimetres of mercury (mmHg) with a sphygmomanometer. It has two numbers: **systolic** (when the ventricles contract) over **diastolic** (when they relax). A healthy adult value is about 120/80 mmHg.' },
        { ix: 'u5check' },
        { table: { caption: 'Abnormal levels, signs and control', head: ['Condition', 'Signs', 'Prevention and control'], rows: [
          ['High blood pressure (hypertension)', 'Often none (“silent killer”); sometimes headache, dizziness, nosebleed. Damages heart, brain (stroke), kidneys and eyes', 'Less salt (WHO: under 5 g a day), no tobacco or alcohol, exercise, healthy weight, manage stress, regular checks, medicine if prescribed'],
          ['Low blood pressure (below about 90/60)', 'Dizziness, fainting, blurred vision, tiredness', 'Enough fluids, stand up slowly, treat the cause'],
          ['High blood sugar (diabetes)', 'Thirst, passing much urine, hunger, weight loss, slow-healing wounds, blurred vision', 'Less sugar and refined food, more fibre, exercise, healthy weight; insulin or tablets if prescribed'],
          ['Low blood sugar (below 70 mg/dL)', 'Shaking, sweating, confusion, fainting', 'Eat or drink something sugary quickly; regular meals'],
          ['High uric acid (gout)', 'Sudden painful, red, swollen joint, often the big toe; kidney stones', 'Less red meat, organ meat and alcohol, fewer sugary drinks, plenty of water, healthy weight']] } },
        { ix: 'u5steps' }
      ] },
    { id: 'u5-l8', num: '5.8', title: 'Heart attack and its treatment', curriculum: ['C5.3'],
      keys: ['A heart attack happens when a coronary artery is blocked and part of the heart muscle is starved of oxygen.', 'Angiography shows the blockage on X-ray; angioplasty opens it; bypass surgery routes blood around it.', 'Chest pain spreading to the arm or jaw: call 102 at once.'],
      blocks: [
        { think: 'The heart is full of blood all the time. Why would the heart muscle ever run short of oxygen? Choose, then read on.' },
        { p: 'The heart muscle does not take oxygen from the blood inside its chambers. It has its own supply: the **coronary arteries** on its surface. Over years, fat and cholesterol can build up inside these arteries as **plaque** ([[atherosclerosis]]), narrowing them. If a clot forms on the plaque and blocks the artery, the muscle beyond it begins to die. This is a [[heart attack]] (myocardial infarction).' },
        { figs: ['coronary', 'athero'], h: 230, cap: 'Coronary arteries on the heart’s surface, and an artery narrowed by fatty plaque.' },
        { ix: 'u5artery' },
        { h3: 'Causes and risk factors' },
        { list: ['Smoking and tobacco chewing', 'High blood pressure, diabetes and high blood cholesterol', 'Food high in salt, fat and sugar; little fruit and vegetables', 'Lack of exercise, overweight, harmful use of alcohol', 'Long-term stress, older age and family history'] },
        { h3: 'Warning signs: act fast' },
        { list: ['Pain, pressure or tightness in the middle of the chest, lasting more than a few minutes', 'Pain spreading to the left arm, jaw, neck or back', 'Breathlessness, cold sweat, nausea, light-headedness'] },
        { help: ['102'] },
        { h3: 'Diagnosis and treatment' },
        { ix: 'u5treat' },
        { fig: 'angiogram', h: 300, cap: 'A coronary angiogram: dye injected through a thin tube shows the arteries on X-ray. The arrows point to two blocked arteries.' },
        { p: 'In Nepal these procedures are done at centres such as the Shahid Gangalal National Heart Centre in Kathmandu. Prevention is far cheaper and safer: most heart attacks are linked to risk factors that can be changed.' }
      ] }
  ],
  glossary: [
    { term: 'Blood', def: 'A liquid connective tissue made of plasma and blood cells that transports materials around the body.' },
    { term: 'Plasma', def: 'The liquid part of blood, about 90% water, carrying dissolved substances.' },
    { term: 'Red blood cells', def: 'Biconcave cells without a nucleus that carry oxygen using haemoglobin.', also: ['red blood cell', 'erythrocytes'] },
    { term: 'White blood cells', def: 'Cells with a nucleus that destroy germs and make antibodies.', also: ['white blood cell', 'leucocytes'] },
    { term: 'Platelets', def: 'Tiny cell fragments that help blood to clot.' },
    { term: 'Haemoglobin', def: 'The iron-containing red protein in red cells that carries oxygen.' },
    { term: 'Blood vessels', def: 'The tubes that carry blood: arteries, veins and capillaries.' },
    { term: 'Artery', def: 'A thick-walled vessel carrying blood away from the heart.' },
    { term: 'Vein', def: 'A thinner-walled vessel with valves carrying blood towards the heart.' },
    { term: 'Capillary', def: 'A vessel one cell thick where substances are exchanged with body cells.' },
    { term: 'Heart', def: 'The four-chambered muscular organ that pumps blood.' },
    { term: 'Double circulation', def: 'Circulation in which blood passes through the heart twice in each complete round: pulmonary and systemic.' },
    { term: 'Antigens', def: 'Marker molecules on cells; A and B antigens decide ABO blood group.' },
    { term: 'Antibodies', def: 'Proteins in plasma that attack foreign antigens.' },
    { term: 'Pulse', def: 'The wave of pressure felt in an artery with each heartbeat.' },
    { term: 'Blood pressure', def: 'The pressure of blood on artery walls, written as systolic over diastolic in mmHg.' },
    { term: 'Diabetes', def: 'A long-term condition in which blood glucose stays too high because of too little insulin or poor response to it.' },
    { term: 'Uric acid', def: 'A waste product from breaking down purines; high levels can cause gout.' },
    { term: 'Atherosclerosis', def: 'Narrowing of arteries by fatty plaque in their walls.' },
    { term: 'Heart attack', def: 'Death of part of the heart muscle when a coronary artery is blocked (myocardial infarction).' },
    { term: 'Angiography', def: 'An X-ray test in which dye shows the inside of blood vessels.' },
    { term: 'Bypass surgery', def: 'An operation that uses a piece of vein or artery to carry blood around a blocked coronary artery.' }
  ],
  mistakes: [
    { l: 'u5-l2', codes: ['C5.1'], title: 'All arteries carry oxygenated blood', text: 'The pulmonary artery carries deoxygenated blood to the lungs. Arteries are defined by direction (away from the heart), not oxygen.' },
    { l: 'u5-l3', codes: ['C5.1'], title: 'Left and right on a diagram', text: 'Heart diagrams are drawn as if facing the person, so the left side of the heart appears on the right of the page.' },
    { l: 'u5-l5', codes: ['C5.1'], title: 'O can receive from anyone', text: 'It is the reverse: O red cells can be given to anyone, but group O people can receive only O, because their plasma has both anti-A and anti-B.' },
    { l: 'u5-l7', codes: ['C5.2'], title: 'No symptoms means normal blood pressure', text: 'High blood pressure usually has no symptoms. Only measuring it shows it.' },
    { l: 'u5-l8', codes: ['C5.3'], title: 'Heart attack and cardiac arrest are the same', text: 'In a heart attack, blood supply to part of the muscle is blocked; the person is usually awake. In cardiac arrest the heart stops pumping and the person collapses. A heart attack can lead to arrest.' }
  ],
  formulas: [
    { l: 'u5-l6', name: 'Pulse rate', f: 'beats counted in 30 s × 2 = beats per minute' },
    { l: 'u5-l3', name: 'Cardiac output', f: 'volume per beat × beats per minute ≈ 70 mL × 72 ≈ 5 L per minute' }
  ],
  worked: [
    { title: 'Pulse rate', q: 'Sita counts 38 beats at her wrist in 30 seconds while resting. Find her pulse rate and say whether it is normal.', steps: ['Beats per minute = 38 × 2 = **76 beats per minute**.', 'Normal resting rate for teenagers and adults: about 60–100 per minute.', 'Her pulse is in the normal range.'] },
    { title: 'Who can donate?', q: 'A patient with blood group A needs red cells. From Ram (B), Hari (O) and Gita (AB), who can donate?', steps: ['Group A plasma contains **anti-B** antibodies.', 'Ram’s B cells and Gita’s AB cells carry the B antigen and would clump.', 'Hari’s O cells carry no A or B antigen.', 'Only **Hari** can donate (with matching Rh).'] },
    { title: 'Reading a blood pressure', q: 'A man’s reading is 150/95 mmHg on three different days. Interpret it.', steps: ['Systolic 150 is above 140; diastolic 95 is above 90.', 'A repeated reading of 140/90 or above indicates **hypertension**.', 'He should see a health worker, cut salt, stop smoking and drinking, exercise, and take medicine if prescribed.'] }
  ],
  practice: [
    { id: 'u5-q1', type: 'mcq', codes: ['C5.1'], ca: true, q: 'Which part of blood helps it to clot?', options: ['Red blood cells', 'White blood cells', 'Platelets', 'Plasma water'], answer: 2, fbOk: 'Correct. Platelets start the clotting process.', fbNo: 'Not quite. Red cells carry oxygen and white cells fight germs; platelets help blood clot.' },
    { id: 'u5-q2', type: 'mcq', codes: ['C5.1'], q: 'Which blood vessel carries deoxygenated blood?', options: ['Aorta', 'Pulmonary vein', 'Pulmonary artery', 'Coronary artery'], answer: 2, fbOk: 'Correct. It carries blood from the right ventricle to the lungs.', fbNo: 'Not quite. The pulmonary artery carries deoxygenated blood to the lungs; the pulmonary vein brings oxygenated blood back.' },
    { id: 'u5-q3', type: 'short', m: 3, codes: ['C5.1'], ca: true, q: 'Write three differences between arteries and veins.', model: 'Arteries carry blood away from the heart, veins towards it; arteries have thick elastic walls, veins thinner; arteries have no valves, veins have valves; arteries carry blood at high pressure, veins at low.', points: ['Any three correct differences.'] },
    { id: 'u5-q4', type: 'short', m: 4, codes: ['C5.1'], ca: true, q: 'Describe the double circulation of blood in the human body.', model: 'Deoxygenated blood from the body enters the right atrium through the venae cavae, goes to the right ventricle and is pumped through the pulmonary artery to the lungs (pulmonary circulation). Oxygenated blood returns through pulmonary veins to the left atrium, then the left ventricle pumps it through the aorta to the body (systemic circulation). Blood passes through the heart twice in one round.', points: ['Right side and pulmonary circuit (1–2).', 'Left side and systemic circuit (1).', 'Twice through the heart (1).'] },
    { id: 'u5-q5', type: 'tf', codes: ['C5.1'], q: 'The wall of the left ventricle is thicker than that of the right ventricle.', answer: true, fbOk: 'Correct. It pumps blood all round the body.', fbNo: 'Not quite. The left ventricle has the thickest wall because it pumps blood to the whole body.' },
    { id: 'u5-q6', type: 'mcq', codes: ['C5.1'], ca: true, q: 'A person with blood group AB can safely receive red cells from…', options: ['AB only', 'A and B only', 'O only', 'A, B, AB and O'], answer: 3, fbOk: 'Correct. AB plasma has no anti-A or anti-B.', fbNo: 'Not quite. AB plasma contains neither antibody, so red cells of any ABO group can be accepted.' },
    { id: 'u5-q7', type: 'short', m: 2, codes: ['C5.1'], ca: true, q: 'Why is group O called the universal donor?', model: 'O red cells have no A or B antigens, so they are not attacked by anti-A or anti-B antibodies in any recipient.', points: ['No A or B antigens on O cells (1).', 'No clumping in any recipient (1).'] },
    { id: 'u5-q8', type: 'mcq', codes: ['C5.1'], q: 'A boy counts 42 pulse beats in 30 seconds. His pulse rate is…', options: ['42 per minute', '72 per minute', '84 per minute', '21 per minute'], answer: 2, fbOk: 'Correct. 42 × 2 = 84 per minute.', fbNo: 'Not quite. Multiply a 30-second count by 2: 42 × 2 = 84.' },
    { id: 'u5-q9', type: 'mcq', codes: ['C5.2'], ca: true, q: 'Which reading suggests hypertension if it is repeated on different days?', options: ['110/70 mmHg', '120/80 mmHg', '150/95 mmHg', '90/60 mmHg'], answer: 2, fbOk: 'Correct. 140/90 or above indicates high blood pressure.', fbNo: 'Not quite. 110/70 and 120/80 are healthy; 90/60 is low; 150/95 is above 140/90.' },
    { id: 'u5-q10', type: 'short', m: 3, codes: ['C5.2'], ca: true, q: 'State three measures to prevent and control high blood pressure.', model: 'Eat less salt; avoid tobacco and alcohol; exercise regularly; keep a healthy weight; manage stress; check blood pressure regularly and take medicine if prescribed.', points: ['Any three correct measures.'] },
    { id: 'u5-q11', type: 'short', m: 2, codes: ['C5.2'], ca: true, q: 'Write two symptoms of high blood sugar.', model: 'Any two: great thirst, frequent urination, hunger, weight loss, tiredness, slow-healing wounds, blurred vision.', points: ['One mark each.'] },
    { id: 'u5-q12', type: 'tf', codes: ['C5.2'], q: 'Eating a lot of red meat and organ meat can raise uric acid in the blood.', answer: true, fbOk: 'Correct. They are rich in purines.', fbNo: 'Not quite. These foods are rich in purines, which are broken down to uric acid.' },
    { id: 'u5-q13', type: 'mcq', codes: ['C5.3'], ca: true, q: 'What directly causes a heart attack?', options: ['A blocked coronary artery', 'A blocked vein in the leg', 'Low blood sugar', 'A broken heart valve only'], answer: 0, fbOk: 'Correct. The muscle beyond the blockage is starved of oxygen.', fbNo: 'Not quite. A heart attack is caused by blockage of a coronary artery that feeds the heart muscle.' },
    { id: 'u5-q14', type: 'short', m: 3, codes: ['C5.3'], ca: true, q: 'What is angiography? How is bypass surgery different from it?', model: 'Angiography is an X-ray test in which dye is injected through a thin tube into the coronary arteries to show any blockage. It finds the problem. Bypass surgery is an operation in which a piece of vein or artery is joined to carry blood around the blocked part.', points: ['Angiography: dye and X-ray to see blockage (1–2).', 'Bypass: graft vessel routes blood around blockage (1).'] },
    { id: 'u5-q15', type: 'short', m: 3, codes: ['C5.3'], ca: true, q: 'Write any three ways to reduce the risk of a heart attack.', model: 'No smoking or tobacco; less salt, fat and sugar; more fruit and vegetables; regular exercise; healthy weight; control blood pressure, sugar and cholesterol; limit alcohol; manage stress.', points: ['Any three correct ways.'] }
  ],
  tasks: [],
  revision: { codes: ['C5.1', 'C5.2', 'C5.3'], groups: [
    { h: 'Blood', points: ['Plasma 55%; RBC carry O₂ (120 days); WBC fight germs; platelets clot.'] },
    { h: 'Vessels and heart', points: ['Artery away, vein towards (valves), capillary one cell thick.', '4 chambers; tricuspid, bicuspid, semilunar valves; left ventricle thickest.', 'Double circulation: pulmonary + systemic.'] },
    { h: 'Blood groups and pulse', points: ['A, B, AB, O; O universal donor, AB universal recipient; Rh +/−.', 'Pulse = heart rate, 60–100 at rest; count 30 s × 2.'] },
    { h: 'BP, sugar, uric acid, heart attack', points: ['Hypertension ≥ 140/90; diabetes fasting ≥ 126 mg/dL.', 'Gout from high uric acid.', 'Blocked coronary artery → heart attack; angiography, angioplasty, bypass; call 102.'] }] }
};

IX.u5vessels = {
  title: 'Cross-sections of blood vessels', code: ['C5.1'], activity: ['C5-A2'], assess: ['C5-S1'],
  goal: 'Choose a vessel to compare its wall, lumen and valves.',
  notice: 'Wall thickness matches pressure: thickest in arteries, thinnest in capillaries where materials must pass through.',
  alt: '<p>Artery: thick wall of muscle and elastic fibres, narrow round lumen. Vein: thin wall, wide often flattened lumen, valves. Capillary: wall one cell thick, lumen just wide enough for one red cell.</p>',
  init(body) {
    const V = { artery: ['Artery', 72, 22, 0, 'Thick muscular, elastic wall withstands high pressure and springs back after each beat (the pulse).'], vein: ['Vein', 70, 50, 1, 'Thin wall, wide lumen. Valves stop blood flowing backwards; leg muscles squeeze veins to push blood up.'], cap: ['Capillary', 24, 18, 0, 'Wall only one cell thick: oxygen and food diffuse out, carbon dioxide and wastes diffuse in.'] };
    body.innerHTML = `${H.seg('vs', [['artery', 'Artery'], ['vein', 'Vein'], ['cap', 'Capillary']], 'artery')}<div class="sim"></div><p class="info"></p>`;
    const draw = k => { const v = V[k]; H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 220" role="img" aria-label="Cross-section of a ${v[0]}"><circle cx="160" cy="110" r="${v[1] + 6}" fill="#f1d0c8" stroke="#a0524a"/><circle cx="160" cy="110" r="${v[1]}" fill="#d8857b"/><${k === 'vein' ? 'ellipse' : 'circle'} cx="160" cy="110" ${k === 'vein' ? `rx="${v[2]}" ry="${v[2] * 0.7}"` : `r="${v[2]}"`} fill="#fff6f4"/>${k === 'cap' ? '<circle cx="160" cy="110" r="12" fill="#c0392b"/>' : ''}${v[3] ? '<path d="M330 40 L380 110 L430 40" fill="none" stroke="#a0524a" stroke-width="4"/><text x="380" y="140" text-anchor="middle" font-size="14" fill="var(--ink)">valve (side view)</text>' : ''}<text x="160" y="210" text-anchor="middle" font-size="14" fill="var(--ink)">${v[0]}: wall ${k === 'cap' ? 'one cell' : k === 'artery' ? 'thick' : 'thin'}</text></svg>`; H.$('.info', body).textContent = v[4]; };
    H.segWire(body, 'vs', draw); draw('artery');
  }
};
IX.u5flow = {
  title: 'Follow a red blood cell', code: ['C5.1'], activity: ['C5-A1'], assess: ['C5-S1'],
  goal: 'Step a red cell round both circuits and name each place it passes.',
  notice: 'The cell changes from blue (deoxygenated) to red only in the lungs, and back to blue only in the body’s capillaries.',
  alt: '<p>Body → venae cavae → right atrium → tricuspid valve → right ventricle → pulmonary artery → lungs (gains O₂) → pulmonary veins → left atrium → bicuspid valve → left ventricle → aorta → body capillaries (gives up O₂) → venae cavae.</p>',
  init(body) {
    const S = [['Venae cavae', 'Deoxygenated blood from the body returns to the heart.', 0], ['Right atrium', 'Collects the returning blood.', 0], ['Tricuspid valve → right ventricle', 'The atrium contracts; the valve stops backflow.', 0], ['Pulmonary artery', 'The right ventricle pumps blood to the lungs.', 0], ['Lung capillaries', 'Carbon dioxide leaves; oxygen joins haemoglobin.', 1], ['Pulmonary veins', 'Oxygenated blood returns to the heart.', 1], ['Left atrium', 'Collects blood from the lungs.', 1], ['Bicuspid valve → left ventricle', 'The strongest chamber fills.', 1], ['Aorta', 'Pumped at high pressure to the whole body.', 1], ['Body capillaries', 'Oxygen and food pass to cells; CO₂ and wastes are collected.', 0]];
    const pos = [[150, 60], [170, 120], [170, 180], [200, 40], [260, 30], [320, 40], [330, 120], [330, 180], [360, 60], [260, 250]];
    H.stepper(body, S.map((s, i) => ({ t: `${i + 1}. ${s[0]}`, html: `<div class="sim"><svg viewBox="0 0 520 290" role="img" aria-label="Circulation diagram at ${H.esc(s[0])}"><rect x="200" y="10" width="120" height="40" rx="18" fill="#f2c1bd"/><text x="260" y="36" text-anchor="middle" font-size="13" fill="#3b1a17">Lungs</text><rect x="200" y="230" width="120" height="44" rx="18" fill="#f2c1bd"/><text x="260" y="257" text-anchor="middle" font-size="13" fill="#3b1a17">Body</text><rect x="150" y="90" width="90" height="120" rx="20" fill="#9db6e8"/><rect x="280" y="90" width="90" height="120" rx="20" fill="#e89d9d"/><text x="195" y="150" text-anchor="middle" font-size="12">Right side</text><text x="325" y="150" text-anchor="middle" font-size="12">Left side</text><path d="M195 90 C195 40 220 30 230 30M290 30 C310 30 325 40 325 90M370 150 C450 150 450 250 320 252M200 252 C80 250 80 150 150 150" fill="none" stroke="var(--mut)" stroke-width="3" stroke-dasharray="6 5"/><circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="12" fill="${s[2] ? '#d12d2d' : '#3157b8'}" stroke="#fff" stroke-width="3"/></svg></div><p>${s[1]}</p>` })));
  }
};
IX.u5bloodtest = {
  title: 'Virtual blood-typing card', code: ['C5.1'], activity: ['C5-A4'], assess: ['C5-S2'],
  goal: 'Look at which drops have clumped, then name the blood group.',
  notice: 'Clumping with anti-A means A antigen is present; with anti-B, B antigen; with anti-D, Rh-positive.',
  alt: '<p>Clumping in anti-A only: group A. Anti-B only: B. Both: AB. Neither: O. Clumping in anti-D adds positive; none adds negative.</p>',
  init(body) {
    const cases = [['A+', [1, 0, 1]], ['O−', [0, 0, 0]], ['AB+', [1, 1, 1]], ['B−', [0, 1, 0]], ['O+', [0, 0, 1]]];
    const drop = (x, c, l) => `<circle cx="${x}" cy="80" r="44" fill="#c0392b" opacity=".85"/>${c ? Array.from({ length: 14 }, (_, i) => `<circle cx="${x - 28 + (i * 37) % 56}" cy="${54 + (i * 23) % 52}" r="${5 + i % 3}" fill="#5a0f0a"/>`).join('') : ''}<text x="${x}" y="150" text-anchor="middle" font-size="14" fill="var(--ink)">${l}</text>`;
    H.mcqSet(body, cases.map(c => ({ pre: `<div class="sim"><svg viewBox="0 0 520 170" role="img" aria-label="Typing card: anti-A ${c[1][0] ? 'clumped' : 'smooth'}, anti-B ${c[1][1] ? 'clumped' : 'smooth'}, anti-D ${c[1][2] ? 'clumped' : 'smooth'}">${drop(100, c[1][0], 'anti-A')}${drop(260, c[1][1], 'anti-B')}${drop(420, c[1][2], 'anti-D')}</svg></div>`, q: 'What is this blood group?', options: ['A+', 'B−', 'AB+', 'O−', 'O+'], answer: ['A+', 'B−', 'AB+', 'O−', 'O+'].indexOf(c[0]), why: `Clumping shows ${c[1][0] ? 'A antigen' : 'no A'}, ${c[1][1] ? 'B antigen' : 'no B'} and ${c[1][2] ? 'Rh D (positive)' : 'no D (negative)'}: ${c[0]}.` })));
  }
};
IX.u5donor = {
  title: 'Who can give red cells to whom?', code: ['C5.1'], assess: ['C5-S2'],
  goal: 'Choose a patient’s group to see which donors are safe.',
  notice: 'O− can go to everyone; AB+ can receive from everyone. Rh-negative patients should receive Rh-negative blood.',
  alt: '<p>Red cell compatibility: O− to all; O+ to all positives; A− to A and AB; A+ to A+ and AB+; B− to B and AB; B+ to B+ and AB+; AB− to AB; AB+ to AB+ only.</p>',
  init(body) {
    const G = ['O−', 'O+', 'A−', 'A+', 'B−', 'B+', 'AB−', 'AB+'];
    const ok = (d, r) => { const ag = g => ({ A: g.indexOf('A') > -1, B: g.indexOf('B') > -1, D: g.endsWith('+') }); const a = ag(d), b = ag(r); return (!a.A || b.A) && (!a.B || b.B) && (!a.D || b.D); };
    body.innerHTML = `<div class="field"><label for="u5p">Patient’s blood group</label><select id="u5p">${G.map(g => `<option>${g}</option>`).join('')}</select></div><div class="out" aria-live="polite"></div>`;
    const show = r => { H.$('.out', body).innerHTML = `<p>Safe red-cell donors for a <strong>${r}</strong> patient:</p><div class="rag">${G.map(d => `<span class="${ok(d, r) ? 'r-green' : 'r-none'}">${d}${ok(d, r) ? '' : ' ✗'}</span>`).join('')}</div>`; };
    body.addEventListener('change', e => { if (e.target.id === 'u5p') show(e.target.value); }); show('O−');
  }
};
IX.u5pulse = {
  title: 'Virtual pulse lab', code: ['C5.1'], activity: ['C5-A5'], assess: ['C5-S3'],
  goal: 'Pick an activity, count the pulse beats for 15 seconds, and work out the beats per minute.',
  notice: 'Exercise raises the pulse because muscles need more oxygen. After rest it falls back; a fitter heart returns faster.',
  alt: '<p>Typical teenage pulse rates: sleeping about 55–65, sitting 70–80, after walking about 90–100, after running about 140–160 beats per minute. Count for 15 s and multiply by 4, or 30 s × 2.</p>',
  init(body) {
    const A = { rest: ['Sitting at rest', 74], walk: ['After 5 minutes of brisk walking', 96], run: ['Just after running 400 m', 152], rec: ['After 5 minutes of rest', 82] };
    let k = 'rest', t0 = 0, beats = 0, raf = 0, on = false;
    body.innerHTML = `${H.seg('pa', Object.keys(A).map(x => [x, A[x][0]]), k)}<div class="sim"><svg viewBox="0 0 520 140" role="img" aria-label="Pulse trace"><path class="tr" fill="none" stroke="#c23b3b" stroke-width="3"/><circle class="dot" cx="260" cy="70" r="18" fill="#c23b3b" opacity=".25"/></svg></div><div class="ctl"><button type="button" class="btn pri" data-a="go">Start 15-second count</button></div><div class="readout" aria-live="polite"></div><div class="field"><label for="u5bpm">Your answer: beats per minute</label><input id="u5bpm" type="number" inputmode="numeric"></div><div class="ctl"><button type="button" class="btn" data-a="check">Check</button></div><div class="out" aria-live="polite"></div>`;
    const tr = H.$('.tr', body), dot = H.$('.dot', body), ro = H.$('.readout', body);
    const loop = t => { const el = (t - t0) / 1000, bpm = A[k][1], ph = (el * bpm / 60) % 1; let d = ''; for (let x = 0; x <= 520; x += 4) { const p = ((el - (520 - x) / 520 * 3) * bpm / 60) % 1, y = 70 - (p > 0 && p < 0.08 ? Math.sin(p / 0.08 * Math.PI) * 45 : 0); d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1); } tr.setAttribute('d', d); dot.setAttribute('opacity', ph < 0.1 ? '.9' : '.25'); const nb = Math.floor(el * bpm / 60); if (nb > beats && el <= 15) { beats = nb; ro.innerHTML = `Beats counted: <b>${beats}</b> · time <b>${Math.min(15, el).toFixed(0)} s</b>`; } if (el < 15) raf = requestAnimationFrame(loop); else { on = false; ro.innerHTML = `Beats in 15 s: <b>${Math.round(15 * bpm / 60)}</b>. Now work out beats per minute.`; } };
    H.segWire(body, 'pa', v => { k = v; cancelAnimationFrame(raf); on = false; ro.textContent = ''; H.$('.out', body).innerHTML = ''; });
    body.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (!a) return; if (a.dataset.a === 'go') { if (on) return; on = true; beats = 0; t0 = performance.now(); if (H.reduce()) { on = false; ro.innerHTML = `Beats in 15 s: <b>${Math.round(15 * A[k][1] / 60)}</b>. Now work out beats per minute.`; } else raf = requestAnimationFrame(loop); } if (a.dataset.a === 'check') { const n = Math.round(15 * A[k][1] / 60), v = +H.$('#u5bpm', body).value, ok = v === n * 4; H.$('.out', body).innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : 'Not quite.'} ${n} beats in 15 s × 4 = ${n * 4} beats per minute.${k === 'run' ? ' This is well above the resting range because working muscles need more oxygen.' : ''}</div>`; } });
    return { destroy() { cancelAnimationFrame(raf); } };
  }
};
IX.u5check = {
  title: 'Read a health check', code: ['C5.2'], activity: ['C5-A6'], assess: ['C5-S4'],
  goal: 'Move the sliders to see how blood pressure, fasting blood sugar and uric acid readings are classified.',
  notice: 'Each measure has a healthy band. Readings outside it on repeated tests need a health worker, often before any symptoms appear.',
  alt: '<p>Blood pressure (WHO and International Society of Hypertension): below 130/85 normal; 130–139/85–89 high-normal; 140/90 or more hypertension; below about 90/60 low. Fasting plasma glucose (WHO): below 110 mg/dL normal; 110–125 impaired; 126 or more diabetes; below 70 low. Uric acid: about 3.5–7.0 mg/dL in men and 2.5–6.0 in women is typical; above about 6.8 mg/dL crystals can form.</p>',
  init(body) {
    body.innerHTML = '<div class="out" aria-live="polite"></div>';
    const out = H.$('.out', body);
    H.sliders(body, [{ k: 's', label: 'Systolic', min: 80, max: 190, step: 5, v: 120, unit: 'mmHg' }, { k: 'd', label: 'Diastolic', min: 50, max: 120, step: 5, v: 80, unit: 'mmHg' }, { k: 'g', label: 'Fasting blood sugar', min: 50, max: 220, step: 2, v: 90, unit: 'mg/dL' }, { k: 'u', label: 'Uric acid', min: 2, max: 11, step: 0.1, v: 5, unit: 'mg/dL', fmt: x => x.toFixed(1) }], v => {
      const bp = v.s >= 140 || v.d >= 90 ? ['r-red', 'Hypertension range'] : v.s >= 130 || v.d >= 85 ? ['r-amber', 'High-normal'] : v.s < 90 || v.d < 60 ? ['r-amber', 'Low'] : ['r-green', 'Normal'];
      const g = v.g >= 126 ? ['r-red', 'Diabetes range'] : v.g >= 110 ? ['r-amber', 'Impaired fasting glucose'] : v.g < 70 ? ['r-amber', 'Low (hypoglycaemia)'] : ['r-green', 'Normal'];
      const u = v.u > 6.8 ? ['r-red', 'High: crystals can form (gout risk)'] : v.u < 2.5 ? ['r-amber', 'Low'] : ['r-green', 'Typical range'];
      out.innerHTML = `<dl class="kv"><dt>Blood pressure ${v.s}/${v.d}</dt><dd><span class="rgc ${bp[0]}">${bp[1]}</span></dd><dt>Blood sugar ${v.g} mg/dL (${(v.g / 18).toFixed(1)} mmol/L)</dt><dd><span class="rgc ${g[0]}">${g[1]}</span></dd><dt>Uric acid ${v.u.toFixed(1)} mg/dL</dt><dd><span class="rgc ${u[0]}">${u[1]}</span></dd></dl>`;
    });
  }
};
IX.u5steps = {
  title: 'Nepal’s adults: how common are the risks?', code: ['C5.2', 'C5.3'], activity: ['C5-A6'], assess: ['C5-S4'],
  goal: 'Read the national survey results for adults aged 15–69.',
  notice: 'One adult in four has raised blood pressure, yet many do not know it. These risks also lead to heart attacks and strokes.',
  alt: '<p>Nepal STEPS survey 2019, adults 15–69 years: raised blood pressure 24.5%; overweight or obese 24.3%; raised total cholesterol 11%; raised blood glucose 5.8%.</p>',
  init(body) { body.innerHTML = H.barChart({ items: [{ label: 'Raised blood pressure', value: 24.5 }, { label: 'Overweight or obese', value: 24.3 }, { label: 'Raised total cholesterol', value: 11 }, { label: 'Raised blood glucose', value: 5.8 }], unit: '%', max: 30, src: 'Nepal NCD Risk Factors STEPS Survey 2019 (Nepal Health Research Council and WHO), adults aged 15–69', label: 'Share of Nepali adults with each risk factor' }); }
};
IX.u5artery = {
  title: 'Narrowing artery', code: ['C5.3'], activity: ['C5-A7'], assess: ['C5-S4'],
  goal: 'Increase the plaque and watch blood flow to the heart muscle fall.',
  notice: 'Flow through a tube depends steeply on its width: halving the opening cuts the flow to about one-sixteenth (Poiseuille’s law), so symptoms often appear suddenly once the narrowing is severe.',
  alt: '<p>Relative flow through a narrowed artery, using flow ∝ radius⁴: 0% narrowing 100%; 25% narrowing (radius) about 32%; 50% about 6%; 75% about 0.4%. A clot that fully blocks the artery stops flow and the muscle beyond starts to die.</p>',
  init(body) {
    body.innerHTML = '<div class="sim"></div><div class="readout" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'p', label: 'Plaque (narrowing of radius)', min: 0, max: 100, step: 5, v: 0, unit: '%' }], v => {
      const r = 1 - v.p / 100, flow = Math.pow(r, 4) * 100, lum = 34 * r, mus = flow > 50 ? '#c44' : flow > 10 ? '#b86a5e' : '#7a6a66';
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 200" role="img" aria-label="Artery with ${v.p}% narrowing"><rect x="20" y="40" width="360" height="90" rx="20" fill="#e7b3aa"/><rect x="20" y="${85 - 34}" width="360" height="68" fill="#fff4f2"/><path d="M150 ${85 - 34} q50 ${34 - lum} 100 0 z M150 ${85 + 34} q50 ${-(34 - lum)} 100 0 z" fill="#f3e08b" stroke="#b39b2e"/><rect x="20" y="${85 - lum}" width="${v.p >= 100 ? 140 : 360}" height="${Math.max(0, 2 * lum)}" fill="#c0392b" opacity=".35"/><circle cx="440" cy="85" r="55" fill="${mus}"/><text x="440" y="160" text-anchor="middle" font-size="13" fill="var(--ink)">heart muscle</text></svg>`;
      H.$('.readout', body).innerHTML = `Blood flow: <b>${flow.toFixed(1)}%</b> of normal${v.p >= 100 ? ' · <b>fully blocked: heart attack</b>' : flow < 10 ? ' · chest pain on effort likely' : ''}`;
    });
  }
};
IX.u5treat = {
  title: 'From diagnosis to treatment', code: ['C5.3'], activity: ['C5-A7'], assess: ['C5-S4', 'C5-S5'],
  goal: 'Step through the tests and treatments for a blocked coronary artery.',
  notice: 'Angiography finds the blockage; angioplasty opens it from inside; bypass surgery goes around it.',
  alt: '<p>1. ECG and blood tests confirm a heart attack. 2. Angiography: a thin tube (catheter) is passed from the wrist or groin to the heart; dye shows blockages on X-ray. 3. Angioplasty: a balloon opens the artery and a mesh tube (stent) keeps it open. 4. Bypass surgery: a vein from the leg or an artery from the chest is joined above and below the blockage. 5. Afterwards: medicines and lifestyle change.</p>',
  init(body) { H.stepper(body, [['ECG and blood tests', 'An electrocardiogram records the heart’s electrical activity and blood tests detect proteins released by damaged muscle.'], ['Angiography', 'A thin tube (catheter) is passed through an artery in the wrist or groin up to the heart. Dye injected through it shows the coronary arteries on X-ray, revealing where and how badly they are blocked.'], ['Angioplasty and stent', 'Through the same kind of catheter, a tiny balloon is inflated at the blockage to press the plaque aside. A small mesh tube (stent) is left in place to hold the artery open.'], ['Bypass surgery', 'If several arteries are badly blocked, surgeons open the chest and join a piece of vein from the leg or an artery from the chest wall above and below each blockage, so blood bypasses it.'], ['After treatment', 'Medicines to prevent clots and control blood pressure and cholesterol, no tobacco, healthy food, regular exercise and check-ups.']].map((s, i) => ({ t: `${i + 1}. ${s[0]}`, html: `<p>${s[1]}</p>` }))); }
};
/* ==================== UNIT 5 END ==================== */
