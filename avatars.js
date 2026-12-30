// <avatar-canvas>: the daily kolams and the twelve monthly animals, drawn as SVG in the owl logo's style.
// Attributes:
//   species   kolam | bull | parrot | tiger | deer | elephant | peacock | fish | cobra | tortoise | owl | swan | horse
//   seed      int                         (kolam: the date, so each day always gives the same design)
//   rarity    common | rare | legendary   (kolam: size of the dot grid and number of rings)
//   progress  0..1                        (kolam: freeze the drawing part-way)
//   reveal    a changing value replays the drawing
//   playing   "false" holds an animal still
(() => {
  const T = '#1f5866', L = '#a8b92a', LF = '#c4d05a', M = '#9fd3cc', P = '#eef6f3', A = '#7fc8c0', B = '#2f8a99';
  const cl = x => Math.max(0, Math.min(1, x)), seg = (t, a, d) => cl((t - a) / d);
  const out = x => 1 - (1 - x) ** 3, back = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
  const S = Math.sin, bump = (t, a, d) => t < a || t > a + d ? 0 : S((t - a) / d * Math.PI);
  const p = (d, f, s, w) => `<path d="${d}" fill="${f || 'none'}" stroke="${s || 'none'}" stroke-width="${w || 0}"/>`;
  const c = (x, y, r, f, s, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f || 'none'}" stroke="${s || 'none'}" stroke-width="${w || 0}"/>`;
  const e = (x, y, rx, ry, f, s, w) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f || 'none'}" stroke="${s || 'none'}" stroke-width="${w || 0}"/>`;
  const g = (id, inner) => `<g data-g="${id}">${inner}</g>`;
  const waves = (x, y, n, w, col, sw) => p(`M${x} ${y}` + ` q${w / 2} ${w * .55} ${w} 0`.repeat(n), 0, col, sw);
  const eye = (id, x, y, r) => g(id, c(x, y, r, '#fff', T, r * .26) + c(x, y, r * .6, 0, L, r * .2) + c(x, y, r * .3, T));
  const ground = g('line', p('M96 470 L416 470', 0, T, 12)) +
    g('leafL', p('M96 470 Q100 436 132 430 Q130 464 96 470 Z', LF, L, 5)) + g('leafR', p('M416 470 Q412 436 380 430 Q382 464 416 470 Z', LF, L, 5));

  // ---------- peacock ----------
  const FX = 256, FY = 372;
  const rows = [ // back to front: count, reach, width, petal fill, eye scale
    { n: 13, R: 264, w: 58, f: P, k: .92 }, { n: 12, R: 202, w: 46, f: M, k: .72 }, { n: 10, R: 146, w: 36, f: P, k: .55 }];
  const petal = (R, w) => `M0 0 C${-w * .22} ${-R * .45} ${-w * .62} ${-R * .72} ${-w * .5} ${-R + w * .42} C${-w * .4} ${-R - w * .02} ${w * .4} ${-R - w * .02} ${w * .5} ${-R + w * .42} C${w * .62} ${-R * .72} ${w * .22} ${-R * .45} 0 0 Z`;
  const drop = (y, s) => `M0 ${y + 30 * s} C${-27 * s} ${y + 8 * s} ${-23 * s} ${y - 20 * s} 0 ${y - 20 * s} C${23 * s} ${y - 20 * s} ${27 * s} ${y + 8 * s} 0 ${y + 30 * s} Z`;
  function peacock() {
    let fan = '';
    rows.forEach((r, ri) => {
      // outside feathers first so the centre one sits on top
      const order = [...Array(r.n).keys()].sort((a, b) => Math.abs(b - (r.n - 1) / 2) - Math.abs(a - (r.n - 1) / 2));
      order.forEach(i => {
        const y = -r.R + r.w * .5, k = r.k;
        fan += g(`f${ri}_${i}`, g(`v${ri}_${i}`, p(petal(r.R, r.w), r.f, T, 8 - ri) + p(`M0 -60 L0 ${y + 34 * k}`, 0, L, 5 - ri * .5)) +
          g(`e${ri}_${i}`, p(drop(y, k), LF, T, 5.5 * k + .8) + c(0, y - 1, 12.5 * k, A, T, 4.5 * k) + c(0, y, 5 * k, T)));
      });
    });
    const bodyD = 'M256 196 C226 196 214 222 220 254 C226 290 178 320 178 376 C178 424 212 450 256 450 C300 450 334 424 334 376 C334 320 286 290 292 254 C298 222 286 196 256 196 Z';
    const crest = [-2, -1, 0, 1, 2].map(i => g('c' + i, p(`M256 200 Q${256 + i * 9} 176 ${256 + i * 17} ${154 + i * i * 4}`, 0, T, 5) + c(256 + i * 17, 152 + i * i * 4, 8.5, i % 2 ? LF : A, T, 4.5))).join('');
    return ground + g('legs', p('M236 440 L232 470 M250 442 L250 470 M262 442 L262 470 M276 440 L280 470', 0, T, 7)) + g('fan', fan) +
      g('bird', p(bodyD, B, T, 13) + p('M202 380 C202 344 232 330 240 296 M310 380 C310 344 280 330 272 296', 0, LF, 6) +
        waves(222, 336, 2, 34, P, 7) + waves(210, 366, 3, 30.7, P, 7) + waves(207, 396, 3, 32.7, P, 7) + waves(228, 424, 2, 28, P, 7) +
        g('head', g('halo', c(256, 182, 50, '#fbf9f3', T, 7) + c(256, 182, 41, 0, L, 4)) + crest + e(256, 228, 45, 41, B, T, 11) + eye('blL', 237, 224, 20) + eye('blR', 275, 224, 20) + p('M245 243 Q256 238 267 243 L256 266 Z', LF, T, 5)));
  }
  function peacockT(t, set) {
    const up = back(seg(t, .5, .8)), open = seg(t, 1.4, 1.7);
    set('bird', `translate(0 ${470 * (1 - up)}) translate(256 450) scale(${.88 + .013 * S(t * 2)} ${.88 - .013 * S(t * 2)}) translate(-256 -450)`, up > 0 ? 1 : 0);
    set('legs', '', seg(t, 1, .2));
    const lt = t < 3.6 ? 0 : (t - 3.6) % 6.5, rat = bump(lt, .1, 1.9) * (t >= 3.6 ? 1 : 0); // the train-rattle
    rows.forEach((r, ri) => {
      for (let i = 0; i < r.n; i++) {
        const u = r.n > 1 ? i / (r.n - 1) * 2 - 1 : 0, o = back(cl(open * 1.45 - Math.abs(u) * .3 - ri * .06));
        const a = u * (ri == 2 ? 88 : ri == 1 ? 91 : 95) * o + S(t * 1.5 + u * 2.4 + ri) * 1.1 * o;
        set(`f${ri}_${i}`, `translate(${FX} ${FY}) rotate(${a}) scale(${.55 + .45 * out(cl(open * 1.6))})`, open > .02 ? 1 : 0);
        const sh = rat * S(t * 58 + i * 1.7 + ri) * 1.5;
        set(`v${ri}_${i}`, `rotate(${sh})`); set(`e${ri}_${i}`, `rotate(${sh * .12})`);
      }
    });
    const tilt = 7 * (bump(t % 6.5, 5, 1.2) - bump(t % 13, 9.2, 1.1)) * (t > 3 ? 1 : 0);
    set('head', `rotate(${tilt} 256 262)`);
    [-2, -1, 0, 1, 2].forEach(i => { const k = back(seg(t, 1.1 + Math.abs(i) * .09, .5)); set('c' + i, `translate(256 200) rotate(${S(t * 2.4 + i * .7) * 3 + rat * S(t * 40 + i) * 2}) scale(${Math.max(.001, k)}) translate(-256 -200)`); });
    set('halo', `translate(256 182) scale(${Math.max(.001, back(seg(t, 1.6, .6)))}) translate(-256 -182)`);
    blink(t, set, 224);
  }
  // ---------- elephant ----------
  function elephant() {
    const ear = s => { const m = x => 256 + s * x; return p(`M${m(74)} 178 C${m(120)} 108 ${m(216)} 126 ${m(214)} 220 C${m(212)} 296 ${m(150)} 330 ${m(84)} 288 Z`, M, T, 13) + p(`M${m(98)} 194 C${m(126)} 154 ${m(184)} 164 ${m(183)} 222 C${m(182)} 266 ${m(148)} 290 ${m(104)} 270`, 0, L, 7) + c(m(144), 222, 8, B) + c(m(122), 200, 5, B) + c(m(122), 246, 5, B); };
    return ground + g('beast', p('M150 470 L150 340 C150 270 196 236 256 236 C316 236 362 270 362 340 L362 470 L304 470 L304 430 Q256 408 208 430 L208 470 Z', P, T, 13) +
      p('M166 452 q8 -13 16 0 q8 -13 16 0 M314 452 q8 -13 16 0 q8 -13 16 0', 0, L, 6) + waves(174, 384, 1, 28, L, 7) + waves(310, 384, 1, 28, L, 7) +
      g('head', g('earL', ear(-1)) + g('earR', ear(1)) +
        p('M256 104 C196 104 166 146 166 198 C166 250 198 286 220 296 L292 296 C314 286 346 250 346 198 C346 146 316 104 256 104 Z', P, T, 13) +
        p('M205 128 Q256 196 307 128 Q284 104 256 104 Q228 104 205 128 Z', B, T, 8) + p('M216 134 Q256 182 296 134', 0, LF, 5) + c(256, 178, 9, LF, T, 5) + c(256, 128, 8, P, L, 4) +
        p('M204 270 C190 300 184 318 164 326 C178 338 212 332 224 288 Z M308 270 C322 300 328 318 348 326 C334 338 300 332 288 288 Z', '#fff', T, 8) +
        eye('blL', 208, 214, 22) + eye('blR', 304, 214, 22) + g('trunk', '<path data-trunk fill="' + P + '" stroke="' + T + '" stroke-width="12"/><path data-rings fill="none" stroke="' + L + '" stroke-width="7"/>')));
  }
  function elephantT(t, set, root) {
    const up = back(seg(t, .5, .9));
    set('beast', `translate(0 ${480 * (1 - up)}) translate(256 470) scale(${1 + .008 * S(t * 1.8)} ${1 - .008 * S(t * 1.8)}) translate(-256 -470)`, up > 0 ? 1 : 0);
    const k = back(seg(t, 1.2, .8)), fl = (S(t * 2.1) * 3.5 + S(t * 9) * 5 * bump(t % 6, 3, 1.4));
    set('earL', `translate(182 214) rotate(${fl}) scale(${.25 + .75 * k} 1) translate(-182 -214)`);
    set('earR', `translate(330 214) rotate(${-fl}) scale(${.25 + .75 * k} 1) translate(-330 -214)`);
    set('head', `rotate(${1.8 * S(t * 1.05)} 256 300)`);
    // trunk: a tapering tube along a bending spine
    const lift = bump(t % 6, 3, 2.2) * (t > 2 ? 1 : 0), N = 26, Ls = [], Rs = [], rings = []; let x = 256, y = 232, an = Math.PI / 2;
    for (let i = 0; i <= N; i++) {
      const u = i / N, w = 31 - 15 * u, nx = -S(an), ny = Math.cos(an);
      Ls.push([x + nx * w, y + ny * w]); Rs.push([x - nx * w, y - ny * w]);
      if (i > 6 && i < N && (i - 7) % 4 == 0) rings.push(`M${x + nx * (w - 11)} ${y + ny * (w - 11)} Q${x + Math.cos(an) * 8} ${y + S(an) * 8} ${x - nx * (w - 11)} ${y - ny * (w - 11)}`);
      an += (S(t * 1.6) * .012 - .004 - (.035 + .1 * lift) * u * 1.7 + .012 * (1 - u)); x += Math.cos(an) * 8; y += S(an) * 8;
    }
    const tip = [x + Math.cos(an) * 6, y + S(an) * 6], f = q => q.map(v => v.map(n => n.toFixed(1)).join(' ')).join(' L');
    root.querySelector('[data-trunk]').setAttribute('d', `M${f(Ls)} Q${tip.map(n => n.toFixed(1)).join(' ')} ${f([Rs[N]])} L${f(Rs.reverse())}`);
    root.querySelector('[data-rings]').setAttribute('d', rings.join(' '));
    blink(t, set, 214);
  }
  // ---------- tiger ----------
  function tiger() {
    const ear = s => { const m = x => 256 + s * x; return c(m(76), 116, 34, M, T, 12) + c(m(76), 118, 14, LF, L, 5); };
    const st = s => { const m = x => 256 + s * x; return p(`M${m(108)} 176 Q${m(84)} 178 ${m(74)} 190 M${m(114)} 208 Q${m(96)} 208 ${m(86)} 216 M${m(106)} 242 Q${m(92)} 238 ${m(84)} 242`, 0, T, 10); };
    const side = s => { const m = x => 256 + s * x; return p(`M${m(93)} 334 Q${m(72)} 336 ${m(62)} 348 M${m(104)} 368 Q${m(82)} 368 ${m(70)} 380 M${m(106)} 404 Q${m(88)} 402 ${m(76)} 410`, 0, T, 10); };
    const paw = s => { const x = 256 + s * 34; return p(`M${x - 28} 470 L${x - 26} 400 Q${x} 380 ${x + 26} 400 L${x + 28} 470 Z`, P, T, 11) + p(`M${x - 10} 454 L${x - 10} 468 M${x + 10} 454 L${x + 10} 468`, 0, T, 6) + p(`M${x - 15} 420 q15 12 30 0`, 0, L, 6); };
    return ground + g('tail', '<path data-tail fill="none" stroke="' + T + '" stroke-width="34"/><path data-tail fill="none" stroke="' + LF + '" stroke-width="13"/><path data-tail fill="none" stroke="' + T + '" stroke-width="13" stroke-dasharray="9 22" stroke-linecap="butt"/>') +
      g('beast', p('M256 250 C184 250 140 330 140 398 C140 446 160 470 196 470 L316 470 C352 470 372 446 372 398 C372 330 328 250 256 250 Z', LF, T, 13) + e(256, 344, 44, 58, P, L, 7) + waves(228, 326, 2, 28, L, 6) + waves(228, 348, 2, 28, L, 6) + side(-1) + side(1) + paw(-1) + paw(1) +
        g('head', g('earL', ear(-1)) + g('earR', ear(1)) + p('M256 96 C186 96 142 138 142 198 C142 262 192 296 256 296 C320 296 370 262 370 198 C370 138 320 96 256 96 Z', LF, T, 13) + st(-1) + st(1) +
          p('M256 108 L256 146 M230 112 Q232 132 242 140 M282 112 Q280 132 270 140', 0, T, 10) + e(256, 248, 52, 36, P, L, 6) + eye('blL', 212, 192, 27) + eye('blR', 300, 192, 27) +
          p('M238 224 Q256 216 274 224 L256 244 Z', B, T, 6) + p('M256 244 L256 254 M256 254 q-12 16 -26 4 M256 254 q12 16 26 4', 0, T, 6)));
  }
  function tigerT(t, set, root) {
    const up = back(seg(t, .5, .85));
    set('beast', `translate(0 ${480 * (1 - up)}) translate(256 470) scale(${1 + .01 * S(t * 2)} ${1 - .01 * S(t * 2)}) translate(-256 -470)`, up > 0 ? 1 : 0);
    const k = out(seg(t, 1.3, .8)); let x = 340, y = 446, an = -.05, d = `M${x} ${y}`; const n = 24;
    for (let i = 0; i < n * k; i++) { const u = i / n; an += -.17 * (1 - u) + .23 * u * u + S(t * 2 - u * 3) * .035; x += Math.cos(an) * 9.5; y += S(an) * 9.5; d += ` L${x.toFixed(1)} ${y.toFixed(1)}`; }
    root.querySelectorAll('[data-tail]').forEach(q => q.setAttribute('d', d)); set('tail', '', k > 0 ? 1 : 0);
    const tilt = 6 * (bump(t % 7, 3, 1.3) - bump(t % 7, 5.2, 1.2)); set('head', `rotate(${tilt} 256 280)`);
    const tw = S(t * 26) * 9 * bump(t % 5, 2.4, .5); set('earL', `rotate(${tw} 190 140)`); set('earR', `rotate(${-S(t * 26) * 9 * bump(t % 5, 4, .5)} 322 140)`);
    blink(t, set, 192);
  }
  function blink(t, set, y) { const b = t % 3.7, s = b > 3.45 ? Math.max(.08, Math.abs(1 - (b - 3.45) / .1)) : 1, k = Math.min(1, s); ['blL', 'blR'].forEach(i => set(i, `translate(0 ${y * (1 - k)}) scale(1 ${k})`)); }

  // ---------- shared pieces ----------
  const X = s => x => 256 + s * x;
  const rise = (t, set, a = .5) => { const up = back(seg(t, a, .85)); set('beast', `translate(0 ${480 * (1 - up)}) translate(256 470) scale(${1 + .009 * S(t * 2)} ${1 - .009 * S(t * 2)}) translate(-256 -470)`, up > 0 ? 1 : 0); };
  const nod = (t, set, y, a = 5) => set('head', `rotate(${a * (bump(t % 7, 3, 1.3) - bump(t % 7, 5.2, 1.2))} 256 ${y})`);
  const twitch = (t, set, ex, ey, a = 9) => { set('earL', `rotate(${S(t * 24) * a * bump(t % 5, 2.4, .5)} ${256 - ex} ${ey})`); set('earR', `rotate(${-S(t * 24) * a * bump(t % 5, 4, .5)} ${256 + ex} ${ey})`); };

  // ---------- bull ----------
  function bull() {
    const horn = s => { const m = X(s); return p(`M${m(50)} 150 C${m(110)} 152 ${m(142)} 112 ${m(120)} 52 C${m(170)} 100 ${m(166)} 186 ${m(66)} 190 Z`, LF, T, 12) + p(`M${m(118)} 128 L${m(142)} 144 M${m(94)} 146 L${m(108)} 170`, 0, L, 6); };
    const ear = s => { const m = X(s); return p(`M${m(70)} 206 C${m(104)} 178 ${m(150)} 190 ${m(160)} 214 C${m(136)} 240 ${m(98)} 240 ${m(74)} 226 Z`, M, T, 11) + p(`M${m(92)} 212 Q${m(116)} 206 ${m(134)} 214`, 0, L, 6); };
    return ground + g('beast', p('M142 470 L142 346 C142 276 190 244 256 244 C322 244 370 276 370 346 L370 470 L310 470 L310 432 Q256 410 202 432 L202 470 Z', P, T, 13) +
      p('M148 452 L196 452 M316 452 L364 452', 0, B, 12) + waves(160, 380, 1, 26, L, 7) + waves(326, 380, 1, 26, L, 7) +
      p('M176 318 Q256 418 336 318', 0, B, 13) + [[186, 334], [212, 358], [300, 358], [326, 334]].map(q => c(q[0], q[1], 8, LF, T, 4.5)).join('') +
      g('bell', p('M238 372 Q256 356 274 372 L282 404 L230 404 Z', LF, T, 7) + c(256, 410, 7, B, T, 4)) +
      g('head', horn(-1) + horn(1) + g('earL', ear(-1)) + g('earR', ear(1)) +
        p('M256 136 C204 136 180 166 184 212 C188 254 204 276 206 306 C208 344 230 356 256 356 C282 356 304 344 306 306 C308 276 324 254 328 212 C332 166 308 136 256 136 Z', P, T, 13) +
        p('M208 154 Q256 206 304 154 Q286 136 256 136 Q226 136 208 154 Z', B, T, 8) + c(256, 192, 9, LF, T, 5) +
        p('M208 300 C214 282 236 276 256 276 C276 276 298 282 304 300 C306 340 284 350 256 350 C228 350 206 340 208 300 Z', M, L, 6) + e(238, 306, 7, 9, T) + e(274, 306, 7, 9, T) + p('M238 332 Q256 342 274 332', 0, T, 6) +
        eye('blL', 218, 228, 21) + eye('blR', 294, 228, 21)));
  }
  const bullT = (t, set) => { rise(t, set); nod(t, set, 320, 4); twitch(t, set, 72, 214); set('bell', `rotate(${S(t * 3.4) * 7} 256 352)`); blink(t, set, 228); };

  // ---------- parrot ----------
  function parrot() {
    const wing = s => { const m = X(s); return p(`M${m(84)} 236 C${m(136)} 262 ${m(142)} 350 ${m(88)} 408 C${m(64)} 372 ${m(60)} 290 ${m(84)} 236 Z`, B, T, 12) + p(`M${m(90)} 290 Q${m(104)} 300 ${m(114)} 294 M${m(86)} 322 Q${m(102)} 334 ${m(114)} 326 M${m(86)} 354 Q${m(98)} 364 ${m(106)} 358`, 0, LF, 7); };
    return ground + g('beast', g('tail', p('M226 396 L212 456 Q222 470 234 458 L256 400 L278 458 Q290 470 300 456 L286 396 Z', B, T, 11) + p('M256 400 L248 462 Q256 472 264 462 Z', LF, T, 8)) +
      p('M256 96 C196 96 164 138 164 196 C164 226 158 256 158 304 C158 380 200 430 256 430 C312 430 354 380 354 304 C354 256 348 226 348 196 C348 138 316 96 256 96 Z', LF, T, 13) +
      p('M170 238 Q256 292 342 238', 0, T, 17) + p('M178 240 Q256 288 334 240', 0, A, 7) + waves(202, 314, 3, 36, L, 8) + waves(208, 346, 3, 32, L, 8) + waves(222, 378, 2, 34, L, 8) +
      g('wL', wing(-1)) + g('wR', wing(1)) + p('M234 428 L230 468 M250 430 L250 468 M262 430 L262 468 M278 428 L282 468', 0, T, 7) +
      g('head', p('M242 100 Q230 66 248 46 Q262 70 260 98 M262 98 Q270 70 290 64 Q290 88 274 102', M, T, 8) + eye('blL', 212, 172, 27) + eye('blR', 300, 172, 27) +
        p('M228 190 Q256 164 284 190 C290 224 272 236 256 254 C240 236 222 224 228 190 Z', A, T, 9) + p('M242 192 Q256 182 270 192', 0, P, 5)));
  }
  const parrotT = (t, set) => { rise(t, set); set('head', `rotate(${7 * (bump(t % 7, 3, 1.3) - bump(t % 7, 5.2, 1.2))} 256 230)`); const f = bump(t % 6, 2.6, 1.2) * (12 + 14 * Math.abs(S(t * 13))); set('wL', `rotate(${f} 176 246)`); set('wR', `rotate(${-f} 336 246)`); set('tail', `rotate(${S(t * 1.8) * 2.5} 256 400)`); blink(t, set, 172); };

  // ---------- deer ----------
  function deer() {
    const ant = s => { const m = X(s); return p(`M${m(30)} 150 C${m(40)} 110 ${m(92)} 108 ${m(96)} 42 M${m(68)} 104 C${m(58)} 84 ${m(54)} 70 ${m(56)} 52 M${m(86)} 84 C${m(112)} 82 ${m(126)} 70 ${m(130)} 52`, 0, T, 20) + p(`M${m(30)} 150 C${m(40)} 110 ${m(92)} 108 ${m(96)} 42 M${m(68)} 104 C${m(58)} 84 ${m(54)} 70 ${m(56)} 52 M${m(86)} 84 C${m(112)} 82 ${m(126)} 70 ${m(130)} 52`, 0, LF, 7); };
    const ear = s => { const m = X(s); return p(`M${m(62)} 188 C${m(84)} 148 ${m(140)} 140 ${m(162)} 152 C${m(154)} 194 ${m(110)} 216 ${m(70)} 214 Z`, M, T, 11) + p(`M${m(86)} 192 Q${m(110)} 170 ${m(138)} 166`, 0, L, 6); };
    const spots = s => { const m = X(s); return [[88, 344, 8], [104, 376, 9], [78, 384, 7], [106, 414, 8], [84, 424, 7], [70, 356, 6]].map(q => c(m(q[0]), q[1], q[2], P, L, 4)).join(''); };
    const leg = s => { const x = 256 + s * 32; return p(`M${x - 24} 470 L${x - 20} 376 Q${x} 358 ${x + 20} 376 L${x + 24} 470 Z`, P, T, 11) + p(`M${x - 21} 446 L${x + 21} 446 L${x + 23} 468 L${x - 23} 468 Z`, B, T, 6); };
    return ground + g('beast', p('M256 262 C190 262 142 330 142 402 C142 446 162 470 196 470 L316 470 C350 470 370 446 370 402 C370 330 322 262 256 262 Z', M, T, 13) + spots(-1) + spots(1) +
      e(256, 340, 38, 46, P, L, 7) + waves(231, 326, 2, 25, L, 6) + waves(231, 346, 2, 25, L, 6) + leg(-1) + leg(1) +
      g('head', ant(-1) + ant(1) + g('earL', ear(-1)) + g('earR', ear(1)) +
        p('M256 136 C202 136 176 172 184 214 C190 246 212 262 222 288 C230 308 242 314 256 314 C270 314 282 308 290 288 C300 262 322 246 328 214 C336 172 310 136 256 136 Z', M, T, 13) +
        p('M256 148 C240 170 240 204 256 226 C272 204 272 170 256 148 Z', P, L, 6) + c(256, 176, 5, B) + c(256, 194, 4, B) + e(256, 286, 25, 20, P, L, 5) + p('M240 270 Q256 262 272 270 L256 288 Z', B, T, 6) + p('M246 298 Q256 304 266 298', 0, T, 5) +
        eye('blL', 214, 214, 23) + eye('blR', 298, 214, 23)));
  }
  const deerT = (t, set) => { rise(t, set); nod(t, set, 300, 5); twitch(t, set, 66, 200, 12); blink(t, set, 214); };

  // ---------- fish ----------
  const water = g('w1', p('M56 448 q25 -24 50 0 q25 24 50 0 q25 -24 50 0 q25 24 50 0 q25 -24 50 0 q25 24 50 0 q25 -24 50 0 q25 24 50 0', 0, T, 12)) + g('w2', p('M106 480 q25 -20 50 0 q25 20 50 0 q25 -20 50 0 q25 20 50 0 q25 -20 50 0 q25 20 50 0', 0, A, 9));
  const waterT = (t, set) => { const l = out(seg(t, 0, .7)); set('w1', `translate(${256 + S(t * 1.6) * 10} 0) scale(${Math.max(.001, l)} 1) translate(-256 0)`); set('w2', `translate(${256 - S(t * 1.6 + .8) * 12} 0) scale(${Math.max(.001, l)} 1) translate(-256 0)`); };
  function fish() {
    let sc = ''; for (let r = 0; r < 4; r++) for (let k = 0; k < 5 - (r % 2); k++) if (k * 34 + (r % 2) * 17 < 130 - (r === 0 || r === 3 ? 24 : 0)) sc += p(`M${230 + k * 34 + (r % 2) * 17} ${196 + r * 32} q20 16 0 32`, 0, k + r & 1 ? L : B, 7);
    return water + g('rain', [[96, 60], [168, 40], [250, 56], [336, 38], [416, 64]].map((q, i) => g('r' + i, p(`M${q[0]} ${q[1]} C${q[0] - 13} ${q[1] + 18} ${q[0] - 10} ${q[1] + 32} ${q[0]} ${q[1] + 32} C${q[0] + 10} ${q[1] + 32} ${q[0] + 13} ${q[1] + 18} ${q[0]} ${q[1]} Z`, A, T, 6))).join('')) +
      g('beast', g('tail', p('M386 252 C424 214 452 176 486 172 C474 214 470 240 474 254 C470 272 476 304 488 338 C452 332 424 296 386 260 Z', LF, T, 12) + p('M414 250 L458 206 M416 256 L462 256 M414 262 L460 306', 0, L, 6)) +
        g('fin', p('M190 160 C212 100 282 88 330 118 C318 134 316 150 326 172 Z', LF, T, 12) + p('M226 146 L246 116 M258 142 L278 112 M290 144 L304 120', 0, L, 6)) +
        p('M56 256 C86 176 172 142 250 150 C322 156 370 206 398 256 C370 306 322 356 250 362 C172 370 86 336 56 256 Z', M, T, 13) + sc +
        p('M184 160 C214 210 214 302 184 352 C120 344 80 306 60 256 C80 206 120 168 184 160 Z', P, T, 10) + p('M176 178 C198 220 198 292 176 334', 0, L, 6) +
        g('pec', p('M214 292 C250 288 276 304 284 336 C252 344 222 330 208 306 Z', LF, T, 9) + p('M230 304 Q250 308 264 322', 0, L, 5)) + eye('blL', 134, 232, 29) + p('M70 276 Q92 296 112 286', 0, T, 7));
  }
  const fishT = (t, set) => {
    waterT(t, set); const up = back(seg(t, .5, 1)), y = 300 * (1 - up) + S(t * 1.7) * 9;
    set('beast', `translate(0 ${y}) rotate(${(1 - up) * -35 + S(t * 1.7 + .9) * 3} 256 256)`, up > 0 ? 1 : 0);
    set('tail', `translate(390 256) skewY(${S(t * 5) * 9}) scale(${.88 + .12 * S(t * 5 + 1)} 1) translate(-390 -256)`); set('fin', `rotate(${S(t * 2.5) * 3} 260 160)`); set('pec', `rotate(${S(t * 4) * 13} 212 298)`);
    [0, 1, 2, 3, 4].forEach(i => { const u = (t * .55 + i * .37) % 1, on = seg(t, 2.2, .5); set('r' + i, `translate(0 ${u * 74 - 46})`, on * S(u * Math.PI)); });
    blink(t, set, 232);
  };

  // ---------- cobra ----------
  function cobra() {
    const coil = (y, rx) => p(`M${256 - rx} ${y} C${256 - rx} ${y - 34} ${256 + rx} ${y - 34} ${256 + rx} ${y} C${256 + rx} ${y + 34} ${256 - rx} ${y + 34} ${256 - rx} ${y} Z`, M, T, 13) + [...Array(Math.floor(rx / 24))].map((_, i, a) => { const x = 256 + (i - (a.length - 1) / 2) * 40; return p(`M${x - 11} ${y + 4} L${x} ${y - 7} L${x + 11} ${y + 4} L${x} ${y + 15} Z`, LF, L, 5); }).join('');
    return ground + g('beast', p('M372 446 C420 446 444 430 440 398 C438 382 426 380 424 392', 0, T, 32) + p('M372 446 C420 446 444 430 440 398 C438 382 426 380 424 392', 0, M, 10) + coil(442, 138) + coil(404, 108) +
      g('head', g('hood', p('M256 78 C186 78 132 128 136 194 C140 256 206 284 216 344 L216 392 Q256 410 296 392 L296 344 C306 284 372 256 376 194 C380 128 326 78 256 78 Z', M, T, 13) +
        p('M188 238 C210 266 230 296 234 340 M324 238 C302 266 282 296 278 340', 0, L, 7) + c(170, 206, 14, LF, T, 6) + c(342, 206, 14, LF, T, 6) + c(170, 206, 4.5, T) + c(342, 206, 4.5, T)) + waves(234, 304, 2, 22, B, 7) + waves(236, 328, 2, 20, B, 7) + waves(236, 352, 2, 20, B, 7) +
        g('tongue', p('M256 246 L256 272 M256 272 L246 286 M256 272 L266 286', 0, B, 6)) + p('M256 104 C216 104 192 128 192 160 C192 196 218 214 226 230 C234 246 244 250 256 250 C268 250 278 246 286 230 C294 214 320 196 320 160 C320 128 296 104 256 104 Z', LF, T, 11) +
        p('M256 114 L267 129 L256 144 L245 129 Z', P, L, 5) + eye('blL', 225, 164, 22) + eye('blR', 287, 164, 22) + c(248, 206, 3.5, T) + c(264, 206, 3.5, T) + p('M236 226 Q256 238 276 226', 0, T, 6)));
  }
  const cobraT = (t, set) => { rise(t, set); const h = back(seg(t, 1.3, .8)); set('hood', `translate(256 0) scale(${.45 + .55 * h + .02 * S(t * 2)} 1) translate(-256 0)`); set('head', `rotate(${S(t * 1.3) * 3.5} 256 396)`); const f = bump(t % 2.6, 1.4, .7); set('tongue', `translate(${S(t * 38) * 2 * f} ${-26 * (1 - f)})`, f > .02 ? 1 : 0); blink(t, set, 164); };

  // ---------- tortoise ----------
  function tortoise() {
    const hex = (x, y, r, f) => p('M' + [0, 1, 2, 3, 4, 5].map(k => `${(x + r * Math.cos(k * Math.PI / 3)).toFixed(1)} ${(y + r * .9 * S(k * Math.PI / 3)).toFixed(1)}`).join(' L') + ' Z', f, L, 6) + c(x, y, r * .26, B);
    const foot = (id, x) => g(id, p(`M${x - 30} 408 L${x - 32} 458 Q${x - 32} 470 ${x - 20} 470 L${x + 20} 470 Q${x + 32} 470 ${x + 32} 458 L${x + 30} 408 Z`, M, T, 12) + p(`M${x - 12} 456 L${x - 12} 468 M${x + 8} 456 L${x + 8} 468`, 0, T, 6));
    return ground + g('beast', p('M404 412 Q444 418 456 440 Q428 446 398 434 Z', M, T, 10) + foot('f1', 206) + foot('f2', 352) +
      g('head', p('M172 414 C150 416 140 400 142 370 C108 372 66 350 66 300 C66 256 98 230 136 232 C178 234 200 262 198 306 C198 340 206 360 214 376 Z', M, T, 13) + eye('blL', 126, 288, 25) + p('M80 324 Q100 340 122 332', 0, T, 7) + waves(160, 344, 1, 24, L, 6) + waves(164, 368, 1, 24, L, 6)) +
      g('shell', p('M158 414 C152 278 214 192 290 192 C372 192 430 286 422 414 Z', LF, T, 14) + hex(290, 270, 40, P) + hex(222, 332, 31, M) + hex(358, 332, 31, M) + hex(290, 356, 35, P) +
        p('M146 414 Q142 390 166 390 L414 390 Q438 390 434 414 Q432 432 414 432 L166 432 Q148 432 146 414 Z', B, T, 11) + waves(174, 408, 6, 38, P, 6)));
  }
  const tortoiseT = (t, set) => { rise(t, set); const o = back(seg(t, 1.5, .9)), hide = bump(t % 8, 5, 1.6) * (t > 4 ? 1 : 0); set('head', `translate(${74 * (1 - o) + 40 * hide} ${26 * (1 - o) + 12 * hide}) rotate(${S(t * 1.4) * 3} 180 390)`); set('f1', `rotate(${S(t * 2.2) * 2.5} 206 410)`); set('f2', `rotate(${-S(t * 2.2) * 2.5} 352 410)`); set('shell', `translate(0 ${S(t * 2.2) * 1.5})`); blink(t, set, 288); };

  // ---------- owl (the logo, moving) ----------
  function owl() {
    const wing = s => { const m = X(s); return p(`M${m(108)} 250 Q${m(166)} 340 ${m(98)} 430 Q${m(76)} 340 ${m(108)} 250 Z`, M, T, 13); };
    return ground + g('beast', p('M234 448 L230 470 M246 450 L246 470 M266 450 L266 470 M278 448 L282 470', 0, T, 7) + g('wL', wing(-1)) + g('wR', wing(1)) + g('earL', p('M207 186 Q166 150 184 106 Q226 134 228 178 Z', M, T, 10)) + g('earR', p('M305 186 Q346 150 328 106 Q286 134 284 178 Z', M, T, 10)) +
      e(256, 306, 118, 150, P, T, 14) + e(256, 310, 98, 128, 0, L, 7) + waves(180, 340, 4, 38, L, 9) + waves(190, 376, 4, 33, L, 9) + waves(204, 412, 3, 34, L, 9) +
      g('head', eye('blL', 214, 244, 38) + eye('blR', 298, 244, 38) + p('M243 280 Q256 274 269 280 L256 308 Z', LF, T, 6)));
  }
  const owlT = (t, set) => { rise(t, set); twitch(t, set, 45, 180, 10); const f = bump(t % 6, 2.8, 1.1) * (10 + 12 * Math.abs(S(t * 12))); set('wL', `rotate(${f} 150 256)`); set('wR', `rotate(${-f} 362 256)`); set('head', `translate(${9 * (bump(t % 7, 1.6, 1) - bump(t % 7, 4.6, 1))} 0) rotate(${8 * bump(t % 9, 6.6, 1.2)} 256 250)`); blink(t, set, 244); };

  // ---------- swan: the golden goose ----------
  function swan() {
    return g('beast', p('M392 330 C424 312 452 280 462 262 C472 306 462 352 430 384 Z', P, T, 12) +
      p('M126 356 C140 316 190 300 250 304 C330 308 392 318 440 330 C432 402 366 440 276 440 C186 440 118 412 126 356 Z', P, T, 13) +
      g('head', p('M168 376 C126 330 208 282 208 214 C208 170 186 152 160 152', 0, T, 74) + p('M250 384 C222 398 192 396 172 376 C132 330 208 282 208 214 C208 170 186 152 160 152', 0, P, 48) + p('M178 350 C172 320 220 282 220 214', 0, L, 6) +
        c(158, 154, 45, P, T, 13) + p('M181 151 a24 24 0 0 0 -3 -12', 0, P, 20) + p('M124 142 C96 146 72 160 54 178 C78 190 112 188 130 176 Z', LF, T, 9) + p('M66 177 L112 168', 0, T, 5) + eye('blL', 160, 146, 19) + p('M186 116 Q206 92 226 96 M192 126 Q216 112 234 120', 0, T, 8)) +
      g('wing', p('M206 356 C226 296 316 270 420 236 C424 262 414 284 400 296 C420 300 412 324 392 334 C404 344 388 366 364 370 C310 404 226 408 206 356 Z', LF, T, 12) + p('M244 352 C286 322 338 306 386 290 M262 376 C304 358 342 344 378 330', 0, L, 7) + waves(236, 340, 2, 22, L, 6))) + water;
  }
  const swanT = (t, set) => { waterT(t, set); const k = out(seg(t, .5, 1.3)); set('beast', `translate(${360 * (1 - k)} ${S(t * 1.6) * 6}) rotate(${S(t * 1.6 + 1) * 1.6} 270 430)`, k > 0 ? 1 : 0); set('wing', `rotate(${-(bump(t % 6, 2.6, 1.6) * (9 + 7 * S(t * 9)))} 220 366)`); set('head', `rotate(${S(t * 1.2) * 2.4 - 6 * bump(t % 7, 4.6, 1.5)} 180 372)`); blink(t, set, 146); };

  // ---------- horse ----------
  function horse() {
    const ear = s => { const m = X(s); return p(`M${m(26)} 122 C${m(26)} 84 ${m(46)} 54 ${m(62)} 44 C${m(80)} 74 ${m(80)} 108 ${m(66)} 138 Z`, M, T, 11) + p(`M${m(48)} 116 Q${m(48)} 92 ${m(58)} 76`, 0, L, 6); };
    return ground + g('beast', g('tail', p('M352 330 C420 326 442 380 418 452 C396 436 384 414 380 388 C372 404 364 400 350 388 Z', B, T, 11) + p('M378 352 Q408 372 408 420', 0, LF, 6)) +
      p('M150 470 L150 360 C150 296 190 262 256 262 C322 262 362 296 362 360 L362 470 L304 470 L304 432 Q256 412 208 432 L208 470 Z', P, T, 13) + p('M156 450 L202 450 M310 450 L356 450', 0, B, 16) +
      g('mane', p('M200 124 C160 160 152 220 168 262 C150 268 158 300 178 306 C180 326 204 336 220 322 L230 150 Z M312 124 C352 160 360 220 344 262 C362 268 354 300 334 306 C332 326 308 336 292 322 L282 150 Z', B, T, 12) + p('M184 180 Q176 220 188 256 M328 180 Q336 220 324 256 M190 280 Q194 298 204 304 M322 280 Q318 298 308 304', 0, LF, 6)) +
      p('M184 366 Q256 418 328 366', 0, B, 11) + [[200, 378], [228, 391], [284, 391], [312, 378]].map(q => c(q[0], q[1], 7.5, LF, T, 4.5)).join('') + c(256, 398, 12, LF, T, 6) + c(256, 398, 4, T) +
      g('head', g('earL', ear(-1)) + g('earR', ear(1)) + p('M256 106 C206 106 186 142 190 186 C194 230 214 256 216 298 C218 342 232 358 256 358 C280 358 294 342 296 298 C298 256 318 230 322 186 C326 142 306 106 256 106 Z', P, T, 13) +
        p('M256 200 C244 222 244 252 256 276 C268 252 268 222 256 200 Z', M, L, 6) + p('M213 276 Q256 296 299 276', 0, T, 15) + p('M215 277 Q256 296 297 277', 0, LF, 6) + p('M220 306 C224 296 288 296 292 306 C292 342 278 350 256 350 C234 350 220 342 220 306 Z', M) + e(240, 318, 6, 9, T) + e(272, 318, 6, 9, T) + p('M242 338 Q256 345 270 338', 0, T, 6) +
        eye('blL', 218, 192, 22) + eye('blR', 294, 192, 22) + g('lock', p('M218 104 C230 84 282 84 294 104 C288 138 272 160 258 178 C258 160 252 150 246 142 C240 152 236 156 230 160 C232 142 222 126 218 104 Z', B, T, 10) + p('M246 106 Q254 124 256 142 M270 106 Q270 122 266 136', 0, LF, 5))));
  }
  const horseT = (t, set) => { rise(t, set); nod(t, set, 330, 5); twitch(t, set, 50, 128, 11); set('mane', `rotate(${S(t * 2) * 1.4} 256 130)`); set('lock', `rotate(${S(t * 2.3) * 3.5} 256 100)`); set('tail', `rotate(${S(t * 2.6) * 5 - 5} 356 340)`); blink(t, set, 192); };

  const DEF = { peacock: [peacock, peacockT], elephant: [elephant, elephantT], tiger: [tiger, tigerT], bull: [bull, bullT], parrot: [parrot, parrotT], deer: [deer, deerT], fish: [fish, fishT], cobra: [cobra, cobraT], tortoise: [tortoise, tortoiseT], owl: [owl, owlT], swan: [swan, swanT], horse: [horse, horseT] };
  const D0 = [[72, 96], [440, 96], [40, 160], [472, 160]];
  const DOTS = { peacock: [[24, 130], [488, 130], [58, 70], [454, 70]], elephant: [[60, 90], [452, 90], [104, 50], [408, 50]], tiger: [[104, 90], [408, 90], [66, 150], [446, 150]], owl: [[120, 130], [392, 130], [76, 200], [436, 200]], tortoise: [[150, 120], [410, 120], [104, 170], [462, 190]], swan: [[300, 110], [440, 130], [370, 70], [480, 190]], fish: [] };

  // ---------- kolam ----------
  // A sikku kolam: a line that loops around a diamond or square of dots (pulli). At the midpoint between two
  // neighbouring dots the line either crosses over or turns back; the seed decides which, and each
  // choice is repeated by quarter or half turns so the whole figure has rotational symmetry.
  const Y = '#e0b23a';
  function rng(seed) { let a = (seed | 0) ^ 0x9e3779b9; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // N E S W; quarter q of a cell joins side q to side q+1
  function weave(cells, turns, rnd, chance) {
    const has = new Set(cells.map(String)), inside = (x, y) => has.has(x + ',' + y), open = {}, ek = (x, y, d) => (2 * x + DIR[d][0]) + ',' + (2 * y + DIR[d][1]);
    for (const [x, y] of cells) for (let d = 1; d < 3; d++) {
      if (!inside(x + DIR[d][0], y + DIR[d][1]) || open[ek(x, y, d)] !== undefined) continue;
      const v = rnd() < chance; let a = 2 * x + DIR[d][0], b = 2 * y + DIR[d][1];
      for (let r = 0; r < turns; r++) { open[a + ',' + b] = v; [a, b] = turns === 4 ? [-b, a] : [-a, -b]; }
    }
    // follow the line from quarter to quarter until every loop closes
    const seen = {}, loops = [], C = .36, H = .2;
    for (const [x, y] of cells) for (let q = 0; q < 4; q++) {
      if (seen[[x, y, q]]) continue;
      let cx = x, cy = y, cq = q, cw = true, d = ''; const start = [x, y, q].join();
      do {
        seen[[cx, cy, cq]] = 1;
        const from = cw ? cq : (cq + 1) % 4, to = cw ? (cq + 1) % 4 : cq, sg = cw ? 1 : -1;
        const pt = s => { const o = open[ek(cx, cy, s)], r = o ? .5 : C; return [cx + DIR[s][0] * r, cy + DIR[s][1] * r, o]; };
        const a = pt(from), b = pt(to), F = DIR[from], G = DIR[to], h = .7071 * H * 1.1;
        // leave a crossing at 45 degrees; leave a turn running parallel to the side
        const c1 = a[2] ? [a[0] + (G[0] - F[0]) * h, a[1] + (G[1] - F[1]) * h] : [a[0] + G[0] * H, a[1] + G[1] * H];
        const c2 = b[2] ? [b[0] + (F[0] - G[0]) * h, b[1] + (F[1] - G[1]) * h] : [b[0] + F[0] * H, b[1] + F[1] * H];
        const n = v => (v * 100).toFixed(1);
        if (!d) d = `M${n(a[0])} ${n(a[1])}`;
        d += ` C${n(c1[0])} ${n(c1[1])} ${n(c2[0])} ${n(c2[1])} ${n(b[0])} ${n(b[1])}`;
        if (b[2]) { // cross into the neighbour, carrying on in the same direction and swapping handedness
          cx += G[0]; cy += G[1]; const back = (to + 2) % 4, ahead = (from + 2) % 4;
          cq = ahead === (back + 1) % 4 ? back : ahead; cw = cq === back;
        } else cq = cw ? (cq + 1) % 4 : (cq + 3) % 4;
      } while ([cx, cy, cq].join() !== start && !seen[[cx, cy, cq]]);
      loops.push(d + ' Z');
    }
    return loops;
  }
  // The border of 24 beads is what makes every date's kolam its own. Twelve beads, repeated by a half turn,
  // each come in three kinds, giving 3^12 = 531,441 borders. Multiplying the day number by a number that
  // shares no factor with 3 shuffles the order without ever giving two days the same border.
  function dayBeads(seed) {
    const day = Math.round(Date.UTC(Math.floor(seed / 10000), Math.floor(seed / 100) % 100 - 1, seed % 100) / 864e5), N = 531441;
    let n = ((day % N + N) % N) * 196613 % N; const out = [];
    for (let i = 0; i < 12; i++) { out.push(n % 3); n = Math.floor(n / 3); }
    return out;
  }
  // Every part carries the slice [a, b] of the drawing time in which it appears.
  function kolamSVG(seed, rarity) {
    const rnd = rng(seed * 7 + 3), pick = a => a[Math.floor(rnd() * a.length)], leg = rarity === 'legendary', rare = rarity !== 'common';
    // dot grids: [shape, size]; -0 is normalised so that cell keys match
    const [shape, size] = pick(leg ? [['diamond', 3], ['square', 5], ['square', 5]] : rare ? [['diamond', 3], ['square', 4], ['square', 4], ['square', 5]] : [['diamond', 2], ['square', 3], ['square', 4], ['square', 4]]);
    const cells = [], h0 = shape === 'square' ? (size - 1) / 2 : size;
    for (let y = -h0; y <= h0; y++) for (let x = -h0; x <= h0; x++) if (shape === 'square' || Math.abs(x) + Math.abs(y) <= size) cells.push([x + 0, y + 0]);
    const turns = pick(rare ? [4, 4, 2] : [4, 2, 2]), reach = (shape === 'square' ? h0 * 1.4142 : size) + .62, most = 1 + Math.floor(rnd() * 4);
    let loops, best = 1e9; // a few continuous loops, as few as this design asks for
    for (let i = 0; i < 30; i++) { const w = weave(cells, turns, rnd, .5 + rnd() * .35); if (w.length < best) { best = w.length; loops = w; } if (best <= most) break; }
    const scheme = pick([[M, LF], [LF, A], [A, LF], [M, A], [LF, M]]), [f1, f2] = scheme, accent = leg ? Y : LF;
    const parts = [], line = (d, s, w, a, b, tr) => parts.push(`<path data-l="${a},${b}" d="${d}" fill="none" stroke="${s}" stroke-width="${w}" pathLength="1"${tr ? ` transform="${tr}"` : ''}/>`);
    const pop = (inner, a, b, x, y, r = 0) => parts.push(`<g data-p="${a},${b},${x.toFixed(1)},${y.toFixed(1)},${r.toFixed(2)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(2)})">${inner}</g>`);
    const R = rare ? leg ? 146 : 168 : 212, sc = R / reach, turn = rnd() < .5 ? 45 : 0, gap = turn + (shape === 'square' ? 0 : 45), tr = `rotate(${turn}) scale(${(sc / 100).toFixed(4)})`, end = rare ? leg ? .55 : .66 : .8;
    const sw = Math.max(leg ? 7 : 8, Math.min(12, sc * .15)) * 100 / sc;
    // rings first, so the woven centre sits on top
    const ring = (n, r, f, off) => { for (let i = 0; i < n; i++) { const an = (i + (off || 0)) / n * 360; f(i, r * S(an * Math.PI / 180), -r * Math.cos(an * Math.PI / 180), an, i / n); } };
    if (rare) {
      const n = pick(leg ? [20, 24] : [16, 20, 24]), r0 = R + 8, h = leg ? 42 : 58, wd = 2 * Math.PI * r0 / n * 1.12, kind = pick(['petal', 'leafy', 'eye']);
      const pet = `M0 0 C${-wd * .5} ${-h * .12} ${-wd * .74} ${-h * .55} 0 ${-h} C${wd * .74} ${-h * .55} ${wd * .5} ${-h * .12} 0 0 Z`, round = `M${-wd * .34} 0 C${-wd * .62} ${-h * .7} ${-wd * .36} ${-h} 0 ${-h} C${wd * .36} ${-h} ${wd * .62} ${-h * .7} ${wd * .34} 0 Z`;
      if (leg) { // peacock-feather border
        const N = pick([16, 18, 20]), r1 = r0 + h - 8, H1 = 60, W = 2 * Math.PI * r1 / N * 1.12;
        const fe = p(`M${-W * .36} 0 C${-W * .6} ${-H1 * .7} ${-W * .4} ${-H1} 0 ${-H1} C${W * .4} ${-H1} ${W * .6} ${-H1 * .7} ${W * .36} 0 Z`, P, T, 6.5) + c(0, -H1 * .58, W * .27, LF, T, 4.5) + c(0, -H1 * .6, W * .12, Y, T, 3.5);
        ring(N, r1, (i, x, y, an, u) => pop(fe, .72 + u * .2, .8 + u * .2, x, y, an), .5);
      }
      ring(n, r0, (i, x, y, an, u) => pop(p(kind === 'eye' ? round : pet, i % 2 ? f2 : f1, T, 6.5) + (kind === 'eye' ? c(0, -h * .55, wd * .2, P, T, 4) : p(`M0 ${-h * .2} L0 ${-h * .6}`, 0, i % 2 ? P : T, 4.5)), end + u * .16, end + .08 + u * .16, x, y, an));
      parts.push(`<circle data-f="${end - .06},${end}" r="${r0 + 4}" fill="#fbf9f3"/>`);
      line(`M0 ${-r0 - 4} A${r0 + 4} ${r0 + 4} 0 1 1 -.1 ${-r0 - 4}`, T, 7.5, end - .08, end);
    }
    // four corner motifs fill the gaps between the diamond and the circle
    const cr = R * .84, ck = R / 212, corner = pick(['sprig', 'lotus', 'bud', 'pair', 'bead']);
    const lf = (a, q, f) => `<g transform="rotate(${a}) scale(${q})">${p('M0 0 C-19 -13 -19 -40 0 -58 C19 -40 19 -13 0 0 Z', f, T, 7)}${p('M0 -14 L0 -34', 0, f === P ? L : P, 4.5)}</g>`;
    const cm = `<g transform="scale(${ck.toFixed(3)}) translate(0 18)">` + (corner === 'sprig' ? lf(-52, .85, f1) + lf(52, .85, f1) + lf(0, 1, f2) : corner === 'lotus' ? lf(-66, .75, f1) + lf(66, .75, f1) + lf(-33, .95, f2) + lf(33, .95, f2) + lf(0, 1.05, P) : corner === 'pair' ? lf(-34, 1, f1) + lf(34, 1, f2) + c(0, -56, 8, accent, T, 5) : corner === 'bead' ? c(0, -14, 15, f1, T, 6) + c(0, -14, 5, T) + c(0, -44, 9, f2, T, 5) + c(0, -64, 5, T) : lf(0, 1.15, f2) + c(-28, -20, 8, accent, T, 5) + c(28, -20, 8, accent, T, 5)) + '</g>';
    [0, 1, 2, 3].forEach(i => { const an = i * 90 + gap, x = cr * S(an * Math.PI / 180), y = -cr * Math.cos(an * Math.PI / 180); pop(cm, end - .24 + i * .035, end - .14 + i * .035, x, y, an); });
    const beads = dayBeads(seed), bs = leg ? .8 : 1; // on the inner circle for legendary days, around the edge otherwise
    ring(24, leg ? R + 12 : rare ? R + 78 : 238, (i, x, y, an, u) => { const b = beads[i % 12]; pop(b === 0 ? c(0, 0, 4.5 * bs, T) : c(0, 0, 8.5 * bs, b === 1 ? LF : P, T, 4.5 * bs), .84 + u * .1, .9 + u * .1, x, y, 0); });
    // the weave: tint, then line, then dots
    parts.push(`<path data-f="${end - .3},${end - .2}" d="${loops.join(' ')}" fill="${f1}" fill-rule="evenodd" transform="${tr}"/>`);
    const span = end - .36; loops.forEach((d, i) => line(d, T, sw.toFixed(1), +(.08 + span * i / loops.length).toFixed(3), +(.08 + span * (i + 1) / loops.length).toFixed(3), tr));
    let di = 0; const nd = cells.length, dr = sc * .13, ca = Math.cos(turn * Math.PI / 180), sa = S(turn * Math.PI / 180);
    for (const [x, y] of cells) { const mid = !x && !y; pop(c(0, 0, dr * (mid ? 1.25 : 1), mid ? leg ? Y : P : Math.round(x + y + 20) & 1 ? accent : P, T, Math.max(3.5, dr * .38)), .12 * di / nd, .12 * di / nd + .05, (x * ca - y * sa) * sc, (x * sa + y * ca) * sc); di++; }
    return parts.join('');
  }
  function drawKolam(root, q) {
    root.querySelectorAll('[data-l]').forEach(n => { const [a, b] = n.dataset.l.split(',').map(Number), k = cl((q - a) / (b - a)); n.setAttribute('visibility', k > 0 ? 'visible' : 'hidden'); if (k >= 1) n.removeAttribute('stroke-dasharray'); else n.setAttribute('stroke-dasharray', k.toFixed(4) + ' 2'); });
    root.querySelectorAll('[data-f]').forEach(n => { const [a, b] = n.dataset.f.split(',').map(Number); n.setAttribute('opacity', cl((q - a) / (b - a))); });
    root.querySelectorAll('[data-p]').forEach(n => { const [a, b, x, y, r] = n.dataset.p.split(',').map(Number), k = cl((q - a) / (b - a)); n.setAttribute('visibility', k > 0 ? 'visible' : 'hidden'); n.setAttribute('transform', `translate(${x} ${y}) rotate(${r}) scale(${Math.max(.001, back(k)).toFixed(3)})`); });
  }

  const svg = (box, inner) => `<svg viewBox="${box}" width="100%" height="100%" aria-hidden="true" style="display:block;overflow:visible"><g stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
  function mountAnimal(host, name) {
    const [draw, move] = DEF[name], dots = DOTS[name] || D0;
    host.innerHTML = svg('-10 -6 532 518', dots.map((d, i) => g('d' + i, c(d[0], d[1], i < 2 ? 7 : 6, A))).join('') + draw());
    const root = host.firstChild, G = {}; root.querySelectorAll('[data-g]').forEach(n => G[n.dataset.g] = n);
    const set = (id, tr, op) => { const n = G[id]; if (!n) return; if (tr !== undefined) n.setAttribute('transform', tr); if (op !== undefined) n.setAttribute('opacity', op); };
    return t => {
      const l = out(seg(t, 0, .6)); set('line', `translate(256 0) scale(${Math.max(.001, l)} 1) translate(-256 0)`);
      [['leafL', 96, 1], ['leafR', 416, -1]].forEach(([n, x, s]) => set(n, `translate(${x} 470) rotate(${S(t * 1.7) * 4 * s}) scale(${Math.max(.001, back(seg(t, .45, .5)))}) translate(${-x} -470)`));
      dots.forEach((d, i) => { const k = back(seg(t, 2.6 + i * .12, .5)); set('d' + i, `translate(${d[0]} ${d[1] + S(t * 1.3 + i * 1.9) * 6}) scale(${Math.max(.001, k)}) translate(${-d[0]} ${-d[1]})`); });
      move(t, set, root);
    };
  }
  const STILL = 4.45, KOLAM_MS = 4800; // STILL: a moment when every animal is fully drawn with its eyes open
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  class AvatarCanvas extends HTMLElement {
    static get observedAttributes() { return ['species', 'rarity', 'seed', 'playing', 'reveal', 'progress']; }
    connectedCallback() {
      if (this._on) return; this._on = true;
      this.style.display = 'block'; this.style.width = '100%'; this.style.height = '100%';
      this.build(); const r = this.getAttribute('reveal'); this.start(r !== null && r !== '' && r !== '0');
    }
    disconnectedCallback() { cancelAnimationFrame(this._raf); this._on = false; this.innerHTML = ''; }
    attributeChangedCallback(name, was, now) {
      if (!this._on || was === now) return;
      if (name === 'species' || name === 'rarity' || name === 'seed') this.build();
      this.start(name === 'reveal' && now !== '' && now !== '0' && now !== null);
    }
    build() {
      const s = this.getAttribute('species') || 'kolam';
      this.kolam = !DEF[s];
      if (this.kolam) { this.innerHTML = svg('-256 -256 512 512', kolamSVG(parseInt(this.getAttribute('seed'), 10) || 1, this.getAttribute('rarity') || 'common')); this.fresh = true; }
      else this.pose = mountAnimal(this, s);
    }
    start(reveal) {
      cancelAnimationFrame(this._raf);
      const still = calm(), t0 = performance.now(), go = f => { const step = n => { if (f(Math.max(0, n - t0)) !== false) this._raf = requestAnimationFrame(step); }; step(t0); };
      if (this.kolam) {
        const a = this.getAttribute('progress'), rest = a === null || a === '' ? 1 : cl(parseFloat(a) || 0);
        if (reveal && !still) go(ms => { const q = Math.min(1, ms / KOLAM_MS); drawKolam(this, q < 1 ? q : rest); return q < 1; });
        else if (rest < 1 || !this.fresh) drawKolam(this, rest);
        this.fresh = false;
      } else if (still || this.getAttribute('playing') === 'false') this.pose(STILL);
      else go(ms => this.pose(ms / 1000 + (reveal ? 0 : STILL)));
    }
  }
  if (!customElements.get('avatar-canvas')) customElements.define('avatar-canvas', AvatarCanvas);
})();
