// Workout RPG cartoon avatars. avatarSvg(race, fat, muscle): fat and muscle go from 0 to 1.
(function (root) {
  const INK = '#2b1d3a';
  const RACES = {
    human:     { name: 'Human',     skin: '#f3c6a0', shade: '#e0a87e', shirt: '#3f7fd8', hair: '#6b3f1f', eye: '#4a3020' },
    elf:       { name: 'Elf',       skin: '#fbe0c8', shade: '#efc3a4', shirt: '#3aa36b', hair: '#f4e3a1', eye: '#2f8f5b' },
    orc:       { name: 'Orc',       skin: '#7fb04f', shade: '#5f8f38', shirt: '#c8443a', hair: '#24202a', eye: '#2b1d3a' },
    dragonkin: { name: 'Dragonkin', skin: '#e2683c', shade: '#c24f27', shirt: '#6a4bc4', hair: '#f6d37a', eye: '#ffcc33', plate: '#f8dc8c', horn: '#f3ead2' },
    gnoll:     { name: 'Gnoll',     skin: '#d2a56a', shade: '#b0844c', shirt: '#e08a2c', hair: '#5a3a22', eye: '#e0a030', muzzle: '#4a3426' },
  };
  const r = (n) => Math.round(n * 10) / 10;

  function avatarSvg(race, fat, muscle, opts = {}) {
    const c = RACES[race];
    const f = Math.max(0, Math.min(1, fat)), m = Math.max(0, Math.min(1, muscle));
    const X = 100;
    const neckY = 120, shY = 138, waistY = 176, hipY = 198;
    const sw = 27 + 16 * m + 6 * f, ww = 20 + 30 * f + 2 * m, hw = 23 + 13 * f + 3 * m;
    const out = [];
    const p = (s) => out.push(s);
    const stroke = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

    // ground shadow
    p(`<ellipse cx="${X}" cy="246" rx="${r(46 + 10 * f + 8 * m)}" ry="7" fill="#000" opacity="0.15"/>`);

    // tails (behind everything)
    if (race === 'dragonkin') {
      p(`<path d="M112 196 C150 214 172 206 182 176 C186 164 182 154 176 150 C178 168 168 186 140 186 Z" fill="${c.skin}" ${stroke}/>`);
      p(`<path d="M176 150 l10 -6 l-3 12 Z" fill="${c.plate}" ${stroke}/>`);
    } else if (race === 'gnoll') {
      p(`<path d="M114 192 C140 196 156 186 166 172 C172 182 168 196 156 204 C146 210 128 208 114 204 Z" fill="${c.skin}" ${stroke}/>`);
      p(`<path d="M160 178 C168 186 164 198 154 204" fill="none" stroke="${c.hair}" stroke-width="6" stroke-linecap="round"/>`);
    }

    // long elf hair behind head
    if (race === 'elf') {
      p(`<path d="M56 70 C50 110 56 136 70 146 L130 146 C144 136 150 110 144 70 Z" fill="${c.hair}" ${stroke}/>`);
    }

    // legs
    const lw = 14 + 6 * m + 12 * f;
    const legX = hw * 0.5 + 1;
    const limb = (d, w, col) => {
      p(`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${r(w + 6)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      p(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${r(w)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    };
    for (const s of [-1, 1]) limb(`M${r(X + s * legX)} ${hipY} L${r(X + s * (legX + 2))} 232`, lw, c.skin);
    for (const s of [-1, 1]) {
      const bx = X + s * (legX + 3);
      p(`<path d="M${r(bx - 12 - m * 2)} 242 C${r(bx - 13)} 228 ${r(bx + 13)} 228 ${r(bx + 12 + m * 2)} 242 Z" fill="#6b4426" ${stroke}/>`);
    }

    // neck
    const nw = 10 + 5 * m + 2 * f;
    p(`<rect x="${r(X - nw)}" y="102" width="${r(2 * nw)}" height="${neckY - 96}" fill="${c.skin}" ${stroke}/>`);

    // torso (tank top)
    const L = (x) => r(X - x), R = (x) => r(X + x);
    p(`<path d="M${L(13)} ${neckY} C${L(sw - 6)} ${neckY + 2} ${L(sw)} ${shY - 8} ${L(sw)} ${shY + 4}
      C${L(sw)} ${shY + 20} ${L(ww)} ${waistY - 22} ${L(ww)} ${waistY}
      C${L(ww)} ${waistY + 10} ${L(hw)} ${hipY - 12} ${L(hw)} ${hipY}
      L${R(hw)} ${hipY}
      C${R(hw)} ${hipY - 12} ${R(ww)} ${waistY + 10} ${R(ww)} ${waistY}
      C${R(ww)} ${waistY - 22} ${R(sw)} ${shY + 20} ${R(sw)} ${shY + 4}
      C${R(sw)} ${shY - 8} ${R(sw - 6)} ${neckY + 2} ${R(13)} ${neckY} Z" fill="${c.shirt}" ${stroke}/>`);
    // dragonkin belly plate shows at the neckline
    const necklineCol = race === 'dragonkin' ? c.plate : c.skin;
    p(`<path d="M${L(13)} ${neckY} Q${X} ${neckY + 22 + 4 * m} ${R(13)} ${neckY} Z" fill="${necklineCol}" ${stroke}/>`);
    // pecs
    if (m > 0.3) {
      const o = r(Math.min(1, (m - 0.3) / 0.4));
      p(`<g opacity="${o}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round">
        <path d="M${L(3)} ${shY + 18} Q${L(sw * 0.5)} ${shY + 26 + 4 * m} ${L(sw - 8)} ${shY + 12}"/>
        <path d="M${R(3)} ${shY + 18} Q${R(sw * 0.5)} ${shY + 26 + 4 * m} ${R(sw - 8)} ${shY + 12}"/></g>`);
    }
    // belly
    if (f > 0.15) {
      p(`<path d="M${L(ww * 0.75)} ${waistY + 2} Q${X} ${r(waistY + 4 + 12 * f)} ${R(ww * 0.75)} ${waistY + 2}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" opacity="${r(Math.min(1, f * 1.5))}"/>`);
    }
    // shorts and belt
    const shw = hw + 3;
    p(`<path d="M${L(shw - 2)} ${waistY + 8} L${R(shw - 2)} ${waistY + 8} L${R(shw + 1)} ${hipY + 18} L${R(2)} ${hipY + 18} L${X} ${hipY + 4} L${L(2)} ${hipY + 18} L${L(shw + 1)} ${hipY + 18} Z" fill="#3b3355" ${stroke}/>`);
    p(`<rect x="${L(ww + 1)}" y="${waistY + 2}" width="${r(2 * ww + 2)}" height="9" rx="3" fill="#8a5a2b" ${stroke}/>`);
    p(`<rect x="${X - 6}" y="${waistY + 1}" width="12" height="11" rx="2" fill="#ffc83d" ${stroke}/>`);

    // arms
    const aw = 12 + 10 * m + 4 * f;
    for (const s of [-1, 1]) {
      const sx = X + s * (sw - aw * 0.25), ex = X + s * (Math.max(sw + 4 + 2 * m, ww + aw / 2 + 2)), hx = X + s * Math.max(sw + 2, ww + aw / 2 + 4);
      const d = `M${r(sx)} ${shY + 2} L${r(ex)} ${shY + 28} L${r(hx)} ${shY + 52}`;
      // bicep bulge
      const bx = (sx + ex) / 2 + s * 2, by = shY + 16, brx = aw / 2 + 4 * m, bry = 11 + 2 * m;
      p(`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${r(aw + 6)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      if (m > 0.2) p(`<ellipse cx="${r(bx)}" cy="${by}" rx="${r(brx + 3)}" ry="${r(bry + 3)}" fill="${INK}"/>`);
      p(`<path d="${d}" fill="none" stroke="${c.skin}" stroke-width="${r(aw)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      if (m > 0.2) p(`<ellipse cx="${r(bx)}" cy="${by}" rx="${r(brx)}" ry="${r(bry)}" fill="${c.skin}"/>`);
      // wristband + fist
      p(`<circle cx="${r(hx)}" cy="${shY + 56}" r="${r(8 + 2.5 * m + f)}" fill="${c.skin}" ${stroke}/>`);
      p(`<rect x="${r(hx - aw / 2 - 1)}" y="${shY + 40}" width="${r(aw + 2)}" height="7" rx="3" fill="${c.shirt}" ${stroke}/>`);
    }

    // ---- head ----
    const hy = 70, hrx = 42 + 6 * f, hry = 40 + 2 * f;
    // ears / horns behind the head
    if (race === 'human') for (const s of [-1, 1]) p(`<circle cx="${X + s * 42}" cy="${hy + 6}" r="9" fill="${c.skin}" ${stroke}/>`);
    if (race === 'elf') for (const s of [-1, 1]) {
      p(`<path d="M${X + s * 36} ${hy - 6} Q${X + s * 64} ${hy - 12} ${X + s * 82} ${hy - 34} Q${X + s * 70} ${hy + 8} ${X + s * 38} ${hy + 16} Z" fill="${c.skin}" ${stroke}/>`);
      p(`<path d="M${X + s * 44} ${hy + 2} Q${X + s * 62} ${hy - 6} ${X + s * 74} ${hy - 24}" fill="none" stroke="${c.shade}" stroke-width="3" stroke-linecap="round"/>`);
    }
    if (race === 'orc') for (const s of [-1, 1]) p(`<path d="M${X + s * 38} ${hy - 6} L${X + s * 64} ${hy - 18} L${X + s * 42} ${hy + 14} Z" fill="${c.skin}" ${stroke}/>`);
    if (race === 'gnoll') for (const s of [-1, 1]) {
      p(`<ellipse cx="${X + s * 32}" cy="${hy - 36}" rx="15" ry="19" transform="rotate(${s * 20} ${X + s * 32} ${hy - 36})" fill="${c.skin}" ${stroke}/>`);
      p(`<ellipse cx="${X + s * 32}" cy="${hy - 34}" rx="8" ry="11" transform="rotate(${s * 20} ${X + s * 32} ${hy - 34})" fill="${c.muzzle}"/>`);
    }
    if (race === 'dragonkin') for (const s of [-1, 1]) {
      p(`<path d="M${X + s * 22} ${hy - 32} C${X + s * 30} ${hy - 58} ${X + s * 50} ${hy - 66} ${X + s * 66} ${hy - 62} C${X + s * 50} ${hy - 52} ${X + s * 40} ${hy - 40} ${X + s * 38} ${hy - 24} Z" fill="${c.horn}" ${stroke}/>`);
      p(`<path d="M${X + s * 40} ${hy + 2} L${X + s * 58} ${hy - 6} L${X + s * 52} ${hy + 6} L${X + s * 60} ${hy + 14} L${X + s * 40} ${hy + 16} Z" fill="${c.shade}" ${stroke}/>`);
    }

    // head shape
    p(`<ellipse cx="${X}" cy="${hy}" rx="${r(hrx)}" ry="${r(hry)}" fill="${c.skin}" ${stroke}/>`);

    // race markings
    if (race === 'gnoll') {
      p(`<g fill="${c.shade}"><circle cx="70" cy="${hy - 14}" r="4"/><circle cx="78" cy="${hy - 22}" r="3"/><circle cx="128" cy="${hy - 16}" r="4"/><circle cx="134" cy="${hy - 6}" r="3"/><circle cx="64" cy="${hy + 4}" r="3"/></g>`);
    }
    if (race === 'dragonkin') {
      p(`<g fill="none" stroke="${c.shade}" stroke-width="2.5" stroke-linecap="round"><path d="M90 ${hy - 30} q5 5 10 0 q5 5 10 0"/><path d="M85 ${hy - 22} q5 5 10 0 q5 5 10 0 q5 5 10 0"/><path d="M66 ${hy + 4} q4 4 8 0"/><path d="M126 ${hy + 4} q4 4 8 0"/></g>`);
    }

    // muzzle
    if (race === 'gnoll' || race === 'dragonkin') {
      const mc = race === 'gnoll' ? c.muzzle : c.plate;
      p(`<ellipse cx="${X}" cy="${hy + 24}" rx="25" ry="16" fill="${mc}" ${stroke}/>`);
    }

    // eyes
    for (const s of [-1, 1]) {
      const ex = X + s * 17, ey = hy + 2;
      if (race === 'dragonkin') {
        p(`<ellipse cx="${ex}" cy="${ey}" rx="9" ry="10" fill="${c.eye}" ${stroke}/>`);
        p(`<ellipse cx="${ex}" cy="${ey + 1}" rx="2.5" ry="7" fill="${INK}"/>`);
      } else if (race === 'elf') {
        p(`<path d="M${ex - 10} ${ey + 2} Q${ex} ${ey - 12} ${ex + 10} ${ey + 2} Q${ex} ${ey + 10} ${ex - 10} ${ey + 2} Z" fill="#fff" ${stroke}/>`);
        p(`<circle cx="${ex}" cy="${ey + 1}" r="5" fill="${c.eye}"/><circle cx="${ex}" cy="${ey + 1}" r="2.5" fill="${INK}"/>`);
      } else {
        const ry = race === 'orc' ? 8 : 10;
        p(`<ellipse cx="${ex}" cy="${ey}" rx="9" ry="${ry}" fill="${race === 'gnoll' ? c.eye : '#fff'}" ${stroke}/>`);
        p(`<circle cx="${ex + s * -1}" cy="${ey + 1}" r="5" fill="${race === 'gnoll' ? INK : c.eye}"/>`);
      }
      p(`<circle cx="${ex + 2}" cy="${ey - 3}" r="2.2" fill="#fff"/>`);
      // brows
      const angry = race === 'orc' || race === 'gnoll' ? 5 : race === 'dragonkin' ? 3 : -1;
      const bw = race === 'orc' ? 5 : 3.5;
      p(`<path d="M${ex - s * 10} ${ey - 14 + angry} L${ex + s * 9} ${ey - 14 - angry}" stroke="${race === 'dragonkin' ? c.shade : race === 'elf' ? '#c9b26a' : c.hair}" stroke-width="${bw}" stroke-linecap="round"/>`);
    }

    // noses and mouths
    if (race === 'gnoll') {
      p(`<ellipse cx="${X}" cy="${hy + 17}" rx="8" ry="5.5" fill="${INK}"/>`);
      p(`<path d="M86 ${hy + 28} Q${X} ${hy + 40} 114 ${hy + 28}" fill="#fff" ${stroke}/>`);
      p(`<path d="M${X} ${hy + 22} L${X} ${hy + 30}" stroke="${INK}" stroke-width="2.5"/>`);
    } else if (race === 'dragonkin') {
      p(`<circle cx="92" cy="${hy + 17}" r="2.5" fill="${INK}"/><circle cx="108" cy="${hy + 17}" r="2.5" fill="${INK}"/>`);
      p(`<path d="M84 ${hy + 27} Q${X} ${hy + 37} 116 ${hy + 27}" fill="none" ${stroke}/>`);
      p(`<path d="M90 ${hy + 30} l3 5 l3 -4 Z M110 ${hy + 30} l-3 5 l-3 -4 Z" fill="#fff" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`);
    } else if (race === 'orc') {
      p(`<path d="M84 ${hy + 24} Q${X} ${hy + 32} 116 ${hy + 24}" fill="none" ${stroke}/>`);
      p(`<path d="M96 ${hy + 13} q4 3 8 0" fill="none" stroke="${c.shade}" stroke-width="3" stroke-linecap="round"/>`);
      for (const s of [-1, 1]) p(`<path d="M${X + s * 9} ${hy + 28} L${X + s * 13} ${hy + 14} L${X + s * 17} ${hy + 27} Z" fill="#fffbe8" ${stroke}/>`);
    } else {
      p(`<path d="M96 ${hy + 13} q4 3 8 0" fill="none" stroke="${c.shade}" stroke-width="3" stroke-linecap="round"/>`);
      p(`<path d="M88 ${hy + 22} Q${X} ${hy + 33} 112 ${hy + 22}" fill="#fff" ${stroke}/>`);
    }
    // cheeks
    if (race !== 'dragonkin' && race !== 'gnoll') for (const s of [-1, 1]) p(`<ellipse cx="${X + s * 29}" cy="${hy + 16}" rx="${r(6 + 3 * f)}" ry="${r(4 + 2 * f)}" fill="#ff6f7a" opacity="${r(0.25 + 0.25 * f)}"/>`);

    // hair on top
    if (race === 'human') {
      p(`<path d="M58 ${hy - 6} C56 ${hy - 40} 80 ${hy - 50} 104 ${hy - 46} C126 ${hy - 46} 146 ${hy - 34} 142 ${hy - 4} L132 ${hy - 18} L124 ${hy - 10} L118 ${hy - 24} L106 ${hy - 14} L98 ${hy - 26} L86 ${hy - 14} L80 ${hy - 26} L68 ${hy - 12} Z" fill="${c.hair}" ${stroke}/>`);
    } else if (race === 'elf') {
      p(`<path d="M57 ${hy + 4} C54 ${hy - 40} 82 ${hy - 48} 100 ${hy - 46} C118 ${hy - 48} 146 ${hy - 40} 143 ${hy + 4} C136 ${hy - 14} 124 ${hy - 24} 104 ${hy - 28} C96 ${hy - 16} 80 ${hy - 14} 66 ${hy - 14} C62 ${hy - 8} 59 ${hy - 2} 57 ${hy + 4} Z" fill="${c.hair}" ${stroke}/>`);
      p(`<path d="M68 ${hy - 26} Q86 ${hy - 26} 98 ${hy - 40}" fill="none" stroke="#d9c37a" stroke-width="2.5" stroke-linecap="round"/>`);
    } else if (race === 'orc') {
      p(`<path d="M86 ${hy - 36} C84 ${hy - 50} 116 ${hy - 50} 114 ${hy - 36} Z" fill="${c.hair}" ${stroke}/>`);
      p(`<ellipse cx="${X}" cy="${hy - 56}" rx="11" ry="10" fill="${c.hair}" ${stroke}/>`);
      p(`<rect x="92" y="${hy - 48}" width="16" height="6" rx="2" fill="#c8443a" ${stroke}/>`);
    } else if (race === 'gnoll') {
      p(`<path d="M86 ${hy - 34} L84 ${hy - 50} L92 ${hy - 44} L94 ${hy - 58} L101 ${hy - 46} L106 ${hy - 60} L109 ${hy - 44} L117 ${hy - 52} L114 ${hy - 34} Z" fill="${c.hair}" ${stroke}/>`);
    }

    const label = opts.title ? `<title>${opts.title}</title>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 252" width="${opts.size || 200}" height="${r((opts.size || 200) * 1.26)}">${label}${out.join('')}</svg>`;
  }

  // Body looks used across the app
  const LOOKS = {
    start: { name: 'Level 1', fat: 0.7, muscle: 0.1 },
    lean: { name: 'Cardio / weight loss', fat: 0, muscle: 0.3 },
    strong: { name: 'Strength', fat: 0.1, muscle: 1 },
  };
  const api = { avatarSvg, RACES, LOOKS };
  if (typeof module !== 'undefined') module.exports = api; else root.WorkoutAvatars = api;
})(this);
