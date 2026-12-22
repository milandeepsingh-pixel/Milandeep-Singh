/* Milan and one line of people, from first shift to review. Drawn for this page: the people and scores are made up.
   frame(t) draws the whole scene for one moment t, in seconds, so any moment can be checked. */
(() => {
  const svg = document.getElementById('team');
  if (!svg) return;
  let N = 26, LOW = [], LEAVER = 0;
  const TARGET = .6, START = [0, 3, 11, 13.6, 19], TRAIN = 7.1, END = 24.8, HOLD = 5;
  const INK = '#161616', SUIT = '#1f2927', TAG = '#c8412b', LOWBAR = '#d68a3c', DEEP = '#1b1b1b';
  const SKIN = ['#c98760', '#e6b697', '#8d5a3c', '#efcab0', '#a86c48'], HAIR = ['#262326', '#4a2c1d', '#33292a', '#6d4527'];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = v => Math.min(1, Math.max(0, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  const span = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, f) => a + (b - a) * f;
  const noise = i => ((i * 7919 + 131) % 101) / 101;
  const score = i => LOW.includes(i) ? .28 + noise(i) * .16 : .66 + noise(i) * .3;
  const cuts = ['M-15-86a15 15 0 0 1 30 0q-6-8-15-8t-15 8Z', 'M-15-84a15 16 0 0 1 30 0v13h-5v-13q-9-1-14-7-3 6-6 7v13h-5Z',
    'M-15-87a15 15 0 0 1 30 0l-4 1q-3-6-9-6-9 0-13 6Z', 'M-14-88a14 13 0 0 1 28 0q-7-5-14-5t-14 5Z'];

  /* One hat and one uniform colour for each department. Hats sit on a head centred at 0,-84. */
  const DEPTS = [
    { name: 'Kitchen', shirt: '#fbfbf9', hat: '<path d="M-13-100q-10-3-7-12 3-8 10-6 3-7 10-7t10 7q7-2 10 6 3 9-7 12Z" fill="#fff" stroke="#bfc4bd" stroke-width="1.5"/><path d="M-14-102h28v13q-14-5-28 0Z" fill="#fff" stroke="#bfc4bd" stroke-width="1.5"/><path d="M-5-105v-7M5-105v-7" stroke="#bfc4bd" stroke-width="1.5" stroke-linecap="round"/>' },
    { name: 'Restaurant service', shirt: '#d9957c', hat: '<path d="M-16-87q0-11 9-13 7-2 14 0 9 2 9 13-16-8-32 0Z" fill="#c4583f"/><path d="M4-92q12-1 20 5" fill="none" stroke="#98402c" stroke-width="5" stroke-linecap="round"/>' },
    { name: 'Front office', shirt: '#9a7f8f', hat: '<path d="M-13-91v-14q13-5 26 0v14q-13-5-26 0Z" fill="#7a4257"/><path d="M-13-94q13-5 26 0" fill="none" stroke="#e9c58a" stroke-width="3"/><circle cy="-108" r="2.6" fill="#e9c58a"/>' },
    { name: 'Housekeeping', shirt: '#8fb8a8', hat: '<path d="M-15-82l-9-3 3 7-4 6 9-3Z" fill="#3f9080"/><path d="M-16-80q-2-21 16-22 18 1 16 20-7-12-17-12-9 1-15 14Z" fill="#57ab99"/><path d="M-6-97v.1M3-98v.1M10-93v.1M-11-91v.1" stroke="#e2f5f0" stroke-width="3" stroke-linecap="round"/>' },
    { name: 'Operations', shirt: '#e3c48d', hat: '<path d="M-15-90a15 15 0 0 1 30 0Z" fill="#e5ad48"/><path d="M-4-105q4-2 8 0v14h-8Z" fill="#f8d68c"/><path d="M-18-90h38" stroke="#cf952f" stroke-width="4.5" stroke-linecap="round"/>' },
    { name: 'Customer support', shirt: '#8ea9bd', hat: '<path d="M-15-88a15 14 0 0 1 30 0Z" fill="#3f6c8f"/><path d="M4-89h17" stroke="#2c4f6b" stroke-width="5" stroke-linecap="round"/><path d="M-15-84v5q0 9 9 10" fill="none" stroke="#161616" stroke-width="2.2" stroke-linecap="round"/><rect x="-18" y="-89" width="7" height="12" rx="3.5" fill="#161616"/>' }
  ];
  const dept = i => (i + Math.floor(i / 6)) % 6;

  const figure = (i, d, skin = SKIN[(i * 3) % 5]) => `<g class="p"><ellipse cy="-1" rx="19" ry="4" fill="${INK}" opacity=".13"/><path class="legs" fill="none" stroke="#47524f" stroke-width="10" stroke-linecap="round"/>
    <path d="M-15-60-19-41" stroke="${d.shirt}" stroke-width="10" stroke-linecap="round"/>
    <path d="M-17-34V-58Q-17-71-4-71H4Q17-71 17-58V-34Z" fill="${d.shirt}"/><path d="M-5-71 0-64 5-71" fill="none" stroke="${INK}" stroke-opacity=".28" stroke-width="2"/>
    <circle cx="-19.5" cy="-37" r="5" fill="${skin}"/><circle class="hand" r="5" fill="${skin}"/>
    <path class="arm" stroke="${d.shirt}" stroke-width="10" stroke-linecap="round"/>
    <circle cy="-84" r="14" fill="${skin}"/><path d="${cuts[i % 4]}" fill="${HAIR[i % 4]}"/>
    <path d="M-5-83v.1M5-83v.1" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path class="mouth" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    <g class="cap">${d.hat}</g></g>`;

  /* Milan: suit, white shirt, tie. The free hand carries the hat that is handed over next. */
  const milan = () => `<g class="p"><ellipse cy="-1" rx="21" ry="4.5" fill="${INK}" opacity=".18"/><path class="legs" fill="none" stroke="#141b1a" stroke-width="11" stroke-linecap="round"/>
    <path d="M-15-60-20-41" stroke="#141b1a" stroke-width="11" stroke-linecap="round"/><circle cx="-20.5" cy="-36" r="5" fill="#c98760"/>
    <path d="M-18-30V-58Q-18-71-5-71H5Q18-71 18-58V-30Z" fill="${SUIT}"/>
    <path d="M-7-71H7L0-46Z" fill="#fff"/><path d="M-2.6-69h5.2l1.6 15L0-48l-4.2-6Z" fill="${TAG}"/>
    <path d="M-7-71-12-60-7-57 0-45 7-57 12-60 7-71" fill="none" stroke="#60706c" stroke-width="1.8" stroke-linejoin="round"/><path d="M0-45v14" stroke="#0c1110" stroke-width="1.5"/><path d="M2-39v.1" stroke="#b0b0b0" stroke-width="2.6" stroke-linecap="round"/><path d="M8-56h6l-3-3Z" fill="#fff"/>
    <circle class="hand" r="5" fill="#c98760"/><path class="arm" stroke="${SUIT}" stroke-width="11" stroke-linecap="round"/>
    <circle cy="-84" r="14" fill="#c98760"/><path d="M-15-85q-3-18 13-18 16-1 17 17-4-7-9-9-9 4-17 2-3 3-4 8Z" fill="#262326"/>
    <path d="M-5-83v.1M5-83v.1" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path class="mouth" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    <g class="carry">${DEPTS.map(d => `<g>${d.hat}</g>`).join('')}</g></g>`;

  let plan, folk = [], boss, tag, bars = [], notes = [], t = END, raf = 0, last = 0;
  function layout(W) {
    N = W < 560 ? 8 : W < 1000 ? 16 : 26; LOW = [.08, .3, .5, .7, .9].map(v => Math.floor(v * N)); LEAVER = LOW[3];
    const cols = N, cell = W / cols, s = Math.min(1.1, cell / 50), row = 0, rows = 1, top = 122 * s + 66;
    const seat = i => [(i % cols + .5) * cell, top + Math.floor(i / cols) * row];
    return { W, cols, cell, s, row, rows, seat, H: Math.ceil(top + (rows - 1) * row + 30 * s) };
  }

  /* When Milan reaches each person: along one row, back along the next. */
  const order = i => { const r = Math.floor(i / plan.cols), c = i % plan.cols; return r * plan.cols + (r % 2 ? plan.cols - 1 - c : c); };
  const reach = i => START[1] + .3 + order(i) / (N - 1) * TRAIN;
  const turn = i => START[3] + .7 + LOW.indexOf(i) * .95;

  /* What people say, to whom it belongs, and when. */
  function lines() {
    const out = START[4], say = [];
    const thanks = N < 10 ? ['Thank you, Milan!', 'Now I get it', 'I’m ready'] : ['Thank you, Milan!', 'Now I get it', 'That was so clear', 'Thanks, Milan!', 'I’m ready'];
    thanks.forEach((text, n) => { const i = Math.floor((n + .4) * N / thanks.length); say.push({ i, text, a: reach(i) + .4, b: reach(i) + 1.9, back: true }); });
    ['That really helped', 'Much better now', 'Thank you!', '', 'I did it!'].forEach((text, n) => { if (text) say.push({ i: LOW[n], text, a: turn(LOW[n]) + .1, b: turn(LOW[n]) + 1 }); });
    say.push({ i: LEAVER, text: 'Thanks for everything', a: out - .9, b: out + .25 }, { i: LEAVER, text: 'Thank you, Milan!', a: out + 3.7, b: 99 });
    if (N > 10) say.push({ i: Math.floor(N * .2), text: 'That was so clear', a: out + 4.3, b: 99 });
    return say;
  }

  const pen = document.createElement('canvas').getContext('2d'), FONT = "600 15px 'Schibsted Grotesk',Arial,sans-serif";
  const wide = s => { pen.font = FONT; return Math.ceil(pen.measureText(s).width); };
  function build() {
    plan = layout(svg.clientWidth || 1100);
    svg.setAttribute('viewBox', `0 0 ${plan.W} ${plan.H}`);
    svg.style.height = plan.H + 'px';
    const w = 46 * plan.s, h = 6 * plan.s, say = lines(), tw = wide('Milan') + 22;
    svg.innerHTML = Array.from({ length: N }, (_, i) => { const [x, y] = plan.seat(i); return `<g class="bar"><rect x="${(x - w / 2).toFixed(1)}" y="${(y + 11 * plan.s).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="#fff"/><rect class="fill" x="${(x - w / 2).toFixed(1)}" y="${(y + 11 * plan.s).toFixed(1)}" height="${h.toFixed(1)}"/><path d="M${(x - w / 2 + w * TARGET).toFixed(1)} ${(y + 8 * plan.s).toFixed(1)}v${(12 * plan.s).toFixed(1)}" stroke="${INK}" stroke-width="2"/></g>`; }).join('')
      + Array.from({ length: N + 1 }, (_, i) => figure(i === N ? 41 : i, DEPTS[dept(i === N ? LEAVER : i)])).join('') + milan()
      + say.map(n => { const [x, y] = plan.seat(n.i), bw = wide(n.text) + 24, left = Math.min(plan.W - bw - 4, Math.max(4, n.back ? x - bw + 20 : x - 20)), top = y - 122 * plan.s - 38 - 22, px = x - left;
        return `<g class="note"><path d="M${(left + px - 7).toFixed(1)} ${(top + 29).toFixed(1)}l4 ${10 + 22 * .6}l10-${10 + 22 * .6}Z" fill="#fff"/><rect x="${left.toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="31" rx="9" fill="#fff"/><text x="${(left + 12).toFixed(1)}" y="${(top + 20.5).toFixed(1)}" fill="${INK}">${n.text}</text></g>`; }).join('')
      + `<g id="nameTag"><path d="M-6 13h12l-6 7Z" fill="${TAG}"/><rect x="${-tw / 2}" y="-13" width="${tw}" height="27" rx="13.5" fill="${TAG}"/><text y="6" text-anchor="middle" fill="#fff">Milan</text></g>`;
    const all = [...svg.querySelectorAll('.p')];
    boss = all.pop(); folk = all; bars = [...svg.querySelectorAll('.bar')]; tag = svg.querySelector('#nameTag');
    notes = [...svg.querySelectorAll('.note')].map((e, n) => ({ e, ...say[n] }));
  }
  const set = (e, o) => { for (const k in o) e.setAttribute(k, o[k]); };
  const size = e => plan.s * (e === boss ? 1.16 : 1);
  function pose(e, x, y, walk, lift, cap, mouth) {
    const sw = walk ? Math.sin(walk) * 9 : 0, a = mix(.25, 2.65, lift), r = 20 + 6 * lift, hx = 16 + r * Math.sin(a) * mix(.9, 1, lift), hy = -61 + r * Math.cos(a);
    const px = hx + 5 * Math.sin(a), py = hy + 5 * Math.cos(a);
    set(e, { transform: `translate(${x.toFixed(1)} ${(y - (walk ? Math.abs(Math.cos(walk)) * 3 : 0)).toFixed(1)}) scale(${size(e).toFixed(3)})` });
    set(e.querySelector('.legs'), { d: `M-7-36L${(-7 + sw).toFixed(1)}-5M7-36L${(7 - sw).toFixed(1)}-5` });
    set(e.querySelector('.arm'), { d: `M14-61L${hx.toFixed(1)} ${hy.toFixed(1)}` });
    set(e.querySelector('.hand'), { cx: px.toFixed(1), cy: py.toFixed(1) });
    set(e.querySelector('.mouth'), { d: mouth > 0 ? 'M-4-77q4 4 8 0' : mouth < 0 ? 'M-4-75q4-3 8 0' : 'M-3-76h6' });
    const c = e.querySelector('.cap');
    if (c) set(c, { opacity: clamp(cap * 3).toFixed(2), transform: `translate(0 ${((1 - cap) * -26).toFixed(1)})` });
    return [px, py];
  }

  function frame(time) {
    const T = START, out = T[4];
    let bx = plan.W / 2, by = -200, bw = 0, bl = 0, hold = -1;
    folk.forEach((e, i) => {
      const fresh = i === N, k = fresh ? LEAVER : i, [x, y] = plan.seat(k);
      if (fresh) {
        const go = clamp((time - out - 1.5) / 1.5), cap = span(time, out + 3.3, out + 3.7);
        set(e, { visibility: time > out + 1.5 ? 'visible' : 'hidden' });
        return pose(e, mix(plan.W + 40, x, go), y, go > 0 && go < 1 ? time * 13 : 0, cap * (1 - span(time, out + 4.4, out + 4.8)), cap, 1);
      }
      const at = noise(i * 5 + 2) * 1.6, go = clamp((time - at) / 1.5), low = LOW.includes(i), leaves = i === LEAVER;
      const cap = span(time, reach(i), reach(i) + .35), cheer = cap * (1 - span(time, reach(i) + .8, reach(i) + 1.1));
      const won = low && !leaves ? span(time, turn(i), turn(i) + .4) * (1 - span(time, turn(i) + .8, turn(i) + 1.1)) : 0;
      const away = leaves ? clamp((time - out - .2) / 1.4) : 0;
      set(e, { visibility: away >= 1 ? 'hidden' : 'visible' });
      pose(e, away ? mix(x, plan.W + 40, away) : mix(-40, x, go), y - won * 7, (go > 0 && go < 1) || away ? time * 13 + i : 0, Math.max(cheer, won), leaves ? cap * (1 - span(time, out, out + .3)) : cap,
        low && time > T[2] + 1.4 && (leaves ? time < out - .9 : time < turn(i)) ? -1 : 1);
    });
    bars.forEach((b, i) => {
      const low = LOW.includes(i), leaves = i === LEAVER, w = 46 * plan.s;
      let v = score(i) * span(time, T[2] + .2 + noise(i) * .8, T[2] + 1.2 + noise(i) * .8);
      if (low && !leaves) v = mix(v, .7 + noise(i) * .12, span(time, turn(i), turn(i) + .8));
      if (leaves) v = time < out ? v : v * (1 - span(time, out, out + .4)) + .74 * span(time, out + 3.9, out + 4.8);
      set(b, { opacity: span(time, T[2], T[2] + .4).toFixed(2) });
      set(b.children[1], { width: (w * v).toFixed(1), fill: v < TARGET ? LOWBAR : DEEP });
    });
    /* Milan: past everyone, then to the five who need help, then to the new starter. */
    if (time > T[1] && time < T[2]) {
      const k = clamp((time - T[1] - .3) / TRAIN) * (N - 1), r = Math.min(plan.rows - 1, Math.floor(k / plan.cols)), c = k - r * plan.cols;
      const col = Math.min(plan.cols - 1, c); bx = ((r % 2 ? plan.cols - 1 - col : col) + .5) * plan.cell - 16 * plan.s; by = plan.seat(r * plan.cols)[1]; bw = time * 11; bl = .62;
      const next = Math.min(N - 1, Math.ceil(k - .2)), nr = Math.floor(next / plan.cols), nc = next - nr * plan.cols;
      hold = k < N - 1 ? dept(nr * plan.cols + (nr % 2 ? plan.cols - 1 - nc : nc)) : -1;
      const inn = span(time, T[1], T[1] + .3), gone = span(time, T[2] - .5, T[2]);
      bx = bx - (1 - inn) * 90 + (r % 2 ? -1 : 1) * gone * (plan.W + 80);
    } else if (time >= T[3] && time < out) {
      const j = clamp((time - T[3] - .1) / .95 / LOW.length) * LOW.length, n = Math.min(LOW.length - 1, Math.floor(j)), f = ease((j - n) / .6);
      const to = plan.seat(LOW[n]), from = n ? plan.seat(LOW[n - 1]) : [-60, to[1]], gone = span(time, out - .4, out);
      bx = mix(from[0], to[0], f) - 34 * plan.s - gone * plan.W; by = mix(from[1], to[1], f); bw = f < 1 || gone ? time * 12 : 0; bl = f < 1 ? 0 : .5;
    } else if (time >= out + 2) {
      const to = plan.seat(LEAVER), f = span(time, out + 2, out + 3.1);
      bx = mix(-60, to[0] - 44 * plan.s, f); by = to[1]; bw = f < 1 ? time * 12 : 0; bl = f < 1 ? .35 : mix(.35, .62, span(time, out + 3.1, out + 3.4)) * (1 - span(time, out + 4.2, out + 4.6) * .6);
      hold = time < out + 3.35 ? dept(LEAVER) : -1;
    }
    const y = by + 14 * plan.s, [hx, hy] = pose(boss, bx, y, bw, bl, 0, 1), on = by > 0 ? 'visible' : 'hidden', c = boss.querySelector('.carry');
    set(boss, { visibility: on });
    set(tag, { visibility: on, transform: `translate(${bx.toFixed(1)} ${(y - 106 * size(boss) - 20).toFixed(1)})` });
    set(c, { transform: `translate(${(hx + 3).toFixed(1)} ${(hy + 84).toFixed(1)})` });
    [...c.children].forEach((h, i) => { h.style.display = i === hold ? '' : 'none'; });
    notes.forEach(n => { const o = span(time, n.a, n.a + .18) * (1 - span(time, n.b - .18, n.b)); set(n.e, { opacity: o.toFixed(2), transform: `translate(0 ${((1 - o) * 6).toFixed(1)})` }); });
    marks.forEach((m, i) => { m.style.transform = `scaleX(${clamp((time - T[i]) / ((T[i + 1] || END) - T[i]))})`; });
  }

  /* The key: each hat with its department. */
  document.getElementById('hats').innerHTML = DEPTS.map(d => `<li><svg viewBox="-26 -128 54 62" width="44" height="50" aria-hidden="true">${d.hat}</svg>${d.name}</li>`).join('');

  /* Plays in a loop while on screen. Pause stops it; a stage button jumps to that stage. */
  const marks = [...document.querySelectorAll('#stages i')], btn = document.getElementById('teamPause');
  let seen = false, playing = !calm.matches, begun = false;
  const tick = now => { raf = 0; if (!seen || !playing) return; t += Math.min(.05, (now - last) / 1000); if (t > END + HOLD) t = 0; last = now; frame(Math.min(t, END)); raf = requestAnimationFrame(tick); };
  const run = () => { btn.textContent = playing ? 'Pause' : 'Play'; if (!raf && seen && playing) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  build(); frame(END);
  let width = plan.W;
  new ResizeObserver(() => { const w = svg.clientWidth; if (w && w !== width) { width = w; build(); frame(Math.min(t, END)); } }).observe(svg);
  document.fonts?.ready.then(() => { build(); frame(Math.min(t, END)); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !begun && playing) { begun = true; t = 1.2; } run(); }, { threshold: .15 }).observe(svg);
  btn.addEventListener('click', () => { playing = !playing; run(); });
  [...document.querySelectorAll('#stages button')].forEach((b, i) => b.addEventListener('click', () => {
    begun = true;
    if (calm.matches && !playing) { t = [3, 11, 14.6, 19.6, END][i]; frame(t); return; }
    t = START[i]; playing = true; frame(t); run();
  }));
  window.teamFrame = time => { playing = false; begun = true; t = time; frame(time); }; /* used by the picture tests */
})();
