// A tiny resident of the unused space below the desktop portrait.
// Drawing coordinates are CSS pixels, with y = 0 on the rule above News.
(() => {
  const room = document.querySelector(".mini-simon");
  if (!room) return;
  const canvas = room.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx || !ctx.roundRect) return;
  const actor = room.querySelector(".mini-simon-actor");
  const motion = room.querySelector(".mini-simon-motion");
  const plant = room.querySelector(".mini-simon-plant");
  const laptop = room.querySelector(".mini-simon-laptop");
  const exitRide = room.querySelector(".mini-simon-exit");
  const status = room.querySelector(".mini-simon-status");
  const greeting = actor.getAttribute("aria-label");
  const profile = room.parentElement.querySelector(".about-profile");
  const desktop = matchMedia("(min-width: 576px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const ink = "#5a5d63",
    graphite = "#797d83",
    grey = "#a2a5ab",
    paper = "#fff";
  const { sin, cos, PI, abs, min, max } = Math;
  const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
  const mix = (a, b, f) => a + (b - a) * f;
  const ease = (t) => t * t * (3 - 2 * t);
  const smooth = (a, b, t) => ease(clamp((t - a) / (b - a)));
  const between = (a, b) => mix(a, b, Math.random());
  const paths = new Map();
  function draw(d, fill, stroke, weight = 1) {
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    const path = paths.get(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    if (stroke) {
      ctx.lineWidth = weight;
      ctx.strokeStyle = stroke;
      ctx.stroke(path);
    }
  }
  function line(color, weight, ...xy) {
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.beginPath();
    ctx.moveTo(xy[0], xy[1]);
    for (let i = 2; i < xy.length; i += 2) ctx.lineTo(xy[i], xy[i + 1]);
    ctx.stroke();
  }
  function oval(x, y, rx, ry, fill = ink, angle = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function box(x, y, w, h, r, fill = ink) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function local(x, y, angle = 0, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
  }

  function portrait(p) {
    const { look, pitch, blink, mood } = p;
    const angry = mood === "cross";
    const surprise = mood === "shock";
    // Keep the nape behind the ears and the swept fringe in front.
    draw(
      "M-15.5 -1 C-15 3 -14 7 -15.7 11 L-13.9 9.6 Q-14 12 -10 14 L-10.4 12.5 Q-9 13.5 -6 14 L7 13 Q11 13 13.2 9.6 L13 11.6 Q15 9 14.2 4 L15 -2Z",
      ink
    );
    for (const side of [-1, 1]) {
      oval(side * 13, 4, 3.4, 3.9);
      oval(side * 13, 4, 2.1, 2.6, paper);
    }
    draw("M-13.6 -2 Q-13 -15 0 -15 Q14 -15 13.6 -2 L13 5 C12.5 12 5 16.5 0 16.5 C-6 16.5 -12.7 12 -13 5Z", paper, ink, 1.4);
    draw(
      "M-15.6 2 C-16 -5 -14 -14 -8 -18 C-3 -21.5 3 -22.4 7 -19.2 C14 -19 16 -11 15.4 2 L13.7 1 L12.4 5 Q12 -7 8 -11.2 Q6 -13 3 -12.1 C-1 -12.7 -3 -9.3 -8 -8 Q-12 -6.5 -12.6 4 L-14 1Z",
      ink
    );
    draw("M-14 -5 Q-11 -15 -3 -17.8 Q-7 -15.5 -9 -12.8 Q-4 -16 3.8 -15 Q-6.5 -13.6 -14 -5 M8 -17 Q13 -16 14 -6 Q12 -13 8 -17", graphite);
    draw("M5.5 -19 Q4.2 -16 5.5 -12.5 M-8 -10.6 Q-2 -14 3 -13.6", null, graphite, 0.78);
    draw("M9 -12.8 Q12 -9 9.2 -5 Q13.5 -9 10.5 -13.5Z", ink);
    local(look * 2.1, pitch * 1.3);
    for (const side of [-1, 1]) {
      const x = side * 5.9;
      const shut = side === -1 ? max(blink, p.wink) : blink;
      if (shut > 0.85) {
        const curve = p.wink ? -1.6 : 1.25;
        line(ink, 1.55, x - 2.3, 3.2, x, 3.2 + curve, x + 2.3, 3.2);
      } else {
        const eyeX = x + look * 1.35,
          eyeY = 2.8 + pitch;
        oval(eyeX, eyeY, surprise ? 1.45 : 2.05, (1 - shut) * (surprise ? 2 : 2.95));
        if (shut < 0.4 && !surprise) oval(eyeX - 0.55, eyeY - 1, 0.78, 0.86, paper);
      }
      local(x, -2.35 - (surprise ? 1.2 : 0) - (side > 0 ? p.wink : 0), side * (angry ? -0.55 : surprise ? 0.29 : 0.08));
      draw("M-2.5 0 Q0 -1.85 2.5 0", null, ink, 1.4);
      ctx.restore();
    }
    if (surprise || mood === "sleep") oval(0, 10.3, 1.7, 2.1);
    else if (angry) draw("M-3.3 11 Q-.8 8 3.2 11", null, ink, 1.5);
    else if (mood === "focus") line(ink, 1.3, -1.7, 10, 1.7, 10);
    else draw("M-4.1 8.5 C-2.5 11.9 2.4 12.1 4.1 8.2", null, ink, 1.5);
    ctx.restore();
  }

  function headset(p) {
    const { lift, size, turn } = p.vr;
    local(0, mix(-6, -29 + p.nod, lift), p.tilt, size);
    box(-17, -3, 34, 6, 2, graphite);
    local(turn * 2.4, 0);
    box(-15, -7, 30, 14, 5);
    box(-13.5, -5.5, 27, 11, 3.8, paper);
    box(-12, -4.2, 24, 8.4, 3);
    line(grey, 1.3, -9 + turn, -1.6, -4 + turn, -1.6);
    oval(9, 1, 0.9, 0.9, paper);
    ctx.restore();
    ctx.restore();
  }

  function cup(x, y, tilt = 0) {
    local(x, y, tilt);
    draw("M-3 -2 C-9 -4 -8 3 -3 2", null, graphite, 1.3);
    box(-4, -4, 8, 8, 2, graphite);
    line(paper, 0.8, -2.5, -2.5, 2, -2.5);
    ctx.restore();
  }

  // A three-ball cascade. Throw from the inside, catch on the outside
  // and dip the wrist before releasing the same ball three beats later.
  function juggle(p, t, f) {
    const beat = (t - 0.6) / 0.36;
    const flight = 2.55;
    const inside = 18,
      outside = 27,
      handY = -12;
    const hand = (side, delay) => {
      const phase = (beat - delay + 4) % 2;
      const catchBall = phase > flight - 1;
      const u = catchBall ? (phase - (flight - 1)) / (3 - flight) : phase / (flight - 1);
      const x = mix(inside, outside, catchBall ? 1 - ease(u) : ease(u));
      const y = handY + (catchBall ? 4 : -2) * sin(PI * u);
      return [side * mix(10, x, f), mix(-1, y, f), side * (10 + 6 * f), -6];
    };
    p.near = hand(-1, 0);
    p.far = hand(1, 1);
    p.bob *= 1 - f;
    p.look = -0.65 * f * cos(beat * PI);
    p.pitch = -f;
    p.tilt = 0.11 * p.look;
    p.balls = [];
    for (let i = 0; i < 9; i++) {
      const age = beat - i;
      if (age < (i < 3 ? flight - 3 : 0) || age >= 3) continue;
      const side = i % 2 ? 1 : -1;
      const u = clamp(age / flight);
      let x = side * mix(inside, -outside, u);
      let y = handY - 6 - 4 * 62 * u * (1 - u);
      if (age < 0 || age > flight) {
        const [hx, hy] = (age < 0 ? side : -side) === 1 ? p.far : p.near;
        x = hx;
        y = hy - 6;
      }
      const size = i < 3 ? smooth(flight - 3, 0, age) : i >= 6 ? smooth(0, 3 - flight, 3 - age) : 1;
      p.balls.push([x, y, size, [ink, grey, graphite][i % 3]]);
    }
  }

  function studio(seated, mug, growth = 0) {
    local(desk, 0);
    oval(18, -1, 42, 1.5, ink + "12");
    // Tuck the stool under the table when he steps away.
    local(23 * (1 - seated), 0);
    line(graphite, 1.8, -6, -12, -8, -1);
    line(graphite, 1.8, 6, -12, 8, -1);
    box(-9, -14, 18, 3, 1.5, graphite);
    ctx.restore();
    line(graphite, 2.1, 14, -17, 12, -1);
    line(graphite, 2.1, 51, -17, 53, -1);
    box(9, -20, 47, 3, 1);
    box(12, -22.2, 21, 2.2, 1, grey);
    draw("M29 -22 L34 -39 Q34 -40 35 -40 L45 -40 L40 -22Z", graphite, ink, 1.1);
    line("#bfc0c6", 1, 35, -39, 30, -23);
    oval(38, -31, 1.35, 1.75, paper, 0.28);
    if (!mug) cup(50, -24);
    ctx.restore();

    local(11, 0);
    if (growth) {
      local(0, -8);
      ctx.scale(1, 1 + 0.86 * growth);
      ctx.translate(0, 8);
    }
    draw("M0 -7 Q-2 -15 -7 -19 M0 -8 Q1 -17 5 -21 M0 -8 Q1 -13 8 -14", null, grey, 1.15);
    oval(-5.4, -16.8, 2.5, 5.2, graphite, -0.72);
    oval(3.1, -19, 2.4, 5.1, ink, 0.45);
    oval(6.6, -13.6, 2.0, 4.4, grey, 1.03);
    if (growth) {
      ctx.restore();
      local(0, -9, 0, growth);
      draw("M0 0Q-5 -14 3 -23Q7 -30 3 -38", null, graphite, 1.6);
      oval(-3, -27, 3.2, 6.8, ink, -0.83);
      oval(9, -23, 3.1, 6.5, graphite, 0.86);
      ctx.restore();
    }
    draw("M-6.5 -9 L6.5 -9 L5 0 L-5 0Z", "#a7a9af");
    box(-7.3, -10, 14.6, 2.8, 0.9, graphite);
    ctx.restore();
  }

  function waterPlant(p, t) {
    const { pour, bloom, drift } = p;
    if (pour) {
      const tip = smooth(0.7, 1, t) * smooth(0, 0.35, 2.45 - t);
      local(-26, -15 - 12 * pour, -0.48 * tip, pour);
      draw("M6 -4C18 -8 18 6 6 4", null, ink, 2);
      draw("M-5 5L-16 -9L-15 -11L-6 -1Z", graphite);
      draw("M-19 -8L-17 -14L-13 -11L-15 -8Z", ink);
      box(-7, -6, 15, 13, 2, graphite);
      box(-8, -7, 17, 2, 1);
      line(paper, 1, -3, -3, -3, 3);
      ctx.restore();
      for (let i = 0; i < 10; i++) {
        const u = (t - 1 - i * 0.115) / 0.4;
        if (u >= 0 && u < 1) oval(-46 + u * (2 - 5 * (i % 2)), -28 + 12 * u * u, 1, 1.65, graphite, -0.3);
      }
    }
    if (!bloom) return;
    local(14 - x + 81 * drift, -47 - 42 * drift - 8 * sin(3 * PI * drift), drift * 5, bloom);
    for (let i = 0; i < 6; i++) {
      ctx.rotate(PI / 3);
      oval(0, -5, 2.7, 4.3, graphite);
    }
    oval(0, 0, 3.5, 3.5, paper);
    oval(0, 0, 2.3, 2.3);
    ctx.restore();
  }

  // Two columns and a tiny plot make the sheet legible even upside down.
  function article(size, angle) {
    local(0, 0, angle, size);
    box(-10.5, -12, 21, 24, 1.2);
    box(-9.2, -10.7, 18.4, 21.4, 0.5, paper);
    box(-7, -8.7, 14, 2.2, 0.5);
    for (let j = 0; j < 6; j++) {
      const y = -4 + 2.4 * j;
      line(grey, 1.2, -7, y, -1.5, y);
      if (j > 2) line(grey, 1.2, 1.5, y, 7, y);
    }
    line(ink, 1.25, 1, 0, 3, -3, 5, -1.5, 7, -5);
    ctx.restore();
  }

  function wastebasket(p, t) {
    const { crumple, throwX, throwY } = p;
    const goal = 32 - x;
    const u = clamp((t - 2.35) / 1.12);
    const hit = smooth(3.43, 3.52, t) * smooth(0, 0.25, 3.84 - t);
    const size = smooth(0, 0.4, t) * smooth(0, 0.4, duration - t);
    local(goal, 0, 0, size);
    ctx.scale(1 + 0.12 * hit, 1 - 0.15 * hit);
    draw("M-9 -17H9L6 -1H-6Z", grey, graphite, 1.5);
    oval(0, -17, 9.5, 2.4, ink);
    for (const i of [-1, 0, 1]) line(paper, 1, 4 * i, -12, 3 * i, -4);
    if (hit) {
      for (const side of [-1, 1]) line(graphite, 1.4, 9 * side, -22, (9 + 5 * hit) * side, -22 - 4 * hit);
    }
    ctx.restore();
    if (t > 3.53) return;
    local(mix(throwX, goal, u), mix(throwY, -17, u) - 4 * 48 * u * (1 - u), 3 * PI * u + crumple, size * smooth(0, 0.09, 3.53 - t));
    if (crumple < 1) article(0.8 - 0.6 * crumple, -0.2 * crumple);
    if (crumple > 0) {
      local(0, 0, 0, crumple);
      draw("M-5 -2L-2 -5L3 -4L5 0L3 4L-2 5L-5 2Z", paper, ink, 1.5);
      line(grey, 1, -3, -1, 0, -2, -1, 1, 2, 2);
      ctx.restore();
    }
    ctx.restore();
  }

  // Revolve the teapot profile around its vertical axis. Project the handle,
  // spout and mesh together, drawing the far side first.
  function utahTeapot(yaw) {
    const c = cos(yaw),
      s = sin(yaw);
    const profile = [
      [7, 9],
      [11, 7],
      [13, 3],
      [12, -2],
      [9, -7],
      [6, -8],
      [3, -10],
      [2, -10],
    ];
    const project = (x, y, z) => [x * c - z * s, y + 0.24 * (x * s + z * c)];
    const handle = () => {
      const points = [project(8, -6, 0), project(23, -10, 0), project(23, 4, 0), project(10, 6, 0)];
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      ctx.bezierCurveTo(...points[1], ...points[2], ...points[3]);
      ctx.lineWidth = 4;
      ctx.strokeStyle = ink;
      ctx.stroke();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = paper;
      ctx.stroke();
    };
    const spout = () => {
      const lip = project(-23, -10, 0);
      ctx.beginPath();
      ctx.moveTo(...project(-10, -2, 0));
      ctx.bezierCurveTo(...project(-17, 0, 0), ...project(-14, -11, 0), ...lip);
      ctx.bezierCurveTo(...project(-18, -9, 0), ...project(-20, 5, 0), ...project(-10, 6, 0));
      ctx.fillStyle = paper;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = ink;
      ctx.stroke();
      oval(...lip, 2.8, 1.1);
      line(graphite, 1, ...project(-17, -6, 0), ...project(-20, -6, 0));
      line(graphite, 1, ...project(-14, -1, 0), ...project(-18, 1, 0));
    };
    (s < 0 ? handle : spout)();
    draw("M-7 9Q-16 6 -12 -3L-9 -7L-3 -10H3L9 -7L12 -3Q16 6 7 9Q0 12 -7 9Z", paper, ink, 1.3);
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 6;
      const front = sin(a + yaw) > 0;
      line(front ? graphite : "#d9dadd", front ? 0.9 : 0.6, ...profile.flatMap(([r, y]) => project(r * cos(a), y, r * sin(a))));
    }
    for (const [r, y] of profile.slice(0, 6)) {
      ctx.beginPath();
      ctx.ellipse(0, y, r, r * 0.24, 0, 0, PI);
      ctx.strokeStyle = graphite;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    oval(0, -11, 2.4, 1.8);
    (s < 0 ? spout : handle)();
  }

  function tea(p, t) {
    const { pour, sip } = p;
    const size = smooth(0.35, 1.15, t) * smooth(0, 0.6, 4.65 - t);
    const potY = -67 + 2 * sin(t * 3) * (1 - pour);
    const fill = smooth(3.1, 3.35, t) * smooth(0, 0.2, 3.98 - t);
    if (fill) {
      const base = potY + 8;
      const end = mix(base, -27, fill);
      line(graphite, 1.8, 20, base, 21, end);
      oval(21, end, 1.6, 2.2, graphite);
    }
    if (size) {
      local(43, potY, -0.73 * pour, size);
      utahTeapot(2 * PI * smooth(0.55, 2.6, t));
      ctx.restore();
    }
    const cx = p.far[0] - 3,
      cy = p.far[1] - 14 + p.bob;
    local(cx, cy, 0, smooth(0, 0.4, t) * smooth(0, 0.4, duration - t));
    ctx.scale(-1, 1);
    cup(0, 0, -0.65 * sip);
    if (t > 4 && t < 5) {
      const f = sin(PI * (t - 4));
      line(grey, 1, -1, -5, -2, -5 - 4 * f, 0, -5 - 8 * f);
    }
    ctx.restore();
  }

  function cube(t) {
    const corners = [];
    for (let i = 0; i < 8; i++) {
      const a = t * 1.6;
      const x = i & 1 ? 6 : -6,
        y = i & 2 ? 6 : -6,
        z = i & 4 ? 6 : -6;
      const depth = z * cos(a) - x * sin(a);
      corners.push([x * cos(a) + z * sin(a), y * 0.88 - depth * 0.46, depth * 0.88 + y * 0.46]);
    }
    corners.forEach(([x, y, d], i) => {
      for (const mask of [1, 2, 4]) {
        if (i & mask) continue;
        const [u, v, w] = corners[i | mask];
        line(d + w < 0 ? "#a5a9b5" : ink, 1, x, y, u, v);
      }
    });
  }

  // Sample the pot and three leaves in 3D. Points travel from the real
  // plant to a rotating miniature above Simon's outstretched hand.
  const fern = [];
  for (let i = 0; i < 12; i++) {
    const a = (2 * PI * i) / 12;
    for (const h of [0, 3, 6]) {
      const r = 4 + h * 0.25;
      fern.push([r * cos(a), h, r * sin(a)]);
    }
  }
  for (let leaf = 0; leaf < 3; leaf++) {
    const a = (leaf * 2 * PI) / 3;
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      const r = u * (leaf === 0 ? 3 : 10);
      const h = 6 + u * (leaf === 0 ? 17 : 12) + 2 * sin(u * PI);
      for (const side of [-1, 0, 1]) {
        const w = side * 3 * sin(PI * u);
        fern.push([r * cos(a) - w * sin(a), h, r * sin(a) + w * cos(a)]);
      }
    }
  }

  function scan(t, shutter) {
    if (shutter) {
      local(-18, -28, 0.24, shutter);
      box(-4, -7, 7, 4, 1);
      box(-8, -5, 16, 10, 2);
      oval(-1, 0, 4, 4, paper);
      oval(-1, 0, 2.7, 2.7);
      oval(-2, -0.8, 0.85, 0.85, paper);
      ctx.restore();
      const flash = 1 - smooth(0, 0.22, abs(t - 1));
      if (flash) {
        local(-25, -36, 0, flash);
        draw("M-7 0L-2 -2L0 -8L2 -2L7 0L2 2L0 8L-2 2Z", ink);
        ctx.restore();
      }
    }
    if (t < 1) return;
    const angle = (t - 1) * 1.8 + gazeX;
    const c = cos(angle),
      s = sin(angle);
    ctx.save();
    ctx.globalAlpha = smooth(1, 1.3, t) * smooth(0, 0.48, duration - t);
    for (const [u, h, v] of fern) {
      const depth = u * s + v * c;
      const f = smooth(1 + h * 0.024, 2 + h * 0.024, t);
      const px = mix(11 - x + u, 29 + u * c - v * s, f);
      const py = mix(-h, -39 - h + depth * 0.26, f) - sin(f * PI) * (57 + v * 1.1);
      oval(px, py, 0.82, 0.82, depth > 0 ? ink : grey);
    }
    ctx.restore();
  }

  // The robot and Simon's raised hand meet relative to the desk.
  function assistant(t, { flight, highFive }) {
    const size = smooth(1, 1.5, t) * smooth(0.15, 0.65, duration - t);
    if (!size) return;
    const hop = sin(PI * flight);
    const hover = (1 - highFive) * sin(t * 5);
    const botX = mix(40, -43, ease(flight)) + 1.5 * highFive;
    const botY = -40 - 50 * hop + 2 * hover - 8 * (size - flight);
    local(botX, botY, hop * (t < 4 ? -0.25 : 0.25), size);
    line(ink, 1.4, 0, -6, 0, -11);
    oval(0, -11, 1.9, 1.9);
    box(-12, -4, 24, 7, 2, graphite);
    box(-10.5, -8, 21, 16, 5.5);
    box(-9, -6.5, 18, 13, 4, paper);
    box(-7.3, -4.8, 14.6, 9.3, 3);
    for (const side of [-1, 1]) {
      const eye = side * 3;
      if (t > 3.32 && t < 4) line(paper, 1.3, eye - 1.6, 0.6, eye, -1.1, eye + 1.6, 0.6);
      else oval(eye, 0, 1.15, 2, paper);
    }
    box(-5, 8, 10, 3, 1.5, graphite);
    line(grey, 1.3, -2, 13, 2, 13);
    oval(-12, 8 + hover, 2.4, 3);
    oval(12 + 3 * highFive, 9 - highFive, 2.6, 3.2);
    ctx.restore();
    const spark = 1 - smooth(0.05, 0.3, abs(t - 3.5));
    if (spark) {
      local(-24, -37, 0, spark);
      line(ink, 1.5, -3, -1, -5, -4);
      line(ink, 1.5, 0, -2, 0, -7);
      line(ink, 1.5, 3, -1, 5, -4);
      ctx.restore();
    }
  }

  function paperPlane(t) {
    if (t <= 1.6) return;
    // Follow the same arc for the folded plane and its fading trail.
    const apex = -min(159, height - 8);
    function position(u) {
      const v = 1 - u;
      return [
        v ** 3 * (desk - 23) + 3 * v * v * u * (14 - desk) + 3 * v * u * u * (width - 20) + u ** 3 * (desk + 37),
        -34 * v ** 3 + 3 * u * v * apex - 39 * u ** 3,
      ];
    }

    const flight = clamp((t - 2.35) / 3);
    const [px, py] = position(flight);
    const [nx, ny] = position(flight + 0.001);
    const fold = smooth(1.7, 2.2, t);
    ctx.save();
    ctx.globalAlpha = smooth(0, 0.35, duration - t);
    for (let i = 1; i <= 9 && i * 0.021 < flight; i++) {
      const [tx, ty] = position(flight - i * 0.021);
      oval(tx, ty, 1 - i * 0.07, 1 - i * 0.07, grey);
    }
    local(px, py, Math.atan2(ny - py, nx - px) * fold, smooth(1.6, 1.88, t) * smooth(0, 0.1, 1 - flight));
    if (fold < 0.5) {
      box(-6, -8, 12, 16, 1);
      box(-5, -7, 10, 14, 0.5, paper);
      for (const row of [-4, -1, 2]) line(graphite, 0.9, -3, row, 3, row);
    } else {
      draw("M-10 -7 L12 0 L-10 7 L-6 0Z", paper, ink, 1.3);
      draw("M-6 0 L12 0 L-7 3Z", ink);
    }
    ctx.restore();
    ctx.restore();
  }

  // Local coordinates face right. Pose offsets are blended during sitting,
  // walking and landing, so the feet stay on the ground.
  function body(p) {
    const { sit, bob, lean, step, stride, lift, sway } = p;
    const hip = -14 + sit * 4 + p.squat;
    for (const side of [1, -1]) {
      // The planted foot moves back at the exact speed of the torso.
      const phase = (step + (side < 0 ? 1 : 0)) % 2;
      const reach = phase < 1 ? 0.5 - phase : -cos(PI * (phase - 1)) * 0.5;
      const rise = max(0, -sin(phase * PI)) * stride;
      const kneeX = mix(side * 3, reach * 7 + 3 + 3 * rise, stride) + sit * 6 + p.squat * side;
      const footX = mix(side * 4.2, reach * p.stepLength, stride) + sit * 6 + sway + lift * side * 2;
      const footY = -2.7 - rise * 5 - lift * (1 + sin(phase * PI)) * 2;
      const tint = side === 1 ? graphite : ink;
      line(tint, 5.2, side * 3, hip, kneeX, hip * 0.6 - 1, footX, footY);
      local(footX, footY, lift * 0.44 + rise * cos(PI * phase) * -0.54);
      box(-3, -2.2, 8.8, 4.6, 2.1, ink);
      line(grey, 0.75, -1.7, 1.8, 4.3, 1.8);
      ctx.restore();
    }

    local(0, hip + bob, lean);
    const hand = ([x, y]) => {
      oval(x, y, 3.05, 3.2);
      oval(x, y, 1.85, 2, paper);
    };
    const arm = (side, [x, y, ex, ey]) => {
      const tint = side > 0 ? graphite : ink;
      if (p.mood === "cross") line(grey, 6.5, ex, ey, x, y);
      line(tint, 5.2, side * 5, -10, ex, ey, x, y);
      line(graphite, 3.8, mix(ex, x, 0.7), mix(ey, y, 0.7), x, y);
    };
    const armsInFront = p.mood === "cross" || p.vr || p.sheet || state === "basket" || state === "teapot";
    if (!armsInFront) {
      arm(1, p.far);
      hand(p.far);
    }
    draw("M-6 -13 Q-10 -10 -8 2 Q0 4 8 2 Q9 -10 6 -13 Q0 -17 -6 -13Z", ink);
    draw("M-7 0 Q0 1.5 7 0 M-5 -13 Q0 -9 5 -13", null, graphite, 1.4);
    line(ink, 9, 0, -13, 0, -19);
    local(0, -31 + p.nod, p.tilt, 0.94);
    portrait(p);
    ctx.restore();
    if (armsInFront) arm(1, p.far);
    arm(-1, p.near);
    if (p.vr) headset(p);
    if (p.sheet) {
      local(p.sheet.x, p.sheet.y);
      article(p.sheet.size, p.sheet.angle);
      ctx.restore();
    }
    if (armsInFront) hand(p.far);
    hand(p.near);
    if (p.balls) {
      for (const [bx, by, size, color] of p.balls) {
        local(bx, by, 0, size);
        oval(0, 0, 4.9, 4.9, paper);
        oval(0, 0, 4.1, 4.1, color);
        oval(-1.3, -1.5, 1.1, 0.9, paper, -0.6);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function effects(p, t) {
    if (p.puzzled) {
      local(21, -65 - 2 * p.puzzled, 0.18, p.puzzled);
      draw("M-4 -3C-4 -10 5 -10 4 -4C4 -1 0 -2 0 2", null, graphite, 2);
      oval(0, 6, 1.25, 1.25, graphite);
      ctx.restore();
    }
    if (p.mood === "sleep") {
      for (let i = 0; i < 3; i++) {
        const f = (t * 0.42 + i / 3) % 1;
        local(16 + sin(f * 3) * 6, -58 - 26 * f, -0.2, 1.2 - 0.5 * f);
        ctx.globalAlpha = sin(PI * f);
        line(graphite, 1.4, -2, -2, 2, -2, -2, 2, 2, 2);
        ctx.restore();
      }
    }
    if (p.mood === "shock") {
      local(-17, -62, -0.3);
      line(ink, 1.7, 0, 0, 0, -5);
      oval(0, 3, 1, 1);
      ctx.restore();
    }
    if (p.mood === "cross") {
      local(-16, -59, -0.3, 1 + 0.1 * sin(t * 9));
      draw("M-4 -1 Q-1 -1 -1 -4 M1 -4 Q1 -1 4 -1 M4 1 Q1 1 1 4 M-1 4 Q-1 1 -4 1", null, graphite, 1.45);
      ctx.restore();
    }
    if (state === "cube") {
      local(28, -39 + sin(t * 3) * 2, 0, min(smooth(0, 0.45, t), smooth(0, 0.4, duration - t)));
      cube(t);
      ctx.restore();
    }
    if (state === "land" && t < 0.44) {
      ctx.save();
      const f = t / 0.44;
      ctx.globalAlpha = 1 - f;
      for (const side of [-1, 1]) {
        oval(side * (12 + f * 10), -3 - sin(PI * f) * 3, 3 + f, 2, "#b2b4b8");
        oval(side * (10 + f * 7), -4 - f * 8, 1.3, 1.3, grey);
      }
      ctx.restore();
    }
  }

  let width = 0,
    height = 0,
    desk = 0,
    x = 0,
    y = 0,
    direction = 1;
  const actions = {
    hello: 2.3,
    juggle: 5,
    sit: 0.48,
    vr: 6.4,
    cube: 5,
    scan: 5.5,
    assistant: 6,
    plane: 5.6,
    stretch: 2.5,
    ponder: 3.1,
    water: 6.4,
    basket: 4.8,
    read: 5.6,
    teapot: 6.6,
  };
  let time = 0,
    start = 0,
    state = "hello",
    duration = actions.hello,
    nextBlink = 1.6;
  let walkFrom,
    destination,
    stepLength = 14,
    nextState,
    seatFrom = 0;
  let drag = null,
    speed = 0,
    swing = 0,
    tiltSpeed = 0;
  let gazeX = 0,
    gazeY = 0,
    pointer = null;
  let taps = 0,
    lastTap = -Infinity,
    lastWasTouch = false;
  let lastActivity = "hello";
  let penultimateActivity = null;
  let canFollowUp = true; // The opening wave counts as the first activity.
  let justLeftDesk = false;
  let ride = null;
  let paused = reduced.matches,
    visible = false,
    frameId,
    lastFrame;

  // With nextWeight's desk and repeat restrictions, the assistant needs a
  // higher weight to match hello, scan, VR and cube at 6.8% each over time.
  const activityWeights = {
    work: 18.742,
    stretch: 9.888,
    ponder: 9.319,
    read: 10,
    hello: 9.253,
    juggle: 7.105,
    water: 7.105,
    basket: 30.685,
    teapot: 7.105,
    scan: 9.253,
    vr: 9.253,
    assistant: 12.713,
    plane: 12.305,
    cube: 9.253,
    nap: 7.921,
  };
  const atLaptop = (action) => action === "assistant" || action === "plane";
  const usesDesk = (action) => action === "work" || action === "nap" || atLaptop(action);

  function rememberActivity(action) {
    // Only the first activity in a sequence can trigger another one.
    canFollowUp = state === "idle" || state === "tap";
    penultimateActivity = lastActivity;
    lastActivity = action;
  }

  function nextWeight(name, weight) {
    if (name === lastActivity || name === penultimateActivity) return 0;
    if (usesDesk(lastActivity) && usesDesk(name)) return 0;
    if (name === "basket") {
      if (!justLeftDesk || !usesDesk(lastActivity) || lastActivity === "nap") return 0;
      return lastActivity === "plane" ? weight * 0.5 : weight;
    }
    if (name === "stretch" && justLeftDesk) return weight * (lastActivity === "nap" ? 3 : 1.75);
    if (name === "ponder" && lastActivity === "read") return weight * 2;
    if (name === "work" && lastActivity === "ponder") return weight * 1.6;
    return weight;
  }

  function chooseActivity() {
    const choices = Object.entries(activityWeights)
      .map(([name, weight]) => [name, nextWeight(name, weight)])
      .filter(([, weight]) => weight > 0);
    let roll = between(
      0,
      choices.reduce((sum, [, weight]) => sum + weight, 0)
    );
    for (const [name, weight] of choices) {
      if (roll < weight) return name;
      roll -= weight;
    }
    return choices[choices.length - 1][0];
  }

  function seated() {
    const t = time - start;
    if (atLaptop(state)) return mix(seatFrom, 1, smooth(0, 0.45, t));
    if (state === "sit") return smooth(0, duration, t);
    if (state === "stand") return 1 - smooth(0, duration, t);
    return seatFrom;
  }

  function begin(action, seconds = Infinity) {
    const wasIdle = state === "idle";
    seatFrom = seated();
    // Selecting a desk activity is not enough: he might be picked up on the way.
    if (action !== "tap") justLeftDesk = state === "stand" && action === "idle";
    start = time;
    state = action;
    duration = seconds;
    if (action === "held" || action === "fall" || action === "walk" || action === "scan") seatFrom = 0;
    if (action === "idle" || action === "work") seatFrom = Math.round(seatFrom);
    if (wasIdle) syncMotion();
  }

  function walkTo(target, after) {
    walkFrom = x;
    destination = target;
    nextState = after;
    const distance = abs(target - x);
    const steps = max(1, Math.round(distance / 14));
    stepLength = distance / steps;
    direction = target >= x ? 1 : -1;
    begin("walk", steps * 0.32);
  }

  // Reuse the same props and hand positions after a window resize.
  function activityX(action) {
    if (action === "sit" || atLaptop(action)) return desk;
    if (action === "scan" || action === "water") return 56;
    if (action === "basket") return desk - 6;
    if (action === "teapot") return 40;
    if (action === "juggle") return desk / 2 + 14;
    return null;
  }

  function wander() {
    const action = chooseActivity();
    rememberActivity(action);
    const next = action === "work" || action === "nap" ? "sit" : action;
    walkTo(activityX(next) ?? between(40, max(41, desk * 0.48)), next);
  }

  function scene(action) {
    if (drag || state === "held" || state === "fall") return false;
    rememberActivity(action);
    taps = 0;
    const target = activityX(action);
    if (paused || abs(target - x) < 1) {
      direction = 1;
      x = target;
      begin(action, actions[action]);
      if (paused) {
        start -= 3.5;
        paint();
      }
    } else walkTo(target, action);
    return true;
  }

  function advance() {
    switch (state) {
      case "tap":
        wander();
        break;
      case "hello":
      case "ponder":
        if (canFollowUp) wander();
        else begin("idle");
        break;
      case "walk":
        x = destination;
        direction = 1;
        begin(nextState, actions[nextState]);
        break;
      case "sit":
        begin("work", between(7, 12));
        break;
      case "work":
        if (lastActivity === "nap") begin("sleep", between(12, 21));
        else begin("coffee", 3.2);
        break;
      case "coffee":
        begin("burst", 2.4);
        break;
      case "burst":
      case "assistant":
      case "plane":
      case "wake":
        begin("stand", 0.55);
        break;
      case "sleep":
        begin("wake", 1.3);
        break;
      case "land":
        begin("cross", 2.3);
        break;
      default:
        if (seated() > 0.5) begin("stand", 0.55);
        else begin("idle");
    }
  }

  function animate(dt) {
    time += dt;
    if (time > nextBlink + 0.2) nextBlink = time + between(2.4, 5.1);
    if (ride) {
      if (ride.update(dt)) finishRide();
      return;
    }
    if (time >= start + duration) advance();
    if (state === "walk") {
      const f = clamp((time - start) / duration);
      x = mix(walkFrom, destination, f);
    }
    if (state === "fall") {
      speed += dt * 1050;
      y += dt * speed;
      if (y >= 0) {
        y = 0;
        swing = tiltSpeed = 0;
        begin("land", 0.9);
      }
    }
    if (state === "held" || state === "fall") {
      tiltSpeed += (-swing * 80 - tiltSpeed * 8) * dt;
      swing = clamp(swing + tiltSpeed * dt, -0.45, 0.45);
    }
    const tracking = pointer && time - pointer.seen < 2.1;
    const targetX = tracking ? clamp((pointer.x - x) / 65, -1, 1) * direction : sin(time * 0.95) * 0.23;
    const targetY = tracking ? clamp((pointer.y - y + 45) / 62, -1, 1) : 0;
    gazeX += (targetX - gazeX) * min(1, dt * 10);
    gazeY += (targetY - gazeY) * min(1, dt * 10);
  }

  function pose(t) {
    const sit = seated();
    const step = t / 0.32;
    const phase = step * PI;
    const stride = state === "walk" ? min(1, t * 10, (duration - t) * 10) : 0;
    const breathe = sin(time * 2.9);
    const p = {
      sit,
      stride,
      step,
      stepLength,
      lift: 0,
      sway: 0,
      squat: 0,
      wink: 0,
      sip: 0,
      mood: "smile",
      look: gazeX,
      pitch: gazeY,
      tilt: gazeX * 0.055,
      lean: 0,
      nod: 0,
      bob: 0.48 * breathe,
      blink: sin(PI * clamp((time - nextBlink) / 0.19)),
      near: [-10, -1, -10, -6],
      far: [10, -1, 10, -6],
    };
    const f = min(smooth(0, 0.35, t), smooth(0, 0.32, duration - t));
    if (sit) {
      p.lean = sit * 0.21;
      if (state !== "wink" && state !== "surprise" && state !== "cross") {
        p.look = mix(p.look, 0.9, sit);
        p.pitch = mix(p.pitch, 0.4, sit);
      }
      p.near = [-10 + 27 * sit, -1 - 14 * sit, 0, -4];
      p.far = [10 + 11 * sit, -1 - 13 * sit, 12, -7];
    }
    switch (state) {
      case "water": {
        p.pour = smooth(0, 0.65, t) * smooth(0, 0.65, 2.95 - t);
        p.growth = smooth(1.95, 3.55, t) * smooth(0.25, 2.35, duration - t);
        p.bloom = smooth(3.35, 3.95, t) * smooth(0.2, 0.95, duration - t);
        p.drift = smooth(4, 6.25, t);
        p.near = [-10 - 6 * p.pour, -1 - 15 * p.pour, -14, -6];
        p.lean = -0.055 * p.pour;
        p.tilt = f * (0.12 - 0.28 * p.growth);
        p.pitch = f * mix(1 - p.growth, -1, smooth(4, 4.9, t));
        p.look = f * mix(-1, 1, p.drift);
        break;
      }
      case "basket": {
        const crumple = smooth(0.55, 1.35, t);
        const aim = smooth(1.38, 2.03, t);
        const shot = smooth(2.06, 2.35, t);
        const lower = smooth(2.48, 3.18, t);
        const arc = clamp((t - 2.35) / 1.12);
        const cheer = smooth(3.45, 3.7, t) * smooth(0.3, 0.7, duration - t);
        p.crumple = crumple;
        p.throwX = -2 - 16 * aim - 6 * shot;
        p.throwY = -19 - 8 * aim - 15 * shot;
        p.squat = 3 * aim * (1 - shot);
        p.bob = -3 * cheer;
        p.near = [
          mix(-10, p.throwX - 8 + 8 * crumple, f * (1 - lower)) - 6 * cheer,
          mix(-1, p.throwY + 12 - p.squat + 6 * crumple, (1 - lower) * f) - 19 * cheer,
          -14,
          -6 - 7 * shot * (1 - lower) - 5 * cheer,
        ];
        p.far = [10 - 8 * crumple * (1 - aim) + 6 * cheer, -1 - 6 * f * (1 - aim) - 20 * cheer, 12, -7 - 5 * cheer];
        p.look = -f * aim;
        p.pitch = f * (0.6 - 1.6 * shot * (1 - arc) - sin(PI * arc));
        p.tilt = -0.15 * aim * f;
        p.mood = t < 3.4 ? "focus" : "smile";
        break;
      }
      case "read": {
        const turn = smooth(1.75, 2.52, t);
        const puzzled = smooth(2.55, 2.95, t) * smooth(0.35, 1, duration - t);
        const lower = smooth(0, 0.6, duration - t);
        const scratch = sin(16 * t) * puzzled;
        p.sheet = { size: f, angle: PI * turn + 0.12 * puzzled, x: 6 * puzzled, y: -6 * f };
        p.puzzled = puzzled;
        p.near = [-10 - 4 * puzzled, -1 - 5 * f - 31 * puzzled + 2 * scratch, -13 - 7 * puzzled, -5 - 12 * puzzled];
        p.far = [10 + 6 * puzzled, -1 - 5 * f, 13, -5];
        p.pitch = lower * (1 - 1.7 * puzzled);
        p.look = 0.56 * sin(6 * t) * (1 - puzzled) - 0.6 * puzzled;
        p.tilt = 0.15 * turn * f + 0.08 * puzzled;
        p.mood = t < 4.7 ? "focus" : "smile";
        break;
      }
      case "teapot": {
        p.pour = smooth(2.5, 3.08, t) * smooth(0, 0.5, 4.49 - t);
        p.sip = smooth(4.68, 5.25, t) * smooth(0.45, 1.02, duration - t);
        p.far = [10 + 14 * f - 17 * p.sip, -1 - 10 * f - 6 * p.sip, 12, -6];
        p.look = f * (1 - p.sip);
        p.pitch = f * (-1 + 1.6 * p.pour);
        p.blink = max(p.blink, p.sip);
        p.tilt = -0.16 * p.sip;
        break;
      }
      case "juggle":
        juggle(p, t, f);
        break;
      case "idle":
        // Leave a neutral, open-eyed pose on the canvas between activities.
        p.look = p.pitch = p.tilt = p.bob = p.blink = 0;
        break;
      case "tap":
        // Acknowledge the first tap without walking away from a second one.
        p.nod = 2 * sin((PI * t) / duration);
        break;
      case "hello":
      case "wink": {
        const wave = sin(t * 12) * 0.4;
        const a = (2.72 + wave) * f;
        p.tilt = 0.105 * f;
        p.near = [-10 - f * 6 - sin(a) * 10, -9 + cos(a) * 8 - 6 * f, -10 - f * 6, -8 - 6 * f];
        if (state === "wink") {
          p.wink = smooth(0.08, 0.27, t) * smooth(0.12, 0.28, 0.86 - t);
          p.look = p.pitch = 0;
          p.tilt = -0.18 * f;
          p.nod = f;
        }
        break;
      }
      case "walk":
        p.look = 0.9;
        p.lean = 0.09 * stride;
        p.bob = -abs(sin(phase)) * 1.65 * stride;
        p.tilt = cos(phase) * 0.07;
        p.near = [-10 + stride * (4 + cos(phase) * 10), -1 - abs(cos(phase)) * 2, -7 + cos(phase) * 4, -5];
        p.far = [10 - stride * (3 + cos(phase) * 9), -2, 7 - cos(phase) * 4, -6];
        break;
      case "scan": {
        const camera = smooth(0.2, 0.6, t) * smooth(0.1, 0.45, 2 - t);
        p.shutter = camera;
        const hand = smooth(1.2, 2.0, t) * smooth(0, 0.45, duration - t);
        p.look = mix(-1, 1, hand);
        p.pitch = mix(1, -0.4, hand);
        p.tilt = -0.18 * camera;
        p.near = [-10 - 6 * camera, -1 - 9 * camera, -12, -6];
        p.far = [10 + 16 * hand, -1 - 12 * hand, 12, -5];
        p.blink = max(p.blink, 1 - smooth(0.02, 0.13, abs(t - 1)));
        break;
      }
      case "plane":
      case "assistant":
      case "burst":
      case "work": {
        if (state === "plane" && t > 1.45) {
          const launch = smooth(1.45, 1.85, t) * smooth(0, 0.6, 3 - t);
          p.lean *= 1 - launch;
          p.near = [17 - 37 * launch, -15 - 5 * launch, -13 * launch, -7];
          p.look = mix(-1, 1, smooth(3.2, 4.7, t));
          p.pitch = -sin(PI * smooth(2.2, 5.4, t));
          p.tilt = 0.23 * p.look;
          break;
        }
        if (state === "assistant" && t > 1) {
          p.flight = smooth(1.65, 2.95, t) * (1 - smooth(4.35, 5.55, t));
          p.highFive = 1 - smooth(0.04, 0.31, abs(t - 3.5));
          const reach = smooth(2.63, 3.16, t) * smooth(0, 0.5, 4.2 - t);
          p.lean *= 1 - p.flight;
          p.near = [17 - 34 * reach - 5 * p.highFive, -15 - 7 * reach + 9 * sin(PI * reach), -13 * reach, -5 - 4 * reach];
          p.look = mix(0.9, -1, p.flight);
          p.pitch = 0.4 * (1 - p.flight) - sin(PI * p.flight);
          p.tilt = 0.11 * p.look;
          p.bob *= 1 - p.highFive;
          break;
        }
        const fast = state === "burst";
        const think = fast ? 0 : smooth(0.52, 0.96, -sin(t * 2.2));
        const stroke = (1 - think) * sin(t * (fast ? 39 : 25));
        if (fast) p.bob += 0.5 * sin(t * 24);
        p.mood = "focus";
        p.tilt = 0.055 + 0.035 * sin(t * 4);
        p.near = [mix(17, 3, think), -15 - stroke * 1.35 - think, -7 * think, -4 - 3 * think];
        p.far[1] += stroke * 1.35;
        p.nod = think * 1.2;
        break;
      }
      case "coffee":
        p.sip = smooth(0.55, 1.18, t) * smooth(0.55, 1.18, duration - t);
        p.mug = true;
        p.near = [17 - 13 * f, -15 - 6 * p.sip, -3, -5];
        p.tilt = -p.sip * 0.25;
        p.blink = max(p.blink, p.sip);
        break;
      case "sleep":
      case "wake": {
        const asleep = state === "sleep" ? smooth(0, 1.3, t) : 1 - smooth(0, 0.4, t);
        p.mood = asleep > 0.6 ? "sleep" : "shock";
        p.blink = asleep;
        p.lean += asleep * (0.26 + 0.018 * sin(2 * t));
        p.nod = asleep * 4.5;
        p.tilt += asleep * 0.48;
        p.near = [17 - 12 * asleep, -15, -3, -8];
        p.far = [21 - 8 * asleep, -14 - 4 * asleep, 12, -10];
        break;
      }
      case "vr": {
        // Reverse the same hand movement to take the headset off.
        const edge = min(t, duration - t);
        const size = smooth(0, 0.3, edge);
        const lift = smooth(0.28, 1, edge);
        const explore = smooth(1.05, 1.62, edge);
        const turn = explore * sin((t - 1.15) * 2.35);
        p.vr = { size, lift, turn };
        p.look = turn;
        p.tilt = 0.15 * turn;
        p.lean = 0.12 * turn;
        p.nod = 2 * sin(PI * lift) + explore * 1.4 * cos(t * 3);
        p.blink = max(p.blink, sin(PI * lift));
        const gripX = mix(10, 15, size);
        const gripY = mix(-1, -6, size) - 23 * lift + p.nod;
        const elbow = 10 + 6 * lift - 3 * explore;
        const elbowY = -6 - 8 * lift + 6 * explore;
        p.near = [mix(-gripX, -17 + 5 * turn, explore), mix(gripY, -17 + 5 * turn, explore), -elbow, elbowY];
        p.far = [mix(gripX, 17 + 5 * turn, explore), mix(gripY, -17 - 5 * turn, explore), elbow, elbowY];
        break;
      }
      case "cube":
        p.look = 0.97;
        p.pitch = 0.3;
        p.tilt = -0.08;
        p.far = [10 + 14 * f, -1 - 10 * f, 13, -5];
        break;
      case "stretch":
        p.tilt = f * 0.15 * cos(t * 4);
        p.lean = f * 0.15 * sin(t * 3);
        p.far = [10 + 8 * f, -1 - 18 * f + f * sin(t * 6) * 4, 14, -10];
        p.near = [-10 - f * 8, -1 - f * 19 - f * sin(t * 5) * 4, -14, -9];
        break;
      case "ponder":
        p.tilt = -f * 0.13;
        p.look = 0.4;
        p.pitch = -0.5;
        p.near = [-10 - 4 * f, -1 - f * (32 + sin(t * 14) * 2), -11 - 8 * f, -8 - 8 * f];
        break;
      case "held":
      case "fall": {
        p.mood = "shock";
        p.lift = 1;
        p.sway = sin(t * 13) * 4;
        p.tilt = -swing * 0.65;
        p.near = [-16, -9 + sin(t * 15) * 6, -11, -7];
        p.far = [16, -9 - sin(t * 15) * 6, 11, -7];
        break;
      }
      case "land":
        p.squat = 6 * sin(PI * clamp(t / 0.4));
        p.blink = 1 - smooth(0.22, 0.38, t);
        p.mood = "focus";
        p.near = [5 - abs(sin(t * 12)) * 6, -7, -11, -4];
        p.tilt = sin(PI * t) * 0.2;
        break;
      case "cross":
      case "escape":
        p.mood = "cross";
        p.tilt = -0.14;
        p.near = [6, -8, -9, -3];
        p.far = [-6, -8, 9, -3];
        break;
      case "surprise":
        p.mood = "shock";
        p.bob = -sin(PI * clamp(t / 0.4)) * 5;
        p.far = [15, -15, 11, -8];
        p.near = [-15, -15, -11, -8];
        break;
    }
    return p;
  }

  function paint() {
    ctx.clearRect(0, -height, width, height);
    const t = time - start;
    const p = pose(t);
    if (ride) {
      ride.paint(width, height, x, p, paused);
      return;
    }
    studio(p.sit, p.mug, p.growth);
    oval(x, -1, max(4, 14 + y * 0.025), 1.35, ink + "26");
    local(x, y);
    ctx.scale(direction, 1);
    ctx.translate(0, -42);
    ctx.rotate(swing * direction);
    ctx.translate(0, 42);
    body(p);
    if (p.mug) {
      // Bring the cup around the screen, then take a sip.
      const reach = smooth(0, 0.55, t) * smooth(0, 0.55, duration - t);
      cup(50 - 36 * reach - 5 * p.sip, -24 - 5 * sin(reach * PI) - 5 * p.sip, p.sip * 0.68);
    }
    effects(p, t);
    if (state === "water") waterPlant(p, t);
    if (state === "basket") wastebasket(p, t);
    if (state === "teapot") tea(p, t);
    if (state === "scan") scan(t, p.shutter);
    if (state === "assistant") assistant(t, p);
    ctx.restore();
    if (state === "plane") paperPlane(t);
    const position = `translate(${x - 22}px, ${height + y - 66}px)`;
    if (actor.style.transform !== position) actor.style.transform = position;
  }

  function tick(now) {
    if (now - lastFrame >= 1000 / 60 - 1) {
      animate(min((now - lastFrame) / 1000, 0.05));
      paint();
      lastFrame = now;
    }
    if (state === "idle") syncMotion();
    else frameId = requestAnimationFrame(tick);
  }

  function syncMotion() {
    cancelAnimationFrame(frameId);
    const stopped = paused || state === "idle";
    if (!stopped && !room.hidden && visible && !document.hidden) {
      lastFrame = performance.now();
      frameId = requestAnimationFrame(tick);
    }
    motion.toggleAttribute("data-paused", paused);
    motion.setAttribute("aria-label", stopped ? "Play animation" : "Pause animation");
    motion.querySelector("path").setAttribute("d", stopped ? "M2 1L11 6L2 11Z" : "M2 1h3v10H2zM7 1h3v10H7z");
    if (ride && !room.hidden) paint();
  }

  function fit() {
    const intro = room.parentElement.getBoundingClientRect();
    const available = Math.floor(intro.bottom - profile.getBoundingClientRect().bottom - 5);
    room.hidden = !desktop.matches || available < 115;
    if (!room.hidden) {
      room.style.height = available + "px";
      const size = room.getBoundingClientRect();
      const ratio = clamp(devicePixelRatio, 2, 3);
      canvas.width = Math.round(size.width * ratio);
      canvas.height = Math.round(size.height * ratio);
      x = width ? (x * size.width) / width : size.width * 0.34;
      width = size.width;
      height = size.height;
      desk = width - 61;
      if (state === "walk") walkTo(activityX(nextState) ?? clamp(destination, 36, desk - 26), nextState);
      else if (seated() > 0) x = desk;
      else x = activityX(state) ?? x;
      x = clamp(x, 29, width - 29);
      y = max(80 - height, y);
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, canvas.height);
      ctx.lineJoin = ctx.lineCap = "round";
      paint();
    }
    syncMotion();
  }

  // Only load the game when someone discovers it. It shares the room's
  // animation clock, so pausing or leaving the page also stops the ride.
  async function startRide() {
    begin("escape");
    const request = start;
    try {
      const { createRide } = await import(room.dataset.rideSrc);
      if (state !== "escape" || request !== start) return;
      ride = createRide({ ctx, ink, graphite, grey, paper, line, oval, draw, box, local, portrait, studio, body, smooth, clamp, mix }, status);
    } catch {
      if (state === "escape" && request === start) begin("cross", 1.2);
      return;
    }
    room.setAttribute("data-riding", "");
    plant.hidden = laptop.hidden = true;
    exitRide.hidden = false;
    actor.style.transform = "";
    actor.setAttribute("aria-label", "Jump over obstacles. Hold for a longer jump. Escape ends the ride.");
    actor.removeAttribute("aria-describedby");
    if (!room.hidden) actor.focus({ preventScroll: true });
    paint();
  }

  function finishRide() {
    const refocus = document.activeElement === exitRide;
    ride = null;
    room.removeAttribute("data-riding");
    plant.hidden = laptop.hidden = false;
    exitRide.hidden = true;
    actor.setAttribute("aria-label", greeting);
    actor.setAttribute("aria-describedby", "mini-simon-help");
    if (refocus) actor.focus({ preventScroll: true });
    x = width * 0.34;
    direction = 1;
    seatFrom = 0;
    taps = 0;
    rememberActivity("hello");
    begin("hello", 1.6);
    paint();
  }

  function react(touch = false) {
    if (ride) {
      if (!paused) ride.jump();
      return;
    }
    if (state === "fall" || state === "held" || state === "escape") return;
    const now = performance.now();
    taps = touch === lastWasTouch && now - lastTap < 2000 ? taps + 1 : 1;
    lastTap = now;
    lastWasTouch = touch;
    if (touch && taps === 1 && !paused) begin("tap", 0.32);
    else if (state === "sleep") begin("wake", 1.3);
    else if (taps >= 4) {
      taps = 0;
      startRide();
      return;
    } else if (taps === 3) begin("cross", 2);
    else if (taps === 2) begin("surprise", 0.85);
    else begin("wink", 1.4);
    if (paused) {
      start -= 0.55;
      paint();
    }
  }

  function hold(px, py) {
    if (state !== "held") begin("held");
    const dx = clamp(px, 29, width - 29) - x;
    tiltSpeed = clamp(tiltSpeed + dx * 0.38, -6, 6);
    x += dx;
    y = clamp(py, 80 - height, 0);
    if (paused) paint();
  }

  function release() {
    if (ride) ride.release();
    drag = null;
    if (state !== "held") return;
    speed = 0;
    begin("fall");
    if (paused) {
      y = swing = 0;
      begin("cross", 2);
      paint();
    }
  }

  actor.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    if (ride) {
      actor.focus({ preventScroll: true });
      actor.setPointerCapture(e.pointerId);
      if (!paused) ride.jump(true);
      return;
    }
    actor.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, fromX: x, fromY: y, moved: false };
  });
  actor.addEventListener("pointermove", (e) => {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    drag.moved = true;
    hold(drag.fromX + dx, drag.fromY + dy);
  });
  actor.addEventListener("pointerup", (e) => {
    if (ride) ride.release();
    if (drag?.id !== e.pointerId) return;
    if (!drag.moved && state !== "held") react(e.pointerType === "touch");
    release();
  });
  actor.addEventListener("lostpointercapture", release);
  actor.addEventListener("pointercancel", release);
  actor.addEventListener("click", (e) => {
    if (e.detail === 0) react();
  });
  actor.addEventListener("keydown", (e) => {
    if (ride) {
      if ([" ", "ArrowUp", "Enter"].includes(e.key)) {
        e.preventDefault();
        if (!paused && !e.repeat) ride.jump(true);
      }
      return;
    }
    if (e.key === "Escape") release();
    if (!e.key.startsWith("Arrow")) return;
    e.preventDefault();
    hold(x + ({ ArrowLeft: -12, ArrowRight: 12 }[e.key] || 0), y + ({ ArrowUp: -18, ArrowDown: 18 }[e.key] || 0));
  });
  actor.addEventListener("keyup", (e) => {
    if (ride && [" ", "ArrowUp", "Enter"].includes(e.key)) ride.release();
    if (e.key.startsWith("Arrow")) release();
  });
  actor.addEventListener("blur", release);
  room.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse" && !e.buttons && !paused && !drag && state === "idle") wander();
  });
  room.parentElement.addEventListener("pointermove", (e) => {
    if (room.hidden || paused || e.pointerType !== "mouse") return;
    const bounds = room.getBoundingClientRect();
    pointer = { x: e.clientX - bounds.left, y: e.clientY - bounds.bottom, seen: time };
  });
  room.addEventListener("keydown", (e) => {
    if (ride && e.key === "Escape") finishRide();
  });
  exitRide.addEventListener("click", finishRide);
  plant.addEventListener("click", () => scene("scan"));
  const laptopLabels = { assistant: laptop.title, plane: "Launch a paper plane" };
  let nextLaptopScene = "assistant";
  laptop.addEventListener("click", () => {
    if (!scene(nextLaptopScene)) return;
    nextLaptopScene = nextLaptopScene === "assistant" ? "plane" : "assistant";
    laptop.title = laptopLabels[nextLaptopScene];
    laptop.setAttribute("aria-label", laptop.title);
  });
  motion.addEventListener("click", () => {
    if (state === "idle") {
      paused = false;
      wander();
      return;
    }
    paused = !paused;
    syncMotion();
    if (ride && !paused) actor.focus({ preventScroll: true });
  });
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    syncMotion();
  });
  document.addEventListener("visibilitychange", syncMotion);
  const resize = new ResizeObserver(fit);
  resize.observe(profile);
  resize.observe(room.parentElement);
  desktop.addEventListener("change", fit);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }).observe(room);
  fit();
})();
