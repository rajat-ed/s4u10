/* =====================================================================
   Science4U Grade 10 additions to the shared App: course home, module
   review items (flashcards, mistake bank), revision routes, lesson
   summaries, credits, settings and teacher-mode text.
   ===================================================================== */
Object.assign(App.ICON, {
  cards: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v10"/></svg>',
  bank: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9"/><path d="M12 7v5l3 2M17 3h4v4"/></svg>'
});
Object.assign(App.KIND, { cards: 'Flashcards', bank: 'Mistake bank' });
App.THUMB = { 1: 'freefall_ball', 2: 'crops', 3: 'bee_flower', 4: 'mono_cross', 5: 'heart_int', 6: 'glacier', 7: 'hammer_feather', 8: 'balloon', 9: 'thermom', 10: 'rainbow', 11: 'transformer', 12: 'milkyway', 13: 'spectrum', 14: 'ptable', 15: 'electrolysis', 16: 'ghg', 17: 'cu_nitric', 18: 'methane_rep', 19: 'soap' };
App.thumb = n => App.THUMB[n];
App.groups = function (u) {
  if (u._groups) return u._groups;
  const cu = CURRICULUM.find(c => c.n === u.n), gs = [];
  u.lessons.forEach(l => {
    const code = l.curriculum.length === 1 ? l.curriculum[0] : 'intro';
    let g = gs[gs.length - 1];
    if (!g || g.code !== code) { const it = cu.items.find(i => i.code === code); g = { code, title: code === 'intro' ? 'Introduction' : it ? it.text.split(':')[0] : code, items: [] }; gs.push(g); }
    const act = l.blocks.filter(b => b.ix).length;
    g.items.push({ id: l.id, kind: 'lesson', title: `${l.num} ${l.title}`, l, act, min: this.readMin(l.blocks, act * 4) });
  });
  const n = u.n, gl = u.glossary.length, pr = (u.practice || []).length, nc = H.cards().filter(c => c.u === n).length;
  gs.push({ code: 'review', title: 'Review and practice', items: [
    { id: `u${n}-terms`, kind: 'read', title: 'Key terms', note: `${gl} terms`, min: Math.max(3, Math.round(gl / 6)) },
    { id: `u${n}-mistakes`, kind: 'read', title: 'Common mistakes', note: `${u.mistakes.length} to avoid`, min: Math.max(2, u.mistakes.length) },
    { id: `u${n}-worked`, kind: 'worked', title: 'Worked examples', note: `${u.worked.length} examples`, min: u.worked.length * 4 },
    { id: `u${n}-flashcards`, kind: 'cards', title: 'Flashcards', note: `${nc} cards`, min: Math.max(5, Math.round(nc / 3)) },
    { id: `u${n}-practice`, kind: 'quiz', title: 'Practice quiz', note: `${pr} questions`, min: Math.round(pr * 1.2) },
    { id: `u${n}-mistakebank`, kind: 'bank', title: 'Mistake bank', note: 'Questions you got wrong', min: 5 },
    { id: `u${n}-revision`, kind: 'sum', title: 'Revision card and lesson summaries', note: 'One screen per lesson', min: 8 },
    { id: `u${n}-sources`, kind: 'read', title: 'Sources', note: 'Where the facts and data come from', min: 2 }] });
  return (u._groups = gs);
};

App.home = function (main) {
  this.view = 'home';
  const units = UNITS.filter(Boolean), all = units.flatMap(u => this.items(u)), done = all.filter(i => this.isDone(i)).length;
  const last = H.prog.last && this.findItem(H.prog.last), next = last ? last.it : (units[0] ? this.items(units[0])[0] : null);
  const due = H.dueCount(), mist = Object.keys(H.rev.mist).length;
  const art = k => H.figImg(k, 200).replace(' data-lb tabindex="0"', '').replace(/alt="[^"]*"/, 'alt=""');
  const areas = [['Scientific study', [1]], ['Biology', [2, 3, 4, 5, 6]], ['Physics', [7, 8, 9, 10, 11]], ['Astronomy', [12]], ['Information and communication technology', [13]], ['Chemistry', [14, 15, 16, 17, 18, 19]]];
  main.innerHTML = `<div class="home">
    <section class="chero" aria-labelledby="ch1"><div class="chero-t">
      <h1 id="ch1">Grade 10 Science and Technology</h1>
      <p class="lead">A study and revision companion for the nineteen units of the CDC Nepal Secondary Education Curriculum 2078. Use it alongside your lessons and practicals to go over a unit again, try the simulations and prepare for the SEE.</p>
      <div class="cprog">${this.bar(all.length ? done / all.length : 0, 'Your progress')}<span>${done} of ${all.length} items completed</span></div>
      ${next ? `<a class="btn pri lg" href="#${next.id}">${last ? 'Resume' : 'Start with Unit 1'}<span class="vh">: ${H.esc(next.title)}</span></a>${last ? `<span class="resume-t">${H.esc(next.title)}</span>` : ''}` : ''}
    </div><div class="chero-art" aria-hidden="true">${['heart_int', 'rainbow', 'milkyway', 'ptable'].map(k => `<span>${art(k)}</span>`).join('')}</div></section>
    <div class="cgrid"><section aria-labelledby="mh"><h2 id="mh">Units</h2>${areas.map(a => `<h3 class="areah">${a[0]}</h3><ol class="mlist">${a[1].map(n => this.modCard(CURRICULUM.find(c => c.n === n))).join('')}</ol>`).join('')}</section>
    <aside class="cside" aria-label="Tools">
      <div class="cbox"><h3>Revision</h3><ul class="tl"><li><a href="#revision-cards">Flashcards</a><span>${due} due today</span></li><li><a href="#revision-mistakes">Mistake bank</a><span>${mist} question${mist === 1 ? '' : 's'} to clear</span></li><li><a href="#revision-readiness">Readiness by outcome</a><span>Red, amber or green for each curriculum outcome</span></li><li><a href="#revision-mock">Practice paper</a><span>SEE-style, marked by outcome</span></li><li><a href="#revision-plan">Revision planner</a><span>A day-by-day plan to your exam</span></li></ul></div>
      <div class="cbox"><h3>Tools</h3><ul class="tl"><li><a href="#search">Search</a><span>Lessons, key terms, questions and curriculum codes</span></li><li><a href="#revision">Revision hub</a><span>Everything for revising in one place</span></li></ul></div>
      <div class="cbox"><h3>About Science4U</h3><p>A companion to classroom teaching, following the CDC Nepal Secondary Education Curriculum (Grades 9–10) 2078 for Grade 10 Science and Technology. Data and facts were last checked in ${H.REVIEWED}. Progress is saved only on this device.</p><a href="#settings">Settings and privacy</a></div>
    </aside></div></div>`;
};

/* Item page: shared layout plus flashcards, mistake bank and lesson summaries */
App._itemPage0 = App.itemPage;
App.itemPage = function (main, u, id) {
  const n = u.n;
  if (id === `u${n}-flashcards` || id === `u${n}-mistakebank` || id === `u${n}-revision`) {
    const f = this.findItem(id); if (!f) { this.modulePage(main, u); return; }
    const { its, k, it } = f, prev = its[k - 1], next = its[k + 1], nu = this.unit(n + 1);
    this.view = 'i' + id;
    const nextHref = next ? '#' + next.id : nu ? '#u' + nu.n : '#home', nextT = next ? next.title : nu ? `Unit ${nu.n}: ${nu.title}` : 'Home', done = this.isDone(it);
    const nav = `<footer class="inav no-print"><div class="inav-done"><button class="btn" data-complete="${it.id}" aria-pressed="${done}">${done ? '<span aria-hidden="true">✓</span> Completed' : 'Mark as completed'}</button></div><div class="inav-go">${prev ? `<a class="btn" href="#${prev.id}" aria-label="Previous item: ${H.esc(prev.title)}">Previous</a>` : `<a class="btn" href="#u${n}">Unit overview</a>`}<a class="btn pri" data-next="${it.id}" href="${nextHref}">${next ? 'Go to next item' : nu ? 'Next unit' : 'Finish'}</a></div><p class="upnext"><span class="mut">Up next:</span> ${H.esc(nextT)}</p></footer>`;
    if (id === `u${n}-flashcards`) { Rev._cs = null; Rev.cards(main, n); main.insertAdjacentHTML('beforeend', nav); return; }
    if (id === `u${n}-mistakebank`) { Rev.mistakes(main, n); main.insertAdjacentHTML('beforeend', nav); return; }
    const ctx = { imgs: [] };
    const sums = u.lessons.map(l => {
      const keys = (H.KEYS || {})[l.id] || [], fx = (u.formulas || []).filter(x => x.l === l.id), ms = u.mistakes.filter(m => m.l === l.id).slice(0, 2);
      const vis = l.blocks.find(b => b.fig || b.figs);
      return `<section class="lsum" id="sum-${l.id}"><h2>${H.esc(l.num)} ${H.esc(l.title)}</h2><div class="lsum-g"><div>${keys.length ? `<h3>Key points</h3><ul class="l">${keys.map(x => `<li>${H.fmt(x)}</li>`).join('')}</ul>` : ''}${fx.length ? `<h3>Formulas</h3><ul class="l fxl">${fx.map(x => `<li><strong>${H.esc(x.name)}:</strong> <span class="fx">${H.fmt(x.f)}</span></li>`).join('')}</ul>` : ''}${ms.length ? `<h3>Watch out</h3><ul class="l">${ms.map(m => `<li><strong>${H.esc(m.title)}</strong> ${H.fmt(m.text)}</li>`).join('')}</ul>` : ''}<p><a href="#${l.id}">Open the lesson</a></p></div>${vis ? `<div class="lsum-v">${H.figBlock(Object.assign({}, vis, { h: 200, cols: vis.cols }))}</div>` : ''}</div></section>`;
    }).join('');
    main.innerHTML = `<article class="item k-sum"><nav class="crumb" aria-label="Breadcrumb"><a href="#home">Grade 10 Science</a><span aria-hidden="true">›</span><a href="#u${n}">Unit ${n}</a><span aria-hidden="true">›</span><span aria-current="page">${H.esc(it.title)}</span></nav>
      <header class="ihead"><p class="ikind"><span class="iic k-sum">${this.ICON.sum}</span>Summary · ${it.min} min</p><h1>${H.esc(it.title)}</h1></header>
      <div class="ibody">${this.revCard(u).replace(/<h3(\s|>)/g, '<h2$1').replace(/<\/h3>/g, '</h2>').replace(/<h4(\s|>)/g, '<h3$1').replace(/<\/h4>/g, '</h3>')}
      <div class="ctl no-print"><a class="btn" href="#u${n}-flashcards">Flashcards for this unit</a><a class="btn" href="#revision-quiz" data-preset-unit="${n}">Quiz on this unit</a></div>
      ${sums}</div>${nav}</article>`;
    return;
  }
  this._itemPage0(main, u, id);
  const l = (this.findItem(id) || {}).it; if (l && l.kind === 'lesson') { const h = H.$('.ihead .meta', main); if (h) h.insertAdjacentHTML('beforeend', H.flagBtn('l:' + id)); }
};

/* Revision routes */
App.revision = function (main, raw) {
  this.view = 'revision';
  const sub = raw.replace(/^revision-?/, '');
  if (/^\d+$/.test(sub)) { location.replace('#u' + sub + '-revision'); return; }
  const fn = { '': 'hub', cards: 'cards', quiz: 'quiz', mistakes: 'mistakes', readiness: 'readiness', mock: 'mock', plan: 'plan', marked: 'marked' }[sub] || 'hub';
  if (fn === 'cards') Rev._cs = null;
  const h = Rev[fn](main); if (h && h.destroy) this.handles.push(h);
};
document.addEventListener('click', e => {
  const p = e.target.closest('[data-preset],[data-preset-unit]'); if (!p) return;
  App._preset = p.dataset.preset || null; App._presetUnit = p.dataset.presetUnit ? +p.dataset.presetUnit : null;
  if (location.hash === '#revision-quiz') { e.preventDefault(); App.route(); }
});
Rev._quiz0 = Rev.quiz;
Rev.quiz = function (main) { const pu = App._presetUnit; App._presetUnit = null; Rev._quiz0.call(this, main); if (pu) { const c = H.$(`[data-qu="${pu}"]`, main); if (c) { c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); } } };

/* Search also covers questions, worked examples, mistakes and activities */
App._index0 = App.index;
App.index = function () {
  const out = this._index0();
  UNITS.filter(Boolean).forEach(u => {
    (u.practice || []).forEach(q => out.push({ kind: 'Question', t: H.plain(q.q).slice(0, 90), s: H.plain(q.model || (q.options || []).join(' ')), href: `#u${u.n}-practice`, codes: (q.codes || []).join(' ') }));
    u.worked.forEach(w => out.push({ kind: 'Worked example', t: w.title, s: H.plain(w.q), href: `#u${u.n}-worked`, codes: '' }));
    u.mistakes.forEach(m => out.push({ kind: 'Common mistake', t: m.title, s: H.plain(m.text), href: `#u${u.n}-mistakes`, codes: '' }));
    u.lessons.forEach(l => l.blocks.filter(b => b.ix && IX[b.ix]).forEach(b => out.push({ kind: 'Activity', t: IX[b.ix].title, s: H.plain(IX[b.ix].goal || ''), href: '#' + l.id, codes: (IX[b.ix].code || []).join(' ') })));
  });
  return out;
};

App.settings = function (main) {
  this.view = 'settings';
  const s = H.settings, seg = (k, opts) => `<div class="seg" role="group">${opts.map(o => `<button data-set="${k}" data-v="${o[0]}" aria-pressed="${String(s[k]) === String(o[0])}">${o[1]}</button>`).join('')}</div>`;
  main.innerHTML = `<h1>Settings</h1>
    <div class="panel"><div class="field"><span class="lbl">Theme</span>${seg('theme', [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']])}</div>
    <div class="field"><span class="lbl">Lite mode</span>${seg('lite', [['auto', 'Auto'], ['on', 'On'], ['off', 'Off']])}<small class="mut">Lite mode swaps 3D models for flat diagrams and reduces animation. Auto is ${H.autoLite() ? 'on' : 'off'} for this device.</small></div>
    <div class="field"><span class="lbl">Text size</span>${seg('size', [[0, 'Normal'], [1, 'Large'], [2, 'Larger']])}</div></div>
    <div class="panel"><h2 style="margin-top:0">Progress and revision</h2><p>Lesson ticks, quiz answers, flashcard boxes, the mistake bank, confidence ratings and your revision plan are saved on this device only.</p><div id="resetBox"><button class="btn" id="resetP">Reset progress</button></div></div>
    <div class="panel" id="about"><h2 style="margin-top:0">About</h2><p>Science4U is a study and revision aid for Grade 10 Science and Technology, following the CDC Nepal Secondary Education Curriculum (Grades 9–10) 2078. It supports what is taught in class and in the lab; it does not replace lessons, practical work or your teacher. Data and facts were last checked in ${H.REVIEWED}; each unit lists its sources at the end.</p><p><strong>Privacy.</strong> Science4U has no accounts and collects no personal information. Your progress and settings stay in this browser, and Reset progress clears them.</p></div>`;
  main.onclick = e => {
    const b = e.target.closest('[data-set]');
    if (b) { const k = b.dataset.set; s[k] = k === 'size' ? +b.dataset.v : b.dataset.v; H.applySettings(); this.settings(main); return; }
    if (e.target.id === 'resetP') { H.$('#resetBox').innerHTML = '<p><strong>Delete all saved progress and revision data on this device?</strong></p><button class="btn pri" id="resetYes">Delete progress</button> <button class="btn" id="resetNo">Cancel</button>'; H.$('#resetYes').focus(); }
    if (e.target.id === 'resetNo') this.settings(main);
    if (e.target.id === 'resetYes') { H.prog = { lessons: {}, objs: {}, practice: {}, last: '' }; H.saveProg(); H.rev = { cards: {}, mist: {}, conf: {}, flags: {}, mocks: [], plan: null }; H.saveRev(); this.refreshSide(); H.$('#resetBox').innerHTML = '<p>Progress deleted.</p>'; }
  };
};

App.credits = function (main) {
  this.view = 'credits';
  const by = {}; Object.values(H.FIGS).forEach(f => { (by[f.src] = by[f.src] || []).push(f); });
  main.innerHTML = `<h1>Image credits</h1><p>Photographs and scientific illustrations come from OpenStax textbooks (Rice University), licensed under Creative Commons Attribution 4.0 (CC BY 4.0), lightly resized for this course. Simulations, charts and diagrams drawn in the page are made for Science4U.</p>
    <h2>3D models</h2><p>Heart and lungs: BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 Japan (simplified, as in Health4U). Molecules, DNA, atoms, the generator and the expanding universe are built in code for Science4U.</p>
    ${Object.keys(by).map(k => { const s = H.FIGSRC[k]; return `<h2><a href="${s[2]}" target="_blank" rel="noopener">${H.esc(s[0])}</a></h2><p class="mut">${H.esc(s[1])} · ${by[k].length} image${by[k].length > 1 ? 's' : ''}</p><ul class="l cols2">${by[k].map(f => `<li>${H.esc(f.label)}</li>`).join('')}</ul>`; }).join('')}`;
};

App._teacher0 = App.teacherPage;
App.teacherPage = function (main) {
  this._teacher0(main);
  const tot = CURRICULUM.reduce((s, c) => s + c.hours, 0);
  const h = H.$('#tplan', main); if (h) { h.textContent = `Suggested time plan (${tot} hours)`; const p = h.nextElementSibling; if (p) p.textContent = `Curriculum working hours by unit: ${CURRICULUM.map(c => c.hours).join(' / ')}. Minutes are split by lesson weight and rounded to 5.`; }
  const ih = H.$('#timg', main); if (ih) { const t = ih.nextElementSibling; ih.hidden = true; if (t) t.hidden = true; }
  const nav = H.$('.unav a[href="#timg"]', main); if (nav) nav.remove();
};
