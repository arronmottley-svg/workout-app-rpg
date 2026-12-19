// Workout RPG cartoon heroes. avatarSvg(race, fat, muscle): fat and muscle go from 0 to 1.
// Style: thick black outlines, flat colours, hard-edged shadow shapes, gruff faces.
(function (root) {
  const INK = '#151515';
  const RACES = {
    human:     { name: 'Human',     skin: '#efb88c', shade: '#c88a60', shirt: '#2f6fd0', hair: '#3a2416', eye: '#5aa9e6' },
    elf:       { name: 'Elf',       skin: '#f4d3b4', shade: '#d2a684', shirt: '#2e9a5e', hair: '#f1e4b0', hairShade: '#cdb877', eye: '#6fdc8c' },
    orc:       { name: 'Orc',       skin: '#78c043', shade: '#4d8c27', shirt: '#b8352c', hair: '#1d1d1d', eye: '#ffe11a' },
    dragonkin: { name: 'Dragonkin', skin: '#e0552f', shade: '#a8361a', shirt: '#5a3fb8', eye: '#ffe11a', plate: '#f3cf7a', plateShade: '#cfa24e', horn: '#efe2c2', hornShade: '#bfae88' },
    gnoll:     { name: 'Gnoll',     skin: '#d4a463', shade: '#a77a3e', shirt: '#d97a1f', hair: '#3d2615', eye: '#ffb51a', muzzle: '#3a2a20' },
  };
  const METAL = '#b9b4ad', TUSK = '#e8d3a6', TUSK_SHADE = '#c7a66f';
  const r = (n) => Math.round(n * 10) / 10;
  let uid = 0;

  function avatarSvg(race, fat, muscle, opts = {}) {
    const c = RACES[race];
    const f = Math.max(0, Math.min(1, fat)), m = Math.max(0, Math.min(1, muscle));
    const id = 'h' + (uid++);
    const X = 100;
    const neckY = 120, shY = 138, waistY = 176, hipY = 198;
    const sw = 28 + 16 * m + 6 * f, ww = 20 + 30 * f + 2 * m, hw = 23 + 13 * f + 3 * m;
    const out = [];
    const p = (s) => out.push(s);
    const SW = 4;
    const st = (w = SW) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
    const th = (w = 2.6, col = INK) => `stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none"`;
    const stroke = st();
    const L = (x) => r(X - x), R = (x) => r(X + x);
    const limb = (d, w, col, sh) => {
      p(`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${r(w + 2 * SW)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      p(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${r(w)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      if (sh) p(`<path d="${sh}" fill="none" stroke="${c.shade}" stroke-width="${r(w * 0.35)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    };

    // ground shadow
    p(`<ellipse cx="${X}" cy="247" rx="${r(48 + 10 * f + 8 * m)}" ry="7" fill="#000" opacity="0.18"/>`);

    // tails
    if (race === 'dragonkin') {
      p(`<path d="M112 196 C150 216 174 206 184 176 C188 162 182 152 176 148 C178 168 168 186 140 186 Z" fill="${c.skin}" ${stroke}/>`);
      p(`<path d="M128 200 C152 208 170 200 178 182" fill="none" stroke="${c.shade}" stroke-width="5" stroke-linecap="round"/>`);
      p(`<path d="M176 148 l12 -8 l-3 14 Z" fill="${c.horn}" ${stroke}/>`);
    } else if (race === 'gnoll') {
      p(`<path d="M114 192 C140 196 156 186 166 170 C174 182 170 198 158 206 C146 212 128 210 114 204 Z" fill="${c.skin}" ${stroke}/>`);
      p(`<path d="M161 178 C168 188 164 200 154 206" fill="none" stroke="${c.hair}" stroke-width="7" stroke-linecap="round"/>`);
    }

    // long elf hair behind
    if (race === 'elf') {
      p(`<path d="M58 60 C48 104 52 136 68 150 L132 150 C148 136 152 104 142 60 Z" fill="${c.hair}" ${stroke}/>`);
      p(`<path d="M120 80 C128 110 128 132 124 148" ${th(5, "${c.hairShade}")}/>`);
    }

    // legs and boots
    const lw = 14 + 7 * m + 12 * f, legX = hw * 0.5 + 1;
    for (const s of [-1, 1]) limb(`M${r(X + s * legX)} ${hipY} L${r(X + s * (legX + 2))} 232`, lw, c.skin,
      s > 0 ? `M${r(X + legX + lw * 0.25)} ${hipY + 20} L${r(X + legX + 2 + lw * 0.25)} 230` : '');
    for (const s of [-1, 1]) {
      const bx = X + s * (legX + 3);
      p(`<path d="M${r(bx - 13 - m * 2)} 243 C${r(bx - 14)} 226 ${r(bx + 14)} 226 ${r(bx + 13 + m * 2)} 243 Z" fill="#5a3a22" ${stroke}/>`);
      p(`<path d="M${r(bx - 10)} 234 L${r(bx + 10)} 234" stroke="#3a2416" stroke-width="3" stroke-linecap="round"/>`);
    }

    // neck (thicker for brawny races)
    const nw = (race === 'orc' ? 16 : race === 'elf' ? 9 : 12) + 6 * m + 2 * f;
    p(`<rect x="${r(X - nw)}" y="100" width="${r(2 * nw)}" height="${neckY - 94}" fill="${c.skin}" ${stroke}/>`);
    p(`<rect x="${r(X + nw * 0.3)}" y="${102 + SW / 2}" width="${r(nw * 0.7 - SW / 2)}" height="${neckY - 98}" fill="${c.shade}"/>`);

    // torso (tank top) with hard shadow on the right
    const torso = `M${L(14)} ${neckY} C${L(sw - 6)} ${neckY + 2} ${L(sw)} ${shY - 8} ${L(sw)} ${shY + 4}
      C${L(sw)} ${shY + 20} ${L(ww)} ${waistY - 22} ${L(ww)} ${waistY}
      C${L(ww)} ${waistY + 10} ${L(hw)} ${hipY - 12} ${L(hw)} ${hipY}
      L${R(hw)} ${hipY}
      C${R(hw)} ${hipY - 12} ${R(ww)} ${waistY + 10} ${R(ww)} ${waistY}
      C${R(ww)} ${waistY - 22} ${R(sw)} ${shY + 20} ${R(sw)} ${shY + 4}
      C${R(sw)} ${shY - 8} ${R(sw - 6)} ${neckY + 2} ${R(14)} ${neckY} Z`;
    p(`<clipPath id="${id}t"><path d="${torso}"/></clipPath>`);
    p(`<path d="${torso}" fill="${c.shirt}"/>`);
    p(`<path d="M${R(sw * 0.35)} ${neckY} Q${R(ww * 0.55)} ${waistY - 10} ${R(hw * 0.5)} ${hipY + 4} L${R(sw + 10)} ${hipY + 4} L${R(sw + 10)} ${neckY} Z" fill="#000" opacity="0.25" clip-path="url(#${id}t)"/>`);
    p(`<path d="${torso}" fill="none" ${stroke}/>`);
    const necklineCol = race === 'dragonkin' ? c.plate : c.skin;
    p(`<path d="M${L(14)} ${neckY} Q${X} ${neckY + 22 + 4 * m} ${R(14)} ${neckY} Z" fill="${necklineCol}" ${stroke}/>`);
    if (m > 0.3) {
      const o = r(Math.min(1, (m - 0.3) / 0.4));
      p(`<g opacity="${o}" ${th()}>
        <path d="M${L(3)} ${shY + 18} Q${L(sw * 0.5)} ${shY + 26 + 4 * m} ${L(sw - 8)} ${shY + 12}"/>
        <path d="M${R(3)} ${shY + 18} Q${R(sw * 0.5)} ${shY + 26 + 4 * m} ${R(sw - 8)} ${shY + 12}"/>
        <path d="M${X} ${shY + 6} L${X} ${shY + 22}"/></g>`);
    }
    if (f > 0.15) {
      p(`<path d="M${L(ww * 0.75)} ${waistY + 2} Q${X} ${r(waistY + 4 + 12 * f)} ${R(ww * 0.75)} ${waistY + 2}" ${th()} opacity="${r(Math.min(1, f * 1.5))}"/>`);
    }
    // shorts and belt
    const shw = hw + 3;
    p(`<path d="M${L(shw - 2)} ${waistY + 8} L${R(shw - 2)} ${waistY + 8} L${R(shw + 1)} ${hipY + 18} L${R(2)} ${hipY + 18} L${X} ${hipY + 4} L${L(2)} ${hipY + 18} L${L(shw + 1)} ${hipY + 18} Z" fill="#2e2a3a" ${stroke}/>`);
    p(`<rect x="${L(ww + 1)}" y="${waistY + 1}" width="${r(2 * ww + 2)}" height="10" rx="2" fill="#6e4525" ${stroke}/>`);
    p(`<rect x="${X - 7}" y="${waistY - 1}" width="14" height="14" rx="2" fill="${METAL}" ${stroke}/>`);
    p(`<rect x="${X - 2.5}" y="${waistY + 3.5}" width="5" height="5" fill="${INK}"/>`);

    // arms
    const aw = 13 + 10 * m + 4 * f;
    for (const s of [-1, 1]) {
      const sx = X + s * (sw - aw * 0.25), ex = X + s * Math.max(sw + 4 + 2 * m, ww + aw / 2 + 2), hx = X + s * Math.max(sw + 2, ww + aw / 2 + 4);
      const d = `M${r(sx)} ${shY + 2} L${r(ex)} ${shY + 28} L${r(hx)} ${shY + 52}`;
      const bx = (sx + ex) / 2 + s * 2, by = shY + 16, brx = aw / 2 + 4 * m, bry = 11 + 2 * m;
      p(`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${r(aw + 2 * SW)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      if (m > 0.2) p(`<ellipse cx="${r(bx)}" cy="${by}" rx="${r(brx + SW)}" ry="${r(bry + SW)}" fill="${INK}"/>`);
      p(`<path d="${d}" fill="none" stroke="${c.skin}" stroke-width="${r(aw)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      if (m > 0.2) p(`<ellipse cx="${r(bx)}" cy="${by}" rx="${r(brx)}" ry="${r(bry)}" fill="${c.skin}"/>`);
      // shadow down the outer edge of each arm
      const o = aw * 0.3;
      p(`<path d="M${r(sx + s * o)} ${shY + 8} L${r(ex + s * o)} ${shY + 28} L${r(hx + s * o * 0.8)} ${shY + 46}" fill="none" stroke="${c.shade}" stroke-width="${r(aw * 0.3)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      if (m > 0.5) p(`<path d="M${r(bx - s * brx * 0.3)} ${by + bry * 0.7} q${r(s * brx * 0.4)} 3 ${r(s * brx * 0.8)} -2" ${th()} opacity="${r((m - 0.5) * 2)}"/>`);
      // leather bracer + fist
      p(`<circle cx="${r(hx)}" cy="${shY + 57}" r="${r(9 + 2.5 * m + f)}" fill="${c.skin}" ${stroke}/>`);
      p(`<rect x="${r(hx - aw / 2 - 2)}" y="${shY + 38}" width="${r(aw + 4)}" height="10" rx="2" fill="#6e4525" ${stroke}/>`);
    }

    // ---------------- head ----------------
    const hy = 66;
    // head outline per race: top width, jaw width, top y, bottom y, chin drop
    const shapes = {
      orc:       [36, 44, 20, 114, 0],
      human:     [38, 38, 22, 108, 6],
      elf:       [37, 30, 22, 106, 14],
      dragonkin: [38, 36, 22, 104, 4],
      gnoll:     [40, 34, 24, 104, 6],
    };
    const [tw, jw0, y0, y1, chin] = shapes[race];
    const jw = jw0 + 5 * f;
    const headD = `M${L(tw)} ${y0 + 18} C${L(tw)} ${y0 - 4} ${R(tw)} ${y0 - 4} ${R(tw)} ${y0 + 18}
      C${R(tw + 3)} ${y0 + 40} ${R(jw)} ${y1 - 30} ${R(jw)} ${y1 - 14} Q${R(jw)} ${y1} ${R(jw - 14)} ${y1}
      Q${X} ${y1 + chin} ${L(jw - 14)} ${y1} Q${L(jw)} ${y1} ${L(jw)} ${y1 - 14}
      C${L(jw)} ${y1 - 30} ${L(tw + 3)} ${y0 + 40} ${L(tw)} ${y0 + 18} Z`;

    // ears / horns behind the head
    const ring = (cx, cy, rr) => {
      const d = `M${r(cx - rr * 0.6)} ${r(cy - rr * 0.8)} A${rr} ${rr} 0 1 0 ${r(cx + rr * 0.6)} ${r(cy - rr * 0.8)}`;
      p(`<path d="${d}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`);
      p(`<path d="${d}" fill="none" stroke="${METAL}" stroke-width="3.5" stroke-linecap="round"/>`);
    };
    if (race === 'orc') for (const s of [-1, 1]) {
      p(`<path d="M${X + s * 34} ${hy - 10} L${X + s * 78} ${hy - 34} Q${X + s * 70} ${hy + 4} ${X + s * 40} ${hy + 26} Z" fill="${c.skin}" ${stroke}/>`);
      p(`<path d="M${X + s * 44} ${hy + 10} Q${X + s * 58} ${hy - 6} ${X + s * 70} ${hy - 26}" ${th()}/>`);
      p(`<path d="M${X + s * 40} ${hy + 22} Q${X + s * 62} ${hy + 6} ${X + s * 72} ${hy - 22} L${X + s * 66} ${hy + 4} Z" fill="${c.shade}"/>`);
      ring(X + s * 64, hy - 14, 7); ring(X + s * 48, hy + 26, 8);
    }
    if (race === 'elf') for (const s of [-1, 1]) {
      p(`<path d="M${X + s * 34} ${hy - 6} Q${X + s * 62} ${hy - 14} ${X + s * 86} ${hy - 42} Q${X + s * 72} ${hy + 6} ${X + s * 36} ${hy + 18} Z" fill="${c.skin}" ${stroke}/>`);
      p(`<path d="M${X + s * 42} ${hy + 6} Q${X + s * 62} ${hy - 2} ${X + s * 76} ${hy - 30}" ${th()}/>`);
      ring(X + s * 52, hy + 16, 6);
    }
    if (race === 'human') for (const s of [-1, 1]) {
      p(`<path d="M${X + s * 36} ${hy - 4} C${X + s * 52} ${hy - 12} ${X + s * 52} ${hy + 18} ${X + s * 36} ${hy + 16} Z" fill="${c.skin}" ${stroke}/>`);
      p(`<path d="M${X + s * 40} ${hy + 1} q${s * 6} 4 0 10" ${th()}/>`);
    }
    if (race === 'gnoll') for (const s of [-1, 1]) {
      const ex = X + s * 34, ey = hy - 40;
      p(`<path d="M${X + s * 18} ${hy - 30} C${X + s * 18} ${hy - 62} ${X + s * 52} ${hy - 72} ${X + s * 56} ${hy - 48} L${X + s * 50} ${hy - 44} L${X + s * 56} ${hy - 38} C${X + s * 54} ${hy - 24} ${X + s * 40} ${hy - 18} ${X + s * 34} ${hy - 18} Z" fill="${c.skin}" ${stroke}/>`);
      p(`<path d="M${X + s * 26} ${hy - 30} C${X + s * 26} ${hy - 52} ${X + s * 44} ${hy - 58} ${X + s * 46} ${hy - 44} C${X + s * 44} ${hy - 32} ${X + s * 36} ${hy - 28} ${X + s * 26} ${hy - 30} Z" fill="${c.muzzle}"/>`);
      if (s > 0) ring(ex + 20, ey + 12, 7);
    }
    if (race === 'dragonkin') for (const s of [-1, 1]) {
      p(`<path d="M${X + s * 20} ${hy - 34} C${X + s * 26} ${hy - 62} ${X + s * 48} ${hy - 74} ${X + s * 70} ${hy - 70} C${X + s * 52} ${hy - 58} ${X + s * 42} ${hy - 44} ${X + s * 40} ${hy - 24} Z" fill="${c.horn}" ${stroke}/>`);
      p(`<path d="M${X + s * 30} ${hy - 50} l${s * 6} 6 M${X + s * 40} ${hy - 58} l${s * 4} 7 M${X + s * 50} ${hy - 64} l${s * 3} 6" ${th(2)}/>`);
      p(`<path d="M${X + s * 36} ${hy - 2} L${X + s * 62} ${hy - 14} L${X + s * 54} ${hy} L${X + s * 66} ${hy + 10} L${X + s * 52} ${hy + 14} L${X + s * 60} ${hy + 24} L${X + s * 36} ${hy + 22} Z" fill="${c.shade}" ${stroke}/>`);
    }

    // head with hard shadows (right side, under the brow, under the jaw)
    p(`<clipPath id="${id}h"><path d="${headD}"/></clipPath>`);
    p(`<path d="${headD}" fill="${c.skin}"/>`);
    p(`<g clip-path="url(#${id}h)" fill="${c.shade}">
      <path d="M${R(tw * 0.55)} ${y0 - 4} C${R(tw * 0.9)} ${hy - 10} ${R(jw * 0.95)} ${hy + 10} ${R(jw * 0.55)} ${y1 + 10} L${R(jw + 20)} ${y1 + 10} L${R(tw + 20)} ${y0 - 4} Z"/>
      <path d="M${L(tw)} ${hy - 14} Q${X} ${hy - 6} ${R(tw)} ${hy - 14} L${R(tw)} ${hy - 4} Q${X} ${hy + 4} ${L(tw)} ${hy - 4} Z" opacity="0.8"/>
    </g>`);
    p(`<path d="${headD}" fill="none" ${stroke}/>`);

    // race markings / hair
    if (race === 'orc') {
      // stitched scar over the right eye
      p(`<path d="M${X + 4} ${hy - 40} L${X + 26} ${hy + 6}" ${th(3.2)}/>`);
      p(`<path d="M${X + 4} ${hy - 30} l9 -4 M${X + 9} ${hy - 20} l9 -4 M${X + 14} ${hy - 10} l9 -4 M${X + 19} ${hy} l9 -4" ${th(2.2)}/>`);
      p(`<path d="M${X - 18} ${hy - 34} q6 -4 12 0" ${th(2)}/>`);
    }
    if (race === 'human') {
      p(`<path d="M${L(tw + 2)} ${y0 + 26} C${L(tw + 4)} ${y0 - 8} ${R(tw + 4)} ${y0 - 8} ${R(tw + 2)} ${y0 + 26} L${R(tw - 6)} ${y0 + 14} L${R(tw - 14)} ${y0 + 20} L${R(10)} ${y0 + 10} L${X - 2} ${y0 + 18} L${L(14)} ${y0 + 10} L${L(tw - 10)} ${y0 + 22} Z" fill="${c.hair}" ${stroke}/>`);
      // stubble on the jaw
      p(`<path d="M${L(jw - 4)} ${y1 - 24} Q${L(jw - 6)} ${y1 + 2} ${X} ${y1 + chin - 2} Q${R(jw - 6)} ${y1 + 2} ${R(jw - 4)} ${y1 - 24} Q${R(16)} ${y1 - 10} ${X} ${y1 - 12} Q${L(16)} ${y1 - 10} ${L(jw - 4)} ${y1 - 24} Z" fill="#6b5a52" opacity="0.28" clip-path="url(#${id}h)"/>`);
      p(`<path d="M${L(22)} ${hy + 16} l8 6" ${th(2.2)}/>`);
    }
    if (race === 'elf') {
      p(`<path d="M${L(tw + 4)} ${y0 + 34} C${L(tw + 8)} ${y0 - 10} ${R(tw + 8)} ${y0 - 10} ${R(tw + 4)} ${y0 + 34} C${R(tw - 4)} ${y0 + 12} ${R(14)} ${y0 + 6} ${X + 2} ${y0 + 4} C${L(8)} ${y0 + 18} ${L(22)} ${y0 + 20} ${L(tw + 4)} ${y0 + 34} Z" fill="${c.hair}" ${stroke}/>`);
      p(`<path d="M${L(20)} ${y0 + 6} Q${L(6)} ${y0 + 2} ${X + 2} ${y0 + 4}" ${th(3, "${c.hairShade}")}/>`);
    }
    if (race === 'gnoll') {
      p(`<g fill="${c.shade}"><circle cx="${X - 26}" cy="${hy - 22}" r="4.5"/><circle cx="${X - 18}" cy="${hy - 30}" r="3.5"/><circle cx="${X + 24}" cy="${hy - 26}" r="4"/><circle cx="${X - 32}" cy="${hy - 6}" r="3.5"/></g>`);
      p(`<path d="M${X - 14} ${y0 + 6} L${X - 18} ${y0 - 16} L${X - 8} ${y0 - 6} L${X - 6} ${y0 - 24} L${X + 2} ${y0 - 8} L${X + 8} ${y0 - 24} L${X + 10} ${y0 - 6} L${X + 20} ${y0 - 14} L${X + 16} ${y0 + 6} Z" fill="${c.hair}" ${stroke}/>`);
    }
    if (race === 'dragonkin') {
      p(`<path d="M${X - 10} ${y0 + 2} L${X} ${y0 - 12} L${X + 10} ${y0 + 2}" fill="${c.horn}" ${stroke}/>`);
      p(`<g ${th(2.4, "${c.shade}")}><path d="M${X - 14} ${y0 + 14} q4 4 8 0 q4 4 8 0 q4 4 8 0"/><path d="M${X - 24} ${hy + 4} q4 4 8 0"/><path d="M${X + 16} ${hy + 4} q4 4 8 0"/></g>`);
    }

    // muzzles
    if (race === 'gnoll') {
      p(`<path d="M${X - 24} ${hy + 12} C${X - 26} ${hy + 46} ${X + 26} ${hy + 46} ${X + 24} ${hy + 12} C${X + 14} ${hy + 4} ${X - 14} ${hy + 4} ${X - 24} ${hy + 12} Z" fill="${c.muzzle}" ${stroke}/>`);
    }
    if (race === 'dragonkin') {
      p(`<path d="M${X - 28} ${hy + 14} C${X - 30} ${hy + 44} ${X + 30} ${hy + 44} ${X + 28} ${hy + 14} C${X + 16} ${hy + 6} ${X - 16} ${hy + 6} ${X - 28} ${hy + 14} Z" fill="${c.plate}" ${stroke}/>`);
      p(`<path d="M${X + 8} ${hy + 10} C${X + 24} ${hy + 10} ${X + 30} ${hy + 22} ${X + 26} ${hy + 30} C${X + 22} ${hy + 40} ${X + 12} ${hy + 40} ${X + 6} ${hy + 40}" fill="${c.plateShade}"/>`);
      p(`<path d="M${X - 28} ${hy + 14} C${X - 30} ${hy + 44} ${X + 30} ${hy + 44} ${X + 28} ${hy + 14}" fill="none" ${stroke}/>`);
    }

    // eyes: half-closed lids that slope down toward the nose
    const eyeDX = race === 'elf' ? 16 : 17, eyeY = hy - 4;
    for (const s of [-1, 1]) {
      const ex = X + s * eyeDX, inner = ex - s * 11, outer = ex + s * 11;
      const lidIn = race === 'elf' ? 0 : 1, lidOut = race === 'elf' ? -8 : -6;
      p(`<path d="M${outer} ${eyeY + lidOut} L${inner} ${eyeY + lidIn} Q${ex} ${eyeY + 16} ${outer} ${eyeY + lidOut} Z" fill="${c.eye}" ${st(3)}/>`);
      if (race === 'dragonkin') p(`<ellipse cx="${ex}" cy="${eyeY + 3}" rx="1.8" ry="4.5" fill="${INK}"/>`);
      else p(`<circle cx="${ex - s * 2}" cy="${eyeY + 3}" r="2.8" fill="${INK}"/>`);
      // heavy brow
      const bcol = race === 'elf' ? '#9b8a55' : race === 'dragonkin' || race === 'orc' ? INK : c.hair;
      const bt = race === 'elf' ? 4 : 6;
      p(`<path d="M${outer + s * 3} ${eyeY - 13} L${inner + s * 1} ${eyeY - 4}" stroke="${bcol}" stroke-width="${bt}" stroke-linecap="round"/>`);
      // cheek crease
      if (race === 'orc' || race === 'human') p(`<path d="M${X + s * 20} ${hy + 8} Q${X + s * 26} ${hy + 20} ${X + s * 22} ${hy + 30}" ${th()}/>`);
    }

    // noses and mouths
    if (race === 'orc') {
      p(`<path d="M${X - 4} ${hy - 2} L${X - 6} ${hy + 10} M${X + 4} ${hy - 2} L${X + 6} ${hy + 10}" ${th()}/>`);
      p(`<path d="M${X - 13} ${hy + 14} Q${X - 12} ${hy + 6} ${X - 5} ${hy + 10} Q${X} ${hy + 14} ${X + 5} ${hy + 10} Q${X + 12} ${hy + 6} ${X + 13} ${hy + 14} Q${X} ${hy + 22} ${X - 13} ${hy + 14} Z" fill="${c.shade}" ${st(3)}/>`);
      // tusks, then a flat grumpy mouth
      for (const s of [-1, 1]) {
        p(`<path d="M${X + s * 10} ${hy + 36} L${X + s * 17} ${hy + 14} L${X + s * 24} ${hy + 34} Z" fill="${TUSK}" ${st(3)}/>`);
        p(`<path d="M${X + s * 19} ${hy + 22} L${X + s * 22} ${hy + 33} L${X + s * 17} ${hy + 34} Z" fill="${TUSK_SHADE}"/>`);
      }
      p(`<path d="M${X - 26} ${hy + 33} Q${X} ${hy + 29} ${X + 26} ${hy + 33}" ${th(3.5)}/>`);
      p(`<path d="M${X - 10} ${hy + 43} Q${X} ${hy + 38} ${X + 10} ${hy + 43}" ${th()}/>`);
    } else if (race === 'human') {
      p(`<path d="M${X - 2} ${hy - 2} L${X - 6} ${hy + 14} Q${X} ${hy + 18} ${X + 6} ${hy + 14}" ${th()}/>`);
      p(`<path d="M${X - 12} ${hy + 27} Q${X + 2} ${hy + 25} ${X + 14} ${hy + 24}" ${th(3.2)}/>`);
      p(`<path d="M${X - 6} ${hy + 34} Q${X} ${hy + 32} ${X + 6} ${hy + 34}" ${th(2)}/>`);
    } else if (race === 'elf') {
      p(`<path d="M${X} ${hy} L${X - 4} ${hy + 14} L${X + 3} ${hy + 15}" ${th()}/>`);
      p(`<path d="M${X - 10} ${hy + 25} Q${X + 2} ${hy + 27} ${X + 12} ${hy + 21}" ${th(3)}/>`);
    } else if (race === 'gnoll') {
      p(`<path d="M${X - 10} ${hy + 10} Q${X} ${hy + 6} ${X + 10} ${hy + 10} Q${X + 8} ${hy + 20} ${X} ${hy + 21} Q${X - 8} ${hy + 20} ${X - 10} ${hy + 10} Z" fill="${INK}"/>`);
      p(`<circle cx="${X - 3}" cy="${hy + 11}" r="1.8" fill="#fff" opacity="0.7"/>`);
      // snarl with fangs
      p(`<path d="M${X - 18} ${hy + 28} Q${X} ${hy + 22} ${X + 18} ${hy + 28} Q${X} ${hy + 40} ${X - 18} ${hy + 28} Z" fill="#7a2a2a" ${st(3)}/>`);
      p(`<path d="M${X - 13} ${hy + 27} l3 7 l3 -7 Z M${X + 13} ${hy + 27} l-3 7 l-3 -7 Z M${X - 4} ${hy + 25} l2 4 l2 -4 Z M${X + 4} ${hy + 25} l-2 4 l-2 -4 Z" fill="#fffbe8" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`);
    } else if (race === 'dragonkin') {
      p(`<path d="M${X - 10} ${hy + 14} q3 -3 6 0 M${X + 4} ${hy + 14} q3 -3 6 0" ${th(3)}/>`);
      p(`<path d="M${X - 22} ${hy + 30} L${X + 22} ${hy + 30}" ${th(3.2)}/>`);
      p(`<path d="M${X - 16} ${hy + 30} l3 6 l3 -6 Z M${X + 16} ${hy + 30} l-3 6 l-3 -6 Z M${X - 4} ${hy + 30} l2 4 l2 -4 Z M${X + 4} ${hy + 30} l-2 4 l-2 -4 Z" fill="#fffbe8" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`);
    }

    const label = opts.title ? `<title>${opts.title}</title>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -10 200 262" width="${opts.size || 200}" height="${r((opts.size || 200) * 1.31)}">${label}${out.join('')}</svg>`;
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
