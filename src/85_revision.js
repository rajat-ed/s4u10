/* =====================================================================
   Revision system (saved on this device only):
   flashcards with five Leitner boxes, retrieval-practice builder,
   mistake bank, readiness by curriculum code, timed practice paper,
   revision planner, marks for revision.
   ===================================================================== */
H.rev = Object.assign({ cards: {}, mist: {}, conf: {}, flags: {}, mocks: [], plan: null }, H.store.get('rev', {}));
H.saveRev = () => H.store.set('rev', H.rev);
H.today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
H.GAP = [0, 1, 2, 4, 8, 16];

/* Every wrong answer goes to the mistake bank; two correct answers in a row take it out */
H._mark0 = H.mark;
H.mark = (id, ok) => {
  H._mark0(id, ok);
  const m = H.rev.mist;
  if (!ok) m[id] = { s: 0, t: Date.now() };
  else if (m[id]) { m[id].s = (m[id].s || 0) + 1; if (m[id].s >= 2) delete m[id]; }
  H.saveRev();
};

/* Marks for revision on lessons, questions, cards and interactives */
H.FLAG_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';
H.flagBtn = id => { const on = !!H.rev.flags[id]; return `<button type="button" class="flag" data-flag="${H.esc(id)}" aria-pressed="${on}">${H.FLAG_SVG}<span>${on ? 'Marked for revision' : 'Mark for revision'}</span></button>`; };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-flag]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const id = b.dataset.flag, on = !H.rev.flags[id];
  if (on) H.rev.flags[id] = Date.now(); else delete H.rev.flags[id];
  H.saveRev();
  H.$$(`[data-flag="${CSS.escape(id)}"]`).forEach(x => { x.setAttribute('aria-pressed', String(on)); x.querySelector('span').textContent = on ? 'Marked for revision' : 'Mark for revision'; });
  H.say(on ? 'Marked for revision.' : 'Mark removed.');
}, true);
H._frame0 = H.frame;
H.frame = (el, def) => { const body = H._frame0(el, def); const k = Object.keys(IX).find(x => IX[x] === def); if (k) { const h = H.$('.ixh', el); if (h) h.insertAdjacentHTML('beforeend', H.flagBtn('ix:' + k)); } return body; };

/* ----- Question pool and card pool ----- */
H.allQ = () => UNITS.filter(Boolean).flatMap(u => (u.practice || []).map(q => Object.assign(q, { u: u.n })));
H.qById = id => H.allQ().find(q => q.id === id);
H.lessonOfCode = code => { for (const u of UNITS.filter(Boolean)) { const l = u.lessons.find(x => x.curriculum.includes(code) && x.curriculum.length === 1) || u.lessons.find(x => x.curriculum.includes(code)); if (l) return l; } return null; };
H.codeText = code => { for (const cu of CURRICULUM) { const it = cu.items.find(i => i.code === code); if (it) return it.can; } return code; };
H.cards = () => {
  if (H._cards) return H._cards;
  const out = [];
  UNITS.filter(Boolean).forEach(u => {
    const ucodes = CURRICULUM.find(c => c.n === u.n).items.map(i => i.code);
    (u.glossary || []).forEach(t => out.push({ id: `g${u.n}:${H.norm(t.term)}`, u: u.n, codes: t.codes || (t.l ? (u.lessons.find(l => l.id === t.l) || {}).curriculum : null) || ucodes, kind: 'Key term', front: t.term, back: H.fmt(t.def) }));
    u.lessons.forEach(l => { const k = (H.KEYS || {})[l.id]; if (k) out.push({ id: `k:${l.id}`, u: u.n, codes: l.curriculum, kind: 'Key points', front: `${l.num} ${H.plain(l.title)}: what are the key points?`, back: `<ul class="l">${k.map(x => `<li>${H.fmt(x)}</li>`).join('')}</ul>` }); });
    (u.formulas || []).forEach((f, i) => out.push({ id: `f${u.n}:${i}`, u: u.n, codes: f.codes || ucodes, kind: 'Formula', front: f.name, back: `<p class="fx">${H.fmt(f.f)}</p>${f.note ? `<p>${H.fmt(f.note)}</p>` : ''}` }));
    (u.mistakes || []).forEach((m, i) => out.push({ id: `m${u.n}:${i}`, u: u.n, codes: m.codes || ucodes, kind: 'Common mistake', front: m.title, back: `<p>${H.fmt(m.text)}</p>` }));
  });
  return (H._cards = out);
};
H.cardState = id => H.rev.cards[id] || { b: 0, due: 0 };
H.isDue = id => { const s = H.rev.cards[id]; return !s || s.due <= H.today(); };
H.dueCount = (filter) => H.cards().filter(c => (!filter || filter(c)) && H.rev.cards[c.id] && H.rev.cards[c.id].due <= H.today()).length;
H.rateCard = (id, r) => {
  const s = Object.assign({ b: 0, due: 0 }, H.rev.cards[id]), t = H.today();
  if (r === 'again') { s.b = 1; s.due = t; }
  else if (r === 'hard') { s.b = Math.max(1, s.b); s.due = t + 1; }
  else if (r === 'good') { s.b = Math.min(5, s.b + 1); s.due = t + H.GAP[s.b]; }
  else { s.b = Math.min(5, s.b + 2); s.due = t + H.GAP[s.b]; }
  s.seen = (s.seen || 0) + 1; H.rev.cards[id] = s; H.saveRev(); return s;
};

/* ----- Readiness: quiz accuracy combined with the student's own confidence ----- */
H.readiness = code => {
  const qs = H.allQ().filter(q => (q.codes || []).includes(code));
  const ans = qs.filter(q => H.prog.practice[q.id]), ok = ans.filter(q => H.prog.practice[q.id] === 'ok').length;
  const conf = H.rev.conf[code], c = conf ? (conf - 1) / 2 : null, acc = ans.length ? ok / ans.length : null;
  let s = null;
  if (ans.length >= 2) s = c == null ? acc : 0.6 * acc + 0.4 * c;
  else if (c != null) s = Math.min(0.79, c * 0.8);
  else if (ans.length) s = Math.min(0.79, acc * 0.8);
  const st = s == null ? 'none' : s < 0.5 ? 'red' : s < 0.8 ? 'amber' : 'green';
  return { code, qs: qs.length, ans: ans.length, ok, conf, s, st };
};
H.RAG = { none: 'Not started', red: 'Needs work', amber: 'Getting there', green: 'Ready' };
H.allCodes = () => CURRICULUM.flatMap(cu => cu.items.map(i => Object.assign({ unit: cu.n }, i)));
H.weakest = (n, units) => H.allCodes().filter(c => !units || units.includes(c.unit)).map(c => Object.assign(c, H.readiness(c.code))).sort((a, b) => (a.s == null ? 0.35 : a.s) - (b.s == null ? 0.35 : b.s)).slice(0, n);

/* ----- Command words for written answers (SEE style) ----- */
H.COMMANDS = [
  ['Define', 'Give the exact meaning in one sentence. Include the key quantity or condition.', 'Define critical angle.'],
  ['State', 'Give the fact, law or name briefly. No explanation needed.', 'State Pascal’s law.'],
  ['List / Name', 'Write the items only, as a short list.', 'Name two ores of iron.'],
  ['Give reason / Why', 'Say what causes it, using a scientific idea. Usually “because …”.', 'Give reason: ice floats on water.'],
  ['Differentiate', 'Give matching points for both things, usually in a two-column table.', 'Differentiate between mitosis and meiosis.'],
  ['Describe', 'Say what happens, in order, with the important details.', 'Describe the life cycle of a honey bee.'],
  ['Explain', 'Say what happens and why, linking cause and effect.', 'Explain how a transformer steps down voltage.'],
  ['Calculate', 'Write the formula, put in values with units, work it out and give the answer with its unit.', 'Calculate the heat needed to warm 2 kg of water by 10 °C.'],
  ['Draw a labelled diagram', 'Draw neatly with a pencil, label every part asked for, and add arrows for rays or flow.', 'Draw a labelled diagram of the human eye.'],
  ['Compare', 'Say how they are alike and how they differ.', 'Compare the properties of carbon dioxide and ammonia.']
];
H.commandHTML = () => `<div class="tbl" tabindex="0"><table><thead><tr><th scope="col">Command word</th><th scope="col">What the examiner wants</th><th scope="col">Example</th></tr></thead><tbody>${H.COMMANDS.map(c => `<tr><td><strong>${c[0]}</strong></td><td>${c[1]}</td><td>${c[2]}</td></tr>`).join('')}</tbody></table></div>`;

/* ----- Pages ----- */
const Rev = {
  head(title, crumb) { return `<nav class="crumb" aria-label="Breadcrumb"><a href="#home">Grade 10 Science</a><span aria-hidden="true">›</span>${crumb ? `<a href="#revision">Revision</a><span aria-hidden="true">›</span><span aria-current="page">${H.esc(title)}</span>` : '<span aria-current="page">Revision</span>'}</nav><h1>${H.esc(title)}</h1>`; },
  unitOpts(sel) { return `<option value="">All units</option>${UNITS.filter(Boolean).map(u => `<option value="${u.n}"${+sel === u.n ? ' selected' : ''}>Unit ${u.n}: ${H.esc(u.title)}</option>`).join('')}`; },
  codeOpts(unit, sel) { return `<option value="">All outcomes</option>${H.allCodes().filter(c => !unit || c.unit === +unit).map(c => `<option value="${c.code}"${sel === c.code ? ' selected' : ''}>${c.code} ${H.esc(c.can.slice(0, 70))}${c.can.length > 70 ? '…' : ''}</option>`).join('')}`; },

  hub(main) {
    const cards = H.cards(), due = H.dueCount(), fresh = cards.filter(c => !H.rev.cards[c.id]).length, mist = Object.keys(H.rev.mist).length;
    const codes = H.allCodes().map(c => H.readiness(c.code)), cnt = st => codes.filter(c => c.st === st).length;
    const weak = H.weakest(5), last = H.rev.mocks[H.rev.mocks.length - 1], marked = Object.keys(H.rev.flags).length;
    main.innerHTML = `${this.head('Revision')}
      <p class="lead">Short, regular practice works better than one long session. Start with what is due, then the outcomes marked “Needs work”.</p>
      <div class="rvgrid">
        <a class="rvc" href="#revision-cards"><h2>Flashcards</h2><p class="big">${due}</p><p>due today · ${fresh} new of ${cards.length}</p></a>
        <a class="rvc" href="#revision-mistakes"><h2>Mistake bank</h2><p class="big">${mist}</p><p>question${mist === 1 ? '' : 's'} to answer correctly twice in a row</p></a>
        <a class="rvc" href="#revision-readiness"><h2>Readiness</h2><p class="rag"><span class="r-green">${cnt('green')} ready</span><span class="r-amber">${cnt('amber')} getting there</span><span class="r-red">${cnt('red')} needs work</span></p><p>${cnt('none')} of ${codes.length} outcomes not started</p></a>
        <a class="rvc" href="#revision-quiz"><h2>Build a quiz</h2><p>Mix questions by unit, outcome and type, with instant feedback.</p></a>
        <a class="rvc" href="#revision-mock"><h2>Practice paper</h2><p>${last ? `Last score: ${last.got} of ${last.max}` : 'A timed paper in the SEE style, marked by outcome.'}</p></a>
        <a class="rvc" href="#revision-plan"><h2>Revision planner</h2><p>${H.rev.plan ? `Exam on ${H.esc(H.rev.plan.date)}` : 'Enter your exam date for a day-by-day plan.'}</p></a>
        <a class="rvc" href="#revision-marked"><h2>Marked for revision</h2><p class="big">${marked}</p><p>lessons, questions, cards and activities</p></a>
      </div>
      <h2>Revise this next</h2><ol class="nextl">${weak.map(c => { const l = H.lessonOfCode(c.code); return `<li><span class="rgc r-${c.st}">${H.RAG[c.st]}</span> <strong>${c.code}</strong> ${H.esc(c.can)} <span class="nx">${l ? `<a href="#${l.id}">Lesson</a>` : ''}<a href="#revision-quiz" data-preset="${c.code}">Practise</a></span></li>`; }).join('')}</ol>
      <h2>Unit revision</h2><ul class="modrev">${UNITS.filter(Boolean).map(u => `<li><a href="#u${u.n}-revision">Unit ${u.n}: ${H.esc(u.title)}</a></li>`).join('')}</ul>`;
  },

  cards(main, unitN) {
    const st = this._cs = this._cs || { unit: unitN || '', code: '', mode: 'due' };
    if (unitN) st.unit = String(unitN);
    const pool = () => H.cards().filter(c => (!st.unit || c.u === +st.unit) && (!st.code || (c.codes || []).includes(st.code)) && (st.mode !== 'marked' || H.rev.flags['c:' + c.id]));
    let queue = [], cur = null, shown = false;
    const build = () => { const p = pool(); const due = p.filter(c => H.rev.cards[c.id] && H.rev.cards[c.id].due <= H.today()); const fresh = p.filter(c => !H.rev.cards[c.id]).slice(0, 15); queue = st.mode === 'all' || st.mode === 'marked' ? H.shuffle(p, Date.now() % 997) : H.shuffle(due, 5).concat(fresh); };
    const boxes = () => { const p = pool(), b = [0, 0, 0, 0, 0, 0]; p.forEach(c => { b[H.cardState(c.id).b]++; }); return `<div class="lboxes" aria-label="Cards in each box">${['New', 'Box 1', 'Box 2', 'Box 3', 'Box 4', 'Box 5'].map((n, i) => `<span><b>${b[i]}</b>${n}${i ? `<small>${H.GAP[i]} day${H.GAP[i] > 1 ? 's' : ''}</small>` : ''}</span>`).join('')}</div>`; };
    const crumb = unitN ? `<nav class="crumb" aria-label="Breadcrumb"><a href="#home">Grade 10 Science</a><span aria-hidden="true">›</span><a href="#u${unitN}">Unit ${unitN}</a><span aria-hidden="true">›</span><span aria-current="page">Flashcards</span></nav><h1>Flashcards</h1>` : this.head('Flashcards', true);
    const draw = () => {
      const p = pool();
      main.innerHTML = `${crumb}<p class="mut">Rate each card honestly. “Again” brings it back today; “Good” and “Easy” move it to a later box, so you see it less often as you learn it.</p>
        <div class="filters"><div class="field"><label for="fcU">Unit</label><select id="fcU">${this.unitOpts(st.unit)}</select></div><div class="field"><label for="fcC">Outcome</label><select id="fcC">${this.codeOpts(st.unit, st.code)}</select></div><div class="field"><span class="lbl">Cards</span>${H.seg('fcmode', [['due', 'Due and new'], ['all', 'All'], ['marked', 'Marked']], st.mode)}</div></div>
        ${boxes()}<div id="fcStage"></div>`;
      build(); next();
    };
    const next = () => {
      const s = H.$('#fcStage', main); cur = queue.shift(); shown = false;
      if (!cur) { s.innerHTML = `<div class="fb ok">No cards ${st.mode === 'due' ? 'due right now' : 'here'}. ${st.mode === 'due' ? 'Come back tomorrow, or choose “All” to practise anyway.' : ''}</div>`; return; }
      const cs = H.cardState(cur.id);
      s.innerHTML = `<div class="fcard" aria-live="polite"><div class="fmeta"><span class="chip">${cur.kind}</span><span class="chip code">Unit ${cur.u}</span>${cs.b ? `<span class="chip">Box ${cs.b}</span>` : '<span class="chip">New</span>'}${H.flagBtn('c:' + cur.id)}<span class="mut">${queue.length} left</span></div><div class="ffront">${H.esc(cur.front)}</div><div class="fback" hidden>${cur.back}</div></div>
        <div class="ctl" id="fcBtns"><button type="button" class="btn pri" data-fc="show">Show answer</button></div>`;
      H.$('[data-fc="show"]', s).focus();
    };
    main.onclick = e => {
      const b = e.target.closest('[data-fc]');
      if (b) {
        const a = b.dataset.fc, s = H.$('#fcStage', main);
        if (a === 'show') { H.$('.fback', s).hidden = false; shown = true; H.$('#fcBtns', s).innerHTML = `<span class="mut">How well did you know it?</span><button type="button" class="btn" data-fc="again">Again</button><button type="button" class="btn" data-fc="hard">Hard</button><button type="button" class="btn pri" data-fc="good">Good</button><button type="button" class="btn" data-fc="easy">Easy</button>`; H.$('[data-fc="good"]', s).focus(); return; }
        if (!shown) return;
        const ns = H.rateCard(cur.id, a); if (a === 'again') queue.push(cur);
        H.say(a === 'again' ? 'This card comes back in this session.' : `Moved to box ${ns.b}. Next review in ${ns.due - H.today()} day${ns.due - H.today() === 1 ? '' : 's'}.`);
        const lb = H.$('.lboxes', main); if (lb) lb.outerHTML = boxes();
        next(); return;
      }
    };
    main.onchange = e => { if (e.target.id === 'fcU') { st.unit = e.target.value; st.code = ''; draw(); } if (e.target.id === 'fcC') { st.code = e.target.value; draw(); } };
    H.segWire(main, 'fcmode', v => { st.mode = v; draw(); });
    draw();
  },

  quiz(main) {
    const pre = App._preset; App._preset = null;
    const st = { units: [], code: pre || '', types: ['mcq', 'tf', 'short'], n: 10, only: 'all' };
    if (pre) { const c = H.allCodes().find(x => x.code === pre); if (c) st.units = [c.unit]; }
    const draw = () => {
      main.innerHTML = `${this.head('Build a quiz', true)}<p class="mut">Choose what to practise. Wrong answers go to your mistake bank automatically.</p>
        <fieldset class="chips"><legend>Modules</legend>${UNITS.filter(Boolean).map(u => `<label><input type="checkbox" data-qu="${u.n}"${st.units.includes(u.n) ? ' checked' : ''}> ${u.n}. ${H.esc(u.title)}</label>`).join('')}</fieldset>
        <div class="filters"><div class="field"><label for="qbC">Outcome</label><select id="qbC">${this.codeOpts(st.units.length === 1 ? st.units[0] : '', st.code)}</select></div>
        <fieldset class="chips sm"><legend>Question types</legend>${[['mcq', 'Multiple choice'], ['tf', 'True or false'], ['short', 'Written answer']].map(t => `<label><input type="checkbox" data-qt="${t[0]}"${st.types.includes(t[0]) ? ' checked' : ''}> ${t[1]}</label>`).join('')}</fieldset>
        <div class="field"><span class="lbl">How many</span>${H.seg('qbn', [[5, '5'], [10, '10'], [20, '20']], st.n)}</div>
        <div class="field"><span class="lbl">Which questions</span>${H.seg('qbo', [['all', 'Any'], ['new', 'Not tried yet'], ['wrong', 'Got wrong before']], st.only)}</div></div>
        <div class="ctl"><button type="button" class="btn pri" id="qbGo">Start quiz</button></div><div id="qbOut"></div>`;
    };
    const go = () => {
      let pool = H.allQ().filter(q => (!st.units.length || st.units.includes(q.u)) && (!st.code || (q.codes || []).includes(st.code)) && st.types.includes(q.type === 'fill' || q.type === 'match' ? 'mcq' : q.type));
      if (st.only === 'new') pool = pool.filter(q => !H.prog.practice[q.id]); if (st.only === 'wrong') pool = pool.filter(q => H.prog.practice[q.id] === 'no' || H.rev.mist[q.id]);
      const pick = H.shuffle(pool, Date.now() % 9973).slice(0, st.n), out = H.$('#qbOut', main);
      if (!pick.length) { out.innerHTML = '<div class="fb no">No questions match. Choose more units or question types.</div>'; return; }
      out.innerHTML = `<h2>Your quiz: ${pick.length} question${pick.length > 1 ? 's' : ''}</h2><div id="qbQ"></div>`;
      H.checks(H.$('#qbQ', out), pick); out.scrollIntoView({ block: 'start' });
    };
    main.onclick = e => { if (e.target.id === 'qbGo') go(); };
    main.onchange = e => {
      const u = e.target.closest('[data-qu]'); if (u) { const n = +u.dataset.qu; st.units = u.checked ? st.units.concat(n) : st.units.filter(x => x !== n); st.code = ''; const sel = H.$('#qbC', main); sel.innerHTML = this.codeOpts(st.units.length === 1 ? st.units[0] : '', ''); return; }
      const t = e.target.closest('[data-qt]'); if (t) { st.types = t.checked ? st.types.concat(t.dataset.qt) : st.types.filter(x => x !== t.dataset.qt); return; }
      if (e.target.id === 'qbC') st.code = e.target.value;
    };
    draw();
    H.segWire(main, 'qbn', v => { st.n = +v; }); H.segWire(main, 'qbo', v => { st.only = v; });
    if (pre) go();
  },

  mistakes(main, unitN) {
    const ids = () => Object.keys(H.rev.mist).filter(id => { const q = H.qById(id); return q && (!unitN || q.u === unitN); });
    const crumb = unitN ? `<nav class="crumb" aria-label="Breadcrumb"><a href="#home">Grade 10 Science</a><span aria-hidden="true">›</span><a href="#u${unitN}">Unit ${unitN}</a><span aria-hidden="true">›</span><span aria-current="page">Mistake bank</span></nav><h1>Mistake bank</h1>` : this.head('Mistake bank', true);
    const draw = () => {
      const list = ids().map(H.qById);
      main.innerHTML = `${crumb}<p class="mut">Every question you get wrong is saved here. It leaves the bank after you answer it correctly twice in a row. ${list.length ? `<strong>${list.length} question${list.length > 1 ? 's' : ''} in the bank.</strong>` : ''}</p>
        ${list.length ? `<div class="ctl"><button type="button" class="btn" id="mbRe">Refresh the list</button></div><div id="mbQ"></div>` : `<div class="fb ok">Your mistake bank is empty${unitN ? ' for this unit' : ''}. Questions you get wrong in any quiz will appear here.</div>`}`;
      if (list.length) { H.checks(H.$('#mbQ', main), list); H.$$('.q', main).forEach(b => { const m = H.rev.mist[b.dataset.id]; if (m && m.s) H.$('.qh', b).insertAdjacentHTML('beforeend', '<span class="chip">1 of 2 correct</span>'); }); }
    };
    main.onclick = e => { if (e.target.id === 'mbRe') draw(); };
    draw();
  },

  readiness(main) {
    const draw = () => {
      main.innerHTML = `${this.head('Readiness by outcome', true)}<p class="mut">Each outcome combines your quiz accuracy with how confident you feel. Rate your confidence, then practise the red and amber ones. An outcome turns green only with quiz evidence.</p>
        <p class="rag"><span class="r-green">Ready</span><span class="r-amber">Getting there</span><span class="r-red">Needs work</span><span class="r-none">Not started</span></p>
        ${CURRICULUM.map(cu => `<h2>Unit ${cu.n}: ${H.esc(cu.title)}</h2><div class="tbl" tabindex="0"><table class="rdt"><thead><tr><th scope="col">Outcome</th><th scope="col">Quiz</th><th scope="col">Confidence</th><th scope="col">Status</th></tr></thead><tbody>${cu.items.map(it => { const r = H.readiness(it.code); return `<tr><td><strong>${it.code}</strong> I can ${H.esc(it.can)}</td><td>${r.ans ? `${r.ok} of ${r.ans} correct` : `<span class="mut">${r.qs} to try</span>`}</td><td>${H.seg('cf-' + it.code, [[1, 'Low'], [2, 'Medium'], [3, 'High']], r.conf || 0)}</td><td><span class="rgc r-${r.st}">${H.RAG[r.st]}</span> <a href="#revision-quiz" data-preset="${it.code}">Practise</a></td></tr>`; }).join('')}</tbody></table></div>`).join('')}`;
    };
    main.onclick = e => { const b = e.target.closest('[data-seg^="cf-"]'); if (!b) return; const code = b.dataset.seg.slice(3); H.rev.conf[code] = +b.dataset.v; H.saveRev(); const y = window.scrollY; draw(); window.scrollTo(0, y); };
    draw();
  },

  mock(main) {
    const PLAN = [{ g: 'A', m: 1, n: 10, label: 'Group A: very short answers (1 mark each)' }, { g: 'B', m: 2, n: 6, label: 'Group B: short answers (2 marks each)' }, { g: 'C', m: 3, n: 4, label: 'Group C: answers with reasons or calculations (3 marks each)' }, { g: 'D', m: 4, n: 2, label: 'Group D: long answers (4 marks each)' }];
    let paper = null, t0 = 0, timer = 0;
    const setup = () => {
      clearInterval(timer);
      const past = H.rev.mocks.slice(-5).reverse();
      main.innerHTML = `${this.head('Practice paper', true)}<p>A half-length paper in the style of the SEE Science and Technology exam: four groups worth 1, 2, 3 and 4 marks, 42 marks in all. Allow about 60 minutes. Multiple-choice answers are marked for you; for written answers you compare with the mark scheme and give yourself marks.</p>
        <fieldset class="chips"><legend>Modules to include</legend><label><input type="checkbox" data-mu="all" checked> All units</label>${UNITS.filter(Boolean).map(u => `<label><input type="checkbox" data-mu="${u.n}"> ${u.n}. ${H.esc(u.title)}</label>`).join('')}</fieldset>
        <div class="ctl"><button type="button" class="btn pri" id="mkGo">Start the paper</button></div>
        <details class="more"><summary>Command words: what each question asks for</summary><div class="more-b">${H.commandHTML()}</div></details>
        ${past.length ? `<h2>Earlier papers</h2><ul class="l">${past.map(p => `<li>${new Date(p.t).toLocaleDateString()}: ${p.got} of ${p.max} (${Math.round(p.got / p.max * 100)}%), ${p.min} min</li>`).join('')}</ul>` : ''}`;
    };
    const build = units => {
      const pool = H.allQ().filter(q => !units || units.includes(q.u)), used = new Set();
      const take = (f, n) => { const r = H.shuffle(pool.filter(q => f(q) && !used.has(q.id)), Date.now() % 7919).slice(0, n); r.forEach(q => used.add(q.id)); return r; };
      return PLAN.map(p => ({ p, qs: p.m === 1 ? take(q => q.type === 'mcq' || q.type === 'tf', p.n) : take(q => q.type === 'short' && (q.m || 2) === p.m, p.n).concat([]) })).map(s => { if (s.p.m > 1 && s.qs.length < s.p.n) s.qs = s.qs.concat(take(q => q.type === 'short', s.p.n - s.qs.length)); return s; });
    };
    const sit = () => {
      t0 = Date.now(); let n = 0;
      main.innerHTML = `${this.head('Practice paper', true)}<div class="mkbar"><span id="mkT">Time used: 0 min of about 60</span><button type="button" class="btn pri" id="mkDone">Finish and mark</button></div>
        ${paper.map(s => `<section class="mkg"><h2>${s.p.label}</h2>${s.qs.map(q => { n++; return `<div class="q mkq" data-id="${q.id}" data-m="${s.p.m}"><div class="qh"><span>Q${n}</span><span class="chip">${s.p.m} mark${s.p.m > 1 ? 's' : ''}</span>${(q.codes || []).map(c => `<span class="chip code">${c}</span>`).join('')}</div><p class="qt">${H.fmt(q.q)}</p>${q.type === 'short' ? `<label class="vh" for="mk_${q.id}">Your answer</label><textarea id="mk_${q.id}" rows="${s.p.m + 1}" class="ta"></textarea>` : q.type === 'tf' ? `<div class="opts" role="radiogroup"><label class="opt"><input type="radio" name="mk_${q.id}" value="true"> True</label><label class="opt"><input type="radio" name="mk_${q.id}" value="false"> False</label></div>` : `<div class="opts" role="radiogroup">${q.options.map((o, k) => `<label class="opt"><input type="radio" name="mk_${q.id}" value="${k}"> <span>${H.fmt(o)}</span></label>`).join('')}</div>`}</div>`; }).join('')}</section>`).join('')}
        <div class="ctl"><button type="button" class="btn pri" id="mkDone2">Finish and mark</button></div>`;
      timer = setInterval(() => { const el = H.$('#mkT'); if (!el) { clearInterval(timer); return; } el.textContent = `Time used: ${Math.floor((Date.now() - t0) / 6e4)} min of about 60`; }, 15000);
    };
    const mark = () => {
      clearInterval(timer);
      const min = Math.max(1, Math.round((Date.now() - t0) / 6e4));
      H.$$('.mkq', main).forEach(box => {
        const q = H.qById(box.dataset.id), m = +box.dataset.m;
        H.$$('input,textarea', box).forEach(x => { x.disabled = true; });
        if (q.type === 'short') {
          box.insertAdjacentHTML('beforeend', `<div class="model"><strong>Mark scheme.</strong> ${H.fmt(q.model)}${q.points ? `<ul class="l">${q.points.map(p => `<li>${H.fmt(p)}</li>`).join('')}</ul>` : ''}</div><div class="field"><label for="sm_${q.id}">Your marks for this answer</label><select id="sm_${q.id}" data-self="${q.id}">${Array.from({ length: m + 1 }, (_, k) => `<option value="${k}">${k} of ${m}</option>`).join('')}</select></div>`);
        } else {
          const c = H.$('input:checked', box), ok = c && c.value === String(q.answer);
          box.dataset.got = ok ? 1 : 0; H.mark(q.id, !!ok);
          H.$$('.opt', box).forEach(o => o.classList.toggle('ok', o.querySelector('input').value === String(q.answer)));
          box.insertAdjacentHTML('beforeend', `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : 'Not quite.'} ${H.fmt(ok ? q.fbOk : q.fbNo)}</div>`);
        }
      });
      const bar = H.$('.mkbar', main); bar.innerHTML = `<span>Give yourself marks for each written answer, then see your result.</span><button type="button" class="btn pri" id="mkRes">See result</button>`;
      H.$$('#mkDone2', main).forEach(b => { b.id = 'mkRes'; b.textContent = 'See result'; });
      paper.min = min; window.scrollTo(0, 0);
    };
    const result = () => {
      let got = 0, max = 0; const by = {};
      H.$$('.mkq', main).forEach(box => {
        const q = H.qById(box.dataset.id), m = +box.dataset.m; let g;
        if (q.type === 'short') { g = +(H.$(`[data-self="${q.id}"]`, box) || { value: 0 }).value; H.mark(q.id, g >= Math.ceil(m / 2)); } else g = +box.dataset.got * m;
        got += g; max += m; (q.codes || []).forEach(c => { by[c] = by[c] || [0, 0]; by[c][0] += g; by[c][1] += m; });
      });
      H.rev.mocks.push({ t: Date.now(), got, max, min: paper.min, by }); H.saveRev();
      const rows = Object.keys(by).sort((a, b) => by[a][0] / by[a][1] - by[b][0] / by[b][1]);
      main.innerHTML = `${this.head('Practice paper result', true)}<p class="big2">${got} of ${max} marks (${Math.round(got / max * 100)}%) in ${paper.min} min.</p>
        <h2>By outcome</h2><p class="mut">Weakest first. Wrong answers are now in your mistake bank.</p><div class="tbl" tabindex="0"><table><thead><tr><th scope="col">Outcome</th><th scope="col">Marks</th><th scope="col">Next step</th></tr></thead><tbody>${rows.map(c => { const l = H.lessonOfCode(c), p = by[c][0] / by[c][1]; return `<tr><td><strong>${c}</strong> ${H.esc(H.codeText(c))}</td><td><span class="rgc r-${p < 0.5 ? 'red' : p < 0.8 ? 'amber' : 'green'}">${by[c][0]} of ${by[c][1]}</span></td><td>${l ? `<a href="#${l.id}">Lesson</a> · ` : ''}<a href="#revision-quiz" data-preset="${c}">Practise</a></td></tr>`; }).join('')}</tbody></table></div>
        <div class="ctl"><a class="btn pri" href="#revision-mistakes">Open mistake bank</a><button type="button" class="btn" id="mkAgain">New paper</button></div>`;
    };
    main.onclick = e => {
      const id = e.target.id;
      if (id === 'mkGo') { const all = H.$('[data-mu="all"]', main).checked, us = H.$$('[data-mu]:checked', main).map(x => x.dataset.mu).filter(x => x !== 'all').map(Number); paper = build(all || !us.length ? null : us); sit(); window.scrollTo(0, 0); }
      if (id === 'mkDone' || id === 'mkDone2') mark();
      if (id === 'mkRes') result();
      if (id === 'mkAgain') setup();
    };
    main.onchange = e => { const c = e.target.closest('[data-mu]'); if (!c) return; if (c.dataset.mu === 'all' && c.checked) H.$$('[data-mu]:not([data-mu="all"])', main).forEach(x => { x.checked = false; }); else if (c.checked) H.$('[data-mu="all"]', main).checked = false; };
    setup();
    return { destroy() { clearInterval(timer); } };
  },

  plan(main) {
    const p = H.rev.plan;
    const draw = () => {
      const pl = H.rev.plan;
      let body = '';
      if (pl) {
        const days = Math.max(1, Math.round((new Date(pl.date + 'T00:00') - new Date(new Date().toDateString())) / 864e5));
        const weak = H.weakest(999).filter(c => c.st !== 'green'), out = [];
        const n = Math.min(days, 60);
        for (let d = 0; d < n; d++) {
          const date = new Date(Date.now() + d * 864e5), left = n - d;
          let items;
          if (left === 1) items = [['Final check', 'Flashcards due today and your mistake bank only. Rest well.', '#revision-cards']];
          else if (left === 2 || (d && d % 7 === 6)) items = [['Practice paper', 'Sit a practice paper, then mark it by outcome.', '#revision-mock'], ['Mistake bank', 'Clear the questions from the paper.', '#revision-mistakes']];
          else { const per = Math.max(1, Math.ceil(weak.length / Math.max(1, n - 2 - Math.floor(n / 7)))); const today = weak.splice(0, Math.min(per, 3)); items = today.map(c => { const l = H.lessonOfCode(c.code); return [`${c.code}`, H.esc(c.can), l ? '#' + l.id : '#revision-quiz', c.code]; }); items.push(['Flashcards', 'Cards due today (about 10 minutes).', '#revision-cards']); }
          out.push(`<li><h3>${date.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}${d === 0 ? ' (today)' : ''}</h3><ul>${items.map(i => `<li><a href="${i[2]}">${H.esc(i[0])}</a>${i[3] ? ` <a class="mut" href="#revision-quiz" data-preset="${i[3]}">Practise</a>` : ''}<br><span class="mut">${i[1]}</span></li>`).join('')}</ul></li>`);
        }
        body = `<p><strong>${days} day${days > 1 ? 's' : ''} until ${H.esc(pl.date)}.</strong> The plan starts with outcomes marked “Needs work”, then “Getting there”, then those not started. It updates each time you practise.${days > 60 ? ' The first 60 days are shown.' : ''}</p><ol class="plan">${out.join('')}</ol>`;
      }
      main.innerHTML = `${this.head('Revision planner', true)}<p class="mut">Enter your exam date. The plan is built from your weakest outcomes and links each session to the right lesson or quiz.</p>
        <div class="filters"><div class="field"><label for="plD">Exam date</label><input type="date" id="plD" value="${pl ? pl.date : ''}"></div><div class="field"><label for="plW">Or weeks from today</label><input type="number" id="plW" min="1" max="30" inputmode="numeric" placeholder="for example 6"></div></div>
        <div class="ctl"><button type="button" class="btn pri" id="plGo">Make my plan</button>${pl ? '<button type="button" class="btn" id="plClr">Clear plan</button>' : ''}</div><div id="plOut">${body}</div>`;
    };
    main.onclick = e => {
      if (e.target.id === 'plGo') { let d = H.$('#plD', main).value; const w = +H.$('#plW', main).value; if (!d && w > 0) d = new Date(Date.now() + w * 7 * 864e5).toISOString().slice(0, 10); if (!d) { H.$('#plOut', main).innerHTML = '<div class="fb no">Enter a date or a number of weeks.</div>'; return; } if (new Date(d + 'T00:00') <= new Date(new Date().toDateString())) { H.$('#plOut', main).innerHTML = '<div class="fb no">Choose a date after today.</div>'; return; } H.rev.plan = { date: d }; H.saveRev(); draw(); }
      if (e.target.id === 'plClr') { H.rev.plan = null; H.saveRev(); draw(); }
    };
    draw();
  },

  marked(main) {
    const f = Object.keys(H.rev.flags), rows = [];
    f.forEach(id => {
      const [k, ...r] = id.split(':'), v = r.join(':');
      if (k === 'q') { const q = H.qById(v); if (q) rows.push(['Question', H.plain(q.q).slice(0, 120), `#u${q.u}-practice`, id]); }
      else if (k === 'l') { const x = App.findItem(v); if (x) rows.push(['Lesson', x.it.title, '#' + v, id]); }
      else if (k === 'ix') { const d = IX[v]; if (d) { const l = UNITS.filter(Boolean).flatMap(u => u.lessons).find(l2 => l2.blocks.some(b => b.ix === v)); rows.push(['Activity', d.title, l ? '#' + l.id : '#home', id]); } }
      else if (k === 'c') { const c = H.cards().find(x => x.id === v); if (c) rows.push(['Flashcard', c.front, `#u${c.u}-flashcards`, id]); }
    });
    main.innerHTML = `${this.head('Marked for revision', true)}<p class="mut">Use “Mark for revision” on any lesson, question, flashcard or activity to collect it here.</p>${rows.length ? `<ul class="res">${rows.map(r => `<li><a href="${r[2]}"><small>${r[0]}</small><strong>${H.esc(r[1])}</strong></a>${H.flagBtn(r[3])}</li>`).join('')}</ul><p><a href="#revision-cards" class="btn">Practise marked flashcards</a></p>` : '<div class="fb ok">Nothing marked yet.</div>'}`;
  }
};
