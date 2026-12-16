// Logical stage: 960 by 540. All timings in seconds.
export function paint(
  c,
  t,
  { title = "小克剪辑大挑战", model = "Opus 5.5" } = {},
) {
  c.scale(2, 2);
  const ink = "#241e1c",
    paper = "#f8f5ed",
    red = "#c56350",
    mint = "#50bfaa",
    gold = "#ffda61",
    white = "#fffdf7";
  const { sin, cos } = Math;
  const ease = (a, b) => {
    const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
  const mix = (a, b, x) => a + (b - a) * x;
  function local(x, y, s, r, draw) {
    c.save();
    c.translate(x, y);
    c.rotate(r);
    c.scale(s, s);
    draw();
    c.restore();
  }
  function fill(color) {
    c.fillStyle = color;
    c.fill();
  }
  function edge(color = ink, w = 1.4) {
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke();
  }
  function box(x, y, w, h, color, r = 4, l = 1) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    fill(color);
    if (l) edge(ink, l);
  }
  function dot(x, y, r, color, l = 1) {
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    fill(color);
    if (l) edge(ink, l);
  }
  function line(x, y, u, v, col = ink, w = 1) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    edge(col, w);
  }
  function label(s, x, y, size = 11, col = ink, bold = false, outline = 0) {
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font =
      (bold ? "800 " : "500 ") +
      size +
      'px "Chalkboard SE","PingFang SC",sans-serif';
    if (outline) {
      c.strokeStyle = ink;
      c.lineWidth = outline;
      c.strokeText(s, x, y);
    }
    c.fillStyle = col;
    c.fillText(s, x, y);
  }
  function star(x, y, s) {
    line(x - s, y, x + s, y, white, 1.4);
    line(x, y - s, x, y + s, white, 1.4);
  }
  c.lineJoin = c.lineCap = "round";
  box(-5, -5, 970, 550, "#f1eee5", 0, 0);
  // Layout is 960 × 540. Keys use the source's 30 fps timebase.
  const f = t * 30;
  const ramp = (a, b) => ease(a / 30, b / 30),
    between = (a, b) => f >= a && f < b;
  const pulse = (a, b, c, d) => ramp(a, b) - ramp(c, d);
  const wave = (a, b) => sin(Math.PI * ramp(a, b));
  function pose(points) {
    for (let i = 1; i < points.length; i++) {
      const [a, ...from] = points[i - 1],
        [b, ...to] = points[i];
      if (f <= b) return from.map((v, j) => mix(v, to[j], ramp(a, b)));
    }
    return points.at(-1).slice(1);
  }
  function oval(x, y, w, h, col, l = 1) {
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    fill(col);
    if (l) edge(ink, l);
  }
  function poly(points, col, l = 1) {
    c.beginPath();
    for (const [x, y] of points) c.lineTo(x, y);
    c.closePath();
    fill(col);
    if (l) edge(ink, l);
  }
  function bow(x, y, a, b, u, v, col = ink, w = 1) {
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(a, b, u, v);
    edge(col, w);
  }
  function sparkle(x, y, r, col = white) {
    poly(
      [
        [x - r, y],
        [x - r * 0.22, y - r * 0.22],
        [x, y - r],
        [x + r * 0.22, y - r * 0.22],
        [x + r, y],
        [x + r * 0.22, y + r * 0.22],
        [x, y + r],
        [x - r * 0.22, y + r * 0.22],
      ],
      col,
      0,
    );
  }
  function shadow(strength = 1) {
    c.shadowColor = "rgba(68,45,34," + 0.19 * strength + ")";
    c.shadowBlur = 12;
    c.shadowOffsetY = 5;
  }
  function gloss(x, y, w, h) {
    line(x + 3, y + 3, x + w * 0.44, y + 3, "#ffffff80", 1.6);
    line(x + 2, y + 4, x + 2, y + h * 0.7, "#ffffff55", 1);
  }
  function badge(s, x, y, fillColor = white, size = 12) {
    const w = Math.max(36, Array.from(s).length * size + 16);
    local(x, y, 1, 0, () => {
      c.save();
      shadow();
      box(-w / 2, -size, w, size * 2, fillColor, size * 0.9, 1.3);
      c.restore();
      poly(
        [
          [-6, size - 1],
          [0, size + 6],
          [6, size - 1],
        ],
        fillColor,
      );
      line(-5, size - 1, 5, size - 1, fillColor, 2);
      label(s, 0, 0, size);
    });
  }
  function shout(text, x, y, size, color, amount = 1, angle = -0.1) {
    local(x, y, amount, angle, () => {
      label(text, 2, 3, size, ink, true, 5);
      label(text, 0, 0, size, color, true, 4);
    });
  }
  function reach(x, y, u, v, curve = 0) {
    for (const [col, w] of [
      [ink, 8],
      [red, 5.4],
    ])
      bow(
        x,
        y,
        (x + u) * 0.5 + curve * 0.5,
        (y + v) * 0.5 + curve,
        u,
        v,
        col,
        w,
      );
    dot(u, v, 4.6, red, 1.3);
  }
  // Xiao Ke has four little feet. The raised hands and the tools share a wrist.
  function actor(
    x,
    y,
    s,
    face = "alert",
    angle = 0,
    arms = 0,
    shades = 0,
    squish = 1,
  ) {
    local(x, y, s, angle, () => {
      c.scale(1 / squish, squish);
      for (const side of [-1, 1]) {
        if (arms)
          reach(
            26 * side,
            1,
            side * 40,
            -4 - arms * (16 + 8 * side * sin(t * 10)),
            5,
          );
        else box(side * 32 - 3, -4, 6, 9, red, 1.6, 1.2);
        for (let j = 0; j < 2; j++) {
          let left = (14 + j * 8) * side - 3.3;
          box(left, 15, 6.6, 17, red, 1.2, 1.2);
          line(left + 2, 20, left + 2, 30, "#ffaf9288", 0.9);
        }
      }
      box(-29, -19, 58, 38, red, 3.7, 1.55);
      gloss(-29, -19, 58, 36);
      for (const side of [-1, 1]) {
        const ex = side * 9;
        if (face === "joy") bow(ex - 3.8, -3, ex, -9, ex + 3.8, -3, ink, 1.65);
        else if (face === "star") {
          sparkle(ex, -5, 6.9, ink);
          sparkle(ex, -5, 5, gold);
        } else if (face === "angry")
          line(ex - side * 3, -5, ex + side * 4, -7, ink, 2.4);
        else if (face === "shock") {
          oval(ex, -6, 4.5, 6, white, 1.3);
          dot(ex + 1, -6, 2, ink, 0);
        } else if (face === "ouch") {
          line(ex - side * 3, -8, ex + side * 3, -4, ink, 2);
          line(ex - side * 3, 0, ex + side * 3, -4, ink, 2);
        } else {
          oval(ex, -6, 1.9, 4, ink, 0);
          dot(ex + 0.35, -7.3, 0.8, white, 0);
        }
      }
      if (shades)
        local(0, -7 - 17 * (shades - 1), 1, 0, () => {
          box(-19, -2, 38, 2, ink);
          for (const x of [-10, 10]) {
            box(x - 9, -2, 18, 8, "#120f12", [1, 1, 6, 6]);
            line(x - 5, 0, x - 1, 0, white, 0.9);
          }
        });
    });
  }
  function skyline() {
    const g = c.createRadialGradient(37, -50, 3, 37, -50, 34);
    g.addColorStop(0, "#ffda6688");
    g.addColorStop(1, "#ffda6600");
    dot(37, -50, 34, g, 0);
    c.beginPath();
    c.arc(35, -51, 15, 0.19, 4.35);
    c.bezierCurveTo(28, -55, 39, -43, 50, -48);
    fill("#fbd072");
    edge();
    bow(24, -54, 25, -61, 28, -61, white, 1);
    for (let j = 0; j < 27; j++)
      sparkle(
        63 * sin(43 * j),
        -48 + 54 * cos(j * 13),
        0.5 + (j % 7 === 0 ? 3 : 1) * (0.6 + 0.4 * sin(j + t * 6)),
      );
    for (let k = 0; k < 2; k++)
      for (let j = 0; j < 9; j++) {
        const a = j * 17 - 75 + k * 6,
          b = 7 + 13 * sin(9 * j + 2 * k) + k * 18;
        if (!k && j % 2) box(a + 5, b - 5, 7, 7, "#484574", 0.8);
        box(a, b, 18, 120, k ? "#27263b" : "#3d3e66", 1.4, 1.1);
        for (let n = 0; n < 24; n++) {
          const lit = sin(j * 5 + n * 6.7 + k) > 0.1;
          box(
            a + 3 + (n % 3) * 4.4,
            b + 4 + Math.floor(n / 3) * 10,
            2.7,
            4,
            lit ? "#ffd97e" : "#575568",
            0,
            0,
          );
        }
      }
  }
  function ramen() {
    box(-70, 29, 140, 100, "#efbd83", 0, 0);
    for (let j = 0; j < 14; j++)
      line(
        -62 + 21 * (j % 4),
        32 + j * 6,
        26 + 11 * (j % 5),
        32 + j * 6,
        "#c9966455",
        0.65,
      );
    for (let j = -2; j <= 2; j++) {
      box(
        j * 28 - 14,
        -110,
        28,
        38,
        j % 2 ? "#354481" : "#43549c",
        [0, 0, 2, 2],
        1,
      );
      label(["●", "拉", "面", "●", ""][j + 2], j * 28, -89, 12, white, true);
    }
    oval(0, 51, 36, 3, "#ab713866", 0);
    c.beginPath();
    c.moveTo(-50, 2);
    c.quadraticCurveTo(-46, 48, 0, 48);
    c.quadraticCurveTo(45, 48, 50, 2);
    fill("#fffaf2");
    edge();
    box(-22, 44, 44, 5, white, 1);
    bow(-46, 18, 0, 34, 46, 18, "#ef969c", 10);
    for (let j = -5; j <= 5; j++) {
      let y = 24 - (6 * j * j) / 25;
      box(j * 8 - 3, y - 3, 6, 6, "#d97883", 0, 0);
      line(j * 8 - 2, y - 2, j * 8 + 1, y - 2, white);
      line(j * 8 + 1, y - 2, j * 8 + 1, y + 1, white);
    }
    oval(0, 1, 51, 14, white, 1.4);
    oval(0, 2, 46, 10, "#8e5335");
    for (let j = 0; j < 18; j++)
      oval(
        36 * sin(j * 2),
        3 + 5 * cos(j * 13),
        3,
        1.45,
        ["#e9d48a", "#72a14c", "#fcc258"][j % 3],
        0.45,
      );
    local(16, -10, 1, 0.14, () => box(-9, -10, 18, 20, "#37442f", 0.4));
    oval(-23, 6, 10, 5, white);
    oval(-23, 6, 6, 3, gold, 0.6);
    oval(26, 6, 9, 5, white);
    label("◎", 26, 6, 8, "#e66989");
    oval(-19, -3, 11, 4, "#ee7b86");
    const y = -31 + 3 * sin(t * 5);
    for (let j = 0; j < 2; j++) {
      line(2, y + j * 3, 69, -88 + j * 9, ink, 3.4);
      line(2, y + j * 3, 69, -88 + j * 9, "#d6a362", 1.8);
    }
    for (let j = -3; j < 4; j++)
      bow(j + 1, y, j * 1.5, -8, j * 2.5, 5, "#ffe19f", 1.4);
    for (let j = 0; j < 3; j++)
      bow(
        -22 + j * 13,
        -17,
        -30 + j * 15 + 6 * sin(t * 6),
        -28,
        -20 + j * 12,
        -39 - j * 4,
        "#ffffff8c",
        1.3,
      );
  }
  function dog() {
    for (let j = 0; j < 90; j++)
      dot(65 * cos(7 * j), 102 * sin(8 * j), 1.25, "#ffffff92", 0);
    for (const sign of [-1, 1]) {
      c.save();
      c.globalAlpha = 0.5 + 0.5 * cos(5 * t + sign * 1.8);
      local(sign * 46, -48 + 8 * sign + 4 * sin(5 * t), 1, sign * 0.3, () =>
        label("♥", 0, 0, 21, "#ed7395", true, 2.5),
      );
      c.restore();
    }
    const fur = "#dc9452";
    oval(40, 29, 14, 14, fur, 1.5);
    dot(37, 29, 5, white, 0);
    box(-47, 31, 94, 100, fur, [31, 31, 2, 2], 1.5);
    oval(0, 73, 29, 32, "#fffbf5", 0);
    bow(-27, 38, 0, 49, 27, 38, ink, 7);
    bow(-27, 38, 0, 49, 27, 38, "#d43e49", 4);
    dot(1, 48, 4, gold);
    local(0, 0.5 + 3 * sin(5 * t), 1, 0.22 * cos(5 * t - 0.8), () => {
      for (const a of [-1, 1]) {
        poly(
          [
            [a * 40, -9],
            [a * 34, -52],
            [a * 9, -29],
          ],
          fur,
          1.6,
        );
        poly(
          [
            [a * 36, -14],
            [a * 33, -45],
            [a * 12, -25],
          ],
          "#f3b5a5",
          0,
        );
      }
      oval(0, 3, 44, 37, fur, 1.6);
      c.save();
      c.clip();
      oval(0, 29, 48, 19, "#fffaf8", 0);
      c.restore();
      for (const a of [-1, 1]) {
        oval(26 * a, 21, 5, 3, "#faafbd", 0);
        oval(16 * a, -9, 3.5, 2.2, white, 0);
        if (cos(5 * t - 0.8) > 0.1)
          bow(a * 15 - 4, 5, a * 15, -1, a * 15 + 4, 5, ink, 1.7);
        else dot(a * 15, 4, 2.1, ink, 0);
      }
      oval(0, 12, 3, 2, ink);
      if (sin(5 * t) > 0) oval(0, 21, 2.8, 3.6, "#ed7992");
      for (const a of [-1, 1]) bow(0, 14, a * 2, 20, a * 6, 16, ink, 1.4);
    });
  }
  function disco() {
    for (let j = -4; j <= 4; j++) {
      let offset = sin(t * 4) * 23;
      poly(
        [
          [0, -73],
          [j * 40 + offset, 36],
          [j * 40 + 20 + offset, 36],
        ],
        "#fff7fd35",
        0,
      );
    }
    box(-70, 34, 140, 80, "#292a55", 0, 0);
    for (let j = 0; j < 5; j++)
      for (let k = -8; k < 8; k++) {
        const w = 10 + j * 4,
          h = 10 + (j + 1) * 4,
          y = 34 + j * (j + 10),
          z = 34 + (j + 1) * (j + 11);
        poly(
          [
            [k * w, y],
            [(k + 1) * w, y],
            [(k + 1) * h, z],
            [k * h, z],
          ],
          ["#494688", "#31325f", "#6870b0", "#37336d", "#8492cc", "#3e5284"][
            Math.abs(k + 2 * j + Math.floor(t * 3)) % 6
          ],
          0,
        );
      }
    line(0, -108, 0, -75);
    dot(0, -76, 14, "#bdaeed");
    for (let i = -2; i <= 2; i++) {
      line(-10, -76 + i * 4, 10, -76 + i * 4, "#ffffff80", 0.65);
      line(i * 4, -87, i * 4, -65, "#ffffff80", 0.65);
    }
    sparkle(-6, -81, 5);
    oval(0, 56, 29, 3, "#111338b8", 0);
    for (let j = 0; j < 14; j++)
      sparkle(
        63 * sin(j * 13),
        -43 + 50 * cos(j * 8),
        1.4 + sin(6 * t + j) * (j % 3),
        j % 3 ? white : gold,
      );
    actor(
      4 * sin(t * 7),
      25 + 5 * cos(12 * t),
      1,
      "joy",
      0.13 * sin(10 * t + 3.14),
      1,
    );
  }
  const art = [skyline, ramen, dog, disco];
  function picture(i, x, y, w, h, fit = false) {
    c.save();
    c.beginPath();
    c.roundRect(x, y, w, h, fit ? 11 : 3);
    c.clip();
    c.translate(x + w / 2, y + h / 2);
    if (fit) c.scale(w / 132, h / 208);
    else c.scale(w / 134, h / 123);
    const g = c.createLinearGradient(0, -102, 0, 102);
    g.addColorStop(0, ["#212642", "#ffeeae", "#c0f1df", "#6a65bf"][i]);
    g.addColorStop(0.63, ["#706699", "#fce4ac", "#c1eee2", "#df96c8"][i]);
    g.addColorStop(1, ["#b56989", "#dba068", "#95dbcc", "#a889bc"][i]);
    box(-68, -110, 136, 220, g, 0, 0);
    if (!fit && i === 0) c.translate(0, -5);
    if (!fit && i === 3) c.translate(0, -1);
    art[i]();
    c.restore();
  }
  function opening() {
    const [x, y, s, tilt] = pose([
      [0, 480, 260, 1, 0],
      [19, 480, 260, 1, 0],
      [20, 458, 242, 0.96, -0.015],
      [21, 380, 155, 0.81, -0.05],
      [22, 301, 69, 0.64, -0.072],
      [23, 233, 34, 0.51, -0.04],
      [24, 209, 27, 0.45, 0],
      [27, 209, 27, 0.45, 0],
      [30, 137, 13, 0, 0.05],
    ]);
    local(x, y, s, tilt, () => {
      box(-242, -71, 490, 150, "#00000024", 5, 0);
      box(-245, -76, 490, 150, white, 5, 1.3);
      box(-245, -76, 490, 22, paper, [5, 5, 0, 0]);
      [red, gold, mint].forEach((col, i) => dot(-230 + 12 * i, -65, 3.6, col));
      label("小克.js — 草稿", 0, -65, 10, "#999");
      let n = Math.floor(51 * Math.min(1, f / 18)),
        cursor = true;
      const rows = [
        ["const ", "剪辑软件", " = ", "小克", ".写代码()"],
        ["剪辑软件", ".画出(", "时间轴，预览，面板", ")"],
        ["小克", ".钻进去()"],
      ];
      rows.forEach((row, i) => {
        let left = -202,
          y = -22 + i * 35;
        label(i + 1, -224, y, 13, "#999");
        for (const part of row) {
          const str = part.slice(0, Math.max(0, n));
          n -= part.length;
          const col =
            part === "小克"
              ? red
              : part === "剪辑软件"
                ? "#368d83"
                : part.startsWith("时间")
                  ? "#bd8326"
                  : part === "const "
                    ? "#7364be"
                    : ink;
          c.font = '20px "PingFang SC",sans-serif';
          c.textAlign = "left";
          c.fillStyle = col;
          c.fillText(str, left, y);
          left += c.measureText(str).width;
        }
        if (cursor && (n <= 0 || i === 2)) {
          box(left + 2, y - 9, 4, 20, red, 0, 0);
          cursor = false;
        }
      });
      if (f >= 20)
        for (let k = 0; k < 3; k++)
          line(119, 90 + 14 * k, 150, 110 + 14 * k, ink, 2);
    });
  }
  const captions = "前方高能预警",
    names = ["夜景.mp4", "拉面.mp4", "柴犬.mov", "小克蹦迪.mp4"];
  const completed = f >= 782,
    hot = pulse(501, 514, 550, 555),
    flash = ramp(478, 495) * 0.7;
  const shade = pulse(550, 553, 555, 557),
    scaleUp = ramp(557, 587) * 0.6;
  const captionsAt = () =>
    captions.slice(0, Math.max(0, Math.floor((f - 375) / 4.9)));
  function phone(x, y, s, end = false) {
    local(x, y, s, 0, () => {
      c.save();
      shadow(1.5);
      box(-73, -111, 146, 222, "#1e1a19", 16, 2);
      c.restore();
      box(-76, -64, 4, 13, ink, 1);
      box(-76, -42, 4, 13, ink, 1);
      box(72, -50, 4, 22, ink, 1);
      let clip =
        f < 74
          ? -1
          : f < 165
            ? 0
            : f < 291
              ? 1
              : f < 298
                ? 0
                : f < 326
                  ? 1
                  : f < 351
                    ? 2
                    : f < 375
                      ? 3
                      : f < 458
                        ? 2
                        : f < 465
                          ? 0
                          : f < 662
                            ? 3
                            : f < 669
                              ? 2
                              : f < 793
                                ? 3
                                : f < 813
                                  ? 0
                                  : f < 826
                                    ? 1
                                    : f < 840
                                      ? 2
                                      : 3;
      if (clip >= 0) {
        c.save();
        c.beginPath();
        c.roundRect(-66, -104, 132, 208, 11);
        c.clip();
        const unfocused = between(174, 218);
        if (unfocused) c.filter = "grayscale(1) blur(6px)";
        const spin = pulse(290, 295, 295, 302);
        const grow = pulse(323, 326, 326, 331) + pulse(347, 351, 351, 355);
        const zoom =
          1 - 0.73 * spin + 0.27 * grow + scaleUp * 0.15 * wave(590, 605);
        local(0, 0, zoom, spin * 3.02, () =>
          picture(clip, -66, -104, 132, 208, true),
        );
        c.restore();
        if (unfocused) {
          box(-66, -104, 132, 208, "#32323b59", 11, 0);
          for (const a of [-1, 1])
            for (const b of [-1, 1]) {
              line(55 * a, 91 * b, 45 * a, 91 * b, white, 1);
              line(55 * a, 91 * b, 55 * a, 81 * b, white, 1);
            }
          c.beginPath();
          c.arc(0, -10, 11, t * 10, t * 10 + 5.45);
          edge(white, 1.8);
          label("对焦中", 0, 9, 8, white);
        }
        if (between(377, 458) || (clip === 2 && f > 660)) {
          shout(captionsAt(), 0, 42, 15, gold, 1, 0);
        }
        if (end) {
          if (f >= 858)
            shout(
              "拿捏了！",
              -2,
              -40,
              23,
              gold,
              1 + 0.16 * wave(858, 866),
              -0.18,
            );
          dot(52, -54, 7, red, 0.6);
          label("••", 52, -54, 6);
          label("♥", 51, -30, 14, "#fd7094", true, 1.4);
          label("10.2w", 51, -18, 6, white);
          label("▣", 51, -6, 13, white, true, 1.5);
          label("2333", 51, 4, 5.5, white);
          label("➦", 51, 16, 13, white, true, 1.4);
          label("99+", 51, 28, 6, white);
          label("@小克 · " + model, -24, 79, 7.4, white);
          label("#AI剪辑 #" + title, -20, 91, 5, white);
        }
      }
      box(-11, -99, 22, 5, "#090909", 3);
    });
  }
  function header() {
    box(20, 10, 920, 32, white, 7, 1.35);
    [red, gold, mint].forEach((a, j) => dot(33 + 11 * j, 26, 3.7, a));
    local(80, 25, 0.24, 0, () => {
      actor(0, 0, 1, "joy");
      for (let k = -1; k <= 1; k++) line(k * 16, -40, k * 16 + 4, -27, ink, 3);
    });
    label("小克剪辑_最终版_打死不改(3).mp4", 208, 26, 13);
    box(424, 14, 111, 24, ink);
    label(
      "00:00:" +
        String(Math.floor(t)).padStart(2, "0") +
        ":" +
        String(Math.floor(f + 0.01) % 30).padStart(2, "0"),
      480,
      26,
      12,
      white,
    );
    label("· 已自动保存", 578, 26, 9, "#918b82");
    box(744, 16, 44, 19, "#f4f0dd");
    label("1080p", 766, 26, 11);
    const render = f >= 719 && !completed;
    box(798, 17, 132, 23, ink, 6);
    box(
      798,
      14,
      132,
      23,
      render ? "#fdcf68" : completed ? "#8ecb91" : "#74bfb5",
      6,
    );
    if (render) {
      for (let k = 0; k < 12; k++)
        line(800 + 10 * k, 33, 811 + 10 * k, 17, "#ffecab62", 5);
      const progress =
        f < 744
          ? Math.floor(ramp(719, 740) * 99)
          : f < 760
            ? "99.9"
            : f < 772
              ? "99.99"
              : "99.999";
      label("渲染中 " + progress + "%", 864, 26, 11);
    } else label(completed ? "完成 ✓" : "⬆  导出", 864, 26, 13, white, true);
  }
  function browser() {
    box(20, 51, 190, 234, white, 6, 1.25);
    const tab = f < 261 ? 0 : f < 360 ? 1 : 2;
    ["素材", "转场", "文字"].forEach((s, i) => {
      box(
        29 + i * 58,
        57,
        53,
        19,
        i === tab ? "#ebc65c" : paper,
        4,
        i === tab ? 1.25 : 0.6,
      );
      label(s, 56 + i * 58, 67, 11, i === tab ? ink : "#797468", i === tab);
    });
    if (!tab) {
      for (let j = 0; j < 6; j++) {
        const x = 30 + (j % 2) * 89,
          y = 84 + Math.floor(j / 2) * 68;
        if (j <= 3) {
          picture(j, x, y, 81, 47);
          box(x, y, 81, 47, "#fff0");
          box(x + 54, y + 35, 26, 11, "#211d1a99", 2, 0);
          label(["2.4s", "4.6s", "2.4s", "2.8s"][j], x + 67, y + 40, 7, white);
          label(names[j], x + 40, y + 56, 9);
        } else {
          c.save();
          c.setLineDash([2, 3]);
          c.beginPath();
          c.roundRect(x, y, 81, 45, 5);
          edge("#b9b2a9", 0.75);
          c.restore();
          label("+", x + 40, y + 22, 17, "#a99e95");
          label("导入素材", x + 40, y + 55, 8, "#afa89e");
        }
      }
    } else if (tab === 1) {
      for (let j = 0; j < 6; j++) {
        const x = 30 + (j % 2) * 86,
          y = 84 + Math.floor(j / 2) * 65;
        c.save();
        if (
          (j === 0 && f >= 283) ||
          (j === 1 && f >= 313) ||
          (j === 2 && f >= 338)
        )
          c.globalAlpha = 0.45;
        box(x + 1, y + 2, 78, 43, ink);
        box(
          x,
          y,
          78,
          42,
          ["#dcd6f3", "#cef1e5", "#f2dae7", "#d8edfa", "#faebc1", "#efeae3"][j],
          3,
          1.3,
        );
        label(
          ["◕", "▤", "▣", "⊕", "➠", "◧"][j],
          x + 39,
          y + 20,
          21,
          j % 2 ? white : mint,
          true,
          1.2,
        );
        label(
          ["旋转", "翻页", "故障", "缩放", "滑动", "溶解"][j],
          x + 39,
          y + 52,
          10,
        );
        c.restore();
      }
    } else
      ["前方高能", "好耶～", "霓虹 NEON"].forEach((s, j) => {
        box(30, 84 + 63 * j, 170, 55, ["#fff5cf", "#fce4ed", "#2e2438"][j]);
        label(["综艺", "萌系", "霓虹"][j], 47, 93, 7, "#999");
        if (j === 1) box(75, 162, 79, 24, white, 13, 0.45);
        c.save();
        if (j === 2) {
          c.shadowColor = "#e494ff";
          c.shadowBlur = 13;
        }
        label(
          s,
          115,
          111 + 63 * j,
          16,
          [gold, "#cd7099", white][j],
          true,
          j ? 0 : 1.7,
        );
        c.restore();
      });
  }
  const saturation = 0.333 + 0.667 * ramp(501, 514) - 0.634 * ramp(549, 557);
  function settings() {
    box(750, 51, 189, 234, white, 7, 1.3);
    label("调整", 777, 70, 14, ink, true);
    sparkle(806, 70, 9, ink);
    sparkle(806, 70, 6, gold);
    line(764, 87, 926, 87, "#cac4bc");
    ["闪光", "饱和度", "缩放冲击", "速度"].forEach((s, j) => {
      const y = 117 + 45 * j,
        p = [flash, saturation, scaleUp, 0.5][j],
        maxed = j === 1 && p > 0.98;
      label(s, 765 + s.length * 5, y - 17, 10);
      label(
        j === 3
          ? "1.0x"
          : maxed
            ? "爆表!!"
            : Math.round(p * (j === 1 ? 300 : 100)) + "%",
        908,
        y - 17,
        10,
        maxed ? red : "#766e62",
        maxed,
      );
      box(766, y - 3, 157, 6, "#e5e0d6", 3, 0.8);
      if (p > 0) box(766, y - 3, p * 157, 6, maxed ? red : "#73b9aa", 3, 0.65);
      dot(766 + p * 157, y, 7.2, white);
      dot(766 + p * 157, y, 1.15, ink, 0);
    });
  }
  // Source clips are cut at the blade, then the empty range ripples shut.
  const arrival = [77, 90, 103, 116],
    origins = [75, 203, 446, 574],
    widths = [126, 241, 126, 147];
  function clip(i, x, w) {
    c.save();
    c.beginPath();
    c.roundRect(x, 364, w, 49, 4);
    c.clip();
    for (let dx = 0; dx < w; dx += 48) picture(i, x + dx, 364, 48, 49);
    c.restore();
    box(x, 364, w, 49, "#0000", 4, 1.35);
    box(x + 3, 367, 44, 11, "#fffffff0", 2, 0);
    label(names[i], x + 25, 372, 7);
  }
  function scrap(x, y) {
    box(x, y, 95, 49, "#77716a", 2, 1);
    c.save();
    c.clip();
    for (let i = -5; i < 12; i++)
      line(x + i * 9, y + 50, x + i * 9 + 48, y, "#332e2688", 0.85);
    for (let k = 0; k < 2; k++)
      local(x + 26 + 42 * k, y + 25, 0.9, -0.83, () => {
        box(-12, -4, 24, 8, "#706e63", 2);
        line(-8, -2, 7, 2);
      });
    c.restore();
  }
  const cut = 95 * ramp(224, 234);
  function pin(x, y, i) {
    dot(x, y, 8.6, ["#c4e3f0", "#d2efdc", "#e7c5e1"][i]);
    label(["◔", "▤", "▣"][i], x, y, 9);
  }
  function timeline() {
    box(20, 295, 919, 231, "#fcf9f2", 6, 1.25);
    for (let j = 0; j <= 32; j++) {
      const x = 75 + j * 26.3;
      line(x, 325, x, j % 4 ? 322 : 316, ink, 0.7);
      if (!(j % 4)) label("0:" + String(j / 2).padStart(2, "0"), x, 307, 9);
    }
    line(63, 325, 931, 325, ink, 0.85);
    ["T", "▶", "♫"].forEach((s, j) => {
      const y = [334, 364, 422][j],
        h = [22, 49, 29][j];
      box(28, y, 31, h, ["#f9f0c6", "#daf2e7", "#eae6f7"][j], 4, 1.3);
      label(s, 43, y + h / 2, 12, ink, true);
      box(66, y, 864, h, "#f1eee7", 4, 0);
    });
    for (let j = 0; j < 4; j++) {
      if (f < arrival[j]) continue;
      if (j === 1 && f >= 217) {
        clip(1, 203, 94);
        clip(1, 394 - cut, 50);
      } else clip(j, origins[j] - (j > 1 ? cut : 0), widths[j]);
      if (j === 1 && f < 217) scrap(298, 364);
    }
    for (let j = 0; j < 3; j++)
      if (f >= [290, 323, 346][j]) pin([202, 350, 478][j], 388, j);
    if (f >= 375) {
      box(350, 334, 128, 15, "#efc857", 3);
      label("T  " + captionsAt(), 397, 341, 8);
    }
    if (f >= 124) {
      const w = 770 * ramp(123, 134);
      box(75, 422, w, 29, "#ebe7fa", 4);
      for (let j = 3; j < w - 2; j += 1.85) {
        const h =
          3 +
          8 *
            Math.abs(
              sin(j * 0.049) * 0.38 + cos(j * 0.123) * 0.21 + sin(j * 2) * 0.41,
            );
        line(75 + j, 437 - h, 75 + j, 437 + h, "#9783babb", 0.9);
      }
      box(77, 423, 67, 11, white, 2, 0);
      label("♫ bgm_小克.wav", 111, 429, 7);
    }
    if (f > 630) {
      box(852, 422, 72, 29, gold);
      label("▼  卡点", 888, 437, 11, ink, true);
      for (let j = 0; j < 33 * ramp(635, 651); j++) {
        const x = 75 + 26 * j;
        poly(
          [
            [x - 4, 459],
            [x + 4, 459],
            [x, 465],
          ],
          gold,
          0.7,
        );
      }
    }
    c.save();
    c.setLineDash([1, 4]);
    line(67, 469, 928, 469, "#bcb2a6", 0.65);
    c.restore();
    label("−", 43, 509, 12, "#918777");
    line(54, 509, 118, 509, "#a89f93", 0.8);
    dot(80, 509, 3.5, white, 0.55);
    label("+", 126, 509, 11, "#918777");
    label(
      "片段 " +
        arrival.filter((a) => a <= f).length +
        " · 总时长 0:" +
        (f < 78 ? "00.0" : f < 228 ? "12.2" : "10.5"),
      884,
      509,
      7,
      "#948c80",
    );
    const [needle] = pose([
      [0, 75],
      [149, 75],
      [174, 308],
      [232, 308],
      [289, 308],
      [293, 196],
      [301, 208],
      [318, 208],
      [327, 350],
      [340, 350],
      [352, 480],
      [366, 480],
      [380, 411],
      [456, 411],
      [478, 480],
      [602, 480],
      [620, 480],
      [650, 480],
      [662, 460],
      [666, 470],
      [680, 481],
      [707, 626],
    ]);
    line(needle, 305, needle, 472, "#c73741", 1.2);
    poly(
      [
        [needle - 5, 301],
        [needle + 5, 301],
        [needle + 5, 309],
        [needle, 314],
        [needle - 5, 309],
      ],
      "#e4565b",
      1,
    );
  }
  function dust(x, y, n) {
    if (n <= 0 || n >= 1) return;
    c.save();
    c.globalAlpha = 1 - n;
    for (let k = 0; k < 8; k++)
      dot(
        x + cos(k * 7) * (10 + 28 * n),
        y - 15 * n + sin(13 * k) * 4,
        3 + (k % 3) * 2,
        white,
        0.7,
      );
    c.restore();
  }
  function dragClips() {
    for (let j = 0; j < 4; j++) {
      const drop = arrival[j],
        x = origins[j] + widths[j] / 2;
      const paths = [
        [
          [66, 70, 108],
          [68, 73, 185],
          [71, 102, 304],
          [74, 118, 370],
          [77, x, 389],
        ],
        [
          [80, 157, 108],
          [85, 255, 214],
          [90, x, 389],
        ],
        [
          [92, 68, 173],
          [95, 178, 230],
          [100, 339, 186],
          [103, x, 389],
        ],
        [
          [105, 159, 173],
          [108, 203, 247],
          [111, 298, 195],
          [114, 420, 184],
          [116, x, 389],
        ],
      ];
      if (between(drop - 13, drop)) {
        for (let k = 3; k >= 0; k--) {
          const delay = k * 1.1;
          const p = ramp(paths[j][0][0] + delay, drop + delay);
          const [xx, yy] = pose(paths[j].map(([n, x, y]) => [n + delay, x, y]));
          if (!p) continue;
          c.save();
          c.globalAlpha = k ? 0.13 : 1;
          local(xx, yy, 1, (j === 0 ? -0.14 : -0.45) * sin(p * 3.14), () => {
            picture(j, -31, -19, 62, 38);
            box(-31, -19, 62, 38, "#fff0", 3);
          });
          c.restore();
        }
      }
      dust(x, 410, (f - drop) / 9);
    }
  }
  function cuttingRoom() {
    if (between(176, 200)) badge("这段在发呆 zzz", 350, 344, white, 11);
    if (between(217, 227)) {
      const p = ramp(217, 225);
      local(
        mix(346, 409, p),
        388 - 29 * wave(217, 223) + 67 * p,
        1 - 0.65 * p,
        -p * 1.3,
        () => scrap(-47, -24),
      );
    }
    if (between(216, 246)) {
      local(
        395,
        452 + 95 * (1 - pulse(216, 221, 241, 246)),
        1,
        0.04 * sin(f),
        () => {
          poly(
            [
              [-27, -27],
              [27, -27],
              [21, 28],
              [-21, 28],
            ],
            "#a2a2ac",
            2,
          );
          for (let j = -1; j < 2; j++)
            line(j * 13, -22, j * 11, 24, "#ccccd2", 4);
          oval(0, 28, 21, 3, "#86868d");
          local(0, -29 - 15 * wave(216, 225), 1, -0.75 * wave(216, 225), () => {
            box(-7, -11, 14, 6, "#aba9ab", 2, 1.6);
            oval(0, -2, 30, 5, "#b4b3bd", 1.75);
            box(-30, -2, 60, 4, "#86878c", 0.75);
          });
        },
      );
      if (between(223, 241))
        shout("哐当!", 479, 462, 24, gold, 1 + 0.18 * wave(223, 230));
      if (f >= 230) badge("拜拜~", 444, 427, white, 7);
    }
    for (const [start, x] of [
      [202, 302],
      [211, 406],
    ]) {
      const k = pulse(start, start + 3, start + 8, start + 16);
      if (k) {
        c.save();
        c.globalAlpha = k;
        shout(
          "唰!",
          x,
          306 - 10 * ramp(start, start + 10),
          23,
          "#f8abc4",
          k,
          start === 202 ? -0.23 : 0.25,
        );
        c.restore();
      }
    }
  }
  function transitions() {
    for (let j = 0; j < 3; j++) {
      const start = [277, 310, 335][j],
        end = [290, 323, 346][j],
        p = ramp(start, end);
      if (!p || p === 1) continue;
      const x = mix([64, 156, 68][j], [202, 350, 478][j], p),
        y = mix([103, 102, 168][j], 388, p) - 126 * sin(p * 3.14);
      for (let i = 1; i < 7; i++) dot(x - i * 4, y - i * 4, 1, "#bdb8a8", 0);
      pin(x, y, j);
    }
    const k = pulse(289, 294, 317, 322);
    if (k) shout("空心入网!", 286, 239, 21, "#6ebeb0", k);
    const p = ramp(364, 375);
    if (p && p < 1)
      local(
        mix(118, 414, p),
        mix(114, 342, p) - 44 * sin(p * 3.14),
        1,
        -0.2 * sin(p * 3.14),
        () => {
          box(-37, -10, 74, 20, "#f6e6b0");
          label("前方高能", 0, 0, 11, gold, true, 1);
        },
      );
  }
  function undo() {
    const pop = pulse(412, 417, 466, 472);
    if (pop) {
      const press = wave(421, 434) + wave(442, 454);
      local(263, 409 + 6 * press, pop, 0, () => {
        box(-58, -30, 116, 66, "#c2bcaf", 8, 1.5);
        box(-58, -36, 116, 66, white, 8, 1.5);
        label("Ctrl+Z", 0, -3, 26, ink, true, 0.9);
      });
      const amount = pulse(421, 425, 444, 451);
      if (amount) shout("撤销!", 256, 253, 23, mint, amount);
      dust(263, 355, (f - 425) / 10);
      dust(263, 355, (f - 447) / 8);
    }
    if (between(448, 474))
      local(622, 176, pulse(448, 452, 467, 474), -0.15, () => {
        c.beginPath();
        c.roundRect(-51, -21, 102, 42, 5);
        edge("#70ac8d", 1.5);
        c.beginPath();
        c.roundRect(-47, -17, 94, 34, 3);
        edge("#70ac8d", 0.7);
        label("已 修 正", 0, 1, 18, "#70ac8d", true, 0.01);
      });
  }
  function performance() {
    if (f < 45 || f >= 807) return;
    const [x, y] = pose([
      [45, 148, -50],
      [52, 150, 265],
      [56, 150, 340],
      [61, 150, 332],
      [79, 151, 332],
      [158, 151, 332],
      [171, 147, 332],
      [416, 147, 332],
      [425, 263, 351],
      [430, 263, 351],
      [436, 263, 332],
      [442, 263, 335],
      [448, 263, 351],
      [452, 263, 351],
      [467, 355, 332],
      [479, 415, 323],
      [593, 415, 323],
      [611, 415, 386],
      [657, 415, 386],
      [671, 475, 405],
      [684, 519, 429],
      [697, 605, 387],
      [709, 699, 325],
      [794, 699, 325],
      [806, 763, 393],
    ]);
    const hop =
      wave(416, 426) * 78 +
      wave(452, 467) * 62 +
      wave(592, 610) * 57 +
      wave(696, 709) * 102 +
      wave(741, 757) * 45;
    const ay = y - hop - 19 * wave(434, 447) - 37 * wave(782, 794);
    const sq =
      1 +
      0.42 * wave(45, 54) -
      0.26 * wave(54, 60) -
      0.17 * wave(423, 429) -
      0.15 * wave(446, 451) -
      0.17 * wave(706, 712);
    const gaze =
      between(51, 57) || between(413, 427) || between(537, 543)
        ? "shock"
        : between(63, 73) ||
            between(491, 504) ||
            between(518, 537) ||
            between(651, 662) ||
            between(718, 743)
          ? "star"
          : between(146, 164) ||
              between(202, 223) ||
              between(406, 414) ||
              between(504, 518)
            ? "angry"
            : between(771, 783)
              ? "ouch"
              : between(129, 146) ||
                  between(232, 254) ||
                  between(561, 695) ||
                  between(782, 799)
                ? "joy"
                : "alert";
    const glasses = f < 541 ? 0 : between(541, 559) || f >= 802 ? 1 : 2;
    const up =
      between(139, 146) ||
      between(597, 607) ||
      between(698, 706) ||
      between(782, 799);
    if (between(663, 694)) {
      for (let sign of [-1, 1]) {
        const a = x + sign * 15;
        poly(
          [
            [a - 6, ay + 25],
            [a + 6, ay + 25],
            [a, ay + 48 + 10 * sin(f)],
          ],
          "#fe9855",
          0,
        );
        line(a, ay + 26, a, ay + 48, gold, 2);
      }
      dust(x, ay + 31, (f % 6) / 6);
    }
    actor(
      x,
      ay,
      1,
      gaze,
      between(771, 782) ? -0.36 : 0,
      up ? 1 : 0,
      glasses,
      sq,
    );
    function hand(u, v, p = 1, curve = -20, side = Math.sign(u - x) || 1) {
      if (!p) return;
      const shoulder = x + side * 27;
      reach(shoulder, ay, mix(shoulder, u, p), mix(ay, v, p), curve * p);
    }
    for (let j = 0; j < 4; j++) {
      const n = [66, 80, 92, 105][j];
      hand(
        70 + (j % 2) * 89,
        j < 2 ? 108 : 175,
        pulse(n - 6, n - 3, n, n + 3),
        j % 2 ? 22 : -19,
        j % 2 ? 1 : -1,
      );
    }
    if (between(422, 430)) shout("?", x + 9, ay - 38, 16, gold);
    if (between(59, 81)) badge("开 工 ！", 151, 281, white, 13);
    if (between(147, 164))
      hand(mix(75, 272, ramp(149, 164)), 305, pulse(147, 150, 161, 164), 7, -1);
    if (between(197, 220)) {
      const end = f < 210 ? 301 : 399,
        h = 349 + 69 * ramp(f < 210 ? 201 : 211, f < 210 ? 207 : 217);
      const p = pulse(197, 202, 216, 220);
      hand(end, h, p, 12, 1);
      if (p > 0.97) {
        poly(
          [
            [end, h - 2],
            [end + 16, h],
            [end, h + 2],
          ],
          "#bbbbbf",
        );
        dot(end - 1, h, 2, white);
        line(end, 364, end, h, "#ffdf88", 2);
      }
    }
    hand(155, 66, pulse(244, 250, 258, 263), -19, -1);
    hand(67, 104, pulse(262, 265, 278, 283), -11, -1);
    if (between(249, 261)) badge("清爽！", 151, 281, white, 12);
    hand(155, 104, pulse(297, 302, 309, 314), -21, -1);
    hand(68, 168, pulse(324, 329, 335, 339), -5, -1);
    hand(157, 169, pulse(330, 334, 337, 341), -16, 1);
    hand(167, 68, pulse(352, 357, 360, 364), -28, 1);
    hand(122, 112, pulse(361, 365, 366, 370), -14, 1);
    if (between(470, 592)) {
      const [u, v] = pose([
        [470, 766, 117],
        [479, 766, 117],
        [495, 876, 117],
        [497, 876, 117],
        [503, 822, 162],
        [515, 923, 162],
        [549, 923, 162],
        [557, 824, 162],
        [562, 766, 207],
        [587, 860, 207],
      ]);
      hand(u, v, pulse(470, 475, 587, 592), -27, 1);
      if (between(494, 501)) sparkle(876, 117, 15 * wave(494, 501), gold);
    }
    if (between(540, 555)) badge("……太亮了", 415, 274, white, 10);
    if (between(597, 611)) badge("稳了", x, ay - 54, white, 12);
    if (between(639, 653)) hand(889, 437, pulse(639, 644, 648, 653), -32, 1);
    if (between(652, 687))
      shout("卡点!", 170, 281, 26, mint, pulse(652, 655, 680, 687), -0.18);
    hand(865, 27, pulse(710, 717, 743, 748), -39, 1);
    if (between(751, 770)) badge("···", x, ay - 48, white, 11);
    if (between(772, 794)) {
      shout(
        "BONK!",
        x - 34,
        ay - 37,
        25,
        gold,
        pulse(772, 775, 787, 794),
        -0.31,
      );
      for (let j = 0; j < 10; j++) {
        let a = j * 0.63;
        line(
          x - 36 + 52 * cos(a),
          ay - 33 + 36 * sin(a),
          x - 36 + 68 * cos(a),
          ay - 33 + 49 * sin(a),
        );
      }
    }
    if (between(782, 805))
      shout("叮!", 649, 102, 22, mint, pulse(782, 786, 798, 805));
  }
  function ending(progress) {
    box(0, 0, 960, 540, "rgba(255,253,247," + 0.63 * progress + ")", 0, 0);
    phone(
      mix(480, 451, progress),
      mix(161, 270, progress),
      mix(1, 1.53, progress),
      true,
    );
    actor(
      769,
      390 - 20 * wave(804, 813),
      1.49,
      f >= 858 ? "joy" : "alert",
      0,
      0,
      f < 850 ? 1 : 2,
    );
    if (f >= 882)
      reach(
        811,
        392,
        mix(816, 836, ramp(882, 890)),
        mix(392, 365 + 6 * sin(t * 15), ramp(882, 890)),
        6,
      );
    local(-166 + 336 * progress, 246, 1, -0.023 - 0.08 * (1 - progress), () => {
      c.save();
      shadow();
      box(-136, -121, 272, 242, white, 4, 1.5);
      c.restore();
      box(-39, -130, 78, 17, "#f4c536ac", 0, 0);
      for (let i = 0; i < 5; i++)
        line(-120, -59 + i * 40, 120, -59 + i * 40, "#e9e6db", 0.7);
      label(
        "30 秒剪完，".slice(0, Math.floor(6 * ramp(815, 831))),
        -58,
        -80,
        20,
      );
      const text = model.slice(0, Math.ceil(model.length * ramp(843, 859)));
      c.save();
      c.font = 'bold 37px "Chalkboard SE", "Marker Felt", sans-serif';
      c.textAlign = "left";
      c.letterSpacing = "5px";
      c.fillStyle = ink;
      c.fillText(text, -114, -5, 222);
      c.restore();
      if (f >= 861)
        bow(
          -114,
          39,
          -114 + 112 * ramp(861, 867),
          35,
          -114 + 227 * ramp(861, 867),
          35,
          red,
          4,
        );
      label("— 小克 收".slice(0, Math.ceil(6 * ramp(870, 882))), 50, 76, 21);
    });
  }
  if (f >= 20) {
    const [cx, cy, zoom] = pose([
      [20, 480, 161, 1],
      [62, 480, 161, 1],
      [76, 530, 126, 1.12],
      [156, 530, 126, 1.12],
      [174, 610, 85, 1.29],
      [232, 610, 85, 1.29],
      [247, 564, 128, 1.2],
      [257, 564, 128, 1.2],
      [270, 614, 137, 1.28],
      [369, 614, 137, 1.28],
      [381, 521, 153, 1.35],
      [466, 521, 153, 1.35],
      [470, 486, 162, 1.36],
      [473, 382, 190, 1.38],
      [476, 305, 211, 1.396],
      [480, 288, 216, 1.4],
      [595, 288, 216, 1.4],
      [599, 304, 207, 1.37],
      [601, 346, 190, 1.31],
      [603, 422, 152, 1.16],
      [605, 455, 137, 1.1],
      [608, 469, 131, 1.08],
      [703, 469, 131, 1.08],
      [707, 449, 142, 1.115],
      [710, 390, 177, 1.21],
      [713, 346, 203, 1.28],
      [716, 335, 210, 1.3],
      [744, 335, 210, 1.3],
      [773, 275, 229, 1.44],
      [782, 275, 229, 1.44],
      [786, 308, 217, 1.35],
      [789, 386, 191, 1.19],
      [791, 437, 175, 1.08],
      [793, 466, 165, 1.03],
      [796, 480, 161, 1],
    ]);
    local(cx, cy, zoom, 0, () => {
      c.translate(-480, -161);
      if (f >= 25) box(10, 4, 940, 530, "#f8f5ed", 9, 0);
      function trace(x, y, w, h, start, end, draw) {
        if (f < start) return;
        if (f >= end) {
          draw();
          return;
        }
        c.save();
        c.beginPath();
        c.roundRect(x, y, w, h, 7);
        const length = 2 * (w + h),
          step = ramp(start, end) * length;
        c.setLineDash([step, length]);
        edge();
        c.restore();
      }
      trace(10, 4, 940, 530, 20, 29, () =>
        box(10, 4, 940, 530, "#0000", 9, 1.4),
      );
      trace(20, 10, 920, 32, 23, 30, header);
      trace(20, 51, 190, 234, 28, 33, browser);
      trace(750, 51, 189, 234, 35, 41, settings);
      trace(20, 295, 919, 231, 39, 45, timeline);
      if (f >= 31 && f < 802) phone(480, 161, ramp(30, 36));
      if (f >= 41) {
        dot(480, 282, 6.5, white, 0.85);
        label("⏮   Ⅱ   ⏭", 480, 282, 10);
      }
      dragClips();
      cuttingRoom();
      transitions();
      undo();
      performance();
      if (hot > 0 && f > 514)
        shout(
          "饱和度:拉满",
          614,
          79,
          29,
          "#f44193",
          pulse(514, 520, 547, 553),
          -0.05,
        );
    });
    // This is a camera effect. Apply the grade once to the flattened frame.
    if (hot) {
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.filter =
        "saturate(" + (1 + 1.46 * hot) + ") contrast(" + (1 + 0.08 * hot) + ")";
      c.drawImage(c.canvas, 0, 0);
      c.restore();
    }
    if (between(346, 352)) {
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      const shifted = c.getImageData(0, 0, 1920, 1080),
        pixels = shifted.data;
      for (let y = 0; y < 1080; y++) {
        const off =
          4 *
          Math.round(13 * wave(346, 352) * (1 + 0.4 * sin(Math.floor(y / 47))));
        for (let j = y * 7680; j + off < (y + 1) * 7680; j += 4)
          pixels[j] = pixels[j + off];
      }
      c.putImageData(shifted, 0, 0);
      c.restore();
    }
    if (shade) box(0, 0, 960, 540, "rgba(12,8,14," + 0.37 * shade + ")", 0, 0);
    if (f >= 802) ending(ramp(802, 811));
    if (f >= 782)
      for (let j = 0; j < 95; j++) {
        const y = (f - 782) * (1.6 + (2 * (j % 7)) / 6) - j * 3;
        local(480 + 467 * sin(j * 29), y, 1, j + f * 0.16, () =>
          box(-2, -1, 4, 2, [red, mint, gold, "#7952a6"][j % 4], 0, 0),
        );
      }
  }
  if (f < 30) opening();
}
