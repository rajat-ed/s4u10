/* Heart and lungs 3D, shared with Health4U (BodyParts3D model) */
/* ---------- 3. Heart and lungs (real 3D model) ---------- */
IX.u5heart3D = {
  title: 'Heart and lungs in 3D', code: ['C5.1'], activity: ['C5-A1', 'C5-A3'], assess: ['C5-S1'], tag: '3D', goal: 'Turn the real heart and lungs, find each part, and watch the heart beat and the lungs breathe.',
  notice: 'The heart sits between the lungs, tilted to the left, so the left lung is smaller, with a notch for the heart. The pulmonary vessels link the two organs: that short loop is the pulmonary circulation.',
  alt: '<ul><li>Heart: muscular pump about the size of a fist, between the lungs, tilted to the left; about 72 beats a minute at rest. Coronary arteries on its surface feed the heart muscle.</li><li>Right lung: three lobes.</li><li>Left lung: two lobes and a notch for the heart.</li><li>Trachea (windpipe): rings of cartilage; splits into two bronchi.</li></ul>',
  init(body) {
    const parts = [
      { id: 'heart', name: 'Heart', info: 'A muscular pump about the size of your fist. It beats about 72 times a minute at rest. Coronary arteries on its surface feed the heart muscle itself; a blocked coronary artery causes a heart attack.' },
      { id: 'lungR', name: 'Right lung', info: 'Three lobes. Air reaches it through the right bronchus. Blood from the right ventricle reaches it through the pulmonary artery and returns oxygen-rich in the pulmonary veins.' },
      { id: 'lungL', name: 'Left lung', info: 'Two lobes, and a notch where the heart sits, so it is a little smaller than the right lung.' },
      { id: 'trachea', name: 'Trachea (windpipe)', info: 'C-shaped rings of cartilage keep it open. At the bottom it divides into two bronchi, one to each lung.' }];
    const fallback = (el, why) => {
      el.innerHTML = `<p class="mut">${H.esc(why)}</p><figure class="fig" style="margin:0"><img src="photos/heart_int.jpg" alt="Front section of the heart showing four chambers, valves and major vessels" style="max-height:420px"><figcaption><span class="cr">Illustration: OpenStax Anatomy and Physiology 2e, CC BY 4.0</span></figcaption></figure><div class="info" aria-live="polite">Choose a part.</div><div class="ctl">${parts.map(p => `<button class="btn sm" data-pick="${p.id}">${p.name}</button>`).join('')}</div>`;
      el.onclick = e => { const b = e.target.closest('[data-pick]'); if (!b) return; const p = parts.find(x => x.id === b.dataset.pick);
        H.$('.info', el).innerHTML = `<h4>${H.esc(p.name)}</h4><p style="margin:0">${H.esc(p.info)}</p>`; };
    };
    return Scene3D.mount(body, {
      hint: 'Tap Interact, then drag to turn the chest and tap a part. The heart beats and the lungs breathe while you interact.',
      fallback, camZ: 8.6,
      build(THREE, root, cam, info, kickNow) {
        const pick = [], meshes = {};
        let see = false, beat = true;
        const mat = id => {
          if (id === 'heart') return new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.35 });
          if (id === 'trachea') return new THREE.MeshPhysicalMaterial({ color: 0xe8d6c6, roughness: 0.45, clearcoat: 0.3 });
          return new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.62, clearcoat: 0.15, transparent: true, opacity: 1, depthWrite: true });
        };
        const tint = (id, geo) => {
          if (id === 'heart') return H.sculpt(THREE, geo, (x, y, z) => { const n = H.noise3(x * 3, y * 3, z * 3); const fat = y > -0.1 ? Math.min(1, (y + 0.1) * 1.6) * (n > 0 ? 1 : 0.3) : 0; return [0, 0.25 + 0.35 * (n + 0.5) + 0.0 * fat]; }, 0x4e0b0a, 0x9c2a24);
          if (id === 'lungR' || id === 'lungL') return H.sculpt(THREE, geo, (x, y, z) => { const n = H.noise3(x * 5, y * 5, z * 5) + 0.5 * H.noise3(x * 12, y * 12, z * 12); return [0, 0.55 + n * 0.6]; }, 0xb4626a, 0xf2b8b2);
          return geo;
        };
        const add = (id, geo) => {
          geo.computeBoundingBox(); const c = new THREE.Vector3(); geo.boundingBox.getCenter(c); geo.translate(-c.x, -c.y, -c.z);
          tint(id, geo);
          const m = new THREE.Mesh(geo, mat(id)); m.position.copy(c); m.userData.id = id; m.userData.base = c.clone(); root.add(m); pick.push(m); meshes[id] = m;
        };
        /* Quick stand-in while the real model loads */
        const stand = () => {
          const lung = (s) => { const g = new THREE.SphereGeometry(1, 48, 36); g.scale(1, 2.1, 1.3); g.translate(s * 1.1, -0.3, 0); return g; };
          add('lungR', lung(-1)); add('lungL', lung(1));
          const hg = new THREE.SphereGeometry(0.8, 40, 30); hg.scale(1, 1.15, 0.9); hg.translate(0.35, -0.6, 0.8); add('heart', hg);
          const tg = new THREE.CylinderGeometry(0.2, 0.2, 2, 24); tg.translate(0, 1.6, -0.1); add('trachea', tg);
        };
        stand();
        root.rotation.set(0.08, 0.25, 0);
        H.loadGLB('heartlungs.gltf.json').then(sc => {
          const mm = H.meshesByName(sc); if (!mm.heart) return;
          pick.forEach(m => { root.remove(m); m.geometry.dispose(); m.material.dispose(); }); pick.length = 0;
          ['lungR', 'lungL', 'trachea', 'heart'].forEach(k => { if (mm[k]) add(k, mm[k].geometry.clone()); });
          setSee(see);
          info.insertAdjacentHTML('afterend', `<p class="mut cred" style="font-size:.8rem;margin:4px 0 0">${H.esc(H.MODEL_CREDIT)}</p>`);
          kickNow();
        }).catch(() => {});
        const setSee = on => { see = on; ['lungR', 'lungL'].forEach(k => { const m = meshes[k]; if (!m) return; m.material.opacity = on ? 0.28 : 1; m.material.depthWrite = !on; m.renderOrder = on ? 2 : 0; m.material.needsUpdate = true; }); };
        const select = id => {
          pick.forEach(m => m.material.emissive && m.material.emissive.setHex(m.userData.id === id ? 0x4a1a00 : 0x000000));
          const p = parts.find(x => x.id === id);
          info.innerHTML = `<h4>${H.esc(p.name)}</h4><p style="margin:0">${H.esc(p.info)}</p>`;
        };
        return {
          pickables: pick, onPick: o => select(o.userData.id), zMin: 4.5, zMax: 13,
          tick(t) {
            if (!beat) return;
            const ph = (t / 833) % 1, lub = Math.exp(-((ph - 0.08) ** 2) / 0.002), dub = 0.6 * Math.exp(-((ph - 0.3) ** 2) / 0.002);
            const hs = 1 - 0.045 * (lub + dub); if (meshes.heart) meshes.heart.scale.set(hs, hs, hs);
            const br = 1 + 0.035 * Math.sin(t / 4000 * Math.PI * 2);
            ['lungR', 'lungL'].forEach(k => { if (meshes[k]) meshes[k].scale.set(br, 1 + (br - 1) * 1.3, br); });
          },
          buttons(el, kick) {
            const row = H.el('div', { class: 'ctl' }, parts.map(p => `<button class="btn sm" data-pick="${p.id}">${p.name}</button>`).join('') + `<button class="btn sm" data-t="see" aria-pressed="false">See-through lungs</button><button class="btn sm" data-t="beat" aria-pressed="true">Beat and breathe</button>`);
            el.appendChild(row);
            row.addEventListener('click', e => {
              const b = e.target.closest('button'); if (!b) return;
              if (b.dataset.pick) select(b.dataset.pick);
              if (b.dataset.t === 'see') { setSee(!see); b.setAttribute('aria-pressed', String(see)); }
              if (b.dataset.t === 'beat') { beat = !beat; b.setAttribute('aria-pressed', String(beat)); if (!beat) pick.forEach(m => m.scale.set(1, 1, 1)); }
              kick();
            });
          }
        };
      }
    });
  }
};

