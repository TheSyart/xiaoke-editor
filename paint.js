// Logical stage: 960 by 540. All timings in seconds.
export function paint(
  c,
  t,
  { title = "小克剪辑大挑战", model = "Opus 5.5" } = {},
) {
  c.scale(2, 2);
  const ink = "#241d19",
    paper = "#faf7ec",
    red = "#cd5641",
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
      'px "Kaiti SC","KaiTi","Chalkboard SE","PingFang SC",sans-serif';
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
  if (t < 1.16) {
    local(480, 260, 1 + 0.15 * ease(0.83, 1.16), 0, () => {
      box(-244, -74, 490, 151, "#ddd9cf");
      box(-245, -76, 490, 150, white);
      box(-245, -76, 490, 22, paper);
      [red, gold, mint].forEach((col, i) => dot(-230 + 12 * i, -65, 4, col));
      label("小克.js — 草稿", 0, -65, 10, "#999");
      let n = Math.floor(43 * ease(0, 0.73));
      [
        ["const ", "剪辑软件", " = ", "小克", ".写代码()"],
        ["剪辑软件", ".画出(", "时间轴，预览，面板", ")"],
        ["小克", ".钻进去()"],
      ].forEach((row, i) => {
        let x = -202,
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
          label(str, 0, -500, 20, col);
          const w = c.measureText(str).width;
          label(str, x + w / 2, y, 20, col);
          x += w;
        }
        if (i === 2) box(x + 3, y - 10, 4, 20, red, 0, 0);
      });
    });
    return;
  }
  const finish = ease(26.9, 27.55),
    sat = ease(16.7, 17.48) - ease(18, 19.3);
  function actor(x, y, s, pose = 0, glasses = false) {
    local(x, y, s, 0.04 * sin(t * 9), () => {
      for (const side of [-1, 1]) {
        const end = side * 48,
          ey = pose ? -22 + 6 * sin(t * 16) : 3;
        line(side * 26, 0, end, ey, ink, 6);
        line(side * 26, 0, end, ey, red, 3);
        dot(end, ey, 5, red);
        for (let j = 0; j < 2; j++)
          box(side * 20 + j * 10 - 8, 16, 7, 20 + sin(t * 15 + j) * 2, red, 1);
      }
      box(-34, -22, 68, 44, red, 5, 2);
      line(-30, -18, -12, -18, "#ffb299", 2);
      if (glasses) {
        box(-25, -32, 50, 10, ink);
        label("▰    ▰", 0, -28, 8, white);
      }
      for (const a of [-11, 11]) {
        if (pose) label("⌒", a, -2, 13, ink, true);
        else dot(a, -5, 1.8, ink, 0);
      }
      label("﹀", 0, 5, 9);
      star(27, -13, 3);
    });
  }
  function picture(i, x, y, w, h) {
    c.save();
    c.beginPath();
    c.roundRect(x, y, w, h, 4);
    c.clip();
    c.translate(x + w / 2, y + h / 2);
    c.scale(w / 150, h / 240);
    const g = c.createLinearGradient(0, -120, 0, 120);
    g.addColorStop(0, ["#171d42", "#fae9ac", "#aee8da", "#6254b5"][i]);
    g.addColorStop(1, ["#766a9f", "#ecb473", "#f8efdd", "#ff9ad8"][i]);
    box(-75, -120, 150, 240, g, 0, 0);
    if (i === 0) {
      dot(30, -60, 15, gold, 0);
      dot(37, -66, 15, "#303056", 0);
      for (let j = 0; j < 13; j++) {
        const a = j * 13 - 78,
          b = 30 + 27 * sin(j * 7);
        box(a, b, 14, 140, "#20213a", 0);
        for (let k = 0; k < 8; k++)
          box(
            a + 3 + (k % 2) * 6,
            b + 6 + Math.floor(k / 2) * 11,
            3,
            5,
            sin(j + k + t) > 0 ? gold : "#626282",
            0,
            0,
          );
      }
    } else if (i === 1) {
      box(-75, -120, 150, 36, "#465197", 0, 0);
      label("·   拉  面  屋   ·", 0, -101, 13, white, true);
      dot(0, 28, 47, white, 2);
      box(-47, 22, 94, 14, "#ee8a81");
      local(0, 12, 1, 0, () => {
        c.scale(1, 0.35);
        dot(0, 0, 54, white, 3);
        dot(0, 0, 46, "#985d35");
      });
      for (let j = 0; j < 12; j++)
        dot(
          33 * sin(j * 5),
          11 + 7 * cos(j),
          5,
          [gold, mint, "#ffc2ba"][j % 3],
        );
      for (let j = 0; j < 2; j++)
        line(10 + j * 5, -14, 74, -71 + j * 5, ink, 4);
      for (let j = 0; j < 6; j++) line(10 + j * 2, -15, 6 + j * 3, 9, gold, 2);
    } else if (i === 2) {
      local(0, 14 + 5 * sin(5 * t), 1, 0.12 * sin(5 * t), () => {
        dot(0, 65, 56, "#e89742");
        dot(0, 62, 34, white, 0);
        for (const a of [-32, 32]) {
          dot(a, -33, 15, "#e89742");
          label("♥", a * 1.6, -60, 15, "#ed8e9c", true, 2);
        }
        dot(0, -8, 44, "#ef9f4e");
        dot(0, 7, 30, white, 0);
        label("•  ᴥ  •", 0, 1, 18, ink, true);
      });
    } else {
      for (let j = -3; j <= 3; j++) {
        c.beginPath();
        c.moveTo(0, -80);
        c.lineTo(j * 46, 54);
        c.lineTo(j * 46 + 20, 54);
        fill("#fff4fc32");
      }
      for (let j = 0; j < 6; j++)
        for (let k = 0; k < 9; k++)
          box(
            k * 19 - 80,
            36 + j * 15,
            19,
            15,
            ["#39376d", "#5a66ab", "#a696cf", "#242747"][
              (k + j + Math.floor(t * 3)) % 4
            ],
            0,
            0,
          );
      line(0, -120, 0, -80);
      dot(0, -80, 16, "#cdbbf9");
      star(-6, -84, 6);
      actor(0, 17 + 5 * sin(t * 11), 0.76, 1);
    }
    for (let j = 0; j < 14; j++)
      star(71 * sin(37 * j), -60 + 48 * cos(5 * j), 1.7 + sin(t * 5 + j));
    c.restore();
  }
  const left = ease(1.8, 2.7) - ease(14.7, 16),
    right = ease(15.7, 16.6) - ease(19, 20.4) + ease(23, 24) - ease(25.6, 26.5);
  local(
    480 + 90 * left - 235 * right + sin(13 * t) * 0.6,
    270 + 108 * right,
    1 + 0.15 * left + 0.4 * right,
    0.0015 * sin(9 * t),
    () => {
      c.translate(-480, -270);
      box(10, 5, 940, 528, paper, 9, 1.6);
      box(21, 11, 918, 32, white);
      [red, gold, mint].forEach((a, j) => dot(34 + 11 * j, 27, 4, a));
      label("🧰  小克剪辑_最终版_打死不改(3).mp4", 192, 27, 13);
      box(425, 14, 110, 26, ink);
      label(
        "00:00:" +
          String(Math.floor(t)).padStart(2, "0") +
          ":" +
          String(Math.floor(t * 30) % 30).padStart(2, "0"),
        480,
        27,
        13,
        white,
      );
      label("· 已自动保存", 592, 27, 10, "#888");
      box(746, 15, 42, 22, paper);
      label("1080p", 767, 26);
      box(797, 14, 134, 25, t < 24 ? mint : gold);
      label(
        t < 24
          ? "⬆  导出"
          : t < 26
            ? "渲染 " + Math.floor(100 * ease(24, 26)) + "%"
            : "完成 ✓",
        864,
        27,
        13,
        t < 24 ? white : ink,
        true,
      );
      box(20, 51, 190, 235, white, 6);
      const tab = t < 9.9 ? 0 : t < 12 ? 1 : 2;
      ["素材", "转场", "文字"].forEach((s, i) => {
        box(27 + i * 60, 57, 55, 19, i === tab ? gold : paper);
        label(s, 54 + i * 60, 67);
      });
      if (!tab)
        for (let j = 0; j < 4; j++) {
          const x = 30 + (j % 2) * 87,
            y = 84 + Math.floor(j / 2) * 72;
          picture(j, x, y, 80, 46);
          label(
            ["夜景.mp4", "拉面.mp4", "柴犬.mov", "小克蹦迪.mp4"][j],
            x + 40,
            y + 55,
            9,
          );
        }
      else if (tab === 1)
        for (let j = 0; j < 6; j++) {
          const x = 30 + (j % 2) * 87,
            y = 84 + Math.floor(j / 2) * 65;
          box(
            x,
            y,
            78,
            42,
            ["#d4c8f9", "#b8e6de", "#ffcedf", "#cde8ff", "#fff0bd", "#d8ccf3"][
              j
            ],
          );
          label(["◩", "◫", "◉", "⊕", "◧", "◈"][j], x + 39, y + 20, 20);
          label(
            ["淡入", "推入", "闪白", "放大", "滑动", "弹出"][j],
            x + 39,
            y + 52,
            9,
          );
        }
      else
        ["前方高能", "粉色泡泡", "霓虹 NEON"].forEach((s, j) => {
          box(30, 84 + 64 * j, 170, 54, [paper, "#ffe6ee", "#382647"][j]);
          label(s, 115, 111 + 64 * j, 16, j ? white : gold, true, j ? 0 : 2);
        });
      box(750, 51, 188, 235, white, 7);
      label("调整  ✧", 785, 72, 14, ink, true);
      ["闪光", "饱和度", "缩放冲击", "速度"].forEach((s, j) => {
        const y = 110 + 44 * j,
          p = [0.7, 0.36 + 0.64 * sat, 0.6 * ease(18.6, 19.7), 0.5][j];
        label(s, 779, y - 12);
        label(j === 3 ? "1.0x" : Math.round(p * 100) + "%", 915, y - 12);
        box(766, y, 156, 5, paper);
        box(766, y, p * 156, 5, j === 1 && sat > 0.5 ? red : mint);
        dot(766 + p * 156, y + 2, 7, white);
        dot(766 + p * 156, y + 2, 1, ink);
      });
      box(21, 295, 917, 230, white, 5);
      for (let j = 0; j < 17; j++) {
        const x = 77 + j * 52;
        line(x, 316, x, 324);
        label("0:" + String(j * 2).padStart(2, "0"), x, 308, 9);
      }
      ["T", "▶", "♫"].forEach((s, j) => {
        box(
          30,
          [332, 367, 423][j],
          27,
          [25, 46, 26][j],
          [paper, "#ddf3e4", "#eae1f9"][j],
        );
        label(s, 43, [344, 390, 436][j], 14);
      });
      const cut = ease(7, 7.7),
        gap = 80 * (1 - ease(8.4, 9));
      for (let j = 0; j < 4; j++) {
        const p = ease(2.1 + j * 0.6, 3 + j * 0.6);
        if (!p) continue;
        const x = 75 + j * 141 + (j > 1 ? gap : 0),
          y = 368;
        local(
          mix(76 + (j % 2) * 90, x, p),
          mix(112 + Math.floor(j / 2) * 70, y, p),
          0.65 + 0.35 * p,
          -0.24 * sin(p * 3.14),
          () => {
            for (let k = 0; k < 3; k++) picture(j, k * 46, 0, 46, 45);
            box(0, 0, 138, 45, "#ffffff09");
            box(0, 0, 58, 13, white);
            label(
              ["夜景.mp4", "拉面.mp4", "柴犬.mov", "小克蹦迪.mp4"][j],
              29,
              7,
              9,
            );
          },
        );
        if (j && t > 10 + j * 0.36) {
          dot(x - 2, 392, 10, mint);
          label("◫", x - 2, 392);
        }
      }
      if (t > 3.4 && t < 8.6)
        local(359, 368 + cut * 108, 0.98, cut * 0.15, () => {
          box(0, 0, 79, 44, "#837973");
          label("废片", 40, 21, 12, white);
        });
      if (t > 4) {
        const w = 830 - 115 * ease(21, 22.8);
        box(75, 422, w, 26, "#e0d8f1");
        for (let j = 0; j < w; j += 3) {
          const h = 9 * sin(j * 0.27) * cos(j * 0.07);
          line(75 + j, 435 - h, 75 + j, 435 + h, "#9882be");
        }
        label("♫ 小克的节拍.wav", 131, 435, 10);
      }
      if (t > 12.3) {
        box(356, 336, 151, 20, gold);
        label("T   前方高能预警", 431, 346);
      }
      const needle = 72 + Math.max(0, t - 2) * 22;
      line(needle, 321, needle, 470, "#da373d", 1.5);
      dot(needle, 320, 5, red);
      label("◀    ⏸    ▶", 463, 282);
      if (t > 2 && t < 27) {
        const ax =
          t < 9
            ? 103 + (t - 2) * 40
            : t < 15
              ? 94 + (t - 9) * 67
              : t < 20
                ? 588
                : 470 + (t - 20) * 49;
        const ay = t > 22 && t < 23 ? 458 : 338 + 4 * sin(t * 9);
        if (
          (t > 3 && t < 4.3) ||
          (t > 9 && t < 10) ||
          (t > 16 && t < 20) ||
          (t > 21 && t < 22) ||
          (t > 23.5 && t < 25)
        ) {
          const [x, y] =
            t < 10
              ? [161, 176]
              : t < 20
                ? [
                    766 +
                      156 *
                        (t < 18.5 ? 0.36 + 0.64 * sat : 0.6 * ease(18.6, 19.7)),
                    t < 18.5 ? 156 : 200,
                  ]
                : t < 22
                  ? [902, 434]
                  : [866, 26];
          for (const w of [8, 5]) {
            c.beginPath();
            c.moveTo(ax, ay);
            c.quadraticCurveTo((ax + x) / 2 + 20, (ay + y) / 2 - 42, x, y);
            edge(w === 8 ? ink : red, w);
          }
          dot(x, y, 6, red);
        }
        actor(ax, ay, 0.94, t > 25, t > 19);
        if (t < 3 || (t > 6 && t < 7)) {
          box(ax - 39, ay - 65, 82, 29, white, 12);
          label(t < 3 ? "开 工 ！" : "这段不要", ax, ay - 50, 13);
        }
        if (t > 7.6 && t < 8.9) {
          box(370, 449, 53, 72, "#b0acb7");
          box(364, 442, 65, 10, "#ccc");
          label("哐当！", 476, 482, 26, gold, true, 4);
        }
        if (t > 14 && t < 15.8) {
          box(ax - 57, ay + 32, 113, 54, white);
          label("Ctrl+Z", ax, ay + 61, 26, ink, true);
        }
        if (t > 21 && t < 23)
          label("✂ 咔嚓", ax - 40, ay + 34, 21, mint, true, 3);
      }
      if (t > 10 && t < 11) label("丝滑入场!", 285, 250, 25, mint, true, 4);
      if (t > 14 && t < 15) label("撤销!", 288, 247, 29, mint, true, 4);
      if (t > 15 && t < 16) label("☑ 已修正", 620, 169, 25, mint, true);
      if (t > 18 && t < 18.6) box(0, 0, 960, 540, "#100a004a", 0, 0);
      if (!finish) phone(463, 161, 1);
      if (t > 16.7 && t < 18.1)
        local(605, 77, 0.5 + 0.5 * sat, -0.06, () =>
          label("饱和度:拉满", 0, 0, 32, "#ff3792", true, 6),
        );
    },
  );
  function phone(x, y, s) {
    local(x, y, s, 0, () => {
      box(-73, -113, 146, 226, "#171317", 17, 2);
      box(-77, -60, 4, 17, ink);
      const i =
        t < 5
          ? 0
          : t < 11
            ? 1
            : t < 15
              ? 2
              : t < 16
                ? 0
                : t < 27
                  ? 3
                  : t < 27.5
                    ? 0
                    : t < 28
                      ? 1
                      : t < 28.5
                        ? 2
                        : 3;
      if (t > 1.62) {
        c.save();
        c.filter =
          t > 6 && t < 7
            ? "grayscale(1) blur(3px)"
            : "saturate(" + (1 + sat * 4) + ")";
        picture(i, -66, -106, 132, 212);
        c.restore();
      }
      box(-11, -100, 22, 5, "#111");
      if ((t > 12.35 && t < 16) || (t > 20.8 && t < 21.7))
        label("前方高能预警", 0, 46, 17, gold, true, 3);
      if (t > 28.54)
        local(0, -34, 1 + 0.12 * sin(t * 13), -0.15, () =>
          label("拿捏了！", 0, 0, 22, gold, true, 4),
        );
      if (finish) {
        label("♥", 51, -48, 14, red, true, 1);
        label("10.2w", 51, -36, 6, white);
        label("➜", 51, 1, 12, white);
        label("@小克 · " + model, -16, 81, 8, white);
        label("#AI剪辑 #" + title, -16, 93, 6, white);
      }
    });
  }
  if (finish) {
    box(0, 0, 960, 540, "rgba(255,253,246," + 0.69 * finish + ")", 0, 0);
    phone(460, 185 + 85 * finish, 1 + 0.51 * finish);
    actor(775, 391, 1.34, 1, true);
    local(-136 + 303 * finish, 246, 1, -0.025, () => {
      box(-132, -122, 264, 244, white);
      box(-38, -132, 76, 17, "#ffdb76aa", 1, 0);
      for (let i = 0; i < 4; i++)
        line(-117, -58 + i * 53, 116, -58 + i * 53, "#eee");
      label("30 秒剪完，", -50, -81, 21);
      label(
        model.slice(0, Math.ceil(model.length * ease(28, 29))),
        0,
        -5,
        37,
        ink,
        true,
      );
      line(-110, 39, -110 + 220 * ease(28.8, 29.35), 36, red, 4);
      label("— 小克 收", 62, 83, 21);
    });
    for (let j = 0; j < 80; j++)
      box(
        480 + 470 * sin(29 * j),
        (j * 37 + 140 * t) % 540,
        4,
        2,
        [red, mint, gold][j % 3],
        0,
        0,
      );
  }
}
