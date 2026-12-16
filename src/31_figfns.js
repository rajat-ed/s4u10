H.figCredit = k => { const f = H.FIGS[k], s = H.FIGSRC[f.src]; return `${s[0]}, ${s[1]}`; };
/* A picture that keeps its shape on every screen: the box is reserved before the file arrives
   (no jumping text), phones get a 640-pixel copy of large photos, and a failed load is retried once
   and then replaced by its description with a "Try again" button. */
H.figSrc = f => f.file.indexOf('/') > -1 ? f.file : 'figs/' + f.file;
H.figImg = (k, h) => {
  const f = H.FIGS[k]; if (!f) return '';
  const src = H.figSrc(f), d = (H.DIMS || {})[src], mh = h || 220;
  let size = `style="max-height:${mh}px"`, ss = '';
  if (d && d[0] && d[1]) {
    const vec = /\.svg$/.test(src), hh = vec ? mh : Math.min(mh, d[1]), w = Math.round(hh * d[0] / d[1]);
    size = `width="${d[0]}" height="${d[1]}" style="width:min(100%,${w}px);aspect-ratio:${d[0]}/${d[1]}"`;
    if (d[2]) ss = ` srcset="${src.replace('photos/', 'photos/sm/')} 640w, ${src} ${d[0]}w" sizes="(max-width: 700px) 92vw, ${w}px"`;
  }
  return `<img src="${src}"${ss} alt="${H.esc(f.alt)}" ${size} loading="lazy" decoding="async" data-lb tabindex="0" onload="this.classList.add('ld')" onerror="H.imgErr(this)">`;
};
H.imgErr = img => {
  if (!img.dataset.retry) { img.dataset.retry = 1; const s = img.getAttribute('src').split('?')[0]; img.removeAttribute('srcset'); setTimeout(() => { img.src = s + '?r=1'; }, 700); return; }
  img.hidden = true;
  const nx = img.nextElementSibling; if (nx && nx.classList.contains('imgfail')) return;
  img.insertAdjacentHTML('afterend', `<span class="imgfail"><span>${H.esc(img.alt)}</span><button type="button" class="btn sm" data-imgretry>Try again</button></span>`);
};
/* {fig:'key', cap} one picture · {figs:['a','b'], cap, labels:true} a row of pictures */
H.figBlock = b => {
  if (b.fig) { const f = H.FIGS[b.fig]; if (!f) return ''; return `<figure class="fig">${H.figImg(b.fig, b.h || 260)}<figcaption>${H.fmt(b.cap || f.alt)} <span class="cr">Illustration: ${H.esc(H.figCredit(b.fig))}</span></figcaption></figure>`; }
  const ks = b.figs.filter(k => H.FIGS[k]), cr = Array.from(new Set(ks.map(H.figCredit)));
  return `<figure class="fig figrow${b.size === 'sm' ? ' sm' : ''}"><div class="figgrid"${b.cols ? ` data-cols="${b.cols}" style="--cols:${b.cols}"` : ''}>${ks.map((k, i) => { const d = (H.DIMS || {})[H.figSrc(H.FIGS[k])]; return `<div class="figcell${d && d[0] / d[1] > 1.6 ? ' wide' : ''}">${H.figImg(k, Math.round((b.h || (b.size === 'sm' ? 110 : 170)) * (d && d[0] / d[1] < 0.45 ? 1.4 : 1)))}${b.labels === false ? '' : `<span class="fl">${H.esc((b.names && b.names[i]) || H.FIGS[k].label)}</span>`}</div>`; }).join('')}</div>${b.cap ? `<figcaption>${H.fmt(b.cap)} <span class="cr">Illustrations: ${H.esc(cr.join('; '))}</span></figcaption>` : `<figcaption><span class="cr">Illustrations: ${H.esc(cr.join('; '))}</span></figcaption>`}</figure>`;
};
