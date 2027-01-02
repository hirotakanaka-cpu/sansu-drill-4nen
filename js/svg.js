/* さんすうドリル 4ねんせい — 図（SVG） */
(function (global) {
  'use strict';
  var SD = global.SD;
  var F = SD.FIG = {};
  var INK = '#1f2a44', SUB = '#5b6780', BLUE = '#2f6fde', RED = '#d93a32', GREEN = '#2f9e6b', FILL = '#e8f0ff';

  function svg(w, h, body, cls) {
    return '<svg class="fig ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" style="max-width:100%;height:auto" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">' + body + '</svg>';
  }
  function t(x, y, s, o) {
    o = o || {};
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + (o.size || 15) + '" fill="' + (o.color || INK) + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.bold ? ' font-weight="bold"' : '') + ' dominant-baseline="middle">' + SD.esc(s) + '</text>';
  }
  function line(x1, y1, x2, y2, o) {
    o = o || {};
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (o.color || INK) + '" stroke-width="' + (o.w || 2) + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function poly(pts, o) {
    o = o || {};
    return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + (o.fill || FILL) + '" stroke="' + (o.color || INK) + '" stroke-width="' + (o.w || 2.5) + '" stroke-linejoin="round"/>';
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  function rad(d) { return d * Math.PI / 180; }
  F.svg = svg; F.t = t; F.line = line; F.poly = poly;

  /* おれせんグラフ  opt: {labels, values, unit, yMax, yStep, title, xTitle} */
  F.lineGraph = function (o) {
    var W = 340, H = 240, L = 46, R = 12, T = 30, B = 40;
    var n = o.labels.length, pw = W - L - R, ph = H - T - B;
    var s = t(L - 6, 14, o.unit ? '（' + o.unit + '）' : '', { size: 12, anchor: 'start', color: SUB });
    if (o.title) s += t(W / 2 + 14, 14, o.title, { size: 13, bold: true });
    for (var v = 0; v <= o.yMax; v += o.yStep) {
      var y = T + ph - ph * v / o.yMax;
      s += line(L, y, W - R, y, { color: '#d9dee8', w: 1 });
      s += t(L - 6, y, String(v), { size: 11, anchor: 'end', color: SUB });
    }
    s += line(L, T, L, T + ph, { w: 1.5 }) + line(L, T + ph, W - R, T + ph, { w: 1.5 });
    var pts = [];
    for (var i = 0; i < n; i++) {
      var x = L + pw * (i + 0.5) / n;
      var yy = T + ph - ph * o.values[i] / o.yMax;
      pts.push([x, yy]);
      s += t(x, T + ph + 14, o.labels[i], { size: 11, color: SUB });
    }
    if (o.xTitle) s += t(W - R, H - 8, o.xTitle, { size: 11, anchor: 'end', color: SUB });
    s += '<polyline points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="' + RED + '" stroke-width="2.5"/>';
    pts.forEach(function (p) { s += '<circle cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="4" fill="' + RED + '"/>'; });
    return svg(W, H, s);
  };

  /* ぶんどきと かく  deg: 0〜180。base: 下の 辺の むき（0=右）  */
  F.protractor = function (deg, opt) {
    opt = opt || {};
    var W = 320, H = 190, cx = 160, cy = 168, R = 140;
    var s = '<path d="M ' + (cx - R) + ' ' + cy + ' A ' + R + ' ' + R + ' 0 0 1 ' + (cx + R) + ' ' + cy + ' Z" fill="#fffbe6" stroke="#c9b25a" stroke-width="1.5"/>';
    for (var a = 0; a <= 180; a += 5) {
      var len = a % 10 === 0 ? 12 : 6;
      var c = Math.cos(rad(a)), sn = Math.sin(rad(a));
      s += line(cx + R * c, cy - R * sn, cx + (R - len) * c, cy - (R - len) * sn, { color: '#9a8530', w: 1 });
      if (a % 30 === 0) {
        s += t(cx + (R - 24) * c, cy - (R - 24) * sn, String(a), { size: 11, color: '#7a6a20' });
      }
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + INK + '"/>';
    s += line(cx, cy, cx + R + 6, cy, { color: BLUE, w: 3 });
    s += line(cx, cy, cx + (R + 6) * Math.cos(rad(deg)), cy - (R + 6) * Math.sin(rad(deg)), { color: BLUE, w: 3 });
    var ar = 30;
    s += '<path d="M ' + (cx + ar) + ' ' + cy + ' A ' + ar + ' ' + ar + ' 0 0 0 ' + r1(cx + ar * Math.cos(rad(deg))) + ' ' + r1(cy - ar * Math.sin(rad(deg))) + '" fill="none" stroke="' + RED + '" stroke-width="2.5"/>';
    s += t(cx + 46 * Math.cos(rad(deg / 2)), cy - 46 * Math.sin(rad(deg / 2)), 'あ', { size: 15, color: RED, bold: true });
    return svg(W, H, s);
  };

  /* 180どより 大きい かく：ちいさい ほうの かくを しめす */
  F.reflex = function (small) {
    var W = 260, H = 230, cx = 130, cy = 115, R = 95;
    var s = line(cx, cy, cx + R, cy, { color: BLUE, w: 3 });
    s += line(cx, cy, cx + R * Math.cos(rad(small)), cy - R * Math.sin(rad(small)), { color: BLUE, w: 3 });
    // 小さい かく
    var ar = 26;
    s += '<path d="M ' + (cx + ar) + ' ' + cy + ' A ' + ar + ' ' + ar + ' 0 0 0 ' + r1(cx + ar * Math.cos(rad(small))) + ' ' + r1(cy - ar * Math.sin(rad(small))) + '" fill="none" stroke="' + SUB + '" stroke-width="2"/>';
    s += t(cx + 46 * Math.cos(rad(small / 2)), cy - 46 * Math.sin(rad(small / 2)), small + '°', { size: 14, color: SUB, bold: true });
    // 大きい かく
    var br = 40;
    s += '<path d="M ' + (cx + br) + ' ' + cy + ' A ' + br + ' ' + br + ' 0 1 1 ' + r1(cx + br * Math.cos(rad(small))) + ' ' + r1(cy - br * Math.sin(rad(small))) + '" fill="none" stroke="' + RED + '" stroke-width="2.5"/>';
    var mid = small + (360 - small) / 2;
    s += t(cx + 58 * Math.cos(rad(mid)), cy - 58 * Math.sin(rad(mid)), 'あ', { size: 16, color: RED, bold: true });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + INK + '"/>';
    return svg(W, H, s);
  };

  /* へいこうな 2本の 直線と、ななめの 直線。mark: 'same'（同じ いち）| 'next'（となり）| 'cross'（たいちょう：むかいあう） */
  F.parallel = function (a, mark) {
    var W = 320, H = 220, y1 = 70, y2 = 160;
    var s = line(20, y1, 300, y1, { w: 2.5 }) + line(20, y2, 300, y2, { w: 2.5 });
    s += t(306, y1, 'ア', { size: 13, anchor: 'start' }) + t(306, y2, 'イ', { size: 13, anchor: 'start' });
    var dx = 110 / Math.tan(rad(a)); // 高さ 110 あたりで よこに すすむ ぶん
    var xb = 160 - dx * (y2 - y1 + 50) / 110 / 2;
    // ななめの 線： (x(y)) = x0 + (y0 - y) / tan(a)
    function xAt(y) { return 160 + (115 - y) / Math.tan(rad(a)); }
    s += line(xAt(205), 205, xAt(15), 15, { w: 2.5, color: BLUE });
    // 上の まじわりの 右上の かく（＝a）に あ
    var p1 = [xAt(y1), y1], p2 = [xAt(y2), y2];
    function arc(p, from, to, col, label) {
      var r = 22;
      var x1 = p[0] + r * Math.cos(rad(from)), yy1 = p[1] - r * Math.sin(rad(from));
      var x2 = p[0] + r * Math.cos(rad(to)), yy2 = p[1] - r * Math.sin(rad(to));
      var mid = (from + to) / 2;
      return '<path d="M ' + r1(x1) + ' ' + r1(yy1) + ' A ' + r + ' ' + r + ' 0 0 0 ' + r1(x2) + ' ' + r1(yy2) + '" fill="none" stroke="' + col + '" stroke-width="2.5"/>' +
        t(p[0] + 38 * Math.cos(rad(mid)), p[1] - 38 * Math.sin(rad(mid)), label, { size: 14, color: col, bold: true });
    }
    s += arc(p1, 0, a, RED, a + '°');
    if (mark === 'same') s += arc(p2, 0, a, GREEN, 'い');
    else if (mark === 'next') s += arc(p2, a, 180, GREEN, 'い');
    else s += arc(p2, 180, 180 + a, GREEN, 'い');
    return svg(W, H, s);
  };

  /* しかくけい  type: daikei|heikou|hishi|chouhou|seihou|futsuu */
  F.quad = function (type, rot) {
    var P;
    switch (type) {
      case 'daikei': P = [[70, 40], [200, 40], [270, 150], [30, 150]]; break;
      case 'heikou': P = [[90, 40], [280, 40], [230, 150], [40, 150]]; break;
      case 'hishi': P = [[160, 20], [240, 95], [160, 170], [80, 95]]; break;
      case 'chouhou': P = [[50, 45], [270, 45], [270, 150], [50, 150]]; break;
      case 'seihou': P = [[100, 30], [220, 30], [220, 150], [100, 150]]; break;
      default: P = [[60, 50], [230, 30], [270, 150], [40, 140]];
    }
    if (rot) { // すこし かたむける
      var c = [160, 95], an = rad(rot);
      P = P.map(function (p) {
        var x = p[0] - c[0], y = p[1] - c[1];
        return [c[0] + x * Math.cos(an) - y * Math.sin(an), c[1] + x * Math.sin(an) + y * Math.cos(an)];
      });
    }
    return svg(320, 190, poly(P));
  };

  /* 長方形（たて・よこの ながさ つき）。unit: 'cm' など */
  F.rect = function (w, h, unit, opt) {
    opt = opt || {};
    var maxW = 230, maxH = 140;
    var sc = Math.min(maxW / w, maxH / h);
    var pw = Math.max(40, w * sc), ph = Math.max(30, h * sc);
    var x0 = (320 - pw) / 2, y0 = 20;
    var s = poly([[x0, y0], [x0 + pw, y0], [x0 + pw, y0 + ph], [x0, y0 + ph]]);
    s += t(x0 + pw / 2, y0 + ph + 18, (opt.wLabel || (w + unit)), { size: 15, bold: true });
    s += t(x0 + pw + 8, y0 + ph / 2, (opt.hLabel || (h + unit)), { size: 15, bold: true, anchor: 'start' });
    return svg(320, y0 + ph + 36, s);
  };

  /* L字の 形：大きい 長方形 W×H から、右上の w×h を とった 形 */
  F.lshape = function (W, H, w, h, unit) {
    var sc = Math.min(220 / W, 150 / H);
    var x0 = 40, y0 = 20, pw = W * sc, ph = H * sc, cw = w * sc, ch = h * sc;
    var P = [[x0, y0], [x0 + pw - cw, y0], [x0 + pw - cw, y0 + ch], [x0 + pw, y0 + ch], [x0 + pw, y0 + ph], [x0, y0 + ph]];
    var s = poly(P);
    s += t(x0 + pw / 2, y0 + ph + 18, W + unit, { size: 14, bold: true });
    s += t(x0 - 6, y0 + ph / 2, H + unit, { size: 14, bold: true, anchor: 'end' });
    s += t(x0 + (pw - cw) / 2, y0 - 10, (W - w) + unit, { size: 14, bold: true });
    s += t(x0 + pw + 6, y0 + ch + (ph - ch) / 2, (H - h) + unit, { size: 14, bold: true, anchor: 'start' });
    return svg(340, y0 + ph + 34, s);
  };

  /* まんなかに あな（w×h）が ある 長方形 W×H */
  F.hole = function (W, H, w, h, unit) {
    var sc = Math.min(230 / W, 150 / H), x0 = 30, y0 = 16, pw = W * sc, ph = H * sc, cw = w * sc, ch = h * sc;
    var x1 = x0 + (pw - cw) / 2, y1 = y0 + (ph - ch) / 2;
    var s = poly([[x0, y0], [x0 + pw, y0], [x0 + pw, y0 + ph], [x0, y0 + ph]]);
    s += poly([[x1, y1], [x1 + cw, y1], [x1 + cw, y1 + ch], [x1, y1 + ch]], { fill: '#fff' });
    s += t(x0 + pw / 2, y0 + ph + 18, W + unit, { bold: true }) + t(x0 + pw + 8, y0 + ph / 2, H + unit, { bold: true, anchor: 'start' });
    s += t(x0 + pw / 2, y1 + ch + 11, w + unit, { size: 13, bold: true, color: RED }) + t(x1 - 4, y0 + ph / 2, h + unit, { size: 13, bold: true, color: RED, anchor: 'end' });
    return svg(320, y0 + ph + 36, s);
  };

  /* 上の まんなかが へこんだ 形。上の よこは a・w（へこみ）・c、たて H、へこみの ふかさ h */
  F.dent = function (a, w, c, H, h, unit) {
    var W = a + w + c, sc = Math.min(230 / W, 150 / H), x0 = 30, y0 = 28, pw = W * sc, ph = H * sc, xa = x0 + a * sc, xb = xa + w * sc, yd = y0 + h * sc;
    var s = poly([[x0, y0], [xa, y0], [xa, yd], [xb, yd], [xb, y0], [x0 + pw, y0], [x0 + pw, y0 + ph], [x0, y0 + ph]]);
    s += t((x0 + xa) / 2, y0 - 12, a + unit, { size: 14, bold: true }) + t((xb + x0 + pw) / 2, y0 - 12, c + unit, { size: 14, bold: true });
    s += t((xa + xb) / 2, yd + 13, w + unit, { size: 14, bold: true, color: RED }) + t(xa + 5, (y0 + yd) / 2, h + unit, { size: 13, bold: true, color: RED, anchor: 'start' });
    s += t(x0 + pw + 8, y0 + ph / 2, H + unit, { bold: true, anchor: 'start' });
    return svg(320, y0 + ph + 14, s);
  };

  /* ちょくほうたい（見とり図） */
  F.cuboid = function (a, b, c, unit, opt) {
    opt = opt || {};
    var sc = Math.min(150 / a, 90 / c, 60 / b);
    var w = a * sc, h = c * sc, d = b * sc * 0.7;
    var x0 = 60, y0 = 30 + d * 0.7;
    var dx = d, dy = -d * 0.7;
    var A = [x0, y0], B = [x0 + w, y0], C = [x0 + w, y0 + h], D = [x0, y0 + h];
    var A2 = [A[0] + dx, A[1] + dy], B2 = [B[0] + dx, B[1] + dy], C2 = [C[0] + dx, C[1] + dy], D2 = [D[0] + dx, D[1] + dy];
    var s = poly([A, B, C, D], { fill: '#e8f0ff' });
    s += poly([A, A2, B2, B], { fill: '#d6e4ff' });
    s += poly([B, B2, C2, C], { fill: '#c7d9ff' });
    s += line(D[0], D[1], D2[0], D2[1], { dash: '5 4', color: SUB, w: 1.5 }) + line(D2[0], D2[1], A2[0], A2[1], { dash: '5 4', color: SUB, w: 1.5 }) + line(D2[0], D2[1], C2[0], C2[1], { dash: '5 4', color: SUB, w: 1.5 });
    if (unit) {
      s += t((D[0] + C[0]) / 2, D[1] + 18, a + unit, { size: 14, bold: true });
      s += t(C[0] + dx / 2 + 10, C[1] + dy / 2 + 6, b + unit, { size: 14, bold: true, anchor: 'start' });
      s += t(A[0] - 6, (A[1] + D[1]) / 2, c + unit, { size: 14, bold: true, anchor: 'end' });
    }
    return svg(320, y0 + h + 34, s);
  };

  /* てんかいず  cells: [[x,y],...]  labels: ['あ',...]（なくてもよい） */
  F.net = function (cells, labels, size) {
    size = size || 22;
    var maxX = 0, maxY = 0;
    cells.forEach(function (c) { maxX = Math.max(maxX, c[0]); maxY = Math.max(maxY, c[1]); });
    var s = '';
    cells.forEach(function (c, i) {
      var x = 4 + c[0] * size, y = 4 + c[1] * size;
      s += '<rect x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" fill="#fff4d6" stroke="' + INK + '" stroke-width="1.6"/>';
      if (labels && labels[i]) s += t(x + size / 2, y + size / 2 + 1, labels[i], { size: size * 0.55, bold: true });
    });
    return svg((maxX + 1) * size + 8, (maxY + 1) * size + 8, s, 'net');
  };

  /* 数直線（分数）  den: 分母。max: いくつまで（1 か 2）。mark: しるしを つける 目もり（分子の数） */
  F.fracLine = function (den, max, mark) {
    var W = 330, L = 22, R = 22, y = 50;
    var n = den * max, pw = W - L - R;
    var s = line(L, y, W - R, y, { w: 2 });
    for (var i = 0; i <= n; i++) {
      var x = L + pw * i / n;
      var big = i % den === 0;
      s += line(x, y - (big ? 12 : 7), x, y + (big ? 12 : 7), { w: big ? 2 : 1.4 });
      if (big) s += t(x, y + 26, String(i / den), { size: 14, bold: true });
    }
    if (mark !== undefined) {
      var mx = L + pw * mark / n;
      s += '<path d="M ' + r1(mx) + ' ' + (y - 14) + ' l -7 -12 l 14 0 z" fill="' + RED + '"/>';
      s += t(mx, y - 34, 'ア', { size: 14, color: RED, bold: true });
    }
    return svg(W, 90, s);
  };

  /* ほうがんの 上の てん（いちの あらわしかた） */
  F.grid = function (pts, n) {
    n = n || 6;
    var c = 34, x0 = 40, y0 = 14, H = n * c;
    var s = '';
    for (var i = 0; i <= n; i++) {
      s += line(x0 + i * c, y0, x0 + i * c, y0 + H, { color: '#d9dee8', w: 1 });
      s += line(x0, y0 + i * c, x0 + n * c, y0 + i * c, { color: '#d9dee8', w: 1 });
      s += t(x0 + i * c, y0 + H + 14, String(i), { size: 11, color: SUB });
      s += t(x0 - 10, y0 + H - i * c, String(i), { size: 11, color: SUB });
    }
    s += line(x0, y0 + H, x0 + n * c + 6, y0 + H, { w: 2 }) + line(x0, y0 + H, x0, y0 - 6, { w: 2 });
    s += t(x0 + n * c + 10, y0 + H + 14, 'よこ', { size: 11, color: SUB, anchor: 'start' });
    s += t(x0 - 10, y0 - 4, 'たて', { size: 11, color: SUB, anchor: 'end' });
    pts.forEach(function (p) {
      var x = x0 + p.x * c, y = y0 + H - p.y * c;
      s += '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + (p.color || RED) + '"/>';
      s += t(x + 10, y - 10, p.label, { size: 14, bold: true, color: p.color || RED, anchor: 'start' });
    });
    return svg(x0 + n * c + 50, y0 + H + 30, s);
  };

  /* マッチぼうの ならび（かわりかた）。k: 正方形の数 */
  F.matches = function (k, kind) {
    var c = 34, x0 = 14, y0 = 14, s = '';
    var col = '#c0782b';
    for (var i = 0; i < k; i++) {
      var x = x0 + i * c;
      if (kind === 'tri') {
        // さんかくを 上下 こうごに
        var up = i % 2 === 0;
        var bx = x0 + Math.floor(i / 2) * c + (up ? 0 : c / 2);
        if (up) s += line(bx, y0 + c, bx + c / 2, y0, { color: col, w: 4 }) + line(bx + c / 2, y0, bx + c, y0 + c, { color: col, w: 4 }) + line(bx, y0 + c, bx + c, y0 + c, { color: col, w: 4 });
        else s += line(bx, y0, bx + c, y0, { color: col, w: 4 });
      } else {
        if (i === 0) s += line(x, y0, x, y0 + c, { color: col, w: 4 });
        s += line(x, y0, x + c, y0, { color: col, w: 4 }) + line(x, y0 + c, x + c, y0 + c, { color: col, w: 4 }) + line(x + c, y0, x + c, y0 + c, { color: col, w: 4 });
      }
    }
    var wdt = kind === 'tri' ? x0 * 2 + Math.ceil(k / 2) * c + c / 2 : x0 * 2 + k * c;
    return svg(Math.max(wdt, 120), y0 * 2 + c, s);
  };

  /* 表（HTML） */
  F.table = function (head, rows, opt) {
    opt = opt || {};
    var h = '<table class="qtable"><thead><tr>' + head.map(function (x) { return '<th>' + SD.ruby(String(x)) + '</th>'; }).join('') + '</tr></thead><tbody>';
    rows.forEach(function (r) {
      h += '<tr>' + r.map(function (x, i) { return (i === 0 && opt.rowHead ? '<th>' : '<td>') + SD.ruby(String(x)) + (i === 0 && opt.rowHead ? '</th>' : '</td>'); }).join('') + '</tr>';
    });
    return h + '</tbody></table>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
