/* ==================== UNIT 11 START: Electricity and Magnetism (C11.1–C11.7, 12 hours) ==================== */
UNITS[10] = {
  n: 11, title: 'Electricity and Magnetism',
  lessons: [
    { id: 'u11-l1', num: '11.1', title: 'Direct and alternating current', curriculum: ['C11.1'],
      keys: ['**d.c.** flows in one direction with a steady voltage (cells, batteries, solar panels).', '**a.c.** reverses direction regularly (mains, generators).', 'Nepal’s mains: 230 V (effective) at 50 Hz; the voltage peaks at about 325 V.'],
      blocks: [
        { think: 'A phone battery gives a steady 3.7 V. The socket on your wall is labelled 230 V. Does the current from the socket flow the same way all the time? Decide, then read on.' },
        { p: 'An electric current that flows in only one direction is [[direct current]] (d.c.). Cells, batteries and solar panels give d.c. A current that reverses its direction again and again is [[alternating current]] (a.c.). Power stations produce a.c. because generators make it naturally and transformers can easily change its voltage.' },
        { ix: 'u11acdc' },
        { p: 'The Nepal Electricity Authority supplies homes at **230 V, 50 Hz**. The [[frequency]] of 50 Hz means 50 complete cycles every second, so the current changes direction 100 times a second. The 230 V is the effective (root-mean-square) value: a.c. at 230 V heats a kettle just as much as steady d.c. at 230 V would. The actual voltage swings between about +325 V and −325 V. Its average over a whole cycle is zero, which is why the effective value is used instead.' },
        { table: { caption: 'a.c. and d.c. compared', head: ['Basis', 'Direct current', 'Alternating current'], rows: [['Direction', 'One direction only', 'Reverses regularly'], ['Source', 'Cells, batteries, solar panels, d.c. dynamo', 'Power stations, a.c. generators'], ['Voltage changed by a transformer?', 'No', 'Yes'], ['Graph against time', 'Straight horizontal line', 'Wave (sine curve)'], ['Uses', 'Phones, torches, electroplating, charging batteries', 'Homes, industry, long-distance transmission']] } }
      ] },
    { id: 'u11-l2', num: '11.2', title: 'Magnetic effect of electric current', curriculum: ['C11.2'],
      keys: ['A current produces a magnetic field around it (Oersted, 1820).', 'Straight wire: circular field lines. Solenoid: field like a bar magnet.', 'Right-hand grip rule: thumb along the current, fingers curl the way the field goes (wire); fingers along the current, thumb points to the N pole (solenoid).'],
      blocks: [
        { think: 'A compass placed under a wire suddenly swings when the switch is closed. What made it move? Decide, then read on.' },
        { p: 'In 1820 Hans Christian Oersted noticed that a compass needle moved when current flowed in a nearby wire. Every current-carrying conductor is surrounded by a [[magnetic field]]: the [[magnetic effect of current]].' },
        { ix: 'u11field' },
        { list: ['**Straight wire**: the field lines are concentric circles around the wire, closer together near the wire where the field is stronger.', '**Solenoid** (a long coil): the fields of the turns add up. Inside the field is strong and nearly uniform; outside it looks like a bar magnet’s, with N and S poles at the ends. With a soft-iron core it becomes an **electromagnet**.', 'Increasing the current, or the number of turns of a solenoid, makes the field stronger.'] },
        { h3: 'Right-hand grip rule' },
        { list: ['**For a straight wire**: grip the wire with your right hand with the thumb pointing in the direction of the current. Your curled fingers show the direction of the magnetic field lines.', '**For a solenoid**: grip it so that your fingers curl in the direction of the current in the turns. Your thumb points to the **north pole**.'] },
        { fig: 'loop_field', h: 230, cap: 'Fields around a current loop and a solenoid, as shown by small compasses. A solenoid’s field is like that of a bar magnet.' }
      ] },
    { id: 'u11-l3', num: '11.3', title: 'Magnetic flux', curriculum: ['C11.3'],
      keys: ['Magnetic flux: the number of magnetic field lines passing through an area; unit weber (Wb).', 'Where lines are crowded (at the poles) the field is strong; where they spread out it is weak.'],
      blocks: [
        { think: 'Hair tied tightly with a rubber band looks thick at the band and spread out at the ends. How might that picture help describe a magnet’s field? Decide, then read on.' },
        { p: '[[Magnetic flux]] (Φ) is the total number of magnetic field lines passing through a given area held at right angles to the field. Its SI unit is the **weber (Wb)**. Flux through a coil changes if the field strength, the area or the angle of the coil changes; this is the key to electromagnetic induction.' },
        { p: 'Like hair gathered by a band, field lines bunch together at a magnet’s poles and spread out away from them. **Strong flux** (flux density) is where lines are crowded; **weak flux** is where they are far apart.' },
        { ix: 'u11flux' }
      ] },
    { id: 'u11-l4', num: '11.4', title: 'The motor effect', curriculum: ['C11.4'],
      keys: ['A current-carrying wire in a magnetic field feels a force: the motor effect.', 'The force is biggest when the wire is at right angles to the field; its direction reverses if the current or the field reverses.', 'Electric motors turn electrical energy into motion: fans, pumps, mixers, electric vehicles.'],
      blocks: [
        { think: 'A ceiling fan has no engine and burns no fuel, yet it spins. Where does the turning force come from? Decide, then read on.' },
        { p: 'When a wire carrying a current lies in a magnetic field, the field of the current and the field of the magnet interact, and the wire is pushed sideways. This is the [[motor effect]]. The force increases with the current, the strength of the field and the length of wire in the field. Fleming’s left-hand rule gives its direction: First finger = Field, seCond finger = Current, thuMb = Motion.' },
        { fig: 'force_wire', h: 230, cap: 'A current-carrying wire in a magnetic field feels a force at right angles to both.' },
        { p: 'In an **electric motor**, a coil sits between magnet poles. The force pushes one side of the coil up and the other side down, so it turns. A split-ring **commutator** reverses the current in the coil every half-turn, so it keeps turning in the same direction.' },
        { ix: 'u11motor' },
        { list: ['Electric fans, water pumps, mixers and washing machines', 'Electric cars, scooters and the electric buses in Kathmandu', 'Hard disks, drills, lifts and escalators', 'Loudspeakers, which use the same force to vibrate a cone'] }
      ] },
    { id: 'u11-l5', num: '11.5', title: 'Electromagnetic induction and the generator', curriculum: ['C11.5'],
      keys: ['Faraday’s law: an e.m.f. is induced when the magnetic flux through a coil changes; it is larger when the flux changes faster.', 'An a.c. generator turns a coil in a magnetic field; slip rings connect it to the circuit.', 'More turns, a stronger magnet or faster turning give a larger e.m.f.'],
      blocks: [
        { think: 'Pushing a magnet into a coil makes a meter needle flick. Holding the magnet still inside the coil does nothing. What matters: the magnet, or its movement? Decide, then read on.' },
        { p: 'In 1831 Michael Faraday showed that a changing magnetic field can produce electricity. When the magnetic flux through a coil changes, an electromotive force (e.m.f.) is induced, and a current flows if the circuit is complete. This is [[electromagnetic induction]].' },
        { h3: 'Faraday’s laws' },
        { olist: ['Whenever the magnetic flux linked with a coil changes, an e.m.f. is induced in it.', 'The size of the induced e.m.f. is proportional to the rate of change of flux (and to the number of turns of the coil).'] },
        { p: 'So the e.m.f. is bigger if the magnet moves faster, is stronger, or the coil has more turns. Moving the magnet out instead of in reverses the current.' },
        { h3: 'The a.c. generator' },
        { p: 'An [[a.c. generator]] is a coil of copper wire turned between the poles of a magnet by a turbine, an engine or, in a bicycle dynamo, a wheel. As the coil rotates, its sides cut the field lines and the flux through it rises and falls. The induced e.m.f. is greatest when the coil’s plane is parallel to the field (sides cutting lines fastest) and zero when it is at right angles. Each side moves up then down past the poles, so the current reverses every half-turn: alternating current. Two **slip rings** and carbon **brushes** carry it out to the circuit.' },
        { ix: 'u11gen' }
      ] },
    { id: 'u11-l6', num: '11.6', title: 'Major sources of electricity', curriculum: ['C11.6'],
      keys: ['Hydro, thermal and wind stations all turn a turbine that drives a generator.', 'Nepal’s installed capacity reached about 4,120 MW by mid-2026, more than nine-tenths of it hydropower.', 'Hydro and wind are renewable and clean; thermal stations burn fuel and pollute.'],
      blocks: [
        { think: 'Water flowing down the Tamakoshi, steam from burning coal, and wind on a hilltop: what single machine do all three power stations share? Decide, then read on.' },
        { p: 'Almost all large power stations work the same way: some energy source spins a **turbine**, and the turbine turns the coil (or magnet) of an **a.c. generator**. Only the source of the spin differs.' },
        { ix: 'u11sources' },
        { ix: 'u11nepal' }
      ] },
    { id: 'u11-l7', num: '11.7', title: 'The transformer', curriculum: ['C11.7'],
      keys: ['A transformer has two coils on a laminated soft-iron core. It changes a.c. voltage; it does not work with steady d.c.', 'Np / Ns = Vp / Vs.', 'Step-up (more secondary turns) raises voltage for transmission; step-down lowers it for homes and chargers.'],
      blocks: [
        { think: 'Electricity leaves Upper Tamakoshi at very high voltage, but your phone charges at about 5 V. What changes the voltage on the way? Decide, then read on.' },
        { p: 'A [[transformer]] changes the voltage of an alternating current. It has a **primary coil** connected to the input and a **secondary coil** connected to the output, both wound on a core of **laminated soft iron**. The alternating current in the primary makes a constantly changing magnetic flux in the core. This changing flux passes through the secondary coil and, by Faraday’s law, induces an alternating e.m.f. in it. A steady d.c. gives no changing flux, so a transformer cannot work on d.c.' },
        { fig: 'transformer', h: 260, cap: 'A simple transformer: primary and secondary coils on a laminated iron core.' },
        { p: 'The voltages are in the same ratio as the numbers of turns: **Np / Ns = Vp / Vs**. A [[step-up transformer]] has more turns on the secondary and raises the voltage; a [[step-down transformer]] has fewer and lowers it. In an ideal transformer, power in = power out, so Vp Ip = Vs Is: when voltage goes up, current goes down.' },
        { ix: 'u11tx' },
        { h3: 'Why transmit at high voltage?' },
        { p: 'Power lost as heat in a line is I²R. For the same power, raising the voltage lowers the current and cuts the loss dramatically. Generators produce about 11 kV; step-up transformers raise it to 132 kV, 220 kV or 400 kV for the national grid; substations step it down to 33 kV and 11 kV; pole transformers finally give 400/230 V to homes.' },
        { ix: 'u11loss' },
        { figs: ['grid', 'plug_tx'], h: 200, cap: 'Transformers change the voltage at several points on the way from power station to home; small plug-in transformers step it down further for devices.' }
      ] }
  ],
  glossary: [
    { term: 'Direct current', def: 'Electric current that flows in one direction only (d.c.).', also: ['dc', 'd c'] },
    { term: 'Alternating current', def: 'Electric current that reverses direction regularly (a.c.).', also: ['ac', 'a c'] },
    { term: 'Frequency', def: 'The number of complete cycles per second, in hertz (Hz). Nepal’s mains: 50 Hz.' },
    { term: 'Magnetic field', def: 'The region around a magnet or current where a magnetic force can be felt.' },
    { term: 'Magnetic effect of current', def: 'The production of a magnetic field by an electric current.' },
    { term: 'Solenoid', def: 'A long coil of wire that behaves like a bar magnet when current flows.' },
    { term: 'Right-hand grip rule', def: 'Rule for the direction of the field around a wire (thumb = current) or the N pole of a solenoid (fingers = current).' },
    { term: 'Magnetic flux', def: 'The number of magnetic field lines passing through an area; unit weber (Wb).' },
    { term: 'Motor effect', def: 'The force on a current-carrying conductor in a magnetic field.' },
    { term: 'Electromagnetic induction', def: 'Producing an e.m.f. in a conductor by changing the magnetic flux through it.' },
    { term: 'A.c. generator', def: 'A machine that turns a coil in a magnetic field to produce alternating current.', also: ['generator', 'dynamo'] },
    { term: 'Transformer', def: 'A device with two coils on an iron core that changes the voltage of a.c.' },
    { term: 'Step-up transformer', def: 'A transformer with more secondary turns than primary, which raises voltage.' },
    { term: 'Step-down transformer', def: 'A transformer with fewer secondary turns than primary, which lowers voltage.' },
    { term: 'Turbine', def: 'A wheel turned by flowing water, steam or wind, used to drive a generator.' }
  ],
  formulas: [
    { l: 'u11-l1', codes: ['C11.1'], name: 'Peak and effective (r.m.s.) voltage', f: 'V_peak = √2 × V_rms ≈ 1.41 × 230 ≈ 325 V' },
    { l: 'u11-l3', codes: ['C11.3'], name: 'Magnetic flux', f: 'Φ = B × A (field at right angles to the area)' },
    { l: 'u11-l7', codes: ['C11.7'], name: 'Transformer equation', f: 'Np / Ns = Vp / Vs' },
    { l: 'u11-l7', codes: ['C11.7'], name: 'Ideal transformer power', f: 'Vp Ip = Vs Is' },
    { l: 'u11-l7', codes: ['C11.7'], name: 'Power lost in a line', f: 'P_loss = I² R, with I = P / V' }
  ],
  mistakes: [
    { l: 'u11-l1', codes: ['C11.1'], title: 'Thinking 230 V is the peak', text: '230 V is the effective (r.m.s.) value. The voltage actually swings up to about ±325 V.' },
    { l: 'u11-l7', codes: ['C11.7'], title: 'Transformers on d.c.', text: 'A steady d.c. makes no changing flux, so no voltage is induced in the secondary. Transformers work only with a.c.' },
    { l: 'u11-l7', codes: ['C11.7'], title: 'Step-up gives free power', text: 'A step-up transformer raises voltage but lowers current by the same factor; power out cannot exceed power in.' },
    { l: 'u11-l5', codes: ['C11.5'], title: 'A still magnet in a coil makes current', text: 'Only a changing flux induces an e.m.f. A magnet resting inside a coil produces nothing.' },
    { l: 'u11-l2', codes: ['C11.2'], title: 'Using the left hand for the grip rule', text: 'The grip rule uses the right hand. Fleming’s left-hand rule is a different rule, for the force in the motor effect.' }
  ],
  worked: [
    { title: 'Phone charger', q: 'A charger’s transformer steps 230 V down to 6 V. Its primary has 1,150 turns. How many turns are on the secondary?', steps: ['Np/Ns = Vp/Vs → Ns = Np × Vs/Vp.', 'Ns = 1150 × 6/230.', 'Ns = **30 turns**. (A rectifier then turns the 6 V a.c. into d.c.)'] },
    { title: 'Step-up at a power station', q: 'A generator gives 11 kV. A transformer with 500 primary turns must give 132 kV. Find the secondary turns and say what kind of transformer it is.', steps: ['Ns = Np × Vs/Vp = 500 × 132/11.', 'Ns = **6,000 turns**.', 'More secondary turns: a **step-up** transformer.'] },
    { title: 'Why high voltage saves energy', q: '10 MW is sent along a line of resistance 5 Ω. Compare the loss at 11 kV and at 132 kV.', steps: ['At 11 kV: I = P/V = 10,000,000/11,000 ≈ 909 A; loss = I²R = 909² × 5 ≈ **4.1 MW** (41%).', 'At 132 kV: I ≈ 75.8 A; loss = 75.8² × 5 ≈ **28.7 kW** (0.3%).', 'Raising the voltage 12 times cuts the loss about 144 times.'] }
  ],
  practice: [
    { id: 'u11-q1', type: 'short', m: 2, codes: ['C11.1'], ca: true, q: 'Write two differences between a.c. and d.c.', model: 'A.c. reverses direction regularly, d.c. flows one way; a.c. voltage can be changed by a transformer, d.c. cannot; a.c. comes from generators/mains, d.c. from cells and batteries.', points: ['Any two correct differences.'] },
    { id: 'u11-q2', type: 'mcq', codes: ['C11.1'], ca: true, q: 'What are the voltage and frequency of the mains supply in Nepal?', options: ['110 V, 60 Hz', '230 V, 50 Hz', '230 V, 60 Hz', '440 V, 50 Hz'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Nepal uses 230 V at 50 Hz, like India and most of Asia and Europe.' },
    { id: 'u11-q3', type: 'tf', codes: ['C11.1'], q: 'With a frequency of 50 Hz, the mains current changes direction 100 times a second.', answer: true, fbOk: 'Correct. Each cycle has two reversals.', fbNo: 'Not quite. 50 cycles a second, each with two changes of direction: 100.' },
    { id: 'u11-q4', type: 'short', m: 3, codes: ['C11.2'], ca: true, q: 'Draw the magnetic field around a straight current-carrying wire and state how its direction is found.', model: 'Field lines are concentric circles around the wire, closer near the wire. Right-hand grip rule: hold the wire in the right hand with the thumb along the current; the curled fingers show the direction of the field.', points: ['Concentric circles drawn (1).', 'Closer near wire (1).', 'Right-hand grip rule (1).'] },
    { id: 'u11-q5', type: 'mcq', codes: ['C11.2'], ca: true, q: 'Looking at one end of a solenoid, the current flows anticlockwise. That end is…', options: ['a north pole', 'a south pole', 'not a pole', 'a north pole only if there is an iron core'], answer: 0, fbOk: 'Correct. Fingers curl anticlockwise, thumb points out towards you: N.', fbNo: 'Not quite. Curl the right-hand fingers anticlockwise: the thumb points towards you, so this end is north.' },
    { id: 'u11-q6', type: 'short', m: 2, codes: ['C11.2'], q: 'How can a compass show the magnetic field around a current-carrying wire?', model: 'Place small compasses around a vertical wire passing through a card; switch on the current; the needles line up in circles around the wire, and reverse if the current is reversed.', points: ['Compasses around wire (1).', 'Needles form circles; reverse with current (1).'] },
    { id: 'u11-q7', type: 'short', m: 2, codes: ['C11.3'], ca: true, q: 'Define magnetic flux and write its unit.', model: 'Magnetic flux is the number of magnetic field lines passing through an area held at right angles to the field. Unit: weber (Wb).', points: ['Definition (1).', 'Weber (1).'] },
    { id: 'u11-q8', type: 'mcq', codes: ['C11.3'], ca: true, q: 'Near which part of a bar magnet is the flux density strongest?', options: ['Midway between the poles', 'At the poles', 'Far from the magnet', 'It is the same everywhere'], answer: 1, fbOk: 'Correct. Field lines crowd together at the poles.', fbNo: 'Not quite. Lines are closest together at the poles, so the field is strongest there.' },
    { id: 'u11-q9', type: 'mcq', codes: ['C11.4'], ca: true, q: 'Which device works on the motor effect?', options: ['Transformer', 'Electric fan', 'Bicycle dynamo', 'Solar cell'], answer: 1, fbOk: 'Correct. A fan uses an electric motor.', fbNo: 'Not quite. Transformers and dynamos use induction; a solar cell uses light. The fan’s motor uses the motor effect.' },
    { id: 'u11-q10', type: 'short', m: 3, codes: ['C11.4'], ca: true, q: 'What is the motor effect? Give two examples of its daily use.', model: 'The motor effect is the force on a current-carrying conductor placed in a magnetic field, which can make it move. Examples: electric fan, water pump, mixer, electric vehicle, loudspeaker.', points: ['Definition (1).', 'Two examples (2).'] },
    { id: 'u11-q11', type: 'short', m: 3, codes: ['C11.5'], ca: true, q: 'State Faraday’s laws of electromagnetic induction.', model: 'First law: whenever the magnetic flux linked with a coil changes, an e.m.f. is induced in it. Second law: the magnitude of the induced e.m.f. is proportional to the rate of change of magnetic flux linked with the coil.', points: ['First law (1–2).', 'Second law (1).'] },
    { id: 'u11-q12', type: 'short', m: 4, codes: ['C11.5'], ca: true, q: 'Explain the working of an a.c. generator.', model: 'A rectangular coil is rotated between the poles of a magnet. As it turns, the flux through it changes continuously, so an e.m.f. is induced (Faraday’s law). Each side of the coil moves up past one pole then down past the other, so the induced current reverses every half-turn, giving a.c. Slip rings fixed to the coil and carbon brushes pressing on them carry the current to the external circuit.', points: ['Coil rotating in field (1).', 'Changing flux induces e.m.f. (1).', 'Reverses every half-turn (1).', 'Slip rings and brushes (1).'] },
    { id: 'u11-q13', type: 'mcq', codes: ['C11.5'], q: 'Which change does NOT increase the e.m.f. of a generator?', options: ['Rotating the coil faster', 'Using more turns of wire', 'Using a stronger magnet', 'Using thicker insulation'], answer: 3, fbOk: 'Correct. Insulation does not affect flux change.', fbNo: 'Not quite. Speed, turns and field strength all increase the rate of flux change; insulation does not.' },
    { id: 'u11-q14', type: 'short', m: 3, codes: ['C11.6'], ca: true, q: 'Describe briefly how a hydroelectric power station produces electricity.', model: 'Water stored or diverted at a height has potential energy. It flows down a penstock, gaining kinetic energy, and strikes a turbine, making it spin. The turbine turns the coil of a generator, which produces a.c. by electromagnetic induction; transformers step up the voltage for transmission.', points: ['Water at height, PE → KE (1).', 'Turbine spins (1).', 'Generator produces electricity (1).'] },
    { id: 'u11-q15', type: 'mcq', codes: ['C11.6'], q: 'Which source gives most of Nepal’s electricity?', options: ['Coal', 'Diesel', 'Hydropower', 'Wind'], answer: 2, fbOk: 'Correct. More than nine-tenths of installed capacity is hydropower.', fbNo: 'Not quite. Nepal’s grid is mostly hydropower; thermal and wind are very small.' },
    { id: 'u11-q16', type: 'mcq', codes: ['C11.7'], ca: true, q: 'A transformer has 200 primary turns and 4,000 secondary turns. If the input is 220 V, the output is…', options: ['11 V', '220 V', '2,200 V', '4,400 V'], answer: 3, fbOk: 'Correct. Vs = 220 × 4000/200 = 4,400 V.', fbNo: 'Not quite. Vs = Vp × Ns/Np = 220 × 20 = 4,400 V: a step-up transformer.' },
    { id: 'u11-q17', type: 'short', m: 3, codes: ['C11.7'], ca: true, q: 'Why does a transformer not work with d.c.? Why is electricity transmitted at high voltage?', model: 'A transformer needs a changing magnetic flux to induce an e.m.f. in the secondary; steady d.c. gives a constant flux, so no e.m.f. is induced. At high voltage the current is small for the same power, so the heat loss (I²R) in the lines is much less.', points: ['No changing flux with d.c. (1).', 'High voltage → low current (1).', 'Less I²R loss (1).'] },
    { id: 'u11-q18', type: 'short', m: 2, codes: ['C11.7'], q: 'A step-down transformer converts 230 V to 23 V. If the secondary has 50 turns, how many turns does the primary have?', model: 'Np = Ns × Vp/Vs = 50 × 230/23 = 500 turns.', points: ['Correct formula (1).', '500 turns (1).'] }
  ],
  tasks: [],
  revision: { codes: ['C11.1', 'C11.2', 'C11.3', 'C11.4', 'C11.5', 'C11.6', 'C11.7'], groups: [
    { h: 'a.c. and d.c.', points: ['d.c. one way; a.c. reverses.', 'Nepal 230 V (r.m.s.), 50 Hz, peak ≈ 325 V.'] },
    { h: 'Magnetism from current', points: ['Wire: circles; solenoid: like a bar magnet.', 'Right-hand grip: thumb = current (wire); thumb = N (solenoid).', 'Flux Φ = BA, weber; strong where lines crowd.'] },
    { h: 'Motor and generator', points: ['Motor effect: force on current in field → motors.', 'Faraday: changing flux → e.m.f., ∝ rate of change.', 'Generator: rotating coil, slip rings, brushes, a.c.'] },
    { h: 'Sources and transformer', points: ['Hydro, thermal, wind all spin a turbine and generator; Nepal ≈ 4,120 MW, mostly hydro.', 'Np/Ns = Vp/Vs; step-up for transmission, step-down for use; only a.c.', 'High voltage → low current → low I²R loss.'] }] }
};

IX.u11acdc = {
  title: 'd.c. and Nepal’s a.c. mains on a graph', code: ['C11.1'], activity: ['C11-A1'], assess: ['C11-S1'],
  goal: 'Compare a battery’s steady voltage with the mains, and change the frequency to see what 50 Hz means.',
  notice: 'The d.c. line is flat. The a.c. wave crosses zero twice every cycle; at 50 Hz one cycle lasts 20 milliseconds.',
  alt: '<p>A 12 V battery gives a flat line at 12 V. Nepal’s mains is a sine wave with r.m.s. 230 V and peak ±325 V; at 50 Hz each cycle takes 20 ms, so 40 ms shows two cycles.</p>',
  init(body) {
    body.innerHTML = '<div class="plot"></div><div class="readout" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'f', label: 'Frequency', min: 25, max: 100, step: 25, v: 50, unit: 'Hz' }], v => {
      const pts = []; for (let t = 0; t <= 40; t += 0.5) pts.push([t, +(325 * Math.sin(2 * Math.PI * v.f * t / 1000)).toFixed(1)]);
      H.$('.plot', body).innerHTML = H.lineChart({ series: [{ name: 'a.c. mains', pts, dots: false }, { name: 'd.c. battery (12 V)', pts: [[0, 12], [40, 12]], dots: false, color: H.C[1] }, { name: '230 V effective', pts: [[0, 230], [40, 230]], dots: false, dash: true, color: H.C[2] }], x: { label: 'Time (ms)', min: 0, max: 40, step: 10 }, y: { label: 'Voltage (V)', min: -350, max: 350, step: 100 }, label: 'Voltage against time for a.c. and d.c.' });
      H.$('.readout', body).innerHTML = `${v.f} Hz: one cycle lasts <b>${(1000 / v.f).toFixed(0)} ms</b>; the current reverses <b>${2 * v.f} times</b> a second.${v.f === 50 ? ' This is Nepal’s mains.' : ''}`;
    });
  }
};
IX.u11field = {
  title: 'Field around a wire and a solenoid', code: ['C11.2'], activity: ['C11-A2', 'C11-A3'], assess: ['C11-S2'],
  goal: 'Switch the current direction and watch the compass needles and field lines.',
  notice: 'Reversing the current reverses the field. The solenoid’s N pole is the end where the current looks anticlockwise.',
  alt: '<p>Straight wire with current out of the page: field lines are anticlockwise circles; into the page: clockwise. Solenoid: field lines leave the N end and enter the S end outside the coil, running S to N inside.</p>',
  init(body) {
    let shape = 'wire', dir = 1;
    body.innerHTML = `${H.seg('fs', [['wire', 'Straight wire'], ['sol', 'Solenoid']], 'wire')} ${H.seg('fd', [['1', 'Current one way'], ['-1', 'Reverse current']], '1')}<div class="sim"></div><p class="info" aria-live="polite"></p>`;
    const needle = (x, y, ang) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang * 180 / Math.PI).toFixed(1)})"><circle r="11" fill="var(--bg)" stroke="var(--mut)"/><path d="M-8 0 L0 -3 L8 0 L0 3Z" fill="#d23b2f"/><path d="M-8 0 L0 -3 L0 3Z" fill="#2f6fd0"/></g>`;
    const draw = () => {
      let s = '';
      if (shape === 'wire') { const cx = 260, cy = 130; [40, 75, 110].forEach(r => { s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--pri)" stroke-width="${2.5 - r / 80}"/>`; s += H.arrow(cx + r, cy + (dir > 0 ? 6 : -6), cx + r, cy + (dir > 0 ? -6 : 6), 'var(--pri)', 2); }); s += `<circle cx="${cx}" cy="${cy}" r="14" fill="#b87333" stroke="var(--ink)"/>${dir > 0 ? `<circle cx="${cx}" cy="${cy}" r="4" fill="var(--ink)"/>` : `<path d="M${cx - 7} ${cy - 7}L${cx + 7} ${cy + 7}M${cx + 7} ${cy - 7}L${cx - 7} ${cy + 7}" stroke="var(--ink)" stroke-width="3"/>`}`; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, x = cx + 92 * Math.cos(a), y = cy + 92 * Math.sin(a); s += needle(x, y, a + dir * -Math.PI / 2 + Math.PI); }
        H.$('.info', body).innerHTML = `Current ${dir > 0 ? '<b>out of</b> the page (dot)' : '<b>into</b> the page (cross)'}: field lines go <b>${dir > 0 ? 'anticlockwise' : 'clockwise'}</b>, as the right-hand grip rule predicts.`; }
      else { const N = dir > 0 ? 'right' : 'left'; for (let i = 0; i < 9; i++) s += `<ellipse cx="${160 + i * 25}" cy="130" rx="10" ry="40" fill="none" stroke="#b87333" stroke-width="4"/>`; [[-55, 1], [55, 1], [-90, 1.6], [90, 1.6]].forEach(([dy, k]) => { s += `<path d="M150 ${130 + dy / 3} C ${110 - k * 40} ${130 + dy * 1.2}, ${410 + k * 40} ${130 + dy * 1.2}, 370 ${130 + dy / 3}" fill="none" stroke="var(--pri)" stroke-width="2"/>`; }); s += `<line x1="150" y1="130" x2="370" y2="130" stroke="var(--pri)" stroke-width="2"/>${dir > 0 ? H.arrow(240, 130, 300, 130, 'var(--pri)', 2.5) : H.arrow(300, 130, 240, 130, 'var(--pri)', 2.5)}<text x="${N === 'right' ? 400 : 100}" y="135" text-anchor="middle" font-size="22" font-weight="800" fill="#d23b2f">N</text><text x="${N === 'right' ? 110 : 410}" y="135" text-anchor="middle" font-size="22" font-weight="800" fill="#2f6fd0">S</text>${needle(N === 'right' ? 440 : 70, 130, N === 'right' ? 0 : Math.PI)}`;
        H.$('.info', body).innerHTML = `The <b>${N}</b> end is the north pole. Grip the coil with your right-hand fingers in the direction of the current: your thumb points to N.`; }
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="Magnetic field around a ${shape === 'wire' ? 'straight wire' : 'solenoid'}">${s}</svg>`;
    };
    H.segWire(body, 'fs', v => { shape = v; draw(); }); H.segWire(body, 'fd', v => { dir = +v; draw(); }); draw();
  }
};
IX.u11flux = {
  title: 'Find strong and weak flux', code: ['C11.3'], activity: ['C11-A4'], assess: ['C11-S3'],
  goal: 'Move the small square loop around the bar magnet and count the field lines passing through it.',
  notice: 'The count is highest at the poles, where lines crowd together, and falls quickly as you move away.',
  alt: '<p>Field lines of a bar magnet leave N and enter S. A loop at a pole captures about 8 lines; beside the middle of the magnet about 3; far away 0–1.</p>',
  init(body) {
    body.innerHTML = '<div class="sim"></div><div class="readout" aria-live="polite"></div>';
    const lines = []; for (let k = 1; k <= 8; k++) { const h = k * 16; lines.push(`M180 130 C 180 ${130 - h * 1.8}, 340 ${130 - h * 1.8}, 340 130`, `M180 130 C 180 ${130 + h * 1.8}, 340 ${130 + h * 1.8}, 340 130`); }
    H.sliders(body, [{ k: 'x', label: 'Loop position (left–right)', min: 40, max: 480, step: 10, v: 340 }, { k: 'y', label: 'Loop position (up–down)', min: 20, max: 240, step: 10, v: 130 }], v => {
      const d1 = Math.hypot(v.x - 180, v.y - 130), d2 = Math.hypot(v.x - 340, v.y - 130), n = Math.max(0, Math.round(8 * Math.min(1, 26 / Math.max(14, Math.min(d1, d2))) + (Math.abs(v.y - 130) < 60 && v.x > 180 && v.x < 340 ? 1 : 0)));
      H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="Bar magnet field with a loop"><g fill="none" stroke="var(--pri)" stroke-width="1.6" opacity=".8">${lines.map(d => `<path d="${d}"/>`).join('')}</g><rect x="180" y="115" width="80" height="30" fill="#d23b2f"/><rect x="260" y="115" width="80" height="30" fill="#2f6fd0"/><text x="196" y="136" font-size="16" font-weight="800" fill="#fff">S</text><text x="320" y="136" font-size="16" font-weight="800" fill="#fff">N</text><rect x="${v.x - 18}" y="${v.y - 18}" width="36" height="36" fill="none" stroke="var(--acc)" stroke-width="3"/></svg>`;
      H.$('.readout', body).innerHTML = `Lines through the loop: <b>${n}</b> → <b>${n >= 6 ? 'strong flux' : n >= 3 ? 'medium' : 'weak flux'}</b>`;
    });
  }
};
IX.u11motor = {
  title: 'How a d.c. motor turns', code: ['C11.4'], activity: ['C11-A5'], assess: ['C11-S4'],
  goal: 'Switch on the current, change its size and direction, and watch the coil turn.',
  notice: 'Forces on the two sides of the coil point in opposite directions, making a turning effect. Reversing the current reverses the rotation; more current spins it faster.',
  alt: '<p>A rectangular coil between N and S poles. With current, one side is pushed up and the other down, so the coil turns. The commutator reverses the current every half-turn. Speed rises with current, number of turns and magnet strength.</p>',
  init(body) {
    let on = false, dir = 1, I = 2, ang = 0, raf = 0, last = 0;
    body.innerHTML = `<div class="sim"></div><div class="ctl"><button type="button" class="btn pri" data-a="on" aria-pressed="false">Switch on</button><button type="button" class="btn" data-a="rev">Reverse current</button></div><div class="sl-h"></div>`;
    const draw = () => { const c = Math.cos(ang), s = Math.sin(ang), w = 90, h = 60; const x1 = 260 - w * c, x2 = 260 + w * c, depth = s; H.$('.sim', body).innerHTML = `<svg viewBox="0 0 520 240" role="img" aria-label="Motor coil between magnet poles"><rect x="30" y="60" width="90" height="120" rx="8" fill="#d23b2f"/><text x="75" y="128" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">N</text><rect x="400" y="60" width="90" height="120" rx="8" fill="#2f6fd0"/><text x="445" y="128" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">S</text><path d="M${x1} ${120 - h} L${x2} ${120 - h + depth * 10} L${x2} ${120 + h + depth * 10} L${x1} ${120 + h}Z" fill="none" stroke="#b87333" stroke-width="6"/>${on ? H.arrow(x1, 120, x1, 120 - 40 * dir * Math.sign(c || 1), 'var(--acc)', 3) + H.arrow(x2, 120, x2, 120 + 40 * dir * Math.sign(c || 1), 'var(--acc)', 3) : ''}<circle cx="260" cy="210" r="14" fill="none" stroke="var(--mut)" stroke-width="5" stroke-dasharray="20 6" transform="rotate(${ang * 57.3} 260 210)"/><text x="260" y="236" text-anchor="middle" font-size="12" fill="var(--mut)">commutator</text></svg>`; };
    const loop = t => { const dt = Math.min(50, t - (last || t)); last = t; ang += dir * I * 0.0012 * dt; draw(); if (on) raf = requestAnimationFrame(loop); };
    H.sliders(H.$('.sl-h', body), [{ k: 'i', label: 'Current', min: 1, max: 5, v: 2, unit: 'A' }], v => { I = v.i; });
    body.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (!a) return; if (a.dataset.a === 'on') { on = !on; a.setAttribute('aria-pressed', String(on)); a.textContent = on ? 'Switch off' : 'Switch on'; if (on && !H.reduce()) { last = 0; raf = requestAnimationFrame(loop); } else { if (on) { ang += dir * 0.6; } draw(); } } if (a.dataset.a === 'rev') { dir = -dir; draw(); } });
    draw();
    return { destroy() { on = false; cancelAnimationFrame(raf); } };
  }
};
IX.u11gen = {
  title: 'a.c. generator: turn the coil', code: ['C11.5'], activity: ['C11-A6'], assess: ['C11-S5'],
  goal: 'Change the speed, the number of turns and the magnet strength, and watch the output e.m.f. and the bulb.',
  notice: 'The e.m.f. peaks when the coil cuts the field lines fastest and is zero half-way between. Doubling the speed doubles both the peak e.m.f. and the frequency.',
  alt: '<p>Peak e.m.f. = N B A ω. With N = 100 turns, B = 0.2 T, A = 0.01 m² and 10 rotations per second (ω = 62.8 rad/s): peak 12.6 V at 10 Hz. Doubling the speed gives 25.1 V at 20 Hz. The output is a sine wave that reverses every half-turn.</p>',
  init(body) {
    body.innerHTML = '<div class="plot"></div><div class="readout" aria-live="polite"></div>';
    H.sliders(body, [{ k: 'r', label: 'Speed', min: 5, max: 50, step: 5, v: 10, unit: 'rotations/s' }, { k: 'n', label: 'Turns of wire', min: 20, max: 200, step: 20, v: 100 }, { k: 'b', label: 'Magnetic field', min: 0.05, max: 0.5, step: 0.05, v: 0.2, unit: 'T', fmt: x => x.toFixed(2) }], v => {
      const A = 0.01, w = 2 * Math.PI * v.r, E0 = v.n * v.b * A * w, pts = []; for (let t = 0; t <= 200; t += 1) pts.push([t, +(E0 * Math.sin(w * t / 1000)).toFixed(2)]);
      const ymax = Math.max(20, Math.ceil(E0 / 20) * 20);
      H.$('.plot', body).innerHTML = H.lineChart({ series: [{ name: 'Induced e.m.f.', pts, dots: false }], x: { label: 'Time (ms)', min: 0, max: 200, step: 50 }, y: { label: 'e.m.f. (V)', min: -ymax, max: ymax, step: ymax / 2 }, label: 'Generator output against time' });
      const glow = Math.min(1, E0 / 60);
      H.$('.readout', body).innerHTML = `Peak e.m.f. = N B A ω = ${v.n} × ${v.b.toFixed(2)} × 0.01 × ${w.toFixed(1)} = <b>${E0.toFixed(1)} V</b> · frequency <b>${v.r} Hz</b> <svg viewBox="0 0 40 40" width="36" height="36" role="img" aria-label="Bulb brightness ${Math.round(glow * 100)} percent" style="vertical-align:middle"><circle cx="20" cy="17" r="12" fill="rgba(255,200,40,${(0.15 + glow * 0.85).toFixed(2)})" stroke="var(--ink)"/><rect x="15" y="28" width="10" height="8" fill="var(--mut)"/></svg>`;
    });
  }
};
IX.u11sources = {
  title: 'Three ways to spin a turbine', code: ['C11.6'], activity: ['C11-A7'], assess: ['C11-S5'],
  goal: 'Step through each kind of power station.',
  notice: 'Only the first step differs. Every station ends with a turbine turning a generator, then a step-up transformer.',
  alt: '<p>Hydro: water at height (potential energy) flows down a penstock (kinetic energy), spins a turbine and generator; renewable, no fuel, but needs rivers and can affect river life. Thermal: coal, diesel or gas burns to boil water; steam spins a turbine; reliable but polluting and costly. Wind: moving air turns large blades; renewable but variable.</p>',
  init(body) { const T = [['Hydroelectric', ['Water is held behind a dam or diverted from a river high up (potential energy).', 'It rushes down a steel pipe called a penstock, gaining kinetic energy.', 'It strikes and spins a turbine.', 'The turbine shaft turns the generator, which produces a.c.', 'A step-up transformer raises the voltage for the grid.'], 'Renewable and clean; cheap to run. Needs suitable rivers; dams can flood land and affect fish; run-of-river plants give less in the dry season. Example: Upper Tamakoshi (456 MW), Kali Gandaki A (144 MW), Kulekhani (storage).'], ['Thermal', ['Coal, diesel or natural gas is burnt in a boiler.', 'The heat boils water into high-pressure steam (or hot gas).', 'Steam spins a turbine.', 'The turbine turns the generator.', 'Steam is cooled back to water and reused.'], 'Can run at any time. Burns fuel, so it releases CO₂ and pollutants and costs more. Nepal has only small diesel plants kept for emergencies.'], ['Wind', ['Wind turns large blades on a tall tower.', 'A gearbox speeds up the rotation.', 'The shaft turns a generator in the nacelle at the top.', 'Cables carry the electricity down to a transformer.'], 'Renewable and clean, but only works when the wind blows. Nepal’s windy passes have been studied, but wind power is still very small.']]; H.tabs(body, T.map(t => ({ label: t[0], html: `<div class="st"></div><p><strong>Importance and drawbacks:</strong> ${t[2]}</p>` })), null); H.$$('.st', body).forEach((el, i) => H.stepper(el, T[i][1].map((x, k) => ({ t: `Step ${k + 1}`, html: `<p>${x}</p>` })))); }
};
IX.u11nepal = {
  title: 'Nepal’s electricity: how much and from where', code: ['C11.6'], activity: ['C11-A7'], assess: ['C11-S5'],
  goal: 'Read Nepal’s installed capacity over recent years.',
  notice: 'Capacity has grown quickly, almost all from new hydropower, with some solar. Nepal now exports electricity to India and Bangladesh in the monsoon, but still imports in winter when rivers run low.',
  alt: '<p>Installed generating capacity in Nepal (Nepal Electricity Authority and Economic Survey): mid-2024 about 3,157 MW; March 2025 about 3,602 MW; mid-2025 about 3,878 MW; end of fiscal year 2082/83 (mid-July 2026) about 4,120 MW. Hydropower is more than nine-tenths of the total; the rest is mainly solar with a little thermal.</p>',
  init(body) { body.innerHTML = H.barChart({ items: [{ label: 'Mid-2024', value: 3157 }, { label: 'March 2025', value: 3602 }, { label: 'Mid-2025', value: 3878 }, { label: 'Mid-2026', value: 4120 }], unit: 'MW', max: 4500, src: 'Nepal Electricity Authority (August 2024 and FY 2025/26 review); Economic Survey 2025/26', label: 'Installed electricity capacity of Nepal' }) + '<p>More than 90% of this capacity is hydropower. The national goal is 28,500 MW by 2035.</p>'; }
};
IX.u11tx = {
  title: 'Transformer calculator', code: ['C11.7'], activity: ['C11-A8'], assess: ['C11-S6'],
  goal: 'Set the turns and the input voltage; read the output voltage and current.',
  notice: 'Voltage follows the turns ratio; current goes the opposite way, so power stays the same in an ideal transformer.',
  alt: '<p>Vs = Vp × Ns/Np. Example: Np = 1,150, Ns = 30, Vp = 230 V → Vs = 6 V (step-down). Power 12 W: Ip = 0.052 A, Is = 2 A.</p>',
  init(body) { H.calc(body, [{ k: 'np', label: 'Primary turns Np', v: 1150 }, { k: 'ns', label: 'Secondary turns Ns', v: 30 }, { k: 'vp', label: 'Primary voltage Vp', v: 230, unit: 'V' }, { k: 'p', label: 'Power drawn', v: 12, unit: 'W' }], v => { const vs = v.vp * v.ns / v.np, ip = v.p / v.vp, is = v.p / vs; return `<p>Vs = Vp × Ns/Np = ${v.vp} × ${v.ns}/${v.np} = <b>${H.num(vs, 2)} V</b></p><p>${v.ns > v.np ? '<b>Step-up</b> transformer' : v.ns < v.np ? '<b>Step-down</b> transformer' : 'Isolation (1 : 1) transformer'}</p><p>Currents (ideal): Ip = ${H.num(ip, 3)} A, Is = <b>${H.num(is, 3)} A</b></p>`; }); }
};
IX.u11loss = {
  title: 'Transmission loss at different voltages', code: ['C11.7'], activity: ['C11-A8'], assess: ['C11-S6'],
  goal: 'Send 10 MW down a line and compare the heat lost at different voltages.',
  notice: 'Every time the voltage is multiplied by 10, the current falls to one-tenth and the loss to one-hundredth.',
  alt: '<p>10 MW, line resistance 5 Ω: at 11 kV the loss is about 4.1 MW (41%); at 33 kV about 459 kW (4.6%); at 132 kV about 28.7 kW (0.29%); at 400 kV about 3.1 kW (0.03%).</p>',
  init(body) { const P = 10e6, R = 5, V = [11, 33, 132, 220, 400]; body.innerHTML = H.barChart({ items: V.map(k => { const I = P / (k * 1e3), L = I * I * R; return { label: `${k} kV (I = ${H.num(I, 0)} A)`, value: L / P * 100, text: `${H.num(L / 1000, 1)} kW (${(L / P * 100).toFixed(2)}%)` }; }), max: 45, label: 'Percentage of power lost as heat', src: 'Calculated: P_loss = I²R with I = P/V, P = 10 MW, R = 5 Ω' }); }
};
/* ==================== UNIT 11 END ==================== */
