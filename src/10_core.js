<script>
/* =====================================================================
   Science4U Grade 10 core (engine shared with Health4U). Vanilla JS, no build step.
   Teachers: lesson content lives in UNITS (further down). This part is
   the engine: helpers, settings, router, renderers and shared tools.
   ===================================================================== */
const H = {};
const IX = {};          // interactive registry: IX.name = {title, goal, code, notice, alt, init(el) -> {destroy}}
const UNITS = [];       // filled by each unit block: UNITS[0] = {...}

/* ---------- Small helpers ---------- */
H.$ = (s, r = document) => r.querySelector(s);
H.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
H.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
H.el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) { if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); } if (html) e.innerHTML = html; return e; };
H.store = {
  get(k, d) { try { const v = localStorage.getItem('s4u10.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('s4u10.' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
  del(k) { try { localStorage.removeItem('s4u10.' + k); } catch (e) {} }
};
H.say = msg => { const l = H.$('#live'); if (l) { l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 30); } };
H.fetchT = (url, ms = 8000) => {
  const ctl = 'AbortController' in window ? new AbortController() : null;
  const t = setTimeout(() => ctl && ctl.abort(), ms);
  return fetch(url, ctl ? { signal: ctl.signal } : {}).finally(() => clearTimeout(t));
};
H.shuffle = (a, seed = 7) => { const r = a.slice(); let s = seed; for (let i = r.length - 1; i > 0; i--) { s = s * 16807 % 2147483647; const j = s % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; };
H.norm = s => String(s).toLowerCase().replace(/[^a-z0-9ऀ-ॿ]+/g, ' ').trim();

/* Inline text format used in lesson data:
   **bold**   [[term]] or [[term|shown text]] (glossary link)   [VERIFY p.11] (flag)   *term* (italic) */
H.fmt = s => {
  let t = H.esc(s);
  t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, (m, k, v) => `<button type="button" class="term" data-term="${H.esc(H.norm(k))}">${v}</button>`);
  t = t.replace(/\[\[([^\]]+)\]\]/g, (m, k) => `<button type="button" class="term" data-term="${H.esc(H.norm(k))}">${k}</button>`);
  t = t.replace(/\[([^\]]+)\]\((#[a-z0-9-]+)\)/g, '<a href="$2">$1</a>');
  t = t.replace(/\s*\[VERIFY[^\]]*\]/g, () => (window.App && App.teacher) ? ' <span class="verify">VERIFY</span>' : '');
  t = t.replace(/(^|[\s(])\*([^*]+)\*(?=[\s).,;:]|$)/g, '$1<em class="book">$2</em>');
  return t;
};
H.plain = s => String(s || '').replace(/\*\*|\[\[|\]\]/g, '').replace(/\|[^\]]*/g, '');

/* ---------- Settings ---------- */
H.settings = Object.assign({ theme: 'system', lite: 'auto', images: null, size: 0 }, H.store.get('settings', {}));
H.conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
if (!H.settings.images) H.settings.images = H.conn ? 'wifi' : 'always';
H.autoLite = () => ((navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2));
H.isLite = () => H.settings.lite === 'on' || (H.settings.lite === 'auto' && H.autoLite());
H.saveData = () => !!(H.conn && H.conn.saveData);
H.applySettings = () => {
  const r = document.documentElement;
  if (H.settings.theme === 'system') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', H.settings.theme);
  r.setAttribute('data-size', String(H.settings.size || 0));
  r.classList.toggle('lite', H.isLite());
  H.store.set('settings', H.settings);
};

/* ---------- Progress (local only) ---------- */
H.prog = Object.assign({ lessons: {}, objs: {}, practice: {}, last: '' }, H.store.get('progress', {}));
H.saveProg = () => H.store.set('progress', H.prog);
H.unitProgress = u => {
  const ls = u.lessons.map(l => l.id), ps = (u.practice || []).map(p => p.id);
  const done = ls.filter(id => H.prog.lessons[id]).length + ps.filter(id => H.prog.practice[id] === 'ok').length;
  const total = ls.length + ps.length;
  return total ? done / total : 0;
};
H.ring = (f, label) => {
  const r = 26, c = 2 * Math.PI * r, pct = Math.round(f * 100);
  return `<svg class="ring" viewBox="0 0 64 64" role="img" aria-label="${H.esc(label)} ${pct}% complete"><circle class="bg" cx="32" cy="32" r="${r}"/><circle class="fg" cx="32" cy="32" r="${r}" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}"/><text x="32" y="33">${pct}%</text></svg>`;
};

/* ---------- Shared content pieces ---------- */
H.BOXLABEL = { extension: 'Extension', mistake: 'Common mistake', correction: 'Correction', updated: 'Key point', curriculum: 'Curriculum content', beyond: 'Beyond the curriculum', textbook: 'Note' };
H.HELPLINES = [ // checked December 2026
  { n: '102', t: 'Ambulance, for chest pain, poisoning or any medical emergency' },
  { n: '101', t: 'Fire brigade' }, { n: '100', t: 'Police' },
  { n: '1098', t: 'Child Helpline (CWIN): free help for children, including online harassment' },
  { n: '1166', t: 'Mental health and suicide prevention support (TPO Nepal), 8 am to 8 pm' }
];
H.helpCard = (which) => {
  const list = which ? H.HELPLINES.filter(h => which.includes(h.n)) : H.HELPLINES;
  return `<div class="help" role="group" aria-label="Who can help"><h3>Who can help</h3><p>In an emergency, call for help first. Numbers in Nepal:</p><ul>${list.map(h => `<li><a href="tel:${h.n}">${h.n}</a> – ${H.esc(h.t)}</li>`).join('')}</ul></div>`;
};

/* Block renderer. Block types used in UNITS:
   {p}, {h3}, {list}, {olist}, {table:{head,rows}}, {box:{type,title,text|list}}, {think},
   {ix:'name'}, {img:{...}}, {task:{...}}, {help:[numbers]|true}, {health:true} */
H.block = (b, ctx) => {
  if (b.p) return `<p>${H.fmt(b.p)}</p>`;
  if (b.h3) return `<h3>${H.fmt(b.h3)}</h3>`;
  if (b.list) return `<ul class="l${b.list.length >= 3 && b.list.every(x => x.length < 130) ? ' cards' : ''}">${b.list.map(x => `<li>${H.fmt(x)}</li>`).join('')}</ul>`;
  if (b.olist) return `<ol class="l${b.olist.length >= 3 && b.olist.every(x => x.length < 130) ? ' cards' : ''}">${b.olist.map(x => `<li>${H.fmt(x)}</li>`).join('')}</ol>`;
  if (b.table) return `<div class="tbl" tabindex="0"><table>${b.table.caption ? `<caption class="vh">${H.esc(b.table.caption)}</caption>` : ''}<thead><tr>${b.table.head.map(x => `<th scope="col">${x ? H.fmt(x) : '<span class="vh">Item</span>'}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map(x => `<td>${H.fmt(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (b.box && (b.box.type === 'correction' || b.box.type === 'textbook')) { const x = b.box; return `${x.title ? `<h3 class="bt">${H.fmt(x.title)}</h3>` : ''}${x.text ? `<p>${H.fmt(x.text)}</p>` : ''}${x.list ? `<ul class="l">${x.list.map(y => `<li>${H.fmt(y)}</li>`).join('')}</ul>` : ''}`; }
  if (b.box && b.box.type === 'curriculum') return '';
  if (b.box && b.box.type === 'beyond' && /book/i.test(b.box.text || '')) return '';
  if (b.box) { const x = b.box; return `<div class="box ${x.type}"><span class="bl">${H.BOXLABEL[x.type]}</span>${x.title ? `<h3 class="bt">${H.fmt(x.title)}</h3>` : ''}${x.text ? `<p>${H.fmt(x.text)}</p>` : ''}${x.list ? `<ul class="l">${x.list.map(y => `<li>${H.fmt(y)}</li>`).join('')}</ul>` : ''}</div>`; }
  if (b.note) return `<div class="cnote" role="note"><b>${H.esc(b.note.title || 'Before you read')}</b><p>${H.fmt(b.note.text)}</p>${b.note.care === false ? '' : '<p>If anything here brings up difficult feelings or memories, it is fine to pause, skip ahead or talk to someone you trust. Child Helpline <a href="tel:1098">1098</a> is free.</p>'}</div>`;
  if (b.think) return `<div class="think"><b>Think first</b>${H.fmt(b.think)}</div>`;
  if (b.ix) return `<div class="ix-mount" data-ix="${b.ix}"></div>`;
  if (b.fig || b.figs) return H.figBlock(b);
  if (b.img) { ctx.imgs.push(b.img); return `<div class="img-mount" data-title="${H.esc(b.img.title)}"></div>`; }
  if (b.task) return ''; /* class activities show in teacher mode only */
  if (b.help) return H.helpCard(b.help === true ? null : b.help);
  if (b.health) return `<p class="mut"><strong>For real symptoms, see a health worker.</strong></p>`;
  return '';
};
/* Lesson body: figures, interactives, safety notes and help stay in view; longer runs of reading text
   fold into "Read more" sections so the page leads with pictures and activities. */
H.isText = b => !!(b.p || b.h3 || b.list || b.olist || b.table || b.think || (b.box && ['extension', 'correction', 'textbook', 'beyond'].includes(b.box.type)));
H.lessonBody = (l, ctx) => {
  /* Long stretches of text fold under "Read more"; short ones stay open. A fold never holds a heading
     with nothing under it, and the heading is not repeated inside (it is the fold's title). */
  const out = []; let run = [], first = true;
  const words = r => H.plain(r.map(b => b.p || b.h3 || (b.list || b.olist || []).join(' ') || (b.table ? b.table.rows.flat().join(' ') : '') || (b.box ? (b.box.title || '') + ' ' + (b.box.text || '') + ' ' + (b.box.list || []).join(' ') : '') || (b.note ? b.note.text || '' : '')).join(' ')).length;
  const flush = () => {
    if (!run.length) return;
    if (first) { const keep = run[0].think || run[0].h3 ? 2 : 1; run.slice(0, keep).forEach(b => out.push(H.block(b, ctx))); run = run.slice(keep); first = false; }
    const head = run[0] && run[0].h3 ? run[0] : null, body = head ? run.slice(1) : run;
    if (body.length >= 2 && words(body) > 420) {
      out.push(`<details class="more"><summary>${head ? 'Read more: ' + H.esc(H.plain(head.h3)) : 'Read the full notes'}</summary><div class="more-b">${body.map(b => H.block(b, ctx)).join('')}</div></details>`);
    } else run.forEach(b => out.push(H.block(b, ctx)));
    run = [];
  };
  l.blocks.forEach(b => { if (H.isText(b)) run.push(b); else { flush(); first = false; out.push(H.block(b, ctx)); } });
  flush();
  return out.join('');
};
H.taskCard = t => `<div class="task"><div class="bl">${t.kind === 'project' ? 'Project' : 'Offline task'}${t.curriculumActivity ? ' · Curriculum activity' : ''}${t.curriculumAssessment ? ' · Curriculum assessment' : ''}</div><h4>${H.fmt(String(t.title).replace(/^Activity \d+\.\d+:\s*/, ''))}</h4>${(t.codes || []).map(c => `<span class="chip code">${c}</span> `).join('')}${t.steps ? `<ol class="l">${t.steps.map(s => `<li>${H.fmt(s)}</li>`).join('')}</ol>` : ''}${t.text ? `<p>${H.fmt(t.text)}</p>` : ''}${t.template ? `<button class="btn sm" data-print-template="${H.esc(t.template)}">Print template</button>` : ''}</div>`;

/* ---------- Glossary popover ---------- */
H.glossary = () => { const g = {}; UNITS.forEach(u => (u.glossary || []).forEach(t => { g[H.norm(t.term)] = Object.assign({ unit: u.n }, t); (t.also || []).forEach(a => g[H.norm(a)] = g[H.norm(t.term)]); })); return g; };
H.pop = (btn) => {
  const g = H.glossary(), t = g[btn.dataset.term];
  let p = H.$('#pop'); if (!p) { p = H.el('div', { id: 'pop', class: 'pop', role: 'dialog', 'aria-modal': 'false' }); document.body.appendChild(p); }
  if (!t) { p.classList.remove('open'); return; }
  p.innerHTML = `<h4>${H.esc(t.term)}${t.ne ? ` <span class="ne">${H.esc(t.ne)}</span>` : ''}</h4><p>${H.fmt(t.def)}</p><button class="btn sm" data-popclose>Close</button>`;
  p.classList.add('open');
  const r = btn.getBoundingClientRect(), w = Math.min(window.innerWidth * .92, 360);
  p.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px';
  const below = r.bottom + 8, ph = p.offsetHeight;
  p.style.top = (below + ph < window.innerHeight - 10 ? below : Math.max(8, r.top - ph - 8)) + 'px';
  H.$('[data-popclose]', p).focus();
  H.popFrom = btn;
};
H.popClose = () => { const p = H.$('#pop'); if (p && p.classList.contains('open')) { p.classList.remove('open'); if (H.popFrom) H.popFrom.focus(); } };

/* Print only the given HTML (revision card, a table), not the whole page */
H.printHTML = html => {
  let d = H.$('#tplPrint'); if (!d) { d = H.el('div', { id: 'tplPrint' }); document.body.appendChild(d); }
  d.innerHTML = html; document.body.classList.add('print-tpl');
  const done = () => { document.body.classList.remove('print-tpl'); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  try { window.print(); } catch (e) {}
  setTimeout(() => { if (!matchMedia('print').matches) done(); }, 1500);
};
/* =====================================================================
   Shared tools: interactive frame, tap/drag placement, sorter, SVG
   labeller, quiz engine, 3D scene manager, ImageService, lightbox.
   ===================================================================== */

/* Interactive frame: every interactive gets title, goal, code, controls, notice, text alternative */
H.frame = (el, def) => {
  el.classList.add('ix');
  el.setAttribute('role', 'region');
  el.setAttribute('aria-label', def.title);
  el.innerHTML = `<div class="ixh"><h3>${H.esc(def.title)}</h3><span>${(def.code || []).map(c => `<span class="chip code">${c}</span>`).join(' ')}${def.tag ? ` <span class="chip">${H.esc(def.tag)}</span>` : ''}</span></div>
  <p class="goal">${H.fmt(def.goal)}</p><div class="body"></div>
  <p class="notice"><b>What to notice:</b> ${H.fmt(def.notice)}</p>
  <details><summary>Text version</summary><div>${def.alt}</div></details>`;
  return H.$('.body', el);
};
H.mountIx = (root) => {
  const handles = [];
  H.$$('.ix-mount', root).forEach(m => {
    const def = IX[m.dataset.ix];
    if (!def) { m.innerHTML = `<p class="ph">Interactive not available.</p>`; return; }
    try { const body = H.frame(m, def); const h = def.init(body, m) || {}; handles.push(h); }
    catch (e) { m.innerHTML = `<div class="ph">This interactive could not start. Use the text version in the lesson.</div>`; }
  });
  return handles;
};

/* Tap or drag placement. Cards: [data-card]. Targets: [data-target].
   Tap a card, then tap a target. Or drag the card onto a target. Keyboard: Enter on card, Enter on target. */
H.placer = (root, onPlace) => {
  let sel = null, drag = null;
  const clear = () => { if (sel) sel.setAttribute('aria-pressed', 'false'); sel = null; H.$$('[data-target]', root).forEach(t => t.classList.remove('target')); };
  const pick = c => { if (sel === c) { clear(); return; } clear(); sel = c; c.setAttribute('aria-pressed', 'true'); H.$$('[data-target]', root).forEach(t => t.classList.add('target')); H.say('Selected ' + c.textContent.trim() + '. Choose where it goes.'); };
  const place = t => { if (!sel) return; const c = sel; clear(); onPlace(c, t); };
  root.addEventListener('click', e => {
    if (drag && drag.moved) return;
    const c = e.target.closest('[data-card]'), t = e.target.closest('[data-target]');
    if (c && root.contains(c)) { pick(c); e.stopPropagation(); return; }
    if (t && root.contains(t)) place(t);
  });
  root.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = e.target.closest('[data-target]');
    if (t && !e.target.closest('[data-card]') && t.tagName !== 'BUTTON') { e.preventDefault(); place(t); }
  });
  root.addEventListener('pointerdown', e => {
    const c = e.target.closest('[data-card]'); if (!c || e.button > 0) return;
    drag = { c, x: e.clientX, y: e.clientY, moved: false, ghost: null };
    const move = ev => {
      if (!drag) return;
      const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 8) return;
      if (!drag.moved) { drag.moved = true; const g = c.cloneNode(true); g.classList.add('dragging'); g.removeAttribute('data-card'); document.body.appendChild(g); drag.ghost = g; pick(c); }
      drag.ghost.style.left = (ev.clientX - 20) + 'px'; drag.ghost.style.top = (ev.clientY - 20) + 'px';
      ev.preventDefault();
    };
    const up = ev => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
      if (drag && drag.moved) {
        drag.ghost.remove();
        const under = document.elementFromPoint(ev.clientX, ev.clientY);
        const t = under && under.closest('[data-target]');
        if (t && root.contains(t)) place(t); else clear();
        setTimeout(() => { drag = null; }, 0);
      } else drag = null;
    };
    window.addEventListener('pointermove', move, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  });
  return { clear };
};

/* Sorter: put cards into bins, then Check. items: [{id, text, bin, why}] bins: [{id, label}] */
H.sorter = (body, cfg) => {
  const render = () => {
    body.innerHTML = `<p class="mut">${cfg.hint || 'Tap a card, then tap a box. You can also drag.'}</p>
      <div class="pool" data-target="pool" aria-label="Cards to sort">${H.shuffle(cfg.items, cfg.seed || 3).map(i => `<button type="button" class="card" data-card="${i.id}" aria-pressed="false">${H.fmt(i.text)}</button>`).join('')}</div>
      <div class="bins">${cfg.bins.map(b => `<div class="bin" data-target="${b.id}" tabindex="0" role="group" aria-label="${H.esc(b.label)}"><h4>${H.fmt(b.label)}</h4></div>`).join('')}</div>
      <div class="ctl"><button class="btn pri" data-a="check">Check</button><button class="btn" data-a="reset">Reset</button></div><div class="out" aria-live="polite"></div>`;
  };
  render();
  H.placer(body, (card, target) => { card.classList.remove('ok', 'no'); target.appendChild(card); card.focus(); });
  body.addEventListener('click', e => {
    const a = e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'reset') { render(); return; }
    let ok = 0, placed = 0; const wrong = [];
    cfg.items.forEach(i => {
      const c = H.$(`[data-card="${i.id}"]`, body), bin = c.parentElement.dataset.target;
      if (bin === 'pool') { c.classList.remove('ok', 'no'); return; }
      placed++; const right = bin === i.bin; c.classList.toggle('ok', right); c.classList.toggle('no', !right);
      if (right) ok++; else wrong.push(i);
    });
    const out = H.$('.out', body);
    if (!placed) { out.innerHTML = `<div class="fb no">Place at least one card first.</div>`; return; }
    out.innerHTML = `<div class="fb ${ok === cfg.items.length ? 'ok' : 'no'}">${ok} of ${cfg.items.length} correct${placed < cfg.items.length ? `, ${cfg.items.length - placed} not placed` : ''}.</div>` +
      wrong.map(i => `<div class="fb no">Not quite. ${H.fmt(i.text)} belongs in “${H.esc(cfg.bins.find(b => b.id === i.bin).label)}”. ${H.fmt(i.why || '')}</div>`).join('');
    if (cfg.onDone && ok === cfg.items.length) cfg.onDone();
  });
};

/* SVG labeller: svg contains groups with data-target="id". labels: [{id, text}] */
H.labeller = (body, cfg) => {
  const render = () => {
    body.innerHTML = `<p class="mut">Tap a label, then tap the matching numbered spot on the diagram.</p>
      <div class="pool" data-target="pool">${H.shuffle(cfg.labels, 5).map(l => `<button type="button" class="card" data-card="${l.id}" aria-pressed="false">${H.esc(l.text)}</button>`).join('')}</div>
      <div class="stage">${cfg.svg}</div>
      <div class="ctl"><button class="btn pri" data-a="check">Check</button><button class="btn" data-a="show">Show answer</button><button class="btn" data-a="reset">Reset</button></div><div class="out" aria-live="polite"></div>`;
  };
  render();
  const placed = {};
  H.placer(body, (card, target) => {
    const id = target.dataset.target;
    if (id === 'pool') { Object.keys(placed).forEach(k => { if (placed[k] === card.dataset.card) delete placed[k]; }); H.$('.pool', body).appendChild(card); card.hidden = false; redraw(); return; }
    Object.keys(placed).forEach(k => { if (placed[k] === card.dataset.card) delete placed[k]; });
    if (placed[id]) { const old = H.$(`[data-card="${placed[id]}"]`, body); if (old) old.hidden = false; }
    placed[id] = card.dataset.card; card.hidden = true; redraw();
  });
  const redraw = (check) => {
    H.$$('[data-target]', body).forEach(g => {
      if (g.dataset.target === 'pool') return;
      const t = H.$('text.lab', g); const lid = placed[g.dataset.target];
      const lab = cfg.labels.find(l => l.id === lid);
      if (t) t.textContent = lab ? lab.text : '';
      g.classList.remove('okg', 'nog');
      if (check && lid) { const right = lid === g.dataset.target; const m = H.$('.mk', g); if (m) m.setAttribute('fill', right ? 'var(--ok)' : 'var(--bad)'); }
      else { const m = H.$('.mk', g); if (m) m.setAttribute('fill', 'var(--pri)'); }
    });
  };
  body.addEventListener('click', e => {
    const a = e.target.closest('[data-a]'); if (!a) return;
    const out = H.$('.out', body);
    if (a.dataset.a === 'reset') { Object.keys(placed).forEach(k => delete placed[k]); render(); return; }
    if (a.dataset.a === 'show') { cfg.labels.forEach(l => { placed[l.id] = l.id; const c = H.$(`[data-card="${l.id}"]`, body); if (c) c.hidden = true; }); redraw(true); out.innerHTML = `<div class="fb ok">All labels shown in the correct places.</div>`; return; }
    redraw(true);
    const n = cfg.labels.filter(l => placed[l.id] === l.id).length;
    const wrong = Object.keys(placed).filter(k => placed[k] !== k).map(k => cfg.labels.find(l => l.id === placed[k]).text);
    out.innerHTML = `<div class="fb ${n === cfg.labels.length ? 'ok' : 'no'}">${n} of ${cfg.labels.length} labels correct.${wrong.length ? ' Check: ' + wrong.map(H.esc).join(', ') + '.' : ''}</div>`;
    if (n === cfg.labels.length && cfg.onDone) cfg.onDone(body);
  });
};

/* ---------- Quiz engine ----------
   Item types: mcq {options, answer}, tf {answer}, fill {answers}, match {pairs, extra}, short {model, points}
   Every item: id, q, fbOk, fbNo, codes, ca (curriculum assessment), src (source), img (optional image title) */
H.quiz = (body, items, unitN) => {
  let filter = 'all';
  const draw = () => {
    const list = items.filter(i => filter === 'all' || i.ca);
    body.innerHTML = `<div class="qbar"><div class="seg" role="group" aria-label="Filter questions"><button data-f="all" aria-pressed="${filter === 'all'}">All</button><button data-f="ca" aria-pressed="${filter === 'ca'}">Curriculum assessment only</button></div><span class="mut">${list.length} questions</span></div><div class="qz">${list.map((i, n) => H.qItem(i, n + 1)).join('')}</div>`;
    H.$$('.img-mount', body).forEach(m => ImageService.mountOne(m, unitN));
  };
  draw();
  body.addEventListener('click', e => {
    const f = e.target.closest('[data-f]'); if (f) { filter = f.dataset.f; draw(); return; }
    const b = e.target.closest('[data-qa]'); if (!b) return;
    const box = b.closest('.q'), it = items.find(i => i.id === box.dataset.id), out = H.$('.qout', box);
    const act = b.dataset.qa;
    if (act === 'reset') { box.outerHTML = H.qItem(it, box.dataset.n); return; }
    if (act === 'model') { H.$('.modelwrap', box).hidden = false; b.hidden = true; return; }
    if (act === 'self-ok' || act === 'self-no') { H.mark(it.id, act === 'self-ok'); out.innerHTML = `<div class="fb ${act === 'self-ok' ? 'ok' : 'no'}">${act === 'self-ok' ? 'Marked as correct.' : 'Marked to revise. Compare your answer with each point above.'}</div>`; return; }
    const ok = H.grade(it, box);
    if (ok === null) { out.innerHTML = `<div class="fb no">Answer the question first.</div>`; return; }
    H.mark(it.id, ok);
    out.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${H.fmt(ok ? it.fbOk : it.fbNo)}</div>`;
    if (it.type === 'mcq' || it.type === 'tf') H.$$('.opt', box).forEach(o => { const v = o.querySelector('input').value; const right = String(it.type === 'tf' ? it.answer : it.answer) === v; o.classList.toggle('ok', right); });
  });
};
H.mark = (id, ok) => { H.prog.practice[id] = ok ? 'ok' : 'no'; H.saveProg(); H.refreshSide && H.refreshSide(); };
H.qItem = (i, n) => {
  const head = `<div class="qh"><span>Q${n}</span>${(i.codes || []).map(c => `<span class="chip code">${c}</span>`).join('')}${i.m ? `<span class="chip">${i.m} mark${i.m > 1 ? 's' : ''}</span>` : ''}${i.ca ? '<span class="chip ca">Curriculum assessment</span>' : ''}${H.flagBtn ? H.flagBtn('q:' + i.id) : ''}</div>`;
  const img = i.img ? `<div class="img-mount" data-title="${H.esc(i.img)}"></div>` : i.fig ? `<div class="fig" style="margin:6px 0;padding:8px">${H.figImg(i.fig, 150)}</div>` : '';
  let ui = '';
  const name = 'q_' + i.id;
  if (i.type === 'mcq') ui = `<div class="opts" role="radiogroup">${i.options.map((o, k) => `<label class="opt"><input type="radio" name="${name}" value="${k}"> <span>${H.fmt(o)}</span></label>`).join('')}</div>`;
  if (i.type === 'tf') ui = `<div class="opts" role="radiogroup"><label class="opt"><input type="radio" name="${name}" value="true"> True</label><label class="opt"><input type="radio" name="${name}" value="false"> False</label></div>`;
  if (i.type === 'fill') ui = `<label class="vh" for="${name}">Your answer</label><input type="text" id="${name}" autocomplete="off" spellcheck="false">`;
  if (i.type === 'match') { const rights = H.shuffle(i.pairs.map(p => p[1]).concat(i.extra || []), 11); ui = i.pairs.map((p, k) => `<div class="mrow"><span>${H.fmt(p[0])}</span><select aria-label="Match for ${H.esc(H.plain(p[0]))}" data-k="${k}"><option value="">Choose</option>${rights.map(r => `<option>${H.esc(r)}</option>`).join('')}</select></div>`).join(''); }
  if (i.type === 'short') ui = `<label class="vh" for="${name}">Your answer</label><textarea id="${name}" rows="3" style="width:100%;border:1px solid var(--line);border-radius:10px;padding:8px;background:var(--bg)" placeholder="Write your answer, then show the model answer."></textarea><div class="modelwrap" hidden><div class="model"><strong>Model answer.</strong> ${H.fmt(i.model)}${i.points ? `<ul class="l">${i.points.map(p => `<li>${H.fmt(p)}</li>`).join('')}</ul>` : ''}</div><div class="ctl"><button class="btn sm" data-qa="self-ok">I covered these points</button><button class="btn sm" data-qa="self-no">Not yet</button></div></div>`;
  const btns = i.type === 'short' ? `<button class="btn sm" data-qa="model">Show model answer</button>` : `<button class="btn sm pri" data-qa="check">Check</button>`;
  return `<div class="q" data-id="${i.id}" data-n="${n}">${head}${img}<p class="qt">${H.fmt(i.q)}</p>${ui}<div class="ctl">${btns}<button class="btn sm" data-qa="reset">Reset</button></div><div class="qout" aria-live="polite"></div></div>`;
};
H.grade = (i, box) => {
  if (i.type === 'mcq' || i.type === 'tf') { const c = H.$('input:checked', box); if (!c) return null; return c.value === String(i.answer); }
  if (i.type === 'fill') { const v = H.norm(H.$('input', box).value); if (!v) return null; return i.answers.some(a => H.norm(a) === v); }
  if (i.type === 'match') { const s = H.$$('select', box); if (s.some(x => !x.value)) return null; return s.every(x => x.value === i.pairs[+x.dataset.k][1]); }
  return null;
};

/* ---------- 3D scene manager ----------
   One WebGL scene at a time. Preview frame first; gestures only after "Interact".
   def: {build(THREE, scene, camera, api) -> {pickables, onPick(obj), tick(t)}, fallback(el)} */
const Scene3D = {
  THREE_URL: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  current: null, loading: null,
  load() {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (this.loading) return this.loading;
    /* Own copy first (works offline and where CDNs are blocked), then the CDN */
    this.loading = H.loadScript(H.MODELS + 'three.min.js', 45000).catch(() => H.loadScript(this.THREE_URL, 20000))
      .then(() => { if (!window.THREE) throw new Error('no THREE'); return window.THREE; })
      .catch(e => { this.loading = null; throw e; });
    return this.loading;
  },
  webgl() { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))); } catch (e) { return false; } },
  /* Switches between the 3D view and the flat diagram in both directions. Each view gets a fresh
     container, so the other view's buttons and listeners never linger. */
  mount(el, def) {
    let cur = null;
    const fresh = () => { el.innerHTML = ''; const d = document.createElement('div'); d.className = 's3'; el.appendChild(d); return d; };
    const flat = (msg, back) => {
      if (cur) { const c = cur; cur = null; c.destroy(); }
      const h = fresh(); def.fallback(h, msg);
      if (back) h.insertAdjacentHTML('afterbegin', `<div class="ctl" style="margin:0 0 10px"><button class="btn sm pri" data-3d="back">${back}</button></div>`);
    };
    const three = () => { cur = this.mount1(fresh(), def, flat); };
    el.addEventListener('click', e => { if (!e.target.closest('[data-3d="back"]')) return; three(); const b = H.$('[data-3d="go"]', el); if (b) b.focus(); });
    if (H.isLite()) flat('Lite mode shows a flat diagram.', 'Show 3D model');
    else if (!navigator.onLine && location.protocol !== 'file:') flat('Showing a flat diagram while offline.', 'Show 3D model');
    else if (!this.webgl()) flat('This device cannot show 3D, so a flat diagram is shown.', '');
    else three();
    return { destroy() { if (cur) { const c = cur; cur = null; c.destroy(); } }, sleep() { if (cur && cur.sleep) cur.sleep(); } };
  },
  mount1(el, def, onFlat) {
    el.innerHTML = `<div class="three" tabindex="-1"><div class="msg">3D model loads when you scroll to it.</div><div class="ov"><button class="btn pri sm" data-3d="go">Interact</button><button class="btn sm" data-3d="flat">Flat diagram</button></div></div><div class="info" aria-live="polite">${def.hint || 'Tap Interact, then tap a part.'}</div>`;
    const box = H.$('.three', el), info = H.$('.info', el);
    let st = null, raf = 0, active = false, visible = false, dead = false, starting = false, extra = null;
    const handle = {};
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const loop = t => { if (!st || dead) return; if (st.api.tick) st.api.tick(t); st.r.render(st.scene, st.cam); raf = (active && visible) ? requestAnimationFrame(loop) : 0; };
    const kick = () => { if (!raf && st) raf = requestAnimationFrame(loop); };
    const sleep = () => { /* dispose GPU resources but keep the placeholder, so it can start again */
      stop();
      if (st) { st.ro.disconnect(); st.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => m.dispose()); }); st.r.dispose(); if (st.r.forceContextLoss) st.r.forceContextLoss(); st.r.domElement.remove(); st = null; }
      if (extra) { extra.remove(); extra = null; }
      setActive(false);
      if (!dead && !H.$('.msg', box)) box.insertAdjacentHTML('afterbegin', '<div class="msg">3D model paused. Tap Interact to load it again.</div>');
      if (Scene3D.current === handle) Scene3D.current = null;
    };
    const setActive = on => { active = on; box.classList.toggle('active', on); const go = H.$('[data-3d="go"]', el); if (go) { go.textContent = on ? 'Done' : 'Interact'; go.setAttribute('aria-pressed', String(on)); } if (on) kick(); };
    const start = () => {
      if (st || starting || dead) return Promise.resolve();
      starting = true;
      if (Scene3D.current && Scene3D.current !== handle) Scene3D.current.sleep();
      Scene3D.current = handle;
      const msg = H.$('.msg', box); if (msg) msg.textContent = 'Loading 3D model.';
      return this.load().then(THREE => {
        starting = false; if (dead || Scene3D.current !== handle) return;
        const W = box.clientWidth || 400, Hh = box.clientHeight || 300;
        const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
        r.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.5 : 2)); r.setSize(W, Hh);
        const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, W / Hh, 0.1, 100);
        cam.position.set(0, 0, def.camZ || 9);
        scene.add(new THREE.HemisphereLight(0xfff6ee, 0x4a3a34, 0.75));
        const key = new THREE.DirectionalLight(0xffffff, 1.0); key.position.set(-4, 6, 7); scene.add(key);
        const rim = new THREE.DirectionalLight(0xbfd8ff, 0.55); rim.position.set(5, 2, -6); scene.add(rim);
        const fill = new THREE.DirectionalLight(0xffe2cc, 0.3); fill.position.set(4, -3, 5); scene.add(fill);
        const root = new THREE.Group(); scene.add(root);
        H._glbLast = null;
        const api = def.build(THREE, root, cam, info, () => kick()) || {};
        const m = H.$('.msg', box);
        const mdl = H._glbLast; H._glbLast = null;
        if (mdl) {
          /* Wait for the real anatomy model instead of flashing the simple stand-in shape */
          root.visible = false;
          if (m) m.textContent = 'Loading 3D model…';
          H.onModelProgress = (got, tot) => { const mm = H.$('.msg', box); if (mm) mm.textContent = tot ? `Loading 3D model… ${Math.round(got / tot * 100)}%` : `Loading 3D model… ${(got / 1048576).toFixed(1)} MB`; };
          let shown = false;
          const reveal = () => { if (shown) return; shown = true; H.onModelProgress = null; root.visible = true; const mm = H.$('.msg', box); if (mm) mm.remove(); kick(); };
          mdl.then(reveal, reveal); setTimeout(reveal, 30000);
        } else if (m) m.remove();
        box.insertBefore(r.domElement, box.firstChild);
        const ro = new ResizeObserver(() => { if (!st) return; const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); kick(); });
        st = { r, scene, cam, root, api, ro }; ro.observe(box);
        r.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); setTimeout(sleep, 0); });
        const ray = new THREE.Raycaster(), v = new THREE.Vector2(); let down = null; const pts = new Map(); let pinch0 = 0, z0 = cam.position.z;
        const zoom = z => { cam.position.z = Math.max(api.zMin || 5, Math.min(api.zMax || 15, z)); kick(); };
        r.domElement.addEventListener('wheel', e => { if (!active) return; e.preventDefault(); zoom(cam.position.z + e.deltaY * 0.01); }, { passive: false });
        r.domElement.addEventListener('pointerdown', e => { if (!active && e.pointerType === 'mouse') setActive(true); if (!active) return; pts.set(e.pointerId, e); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); z0 = cam.position.z; down = null; return; } down = { x: e.clientX, y: e.clientY, ry: root.rotation.y, rx: root.rotation.x }; try { r.domElement.setPointerCapture(e.pointerId); } catch (err) {} });
        r.domElement.addEventListener('pointermove', e => { if (!active) return; if (pts.has(e.pointerId)) pts.set(e.pointerId, e); if (pts.size === 2 && pinch0) { const [a, b] = [...pts.values()]; zoom(z0 * pinch0 / Math.max(20, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY))); return; } if (!down) return; root.rotation.y = down.ry + (e.clientX - down.x) * 0.01; root.rotation.x = Math.max(-0.9, Math.min(0.9, down.rx + (e.clientY - down.y) * 0.01)); kick(); });
        r.domElement.addEventListener('pointercancel', e => { pts.delete(e.pointerId); down = null; });
        r.domElement.addEventListener('pointerup', e => {
          pts.delete(e.pointerId); if (pts.size < 2) pinch0 = 0;
          if (!active || !down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6; down = null; if (moved) return;
          const rect = r.domElement.getBoundingClientRect(); v.x = ((e.clientX - rect.left) / rect.width) * 2 - 1; v.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          ray.setFromCamera(v, cam); const hit = ray.intersectObjects(api.pickables || [], false)[0];
          if (hit && api.onPick) { api.onPick(hit.object); kick(); }
        });
        if (api.buttons) { const before = el.lastElementChild; api.buttons(el, kick); extra = el.lastElementChild !== before ? el.lastElementChild : null; }
        kick();
      }).catch(err => { starting = false; if (window.H4U_DEBUG) console.error(err); if (!dead) onFlat('3D could not load on this device or connection, so a flat diagram is shown.', 'Try 3D again'); });
    };
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; const mm = H.$('.msg', box); if (visible && !st && !(mm && mm.textContent.indexOf('paused') > -1)) start(); else if (visible) kick(); else stop(); }, { rootMargin: '100px' });
    io.observe(box);
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-3d]'); if (!b) return;
      if (b.getAttribute('data-3d') === 'flat') { onFlat('Flat diagram.', 'Show 3D model'); return; }
      if (!st) { start().then(() => setActive(true)); return; }
      setActive(!active);
    });
    handle.sleep = sleep;
    handle.destroy = () => { dead = true; io.disconnect(); sleep(); };
    return handle;
  }
};

/* ---------- ImageService ----------
   Pinned Wikimedia Commons titles only. One batched API request per unit, licence whitelist,
   width by device, memory + localStorage cache of metadata (never the images), data saving, lightbox, credits. */
const ImageService = {
  API: 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|extmetadata|mime|size',
  mem: {}, pending: {},
  width() {
    const vw = window.innerWidth, base = vw < 600 ? 480 : vw < 1024 ? 800 : 1200;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    return Math.min(1600, Math.round(base * Math.max(1, dpr * 0.75) / 10) * 10);
  },
  okLicence(name) {
    const n = String(name || '').toLowerCase();
    if (!n || /\bnc\b|non-?commercial|\bnd\b|no ?deriv/.test(n)) return false;
    return /public domain|^pd\b|pd-|cc0|cc[ -]by([ -]sa)?([ -]\d|\b)|attribution/.test(n);
  },
  strip(html) { const d = document.createElement('div'); d.innerHTML = String(html || ''); return (d.textContent || '').trim().replace(/\s+/g, ' '); },
  defs() { const all = []; UNITS.forEach(u => (u.images || []).forEach(i => all.push(Object.assign({ unit: u.n }, i)))); return all; },
  def(title) { return this.defs().find(d => d.title === title); },
  allowed() {
    if (H.saveData()) return false;
    const s = H.settings.images;
    if (s === 'never') return false;
    if (s === 'wifi') { const t = H.conn && H.conn.type; return t === 'wifi' || t === 'ethernet'; }
    return true;
  },
  cacheKey(unitN, w) { return `img.u${unitN}.w${w}`; },
  fetchUnit(unitN) {
    const w = this.width(), key = this.cacheKey(unitN, w);
    if (this.mem[key]) return Promise.resolve(this.mem[key]);
    const cached = H.store.get(key, null);
    if (cached && cached.t > Date.now() - 7 * 864e5) { this.mem[key] = cached.d; return Promise.resolve(cached.d); }
    if (this.pending[key]) return this.pending[key];
    if (this.blocked) return Promise.resolve(null);
    const u = UNITS.find(x => x && x.n === unitN); if (!u) return Promise.resolve({});
    const titles = []; (u.images || []).forEach(i => { titles.push(i.title); (i.alts || []).forEach(a => titles.push(a)); });
    if (!titles.length) return Promise.resolve({});
    const url = `${this.API}&iiurlwidth=${w}&titles=${titles.map(t => encodeURIComponent(t)).join('|')}`;
    this.pending[key] = H.fetchT(url, 8000).then(r => r.json()).then(j => {
      const out = {}, norm = {};
      ((j.query && j.query.normalized) || []).forEach(n => { norm[n.to] = n.from; });
      Object.values((j.query && j.query.pages) || {}).forEach(p => {
        const title = norm[p.title] || p.title;
        if (p.missing !== undefined || !p.imageinfo) { out[title] = { status: 'missing' }; return; }
        const ii = p.imageinfo[0], m = ii.extmetadata || {};
        const lic = (m.LicenseShortName && m.LicenseShortName.value) || '';
        out[title] = { status: this.okLicence(lic) ? 'ok' : 'licence', src: ii.thumburl || ii.url, w: ii.thumbwidth || ii.width, h: ii.thumbheight || ii.height,
          artist: this.strip(m.Artist && m.Artist.value) || 'Unknown', licence: lic, licUrl: (m.LicenseUrl && m.LicenseUrl.value) || '', page: ii.descriptionurl };
      });
      this.mem[key] = out; H.store.set(key, { t: Date.now(), d: out }); delete this.pending[key];
      return out;
    }).catch(() => { delete this.pending[key]; this.blocked = true; return null; });
    return this.pending[key];
  },
  meta(title, data) {
    const d = this.def(title); if (!data) return null;
    const list = [title].concat((d && d.alts) || []);
    for (const t of list) if (data[t] && data[t].status === 'ok') return Object.assign({ title: t }, data[t]);
    return null;
  },
  art(d) { const f = d.art && H.ART[d.art]; return f ? `<div class="stage artfig"><svg viewBox="${d.artVb || '0 0 520 330'}" role="img" aria-label="${H.esc(d.alt)}">${f()}</svg></div>` : `<div class="ph">${H.esc(d.alt)}</div>`; },
  figureHTML(d, m, note) {
    if (!m) return `<figure>${this.art(d)}<figcaption>${H.fmt(d.caption)} <span class="cred">${d.art ? 'Illustration: Science4U.' : ''}${note || ''}</span></figcaption></figure>`;
    const veil = d.sensitive ? `<div class="veil"><span>${H.esc(d.note || 'This photo shows a medical condition.')}</span><button class="btn sm" data-unblur>Tap to view</button></div>` : '';
    return `<figure><div class="imgwrap${d.sensitive ? ' blur' : ''}"><img src="${H.esc(m.src)}"${m.w ? ` width="${m.w}" height="${m.h}"` : ''} alt="${H.esc(d.alt)}" loading="lazy" data-lb="${H.esc(m.title)}">${veil}</div>
      <figcaption>${H.fmt(d.caption)} <span class="cred">Photo: <a href="${H.esc(m.page)}" rel="noopener">${H.esc(m.artist)}, ${H.esc(m.licence)}, Wikimedia Commons</a></span></figcaption></figure>`;
  },
  /* Order: bundled file beside index.html (d.file) → live Commons → drawn illustration. Never a broken icon. */
  local(d) { return d.file && d.credit ? { title: d.title, src: d.file, artist: d.credit.artist, licence: d.credit.licence, page: d.credit.url || ('https://commons.wikimedia.org/wiki/' + encodeURIComponent(d.title)) } : null; },
  mountOne(el, unitN) {
    const d = this.def(el.dataset.title);
    if (!d) { el.innerHTML = ''; return; }
    const loadBtn = '<button class="btn sm" data-loadimg>Load photo</button>';
    if (!el.dataset.force && (!this.allowed() || H.isLite())) { el.innerHTML = this.figureHTML(d, null, ' ' + loadBtn); return; }
    const viaCommons = () => this.fetchUnit(unitN || d.unit).then(data => { const m = this.meta(d.title, data); el.innerHTML = this.figureHTML(d, m); const img = H.$('img', el); if (img) img.onerror = () => { el.innerHTML = this.figureHTML(d, null); }; });
    const loc = this.local(d);
    if (loc) { el.innerHTML = this.figureHTML(d, loc); const img = H.$('img', el); if (img) img.onerror = () => { el.innerHTML = this.figureHTML(d, null); viaCommons(); }; return; }
    el.innerHTML = this.figureHTML(d, null);
    viaCommons();
  },
  mountAll(root, unitN) { H.$$('.img-mount', root).forEach(m => this.mountOne(m, unitN)); }
};
document.addEventListener('click', e => {
  const l = e.target.closest('[data-loadimg]');
  if (l) { const m = l.closest('.img-mount'); m.dataset.force = '1'; ImageService.mountOne(m); return; }
  const u = e.target.closest('[data-unblur]'); if (u) { const w = u.closest('.imgwrap'); w.classList.remove('blur'); u.parentElement.remove(); return; }
  const img = e.target.closest('img[data-lb]'); if (img && !img.closest('.blur')) H.lightbox(img);
});
H.lightbox = img => {
  let lb = H.$('#lb');
  if (!lb) { lb = H.el('div', { id: 'lb', class: 'lb', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Image' }); document.body.appendChild(lb); }
  const cap = img.closest('figure').querySelector('figcaption');
  lb.innerHTML = `<button class="ib x" aria-label="Close image"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div><img src="${img.src}" alt="${H.esc(img.alt)}"><p>${cap ? cap.innerHTML : ''}</p></div>`;
  lb.classList.add('open'); const x = H.$('.x', lb); x.focus();
  let sy = null;
  const close = () => { lb.classList.remove('open'); img.focus && img.setAttribute('tabindex', '-1'); img.focus && img.focus(); };
  x.onclick = close; lb.onclick = e => { if (e.target === lb) close(); };
  lb.onpointerdown = e => { sy = e.clientY; }; lb.onpointerup = e => { if (sy != null && Math.abs(e.clientY - sy) > 60) close(); sy = null; };
  H.lbClose = close;
};

/* ---------- SVG labelling helper ----------
   cfg: {vb:'0 0 W H', art:'<svg shapes>', parts:[{id,name,x,y,lx,ly,info}]}
   mode 'explore': numbered markers you tap to reveal the label and info.
   mode 'label':   numbered drop spots for H.labeller.  mode 'all': every label shown. */
H.diagram = (cfg, mode = 'explore') => {
  const k = cfg.k || 1, R = 11 * k, F = 14 * k;
  const parts = cfg.parts.map((p, i) => {
    /* Authentic images (cfg.baked) carry their own labels and leader lines: the marker sits on the organ when exploring,
       and on the (blanked) label spot in the label quiz */
    const bx = cfg.baked ? (mode === 'label' ? p.lx : p.x) : p.lx, by = cfg.baked ? (mode === 'label' ? p.ly : p.y) : p.ly;
    const anchor = p.anchor || (cfg.baked ? (p.lx < cfg.w / 2 ? 'end' : 'start') : (p.lx < p.x ? 'end' : 'start'));
    const line = cfg.baked ? '' : `<line x1="${p.x}" y1="${p.y}" x2="${p.lx}" y2="${p.ly}" stroke="var(--mut)" stroke-width="1.2"/>`;
    const mk = `<circle class="mk" cx="${bx}" cy="${by}" r="${R}" fill="var(--pri)" stroke="#fff" stroke-width="${2 * k}"/><text x="${bx}" y="${by + 4.4 * k}" text-anchor="middle" font-size="${12.5 * k}" font-weight="700" fill="#fff" style="stroke:none;pointer-events:none">${i + 1}</text>`;
    const tx = bx + (anchor === 'end' ? -1.45 * R : 1.45 * R);
    const halo = cfg.baked ? ` paint-order="stroke" stroke="#fff" stroke-width="${4 * k}"` : '';
    if (mode === 'label') return `<g data-target="${p.id}" tabindex="0" role="button" aria-label="Spot ${i + 1}" class="hot">${line}${mk}<text class="lab" x="${tx}" y="${by + 5 * k}" text-anchor="${anchor}" font-size="${F}" font-weight="600" fill="${cfg.baked ? '#13201e' : 'var(--ink)'}"${halo}></text></g>`;
    const showLab = !cfg.baked;
    return `<g class="hot" data-part="${p.id}" tabindex="0" role="button" aria-label="${i + 1}: ${H.esc(p.name)}">${line}${mk}${showLab ? `<text class="lab" x="${tx}" y="${by + 5 * k}" text-anchor="${anchor}" font-size="${F}" fill="var(--ink)"${mode === 'all' ? '' : ' visibility="hidden"'}>${H.esc(p.short || p.name)}</text>` : '<text class="lab" visibility="hidden"></text>'}</g>`;
  }).join('');
  const art = mode === 'label' && cfg.artBlank ? cfg.artBlank : cfg.art;
  return `<svg viewBox="${cfg.vb}" role="img" aria-label="${H.esc(cfg.label || 'Diagram')}">${art}${parts}</svg>`;
};
H.imgArt = (src, w, h) => `<rect width="${w}" height="${h}" fill="#fff"/><image href="${src}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
/* Explore wiring: tap a marker to reveal its label and show info below. */
H.explore = (body, cfg, infoEl, onPick) => {
  const pick = g => {
    H.$$('.hot', body).forEach(x => x.querySelector('.mk').setAttribute('fill', 'var(--pri)'));
    g.querySelector('.mk').setAttribute('fill', 'var(--acc)');
    g.querySelector('.lab').setAttribute('visibility', 'visible');
    const p = cfg.parts.find(x => x.id === g.dataset.part);
    infoEl.innerHTML = `<h4>${H.esc(p.name)}</h4><p style="margin:0">${H.fmt(p.info)}</p>`;
    if (onPick) onPick(p);
  };
  body.addEventListener('click', e => { const g = e.target.closest('.hot[data-part]'); if (g && body.contains(g)) pick(g); });
  body.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const g = e.target.closest('.hot[data-part]'); if (g) { e.preventDefault(); pick(g); } });
  return { pick: id => { const g = H.$(`.hot[data-part="${id}"]`, body); if (g) pick(g); } };
};
/* Moves a dot along an SVG path and names each station. stations: [{at:0..1, label}] */
H.tracer = (svgEl, d, stations, infoEl, onEnd) => {
  const ns = 'http://www.w3.org/2000/svg';
  const path = document.createElementNS(ns, 'path'); path.setAttribute('d', d); path.setAttribute('fill', 'none'); path.setAttribute('stroke', 'var(--acc)'); path.setAttribute('stroke-width', '3'); path.setAttribute('stroke-dasharray', '6 6'); svgEl.appendChild(path);
  const dot = document.createElementNS(ns, 'circle'); const vbw = (svgEl.viewBox && svgEl.viewBox.baseVal && svgEl.viewBox.baseVal.width) || 520, tk = Math.max(1, vbw / 600); path.setAttribute('stroke-width', String(3 * tk)); dot.setAttribute('r', String(8 * tk)); dot.setAttribute('fill', 'var(--acc)'); dot.setAttribute('stroke', '#fff'); dot.setAttribute('stroke-width', '2'); svgEl.appendChild(dot);
  const L = path.getTotalLength(); let raf = 0, k = -1;
  const at = f => { const p = path.getPointAtLength(L * f); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); };
  const label = f => { let s = 0; stations.forEach((st, i) => { if (f >= st.at - 1e-6) s = i; }); if (s !== k) { k = s; infoEl.innerHTML = `<strong>Step ${s + 1} of ${stations.length}:</strong> ${H.fmt(stations[s].label)}`; } };
  at(0); label(0);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || H.isLite();
  let cur = 0;
  return {
    play() {
      cancelAnimationFrame(raf);
      if (reduce) { cur = Math.min(stations.length - 1, k + 1); at(stations[cur].at); label(stations[cur].at); if (cur === stations.length - 1 && onEnd) onEnd(); return; }
      const t0 = performance.now(), dur = 6000;
      const step = t => { const f = Math.min(1, (t - t0) / dur); at(f); label(f); if (f < 1) raf = requestAnimationFrame(step); else if (onEnd) onEnd(); };
      raf = requestAnimationFrame(step);
    },
    stop() { cancelAnimationFrame(raf); },
    remove() { cancelAnimationFrame(raf); path.remove(); dot.remove(); }
  };
};

/* ---------- 3D helpers: Perlin noise and vertex displacement for organic shapes ---------- */
H.noise3 = (() => {
  const p = new Uint8Array(512); let sd = 1337; const P = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { sd = sd * 16807 % 2147483647; const j = sd % (i + 1); [P[i], P[j]] = [P[j], P[i]]; }
  for (let i = 0; i < 512; i++) p[i] = P[i & 255];
  const f = t => t * t * t * (t * (t * 6 - 15) + 10), l = (a, b, t) => a + t * (b - a);
  const g = (h, x, y, z) => { const u = h & 15, a = u < 8 ? x : y, b = u < 4 ? y : (u === 12 || u === 14 ? x : z); return ((u & 1) ? -a : a) + ((u & 2) ? -b : b); };
  return (x, y, z) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255; x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = f(x), v = f(y), w = f(z), A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
    return l(l(l(g(p[AA], x, y, z), g(p[BA], x - 1, y, z), u), l(g(p[AB], x, y - 1, z), g(p[BB], x - 1, y - 1, z), u), v), l(l(g(p[AA + 1], x, y, z - 1), g(p[BA + 1], x - 1, y, z - 1), u), l(g(p[AB + 1], x, y - 1, z - 1), g(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  };
})();
/* Displace a geometry along its normals. fn(x,y,z) returns [offset, shade 0..1]; shade darkens grooves via vertex colours. */
H.sculpt = (THREE, geo, fn, dark, light) => {
  const pos = geo.attributes.position, nrm = geo.attributes.normal, col = new Float32Array(pos.count * 3), c1 = new THREE.Color(dark), c2 = new THREE.Color(light), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), r = fn(x, y, z);
    pos.setXYZ(i, x + nrm.getX(i) * r[0], y + nrm.getY(i) * r[0], z + nrm.getZ(i) * r[0]);
    c.copy(c1).lerp(c2, Math.max(0, Math.min(1, r[1]))); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals(); return geo;
};

/* ---------- Real anatomical models (glTF) ----------
   Files live in models/ beside index.html. If they are missing or fail, the procedural model stays. */
H.MODELS = 'models/';
H.loadScript = (src, ms = 8000) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; const t = setTimeout(() => rej(new Error('timeout')), ms); s.onload = () => { clearTimeout(t); res(); }; s.onerror = () => { clearTimeout(t); rej(new Error('load ' + src)); }; document.head.appendChild(s); });
H.gltfLoader = () => {
  if (window.THREE && THREE.GLTFLoader) return Promise.resolve(new THREE.GLTFLoader());
  if (!H._gl) H._gl = H.loadScript(H.MODELS + 'GLTFLoader.js', 30000).catch(() => H.loadScript('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js')).then(() => new THREE.GLTFLoader());
  return H._gl;
};
/* Models load by fetch; when the page is opened straight from a folder (file://) browsers block fetch,
   so the same model is read from a script copy (name.gltf.js) instead. */
H.loadGLB = name => (H._glbLast = H.gltfLoader().then(l => new Promise((res, rej) => {
  const viaScript = () => H.loadScript(H.MODELS + name.replace(/\.json$/, '.js'), 30000).then(() => {
    const d = (window.H4U_GLTF || {})[name]; if (!d) throw new Error('Model not found: ' + name);
    l.parse(JSON.stringify(d), '', g => res(g.scene), rej);
  }).catch(rej);
  if (location.protocol === 'file:') { viaScript(); return; }
  l.load(H.MODELS + name, g => res(g.scene), x => { if (H.onModelProgress) H.onModelProgress(x.loaded, x.lengthComputable ? x.total : 0); }, viaScript);
})));
/* Returns {name: mesh} for every mesh in a loaded glTF scene, with normals ready */
H.meshesByName = sc => { const out = {}; sc.traverse(o => { if (o.isMesh) { if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals(); const n = (o.name || (o.parent && o.parent.name) || '').replace(/_\d+$/, ''); out[n] = o; } }); return out; };
H.MODEL_CREDIT = 'Model: BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 Japan.';

H.ART = {};
