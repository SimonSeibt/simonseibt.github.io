// Distances stay in drawing units so resizing never changes the timing.
// Speed is in drawing units per second and changes at the two city markers.
const cities = [
  { name: "Nürnberg", speed: 100 },
  { name: "Fürth", speed: 112 },
  { name: "Erlangen", speed: 124 },
];
const section = 1200,
  finish = cities.length * section;
const route = [
  [245, "cone"],
  [470, "bollard"],
  [675, "pothole"],
  [885, "bin"],
  [1090, "rails"],
  [1305, "barrier"],
  [1502, "bags"],
  [1700, "posts"],
  [1880, "cover"],
  [2080, "door"],
  [2290, "cobbles"],
  [2490, "phone"],
  [2678, "cone"],
  [2875, "stroller"],
  [3070, "posts"],
  [3265, "door"],
  [3465, "pothole"],
];
// The same scale applies to the artwork and the tire collision checks.
const obstacleScale = 1.3;
// Half-width and height of each obstacle in the bike lane, before scaling.
const sizes = {
  cone: [6, 14],
  bollard: [4, 16],
  pothole: [12, 2],
  bin: [8, 19],
  rails: [11, 3],
  barrier: [6, 20],
  bags: [12, 14],
  posts: [14, 16],
  cover: [10, 4],
  door: [10, 22],
  cobbles: [14, 6],
  phone: [6, 26],
  stroller: [11, 19],
};
const wheel = 10,
  axle = 15,
  riderX = 44;
const { sin, cos, PI, abs, min, max } = Math;

export function createRide({ ctx, ink, graphite, grey, paper, line, oval, draw, box, local, portrait, studio, body, smooth, clamp, mix }, status) {
  let city = 0,
    distance = 0,
    stage = "mount",
    elapsed = 0;
  let flight = 0,
    lift = 0,
    velocity = 0,
    held = false;
  const tilt = () => -0.21 * sin(2 * PI * flight);
  const announce = () => {
    status.textContent = "Cycling through " + cities[city].name + ".";
  };
  announce();

  function jump(hold = false) {
    if (stage !== "race" || velocity || lift || distance > route.at(-1)[0]) return;
    held = hold;
    velocity = 152;
  }

  function release() {
    held = false;
  }

  function advanceJump(dt) {
    if (!velocity && !lift) return;
    // Holding the button softens gravity only on takeoff. Releasing it
    // mid-jump preserves the current velocity and gives a shorter arc.
    const gravity = held && velocity > 96 ? 205 : 280;
    lift += velocity * dt - (gravity * dt * dt) / 2;
    velocity -= gravity * dt;
    flight = clamp((152 - velocity) / 304);
    if (lift <= 0) lift = velocity = flight = 0;
  }

  function hit() {
    // Test both tires against each obstacle, with a little leeway at the edges.
    for (const [at, kind] of route) {
      const radius = sizes[kind][0] * obstacleScale;
      const height = sizes[kind][1] * obstacleScale;
      if (abs(at - distance) > axle + wheel + radius) continue;
      for (const side of [-1, 1]) {
        const dx = max(0, abs(at - distance - side * axle * cos(tilt())) - radius + 1);
        const dy = max(0, lift + wheel - side * axle * sin(tilt()) - height);
        if (dx * dx + dy * dy < (wheel - 1.5) ** 2) return true;
      }
    }
    return false;
  }

  function update(dt) {
    elapsed += dt;
    if (stage === "mount") {
      if (elapsed >= 1.75) {
        stage = "race";
        elapsed = 0;
      }
    } else if (stage === "race") {
      distance += cities[city].speed * dt;
      advanceJump(dt);
      if (hit()) {
        stage = "bump";
        status.textContent = "Oops! Back to the studio.";
        elapsed = 0;
      } else if (distance >= finish) {
        stage = "win";
        status.textContent = "Finish! You made it to Erlangen.";
        elapsed = 0;
      } else if (distance >= (city + 1) * section) {
        city++;
        announce();
      }
    } else return elapsed >= (stage === "bump" ? 0.72 : 2);
    return false;
  }

  function helmet(fastened = 1) {
    // The straps settle around the ear as the shell comes down.
    if (fastened > 0) {
      ctx.save();
      ctx.globalAlpha *= fastened;
      draw("M-17 -4 L-11 9 L-9 -8 M-11 9 Q-7 18 2 17", null, ink, 1.6);
      oval(-10.8, 9.2, 1.7, 1.7);
      ctx.restore();
    }
    const shell = "M-19 -9 C-19 -18 -10 -25 0 -25 C11 -25 18 -18 18 -10 Q18 -7 15 -7 Q-2 -10 -12 -3 Q-19 2 -19 -9Z";
    draw(shell, paper);
    draw("M-19 -9 Q-17 -18 -6 -23 Q-14 -17 -14 -10 Q1 -16 18 -11 L16 -7 Q-3 -10 -12 -3 Q-19 2 -19 -9Z", pale);
    draw(shell, null, ink, 1.8);
    draw("M-17 -3 Q-4 -13 16 -8", null, ink, 2.4);
    draw("M-14 -12 Q-12 -17 -7 -19 M-5 -15 Q-3 -19 1 -21 M5 -15 Q7 -18 9 -19", null, ink, 2.6);
  }

  function tire(x, phase) {
    local(x, -wheel, phase);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(PI / 4);
      line("#bfc2c7", 0.85, -9, 0, 9, 0);
    }
    ctx.beginPath();
    ctx.arc(0, 0, wheel - 1.1, 0, 2 * PI);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    oval(0, 0, 2, 2);
    ctx.restore();
  }

  function bike(roll) {
    tire(-axle, roll / wheel);
    tire(axle, roll / wheel);
    line(graphite, 1.7, -15, -10, -1, -9, -7, -24, -15, -10);
    line(ink, 2.3, -6, -21, 10, -23, -1, -9);
    line(ink, 2, 15, -10, 8, -27, 13, -28);
    line(ink, 2.8, -11, -24, -4, -24);
    line(graphite, 1.2, -15, -10, -1, -12);
    oval(-1, -9, 3.8, 3.8);
    oval(-1, -9, 2, 2, paper);
  }

  function pedal(phase, hip, side, mount, lift) {
    const pedalX = -1 + 5 * cos(phase),
      pedalY = -9 + 5 * sin(phase);
    const footX = mix(side === ink ? -11 : -3, pedalX, mount),
      footY = mix(-3 - lift, pedalY - 3, mount);
    const dx = footX + 7,
      dy = footY - hip;
    const length = Math.hypot(dx, dy);
    // Two equal-length leg segments, with the knee bending forward.
    const bend = Math.sqrt(max(0, 10.5 ** 2 - length ** 2 / 4)) / length;
    line(graphite, 1.3, -1, -9, pedalX, pedalY);
    line(ink, 1.8, pedalX - 3, pedalY, pedalX + 3, pedalY);
    line(side, 5, -7, hip, -7 + dx / 2 + dy * bend, hip + dy / 2 - dx * bend, footX, footY);
    box(footX - 3, footY - 1.6, 8.5, 4, 2);
    line(grey, 0.9, footX - 2, footY + 1.6, footX + 4, footY + 1.6);
  }

  function cyclist(p, roll, hop, shock, mount = 1) {
    const phase = roll / 14;
    const lift = sin(PI * mount) * 10;
    const hip = mix(-14, -25.5 + 0.65 * cos(phase * 2) - hop * 2, mount) - lift;
    pedal(phase + PI, hip, graphite, mount, lift);
    bike(roll);
    pedal(phase, hip, ink, mount, lift);
    local(-7, hip, 0.36 * mount + hop * 0.16);
    draw("M-6 2 Q-9 -6 -5 -17 L6 -17 Q10 -9 6 3 Q0 5 -6 2Z", ink);
    line(graphite, 1.3, -6, 0, 6, 0);
    ctx.restore();
    // A small backpack, with the strap passing behind the elbow.
    local(-12, hip - 9, 0.35, mount);
    box(-4, -7, 8, 14, 2.7, graphite);
    line(paper, 0.9, -2, -2, 2, -2);
    ctx.restore();
    const wave = stage === "win" ? sin(PI * clamp(elapsed / 1.9)) : 0;
    line(graphite, 4.2, 0, hip - 8, 6, mix(-20, -29, mount), mix(4, 13, mount), mix(-15, -28, mount));
    local(-7 + 9 * mount + hop * 2 + shock * 5, hip - 31 + 5 * mount + hop * 2, 0.08 * mount + shock * 0.32 - wave * 0.2, mix(0.94, 0.85, mount));
    portrait({ ...p, look: 0.9 - wave, pitch: 0.12, blink: shock ? 0 : p.blink, mood: shock ? "shock" : "smile" });
    helmet();
    ctx.restore();
    const handX = mix(mix(-17, 13, mount), -22 + 3 * sin(elapsed * 18), wave),
      handY = mix(-15, -28, mount) - 22 * wave;
    line(ink, 4.7, mix(-12, -6, mount), hip - 9, mix(mix(-17, 1, mount), -16, wave), mix(-20, -27, mount) - 8 * wave, handX, handY);
    oval(handX, handY, 3, 3);
    oval(handX, handY, 1.6, 1.6, paper);
  }

  function bollard(x) {
    box(x - 2.7, -16, 5.4, 16, 2);
    box(x - 4, -2, 8, 2, 1);
    line(paper, 2, x - 2, -11, x + 2, -11);
  }

  function bag(x, scale) {
    local(x, 0, 0, scale);
    draw("M-6 -1Q-9 -5 -2 -12L-4 -16L0 -14L3 -16L2 -12Q9 -5 5 -1Q0 1 -6 -1Z", grey, ink, 1.3);
    line(ink, 1.5, -2, -11, 2, -11);
    draw("M-2 -8Q-4 -6 -4 -4", null, paper, 1.4);
    ctx.restore();
  }

  function parkedCar(gap) {
    // Parked beyond the curb. Only the door swings into the player's lane.
    local(0, -18);
    draw("M-26 -5L-25 -14L-15 -16L-7 -26H11L20 -16L26 -14V-5Z", grey, graphite, 1.2);
    draw("M-11 -16L-6 -24H1V-16Z M4 -24H10L17 -16H4Z", paper);
    for (const wx of [-16, 17]) {
      oval(wx, -5, 5, 5, graphite);
      oval(wx, -5, 2.1, 2.1, paper);
    }
    line(paper, 1.8, -25, -11, -21, -11);
    const open = 1 - smooth(56, 85, gap);
    if (gap < 136 && open < 1) {
      oval(0, -40, 9, 9);
      line(paper, 2, 0, -45, 0, -39);
      oval(0, -35, 1.3, 1.3, paper);
    }
    if (open > 0) {
      local(9, -12);
      ctx.scale(1, open);
      draw("M0 0L-18 10V29L0 18Z", ink);
      draw("M-2 4L-16 12V18L-2 10Z", paper);
      line(paper, 1.2, -14, 21, -11, 19);
      ctx.restore();
    }
    ctx.restore();
  }

  function obstacle(kind, gap) {
    switch (kind) {
      case "bollard":
        bollard(0);
        break;
      case "posts":
        for (const x of [-11, 0, 11]) bollard(x);
        break;
      case "cone":
        draw("M-5 -2L-1 -14H1L5 -2Z", ink);
        line(paper, 1.8, -2, -8, 2, -8);
        box(-7, -3, 14, 3, 1);
        break;
      case "barrier":
        box(-6, -3, 12, 3, 1);
        box(-4, -19, 8, 17, 1);
        for (const y of [-7, -12, -17]) line(paper, 2, -3, y, 3, y + 3);
        oval(0, -21, 2.4, 2.4);
        break;
      case "bin":
        draw("M-7 -16H7L5 -2H-5Z", ink);
        box(-8, -19, 16, 2.6, 1);
        for (const x of [-4, 4]) {
          line(grey, 1.2, x, -13, x * 0.78, -6);
          oval(x, -2, 2, 2);
        }
        break;
      case "bags":
        bag(-6, 0.85);
        bag(5, 1.05);
        break;
      case "pothole":
        draw("M-14 -2L-10 -5L-5 -5L-2 -7L9 -6L14 -3L10 0H-7Z", ink);
        draw("M-10 -5L-14 -9L-12 -11L-16 -14 M8 -6L13 -12L17 -11", null, graphite, 1.4);
        line(grey, 1, -7, -3, 6, -3);
        break;
      case "rails":
        for (const x of [-8, 8]) {
          line(ink, 4, x, -1, x + 6, -18);
          line(paper, 1, x, -1, x + 6, -18);
        }
        break;
      case "cover":
        oval(0, -4, 11, 4, ink);
        oval(0, -5, 8, 2.6, grey);
        for (const x of [-4, 0, 4]) line(ink, 1.2, x, -6, x, -4);
        break;
      case "cobbles":
        for (let row = 0; row < 3; row++)
          for (let col = 0; col < 4; col++) box(-14 + col * 7 + (row % 2) * 3, -4 - 4 * row, 6.3, 3.5, 1, row === 1 ? graphite : ink);
        break;
      case "phone": {
        const step = sin(elapsed * 8);
        oval(0, -23, 4.7, 4.7);
        line(ink, 6, 0, -16, 1, -10);
        for (const side of [-1, 1]) line(ink, 3, 1, -10, side * step * 4, -1.5);
        line(ink, 2.6, 0, -15, -5, -11, -8, -16);
        local(-9, -17, -0.32);
        box(-2.2, -3.6, 4.4, 7.2, 0.9);
        box(-1.3, -2.7, 2.6, 4.6, 0.4, paper);
        ctx.restore();
        break;
      }
      case "stroller":
        draw("M-11 -12H9Q8 -4 0 -4Q-9 -4 -11 -12M-11 -13Q-11 -21 -2 -21V-13Z", ink);
        line(ink, 1.8, 5, -7, 11, -16, 14, -16);
        for (const x of [-6, 6]) {
          oval(x, -3, 3, 3);
          oval(x, -3, 1.3, 1.3, paper);
        }
        break;
      case "door":
        parkedCar(gap);
        break;
    }
  }

  function flag(x) {
    line(ink, 1.5, x, 0, x, -39);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) box(x + i * 3, -39 + j * 3, 3, 3, 0, (i + j) % 2 ? paper : ink);
  }

  // One continuous panorama. Each drawing uses the curb as its baseline.
  const pale = "#e8e9ec",
    mid = "#d6d8dd",
    detail = "#c6c9d0",
    roof = "#a9aeb6",
    stone = "#e4e6ea";

  function bays(x, y, count, spacing, w, h, fill = paper, arched = false) {
    for (let i = 0; i < count; i++) {
      const left = x + i * spacing;
      box(left, y, w, h, arched ? [w / 2, w / 2, 0, 0] : 0, fill);
    }
  }

  function clock(x, y, r) {
    oval(x, y, r + 1, r + 1, roof);
    oval(x, y, r, r, paper);
    line(graphite, 1.15, x - r * 0.58, y - r * 0.27, x, y, x + r * 0.23, y - r * 0.72);
  }

  function tree(x, h) {
    line(roof, 2, x, 0, x, -h * 0.67);
    oval(x, -h * 0.69, h * 0.27, h * 0.32, detail);
    oval(x - h * 0.07, -h * 0.74, h * 0.2, h * 0.24, mid);
  }

  function nuremberg() {
    // Church spires, the Palas, Heidenturm and the round Sinwellturm.
    box(0, -39, 64, 39, 0, mid);
    for (const x of [10, 33]) {
      local(x, 0);
      box(-8, -71, 16, 63, 0, detail);
      draw("M-9 -71L-5 -81L0 -110L5 -81L9 -71Z", roof);
      draw("M0 -106L0 -72L-7 -72Z", mid);
      oval(0, -110, 1.2, 1.2, roof);
      bays(-5, -66, 2, 6, 4, 12, paper, true);
      box(-9, -52, 18, 2, 0, roof);
      ctx.restore();
    }
    draw("M44 0V-40L75 -58L113 -62L150 -53L197 -53L248 -27V0Z", detail);
    draw("M62 -47V-69L112 -76L169 -64V-44Z", stone);
    draw("M58 -68L75 -86L106 -90L120 -76Z", roof);
    bays(71, -65, 5, 7, 3, 7, roof, true);
    box(108, -90, 15, 37, 0, mid);
    draw("M108 -90L115 -90V-52L108 -54Z", detail);
    draw("M106 -90L115 -99L125 -90Z", roof);
    line(roof, 1, 115, -99, 115, -108);
    draw("M115 -108L124 -106L115 -103Z", grey);
    bays(111, -84, 2, 6, 2, 5, roof);
    box(158, -91, 20, 43, 3, mid);
    box(158, -89, 5, 37, 2, detail);
    box(155, -95, 26, 8, 2, detail);
    bays(158, -93, 5, 4.7, 2, 4, grey, true);
    draw("M153 -95L162 -102V-105L168 -116L174 -105V-102L183 -95Z", roof);
    draw("M157 -96L163 -101L168 -101L168 -96Z", detail);
    line(grey, 1.1, 168, -114, 168, -121);
    box(168, -80, 2.4, 6, 1, grey);
    draw("M106 -32V-53H131V-57H200L225 -38V-21Z", mid);
    bays(133, -54, 10, 7, 2.5, 4, grey);
    // The imperial stables with rows of tiny roof dormers.
    for (const x of [209, 289]) {
      box(x, -88, 16, 70, 0, detail);
      local(x + 8, -88);
      draw(x === 209 ? "M-12 0L0 -9L12 0Z" : "M-10 0L0 -21L10 0Z", roof);
      bays(-4, 4, 2, 6, 2, 5, grey);
      ctx.restore();
    }
    box(221, -52, 72, 52, 0, stone);
    draw("M214 -52L225 -85H289L295 -52Z", roof);
    for (let row = 0; row < 4; row++) bays(229 - row * 2, -81 + 7 * row, 7, 9, 4, 2.5, pale);
    bays(223, -48, 3, 7, 3, 7, roof, true);
    // Weinstadel, water tower and covered arches over the Pegnitz.
    box(310, -14, 150, 14, 0, pale);
    draw("M326 -13V-35H459V-13H451A23 17 0 0 0 405 -13H396A23 17 0 0 0 350 -13Z", detail);
    draw("M326 -35L337 -43H454L461 -35Z", roof);
    bays(355, -33, 7, 15, 3, 5, grey);
    box(322, -72, 26, 65, 0, detail);
    box(340, -72, 8, 61, 0, roof);
    draw("M318 -72L327 -83H343L351 -72Z", grey);
    bays(326, -68, 2, 8, 3, 6, paper);
    bays(326, -53, 2, 8, 3, 5, grey);
    draw("M242 -45L265 -58L300 -75L326 -40Z", grey);
    box(242, -44, 80, 40, 0, stone);
    draw("M274 -45L300 -75L324 -45Z", stone, roof, 1.4);
    for (const y of [-44, -32, -20]) line(roof, 2, 242, y, 322, y);
    for (let i = 0; i < 8; i++) {
      const x = 243 + i * 10;
      line(roof, 1.5, x, -44, x, -20);
      line(roof, 1.25, x, -43, x + 9, -33, x, -21);
    }
    draw("M280 -51H318 M287 -60H312 M300 -74V-45 M291 -64V-45 M308 -65V-45", null, roof, 1.4);
    bays(282, -16, 3, 12, 4, 7, grey, true);
    for (const x of [355, 374, 409, 425, 441]) line(paper, 1.4, x, -5, x + 11, -5);
  }

  function furth() {
    // The theatre's curved pediment, great arched window and twin columns.
    box(0, -53, 119, 53, 0, stone);
    draw("M31 -57Q34 -92 59 -92Q85 -92 88 -57Z", roof);
    draw("M27 -55Q59 -100 92 -55Z", mid, detail, 2);
    line(roof, 4, -3, -55, 31, -55);
    line(roof, 4, 88, -55, 122, -55);
    box(31, -55, 57, 55, 0, mid);
    box(39, -62, 41, 42, [20, 20, 0, 0], paper);
    box(42, -59, 35, 36, [18, 18, 0, 0], roof);
    for (const x of [50, 59, 68]) line(paper, 1.5, x, -54, x, -25);
    for (const y of [-42, -36]) line(paper, 1.5, 42, y, 77, y);
    for (const x of [7, 93]) {
      box(x, -43, 18, 37, 0, mid);
      bays(x + 3, -39, 2, 7, 5, 13, grey);
      bays(x + 3, -20, 2, 7, 5, 12, grey);
      line(roof, 2, x - 1, -43, x + 9, -50, x + 19, -43);
    }
    bays(30, -54, 2, 6, 3, 48, paper);
    bays(80, -54, 2, 6, 3, 48, paper);
    bays(43, -17, 3, 12, 9, 16, roof);
    draw("M35 -26H84L78 -20H41Z", detail, roof, 1.2);
    oval(59, -92, 2.3, 2.3, grey);
    line(grey, 3, 59, -89, 59, -80);
    // Rathaus: offset square tower, projecting gallery, clock and open belfry.
    local(186, 0);
    box(-14, -91, 29, 53, 0, mid);
    box(8, -91, 7, 47, 0, detail);
    box(-19, -94, 38, 5, 0, grey);
    bays(-16, -89, 8, 4.3, 2.2, 8, roof, true);
    box(-10, -116, 21, 22, 0, detail);
    box(5, -116, 6, 22, 0, roof);
    box(-12, -118, 25, 3, 0, grey);
    box(-5, -109, 6, 10, [3, 3, 0, 0], grey);
    box(-3, -113, 2, 2, 0, paper);
    clock(-3, -70, 8);
    oval(11.5, -70, 2.1, 6, paper);
    box(-6, -60, 6, 6, [3, 3, 0, 0], grey);
    box(-63, -54, 164, 54, 0, stone);
    box(-63, -54, 49, 54, 0, mid);
    for (const y of [-55, -36, -18]) {
      line(detail, 2, -65, y, 103, y);
      bays(-58, y + 4, 13, 12, 6, 11, roof, true);
    }
    line(grey, 2, -65, -56, 103, -56);
    box(-9, -17, 12, 17, [6, 6, 0, 0], grey);
    ctx.restore();
    // Curved sandstone gables and a hanging clover sign.
    for (const x of [312, 356]) {
      local(x, 0, 0, x === 312 ? 1 : 0.88);
      draw("M-21 0V-48Q-9 -49 -12 -60Q-4 -59 -6 -70Q0 -79 6 -70Q4 -59 12 -60Q9 -49 21 -48V0Z", mid, roof, 1.6);
      for (const y of [-44, -30, -16]) bays(-15, y, 4, 9, 4, 8, paper);
      bays(-7, -57, 2, 9, 5, 7, grey, true);
      oval(0, -66, 2.4, 2.4, grey);
      ctx.restore();
    }
    line(grey, 1.7, 296, -39, 269, -39, 269, -34);
    oval(269, -25, 10, 10, paper);
    for (const [x, y] of [
      [269, -29],
      [265, -24],
      [273, -24],
    ])
      oval(x, y, 3.3, 3.3, grey);
    line(grey, 1.5, 269, -25, 269, -19);
  }

  function erlangen() {
    // Huguenot church: round windows and a stepped octagonal lantern.
    box(0, -48, 98, 48, 0, stone);
    draw("M-6 -48L20 -65H75L103 -48Z", roof);
    for (const x of [11, 25, 72, 86]) {
      oval(x, -39, 4, 4, grey);
      bays(x - 3, -31, 1, 0, 6, 22, roof, true);
    }
    for (const [w, y, h] of [
      [30, -50, 50],
      [26, -76, 26],
      [22, -96, 20],
      [15, -109, 13],
    ]) {
      box(50 - w / 2, y, w, h, 0, mid);
      box(50 + w / 2 - 4, y, 4, h, 0, detail);
      line(roof, 2, 48 - w / 2, y, 52 + w / 2, y);
      if (w < 30) bays(46, y + (w === 22 ? 9 : 5), 1, 0, 6, h * 0.5, grey, true);
    }
    draw("M43 -71L49 -74L55 -71 M42 -24Q49 -31 57 -24", null, roof, 1.6);
    draw("M41 -109L45 -118H55L59 -109Z", grey);
    oval(50, -120, 1.9, 1.9, grey);
    line(grey, 1, 50, -120, 50, -124);
    clock(49, -91, 3);
    oval(49, -39, 5, 5, grey);
    box(44, -24, 11, 24, [6, 6, 0, 0], grey);
    // Flat central roof balustrade on the garden side of the palace.
    local(210, 0);
    box(-96, -62, 192, 62, 0, stone);
    draw("M-102 -62L-89 -78H89L102 -62Z", roof);
    box(-36, -76, 72, 76, 0, mid);
    for (let i = -3; i <= 3; i++) {
      const x = i * 10;
      oval(x, -81, 1.6, 2, grey);
      line(roof, 2.9, x, -79, x, -75);
    }
    for (const y of [-58, -39, -18]) {
      bays(-89, y, 16, 11.5, 5, 10, roof);
      line(paper, 1.5, -95, y - 3, 95, y - 3);
    }
    line(roof, 2, -36, -74, 36, -74);
    for (const x of [-36, 36]) line(paper, 2, x, -70, x, -20);
    box(-9, -19, 18, 19, 0, mid);
    box(-6, -17, 12, 17, [6, 6, 0, 0], grey);
    for (const x of [-23, 0, 23]) line(roof, 1.5, x - 6, -42, x, -46, x + 6, -42);
    ctx.restore();
    // The bowed wings of the Orangery, viewed across the formal garden.
    local(458, 0);
    draw("M-128 0V-54Q0 -30 128 -54V0Z", stone);
    draw("M-128 -54V-68Q0 -46 128 -68V-54Q0 -30 -128 -54Z", roof);
    for (const side of [-1, 1]) {
      local(0, 0);
      ctx.scale(side, 1);
      for (let i = 0; i < 6; i++) bays(35 + i * 12, -34 - i * 1.1, 1, 0, 6, 25, detail);
      box(108, -54, 36, 54, 0, mid);
      draw("M103 -54L126 -71L149 -54Z", roof);
      bays(113, -48, 3, 10, 6, 35, grey, true);
      ctx.restore();
    }
    box(-27, -43, 54, 43, 0, mid);
    draw("M-30 -43L0 -56L30 -43Z", detail);
    oval(0, -48, 3, 3, paper);
    bays(-21, -37, 3, 16, 10, 29, grey, true);
    line(paper, 1.4, -22, -26, 22, -26);
    ctx.restore();
  }

  function fountain(t) {
    // Sculpted central group and two jets in the Huguenot fountain.
    oval(0, -4, 45, 5, detail);
    oval(0, -6, 42, 3, paper);
    draw("M-17 -6L-16 -15L-11 -18L-12 -26L-6 -29L-7 -37L-3 -41L0 -51L4 -39L8 -34L6 -28L12 -24L11 -17L17 -13L18 -6Z", roof);
    for (const side of [-1, 1]) {
      local(0, 0);
      ctx.scale(side, 1);
      for (const [x, y] of [
        [12, -19],
        [7, -30],
        [3, -39],
      ]) {
        oval(x, y, 2, 2, grey);
        line(detail, 2, x, y + 3, x - 3, y + 8);
      }
      draw("M30 -6Q31 -61 22 -21", null, grey, 1.5);
      const f = (t * 1.5) % 1;
      oval(22 - f * 2, -20 + 12 * f, 1, 1.6, grey);
      ctx.restore();
    }
    oval(0, -52, 2.6, 2.6, grey);
    line(grey, 2, -4, -48, 3, -47, 6, -51);
  }

  function backdrop(scroll, span) {
    for (let i = 0; i < 4; i++) {
      local(65 + 125 * i - ((scroll * 0.09) % 250), -86 + 12 * (i % 2));
      draw("M-17 0Q-16 -7 -10 -6Q-5 -20 6 -9Q15 -11 17 0Z", pale);
      ctx.restore();
    }
    // The cyclist passes the city boundaries at the two progress markers.
    const offset = (scroll / section) * 330;
    const scale = 0.83;
    for (const [start, end, paintCity] of [
      [0, 461, nuremberg],
      [461, 850, furth],
      [850, 1457, erlangen],
    ]) {
      if (end * scale < offset || start * scale > offset + span + 6) continue;
      local(start * scale - offset, -18, 0, scale);
      paintCity();
      ctx.restore();
    }
    // A faster near layer moves past the buildings without covering their roofs.
    const street = scroll * 0.43;
    local(-street, -18);
    if (street < 244) {
      for (const [x, h] of [
        [-2, 32],
        [30, 22],
        [62, 29],
        [94, 20],
        [126, 33],
        [158, 21],
        [190, 26],
        [222, 30],
      ]) {
        local(x, 0);
        box(-15, -h, 30, h, 0, pale);
        local(0, -h);
        draw("M-17 0L0 -16L17 0Z", detail, roof, 1.3);
        draw("M-14 0L-6 10L0 0L6 10L14 0M-15 11H15M0 -15V0", null, roof, 1.5);
        bays(-12, 14, 3, 10, 4, 7, roof);
        ctx.restore();
        ctx.restore();
      }
    }
    for (const x of [265, 516, 681, 875, 986, 1023, 1153, 1388, 1504, 1731]) {
      if (x < street - 38 || x > street + span + 38) continue;
      tree(x, 38);
      tree(x + 20, 26);
    }
    if (street + span > 1090) {
      for (let i = 0; i < 4; i++) {
        const x = 1110 + i * 164;
        box(x, -7, 122, 7, 3, detail);
        bays(x + 2, -9, 17, 7, 4, 4, roof, true);
      }
      if (street + span >= 1541) {
        local(1586, 0);
        fountain(elapsed);
        ctx.restore();
      }
    }
    ctx.restore();
    box(0, -18, span, 18, 0, paper);
    line(mid, 1, 0, -18, span, -18);
    for (let i = 0; i < span + 27; i += 27) box(i - (scroll % 27), -9, 11, 1.5, 0.75, mid);
  }

  function mount(p, t, sourceX, scale) {
    if (t >= 1.1) {
      local(riderX, 0);
      cyclist(p, 0, 0, 0, smooth(1.1, 1.7, t));
      ctx.restore();
      return;
    }
    const reach = smooth(0.12, 0.77, t);
    const hand = smooth(0.77, 1.1, t);
    const bikeX = mix(-28, riderX, smooth(0.39, 1.1, t));
    const sx = mix(sourceX, riderX - 7, smooth(0.08, 1.1, t));
    local(bikeX, 0);
    bike(bikeX - riderX);
    ctx.restore();
    local(sx, 0, 0, mix(1 / scale, 1, smooth(0, 0.6, t)));
    const helmetX = -16 * (1 - reach) - 13 * sin(PI * reach);
    const helmetY = -9 - 36 * reach - 17 * sin(PI * reach);
    const handX = mix(helmetX - 9 * reach, -10, hand);
    const handY = mix(helmetY + 7 - 14 * reach, -15, hand);
    body({
      ...p,
      sit: p.sit * (1 - smooth(0, 0.28, t)),
      mood: t < 0.38 ? "cross" : "smile",
      look: 0.65,
      pitch: 0,
      tilt: 0,
      near: [handX, handY, -12 - 6 * reach * (1 - hand), -6 - 14 * reach * (1 - hand)],
      far: [11, -1, 10, -7],
    });
    local(helmetX, helmetY + p.bob, -0.65 * (1 - reach), 0.94 * smooth(0.12, 0.4, t));
    helmet(smooth(0.77, 0.95, t));
    ctx.restore();
    ctx.restore();
  }

  function hud(span, h, paused) {
    const text = paused ? "Paused" : stage === "bump" ? "Oops!" : stage === "win" ? "Finish!" : "";
    ctx.fillStyle = ink;
    ctx.textBaseline = "middle";
    ctx.font = "600 11px system-ui, sans-serif";
    ctx.fillText(text, 2, -h + 13, span - 54);
    box(1, -h + 26, span - 2, 2, 1, pale);
    box(1, -h + 26, (span - 2) * clamp(distance / finish), 2, 1, ink);
    for (const fraction of [1 / 3, 2 / 3]) oval(1 + (span - 2) * fraction, -h + 27, 2, 2, distance >= finish * fraction ? ink : grey);
  }

  function paint(width, height, x, p, paused) {
    const scale = min(width / 200, (height - 31) / 138);
    const span = width / scale;
    const mounting = stage === "mount";
    const fade = mounting ? smooth(0, 0.64, elapsed) : 1;
    if (fade < 1) {
      ctx.save();
      ctx.globalAlpha = 1 - fade;
      studio(p.sit, false);
      ctx.restore();
    }
    local(0, 0, 0, scale);
    ctx.save();
    ctx.globalAlpha = fade;
    backdrop(distance, span);
    ctx.restore();
    if (mounting) {
      mount(p, elapsed, x / scale, scale);
    } else {
      for (const [at, kind] of route) {
        const pos = riderX + at - distance;
        if (pos < -28 * obstacleScale || pos > span + 28 * obstacleScale) continue;
        local(pos, 0, 0, obstacleScale);
        obstacle(kind, at - distance);
        ctx.restore();
      }
      if (distance > finish - span) flag(riderX + finish - distance - 20);
      const shock = stage === "bump" ? sin(PI * clamp(elapsed / 0.65)) : 0;
      const celebration = stage === "win" ? smooth(0, 0.65, elapsed) : 0;
      const cx = riderX + celebration * (span / 2 - riderX) - 4 * shock;
      const elevation = lift + 5 * shock;
      oval(cx, -0.6, 26 - elevation * 0.27, 1.7, ink + "24");
      local(cx, -elevation - wheel, tilt() + shock * 0.26);
      ctx.translate(0, wheel);
      cyclist(p, distance, elevation / 50, shock);
      ctx.restore();
      if (stage === "win") {
        for (let i = 0; i < 16; i++) {
          const a = (i * PI) / 8;
          local(cx + sin(a) * (35 + 36 * celebration), -54 - cos(a) * 47 + 18 * elapsed, elapsed * 6 + a);
          box(-1, -2, 2, 5, 1, i % 2 ? graphite : grey);
          ctx.restore();
        }
      }
    }
    ctx.restore();
    ctx.save();
    hud(width, height, paused);
    ctx.restore();
  }

  return { update, jump, release, paint };
}
