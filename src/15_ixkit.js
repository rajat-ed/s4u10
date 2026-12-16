/* =====================================================================
   Science interactive kit: sliders, tabs, step-through, scenario quiz,
   charts, calculators and fill-in tables. Every builder works with
   keyboard, touch and mouse, and draws with theme colours.
   ===================================================================== */
H.C = ['#2f6fd0', '#c2620a', '#1f8a5b', '#a23ab0', '#c23b3b', '#6b7a2a', '#0f8aa0'];
H.num = (x, d = 2) => { if (!isFinite(x)) return '–'; const a = Math.abs(x); if (a !== 0 && (a >= 1e5 || a < 1e-3)) { const e = Math.floor(Math.log10(a)), m = x / Math.pow(10, e); return `${m.toFixed(2)} × 10<sup>${e}</sup>`; } return (+x.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d }); };
H.uid = (() => { let n = 0; return p => (p || 'x') + (++n); })();

/* Sliders. defs: [{k, label, min, max, step, v, unit, fmt}] → onChange(values) */
H.sliders = (host, defs, onChange) => {
  const vals = {};
  host.insertAdjacentHTML('beforeend', `<div class="sls">${defs.map(d => { const id = H.uid('sl'); vals[d.k] = d.v; return `<div class="sl"><label for="${id}">${H.esc(d.label)}</label><input type="range" id="${id}" data-k="${d.k}" min="${d.min}" max="${d.max}" step="${d.step || 1}" value="${d.v}"><output for="${id}" data-o="${d.k}"></output></div>`; }).join('')}</div>`);
  const out = k => { const d = defs.find(x => x.k === k), o = H.$(`[data-o="${k}"]`, host); o.innerHTML = (d.fmt ? d.fmt(vals[k]) : H.num(vals[k])) + (d.unit ? ' ' + d.unit : ''); };
  defs.forEach(d => out(d.k));
  host.addEventListener('input', e => { const r = e.target.closest('input[type=range][data-k]'); if (!r || !host.contains(r)) return; vals[r.dataset.k] = +r.value; out(r.dataset.k); onChange(vals, r.dataset.k); });
  onChange(vals, null);
  return { vals, set(k, v) { const r = H.$(`input[data-k="${k}"]`, host); if (r) { r.value = v; vals[k] = +v; out(k); onChange(vals, k); } } };
};

/* Segmented choice. opts: [[value, label]] */
H.seg = (name, opts, cur) => `<div class="seg" role="group" aria-label="${H.esc(name)}">${opts.map(o => `<button type="button" data-seg="${H.esc(name)}" data-v="${H.esc(o[0])}" aria-pressed="${String(o[0]) === String(cur)}">${o[1]}</button>`).join('')}</div>`;
H.segWire = (host, name, fn) => host.addEventListener('click', e => { const b = e.target.closest(`[data-seg="${name}"]`); if (!b || !host.contains(b)) return; H.$$(`[data-seg="${name}"]`, host).forEach(x => x.setAttribute('aria-pressed', String(x === b))); fn(b.dataset.v); });

/* Tabs. tabs: [{label, html}] */
H.tabs = (body, tabs, onShow) => {
  const id = H.uid('tb');
  body.innerHTML = `<div class="tabsx" role="tablist" aria-label="Choose a view">${tabs.map((t, i) => `<button type="button" role="tab" id="${id}t${i}" aria-controls="${id}p${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${H.esc(t.label)}</button>`).join('')}</div>${tabs.map((t, i) => `<div role="tabpanel" id="${id}p${i}" aria-labelledby="${id}t${i}" class="tabp"${i ? ' hidden' : ''}>${t.html}</div>`).join('')}`;
  const show = i => { H.$$('[role=tab]', body).forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; }); H.$$('[role=tabpanel]', body).forEach((p, k) => { p.hidden = k !== i; }); if (onShow) onShow(i, H.$$('[role=tabpanel]', body)[i]); };
  body.addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b && body.contains(b)) show(H.$$('[role=tab]', body).indexOf(b)); });
  body.addEventListener('keydown', e => { const b = e.target.closest('[role=tab]'); if (!b) return; const all = H.$$('[role=tab]', body), i = all.indexOf(b); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const j = (i + (e.key === 'ArrowRight' ? 1 : -1) + all.length) % all.length; all[j].focus(); show(j); } });
  if (onShow) onShow(0, H.$$('[role=tabpanel]', body)[0]);
  return { show };
};

/* Step-through. steps: [{t, html}] */
H.stepper = (body, steps, opts = {}) => {
  let i = 0;
  body.innerHTML = `<div class="stepx"><div class="stepv" aria-live="polite"></div><div class="ctl"><button type="button" class="btn" data-st="-1">Previous</button><span class="mut stepn"></span><button type="button" class="btn pri" data-st="1">Next</button></div></div>`;
  const v = H.$('.stepv', body);
  const draw = () => { const s = steps[i]; v.innerHTML = `${s.t ? `<h4>${H.fmt(s.t)}</h4>` : ''}${s.html}`; H.$('.stepn', body).textContent = `Step ${i + 1} of ${steps.length}`; H.$('[data-st="-1"]', body).disabled = i === 0; H.$('[data-st="1"]', body).disabled = i === steps.length - 1; if (opts.onStep) opts.onStep(i, v); };
  body.addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (!b || !body.contains(b)) return; i = Math.max(0, Math.min(steps.length - 1, i + +b.dataset.st)); draw(); });
  draw();
  return { go(k) { i = k; draw(); } };
};

/* Scenario quiz: one question at a time. items: [{q, options, answer, why}] */
H.mcqSet = (body, items, opts = {}) => {
  let i = 0, score = 0, answered = false;
  const draw = () => {
    if (i >= items.length) { body.innerHTML = `<div class="fb ${score === items.length ? 'ok' : 'no'}">${score} of ${items.length} correct.</div><div class="ctl"><button type="button" class="btn" data-mq="again">Try again</button></div>`; if (opts.onDone) opts.onDone(score); return; }
    const it = items[i], nm = H.uid('mq'); answered = false;
    body.innerHTML = `<p class="mut">Question ${i + 1} of ${items.length}</p>${it.pre || ''}<p class="qt">${H.fmt(it.q)}</p><div class="opts" role="radiogroup" aria-label="Choices">${it.options.map((o, k) => `<label class="opt"><input type="radio" name="${nm}" value="${k}"> <span>${H.fmt(o)}</span></label>`).join('')}</div><div class="ctl"><button type="button" class="btn pri" data-mq="check">Check</button><button type="button" class="btn" data-mq="next" hidden>Next</button></div><div class="out" aria-live="polite"></div>`;
  };
  body.addEventListener('click', e => {
    const b = e.target.closest('[data-mq]'); if (!b || !body.contains(b)) return;
    if (b.dataset.mq === 'again') { i = 0; score = 0; draw(); return; }
    if (b.dataset.mq === 'next') { i++; draw(); return; }
    const c = H.$('input:checked', body), out = H.$('.out', body);
    if (!c) { out.innerHTML = '<div class="fb no">Choose an answer first.</div>'; return; }
    if (answered) return; answered = true;
    const it = items[i], ok = +c.value === it.answer; if (ok) score++;
    H.$$('.opt', body).forEach(o => { const v = +o.querySelector('input').value; o.classList.toggle('ok', v === it.answer); o.classList.toggle('no', v === +c.value && !ok); });
    out.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : 'Not quite.'} ${H.fmt(it.why || '')}</div>`;
    b.hidden = true; H.$('[data-mq="next"]', body).hidden = false; H.$('[data-mq="next"]', body).textContent = i === items.length - 1 ? 'See score' : 'Next'; H.$('[data-mq="next"]', body).focus();
  });
  draw();
};

/* In-lesson check questions that use the main quiz engine and feed revision. items: practice-style items */
H.checks = (body, items) => {
  body.innerHTML = `<div class="qz">${items.map((it, n) => H.qItem(it, n + 1)).join('')}</div>`;
  body.addEventListener('click', e => {
    const b = e.target.closest('[data-qa]'); if (!b || !body.contains(b)) return;
    const box = b.closest('.q'), it = items.find(x => x.id === box.dataset.id), out = H.$('.qout', box), act = b.dataset.qa;
    if (act === 'reset') { box.outerHTML = H.qItem(it, box.dataset.n); return; }
    if (act === 'model') { H.$('.modelwrap', box).hidden = false; b.hidden = true; return; }
    if (act === 'self-ok' || act === 'self-no') { H.mark(it.id, act === 'self-ok'); out.innerHTML = `<div class="fb ${act === 'self-ok' ? 'ok' : 'no'}">${act === 'self-ok' ? 'Marked as correct.' : 'Saved to your mistake bank.'}</div>`; return; }
    const ok = H.grade(it, box); if (ok === null) { out.innerHTML = '<div class="fb no">Answer the question first.</div>'; return; }
    H.mark(it.id, ok); out.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${H.fmt(ok ? it.fbOk : it.fbNo)}</div>`;
    if (it.type === 'mcq' || it.type === 'tf') H.$$('.opt', box).forEach(o => o.classList.toggle('ok', o.querySelector('input').value === String(it.answer)));
  });
};

/* Line chart (SVG + HTML legend). cfg: {series:[{name, pts:[[x,y]], color, dash}], x:{label,min,max,step}, y:{label,min,max,step}, src, w, h, marks:[{x,label}]} */
H.lineChart = cfg => {
  const W = cfg.w || 560, Hh = cfg.h || 300, L = 56, R = 16, T = 14, B = 46, x = cfg.x, y = cfg.y;
  const sx = v => L + (v - x.min) / (x.max - x.min) * (W - L - R), sy = v => Hh - B - (v - y.min) / (y.max - y.min) * (Hh - T - B);
  let g = '';
  for (let v = y.min; v <= y.max + 1e-9; v += y.step) g += `<line x1="${L}" x2="${W - R}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)"/><text x="${L - 6}" y="${sy(v) + 4}" text-anchor="end" font-size="12" fill="var(--mut)">${+v.toFixed(3)}</text>`;
  for (let v = x.min; v <= x.max + 1e-9; v += x.step) g += `<line x1="${sx(v)}" x2="${sx(v)}" y1="${Hh - B}" y2="${Hh - B + 5}" stroke="var(--mut)"/><text x="${sx(v)}" y="${Hh - B + 18}" text-anchor="middle" font-size="12" fill="var(--mut)">${x.fmt ? x.fmt(v) : +v.toFixed(3)}</text>`;
  const ser = cfg.series.map((s, i) => { const c = s.color || H.C[i]; const d = s.pts.map((p, k) => `${k ? 'L' : 'M'}${sx(p[0]).toFixed(1)} ${sy(p[1]).toFixed(1)}`).join(''); return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.6"${s.dash ? ' stroke-dasharray="6 5"' : ''}/>${s.dots === false ? '' : s.pts.map(p => `<circle cx="${sx(p[0]).toFixed(1)}" cy="${sy(p[1]).toFixed(1)}" r="3.2" fill="${c}"><title>${H.esc(s.name)}: ${p[0]}, ${p[1]}</title></circle>`).join('')}`; }).join('');
  const marks = (cfg.marks || []).map(m => `<line x1="${sx(m.x)}" x2="${sx(m.x)}" y1="${T}" y2="${Hh - B}" stroke="var(--acc)" stroke-dasharray="4 4"/><text x="${sx(m.x) + 4}" y="${T + 12}" font-size="12" fill="var(--acc)">${H.esc(m.label)}</text>`).join('');
  const leg = cfg.series.length > 1 ? `<ul class="cleg">${cfg.series.map((s, i) => `<li><span class="sw" style="background:${s.color || H.C[i]}"></span>${H.esc(s.name)}</li>`).join('')}</ul>` : '';
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${H.esc(cfg.label || (cfg.series.map(s => s.name).join(', ')))}">${g}<line x1="${L}" x2="${W - R}" y1="${Hh - B}" y2="${Hh - B}" stroke="var(--mut)"/><line x1="${L}" x2="${L}" y1="${T}" y2="${Hh - B}" stroke="var(--mut)"/>${marks}${ser}<text x="${(L + W - R) / 2}" y="${Hh - 6}" text-anchor="middle" font-size="13" fill="var(--ink)">${H.esc(x.label)}</text><text transform="translate(14 ${(T + Hh - B) / 2}) rotate(-90)" text-anchor="middle" font-size="13" fill="var(--ink)">${H.esc(y.label)}</text></svg>${leg}${cfg.src ? `<figcaption class="src">Source: ${H.fmt(cfg.src)}</figcaption>` : ''}</figure>`;
};
/* Horizontal bar chart. items: [{label, value, color, note}] */
H.barChart = cfg => {
  const max = cfg.max || Math.max(...cfg.items.map(i => i.value));
  return `<figure class="chart"><ul class="hbars" aria-label="${H.esc(cfg.label || 'Bar chart')}">${cfg.items.map((it, i) => `<li><span class="hb-l">${H.fmt(it.label)}</span><span class="hb-t"><i style="width:${Math.max(1, it.value / max * 100).toFixed(1)}%;background:${it.color || H.C[i % H.C.length]}"></i></span><span class="hb-v">${it.text || (H.num(it.value) + (cfg.unit ? ' ' + cfg.unit : ''))}</span></li>`).join('')}</ul>${cfg.src ? `<figcaption class="src">Source: ${H.fmt(cfg.src)}</figcaption>` : ''}</figure>`;
};

/* Fill-in table with dropdowns. rows: cells are strings or {a: answer, o: [options]} */
H.fillTable = (body, cfg) => {
  let n = 0;
  const cell = c => typeof c === 'string' ? H.fmt(c) : `<select data-a="${H.esc(c.a)}" aria-label="${H.esc(c.lab || 'Choose')}"><option value="">Choose</option>${c.o.map(o => `<option>${H.esc(o)}</option>`).join('')}</select>`;
  body.innerHTML = `${cfg.hint ? `<p class="mut">${H.fmt(cfg.hint)}</p>` : ''}<div class="tbl" tabindex="0"><table><thead><tr>${cfg.head.map(h => `<th scope="col">${H.fmt(h)}</th>`).join('')}</tr></thead><tbody>${cfg.rows.map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="ctl"><button type="button" class="btn pri" data-ft="check">Check</button><button type="button" class="btn" data-ft="show">Show answers</button><button type="button" class="btn" data-ft="reset">Reset</button></div><div class="out" aria-live="polite"></div>`;
  body.addEventListener('click', e => {
    const b = e.target.closest('[data-ft]'); if (!b || !body.contains(b)) return;
    const ss = H.$$('select[data-a]', body), out = H.$('.out', body);
    ss.forEach(s => s.classList.remove('ok', 'no'));
    if (b.dataset.ft === 'reset') { ss.forEach(s => { s.value = ''; }); out.innerHTML = ''; return; }
    if (b.dataset.ft === 'show') { ss.forEach(s => { s.value = s.dataset.a; s.classList.add('ok'); }); out.innerHTML = '<div class="fb ok">All answers shown.</div>'; return; }
    let ok = 0; ss.forEach(s => { const r = s.value === s.dataset.a; if (s.value) s.classList.add(r ? 'ok' : 'no'); if (r) ok++; });
    out.innerHTML = `<div class="fb ${ok === ss.length ? 'ok' : 'no'}">${ok === ss.length ? 'Correct.' : 'Not quite.'} ${ok} of ${ss.length} cells right.${ok < ss.length ? ' Red cells need another look.' : ''}</div>`;
  });
};

/* Calculator. fields: [{k, label, v, unit, step}] compute(vals) → html */
H.calc = (body, fields, compute, note) => {
  body.innerHTML = `<div class="calc">${fields.map(f => { const id = H.uid('cf'); return `<div class="field"><label for="${id}">${H.esc(f.label)}${f.unit ? ` (${H.esc(f.unit)})` : ''}</label><input type="number" inputmode="decimal" id="${id}" data-k="${f.k}" value="${f.v}" step="${f.step || 'any'}"></div>`; }).join('')}</div><div class="calcout" aria-live="polite"></div>${note ? `<p class="mut">${H.fmt(note)}</p>` : ''}`;
  const run = () => { const v = {}; H.$$('input[data-k]', body).forEach(i => { v[i.dataset.k] = parseFloat(i.value); }); H.$('.calcout', body).innerHTML = Object.values(v).some(x => !isFinite(x)) ? '<p class="mut">Enter a number in every box.</p>' : compute(v); };
  body.addEventListener('input', e => { if (e.target.matches('input[data-k]')) run(); });
  run();
};

/* Simple 2D canvas helper with device-pixel scaling and an animation loop that stops when hidden */
H.canvas = (host, w, h, label) => {
  host.insertAdjacentHTML('beforeend', `<canvas class="cv" width="${w}" height="${h}" role="img" aria-label="${H.esc(label)}"></canvas>`);
  const c = host.lastElementChild, dpr = Math.min(2, window.devicePixelRatio || 1);
  c.width = w * dpr; c.height = h * dpr; const g = c.getContext('2d'); g.scale(dpr, dpr);
  let raf = 0, fn = null, vis = true;
  const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && fn && !raf) raf = requestAnimationFrame(loop); });
  io.observe(c);
  const loop = t => { raf = 0; if (!fn) return; fn(t); if (vis) raf = requestAnimationFrame(loop); };
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || '#888';
  return { c, g, w, h, css, run(f) { fn = f; if (!raf) raf = requestAnimationFrame(loop); }, stop() { fn = null; cancelAnimationFrame(raf); raf = 0; }, destroy() { this.stop(); io.disconnect(); } };
};
H.reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches || H.isLite();

/* Arrowhead path for SVG lines */
H.arrow = (x1, y1, x2, y2, col = 'var(--ink)', w = 2, head = 9) => { const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - head * Math.cos(a - 0.4), hy = y2 - head * Math.sin(a - 0.4), kx = x2 - head * Math.cos(a + 0.4), ky = y2 - head * Math.sin(a + 0.4); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${w}"/><path d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${hx.toFixed(1)} ${hy.toFixed(1)}L${kx.toFixed(1)} ${ky.toFixed(1)}Z" fill="${col}"/>`; };
