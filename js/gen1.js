/* さんすうドリル 4ねんせい — もんだいの つくりかた（その1）
   大きい数・おれせんグラフ・わりざん①・かく・しょうすう・わりざん②・がいすう・けいさんの きまり */
(function (global) {
  'use strict';
  var SD = global.SD;
  var F = SD.FIG;
  var G = SD.GEN = SD.GEN || {};

  /* ---------- とうろくと 答えの かた ---------- */
  // est: 1もんに かかる めやすの びょう
  SD.reg = function (key, unit, est, fn) { G[key] = { key: key, unit: unit, est: est, fn: fn }; };
  // すうじを 入れる もんだい
  SD.numQ = function (q, ans, suffix) {
    q.input = 'num'; q.answer = String(ans); q.suffix = suffix || ''; q.choices = null; return q;
  };
  // しょうと あまりを 入れる もんだい
  SD.qrQ = function (q, quo, rem) {
    q.input = 'qr'; q.qr = [String(quo), String(rem)]; q.answer = quo + ' あまり ' + rem; q.choices = null; return q;
  };
  // えらぶ もんだい
  SD.choiceQ = function (rng, q, ans, wrongs, opt) {
    q.input = null; q.answer = String(ans); q.choices = SD.makeChoices(rng, ans, wrongs, opt); return q;
  };
  // すうじの えらぶ もんだい（まちがいやすい 数 ＋ ちかい 数）
  SD.numChoiceQ = function (rng, q, ans, wrongs, suffix, step) {
    suffix = suffix || '';
    step = step || 1;
    var ws = wrongs.filter(function (w) { return typeof w === 'number' && isFinite(w) && w > 0; }).map(function (w) { return SD.dec(w) + suffix; });
    return SD.choiceQ(rng, q, SD.dec(ans) + suffix, ws, {
      fill: function (r) { var v = ans + r.pick([-3, -2, -1, 1, 2, 3]) * step; return v > 0 ? SD.dec(v) + suffix : null; }
    });
  };

  var reg = SD.reg, numQ = SD.numQ, qrQ = SD.qrQ, choiceQ = SD.choiceQ, numChoiceQ = SD.numChoiceQ;
  var PEOPLE = ['はるとさん', 'あおいさん', 'そうたさん', 'ひまりさん', 'ゆいさん', 'れんさん', 'めいさん', 'たくみさん', '{NAME}'];
  SD.PEOPLE = PEOPLE;

  /* =====================================================
     1. 大きい かず（おく・ちょう）
     ===================================================== */
  var PLACE = ['いちの くらい', 'じゅうの くらい', 'ひゃくの くらい', 'せんの くらい',
    'いちまんの くらい', 'じゅうまんの くらい', 'ひゃくまんの くらい', 'せんまんの くらい',
    'いちおくの くらい', 'じゅうおくの くらい', 'ひゃくおくの くらい', 'せんおくの くらい',
    'いっちょうの くらい', 'じゅっちょうの くらい', 'ひゃくちょうの くらい'];
  SD.PLACE = PLACE;

  function bigNum(rng, lv) { // 文字列で つくる（おく・ちょうの かず）
    var oku = lv >= 2 && rng.chance(0.5);
    var groups = [];
    if (oku) groups.push(rng.int(1, 9)); // ちょう
    groups.push(rng.int(1, 9999)); // おく（ちょうが ないときは 先頭）
    if (!oku) groups[0] = rng.int(1, 999);
    groups.push(rng.chance(0.3) ? 0 : rng.pick([rng.int(1, 9) * 1000, rng.int(1, 99) * 100, rng.int(1, 9999)]));
    groups.push(lv >= 3 ? rng.int(0, 9999) : 0);
    var s = String(groups[0]);
    for (var i = 1; i < groups.length; i++) s += ('000' + groups[i]).slice(-4);
    return s.replace(/^0+/, '');
  }

  reg('big_read', 'big', 120, function (rng, lv) {
    var s = bigNum(rng, lv);
    var words = SD.bigWords(s);
    var q = { text: '「' + words + '」を すうじで かくと どれかな？', explain: [] };
    var w1 = s + '0', w2 = s.slice(0, -1), w3 = s.length > 9 ? s.slice(0, -5) + s.slice(-4) : s + '00';
    choiceQ(rng, q, s, [w1, w2, w3], {
      fill: function (r) { return s.slice(0, 1) + r.int(0, 9) + s.slice(2); }
    });
    q.explain = [
      'みぎから 4けたずつ くぎると よみやすいよ。',
      '4けたごとに「まん」「おく」「ちょう」と かわるよ。',
      s + ' は ' + words + ' だよ。'
    ];
    return q;
  });

  reg('big_words', 'big', 120, function (rng, lv) {
    var s = bigNum(rng, lv);
    var words = SD.bigWords(s);
    var q = { text: s + ' の よみかたは どれかな？', explain: [] };
    choiceQ(rng, q, words, [SD.bigWords(s + '0'), SD.bigWords(s.slice(0, -1)), SD.bigWords(s.slice(0, -4) + '0000' === s ? s.slice(0, -1) + '0' : s.slice(0, -4) + '0000')], {
      fill: function (r) { return SD.bigWords(s.slice(0, 1) + r.int(0, 9) + s.slice(2)); }
    });
    q.explain = ['みぎから 4けたずつ くぎって みよう。', '「いち・まん・おく・ちょう」の じゅんに なるよ。', 'こたえは ' + words + ' だよ。'];
    return q;
  });

  reg('big_place', 'big', 100, function (rng, lv) {
    var len = lv >= 2 ? rng.int(11, 13) : rng.int(9, 10);
    var digits = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    var s = '';
    for (var i = 0; i < len; i++) s += (i < 9 ? digits[i] : 0);
    s = rng.shuffle(s.split('')).join('');
    if (s[0] === '0') s = digits[0] + s.slice(1).replace(String(digits[0]), '0');
    // ひとつだけ ある 0いがいの すうじを えらぶ
    var cand = [];
    for (var j = 0; j < s.length; j++) {
      if (s[j] !== '0' && s.split(s[j]).length === 2) cand.push(j);
    }
    var pos = rng.pick(cand.filter(function (p) { return s.length - 1 - p >= 4; }).length ? cand.filter(function (p) { return s.length - 1 - p >= 4; }) : cand);
    var place = s.length - 1 - pos;
    var q = { text: s + ' の「' + s[pos] + '」は なんの くらいの すうじかな？', explain: [] };
    var ws = [PLACE[place + 1], PLACE[place - 1], PLACE[place + 4], PLACE[place - 4]].filter(Boolean);
    choiceQ(rng, q, PLACE[place], ws);
    q.explain = ['みぎから 4けたずつ くぎると、' + SD.bigWords(s) + ' だね。', '「' + s[pos] + '」は ' + PLACE[place] + ' だよ。'];
    return q;
  });

  reg('big_count', 'big', 120, function (rng, lv) {
    var a = rng.int(1, 9), b = rng.int(1, 9), c = rng.int(1, 9);
    var units = lv >= 2 ? [['1ちょう', 12], ['1000おく', 11], ['10おく', 9]] : [['1おく', 8], ['1000まん', 7], ['10まん', 5]];
    var val = '';
    var arr = new Array(units[0][1] + 1).fill(0);
    arr[units[0][1]] = a; arr[units[1][1]] = b; arr[units[2][1]] = c;
    for (var i = arr.length - 1; i >= 0; i--) val += arr[i];
    var q = { text: units[0][0] + 'を ' + a + 'こ、' + units[1][0] + 'を ' + b + 'こ、' + units[2][0] + 'を ' + c + 'こ あわせた かずを、すうじで かこう。', explain: [] };
    numQ(q, val);
    q.explain = ['ことばで かくと ' + SD.bigWords(val) + ' だね。', 'すうじで かくと ' + val + ' だよ。0の かずに きを つけよう。'];
    return q;
  });

  reg('big_10x', 'big', 100, function (rng, lv) {
    var mode = rng.pick(lv >= 2 ? ['x10', 'x100', 'd10'] : ['x10', 'd10']);
    var base = String(rng.int(2, 9) * 10 + rng.pick([0, rng.int(1, 9)])) + '00000' + (lv >= 2 ? '0' : '');
    var ans = mode === 'x10' ? base + '0' : mode === 'x100' ? base + '00' : base.slice(0, -1);
    var label = mode === 'x10' ? '10ばい' : mode === 'x100' ? '100ばい' : '10ぶんの1';
    var q = { text: SD.bigWords(base) + ' を ' + label + 'に した かずは どれかな？', explain: [] };
    var all = [base + '0', base + '00', base.slice(0, -1), base.slice(0, -2), base + '000'].map(SD.bigWords);
    choiceQ(rng, q, SD.bigWords(ans), all);
    q.explain = [
      mode === 'd10' ? '10ぶんの1に すると、くらいが 1つ さがるよ（すうじの みぎの 0が 1つ へる）。' : '10ばい すると くらいが 1つ あがるよ（0が 1つ ふえる）。' + (mode === 'x100' ? ' 100ばいなら 2つ あがるよ。' : ''),
      'こたえは ' + SD.bigWords(ans) + ' だよ。'
    ];
    return q;
  });

  reg('big_add', 'big', 100, function (rng, lv) {
    var unit = lv >= 2 ? 'ちょう' : 'おく';
    var q, ans, a, b, op = rng.chance(0.5) ? '+' : '-';
    if (lv >= 2 && rng.chance(0.5)) {
      // 3ちょう − 8000おく のような かたち
      a = rng.int(2, 9); b = rng.int(1, 9) * 1000;
      var restOku = a * 10000 - b;
      ans = Math.floor(restOku / 10000) + 'ちょう' + (restOku % 10000 ? (restOku % 10000) + 'おく' : '');
      q = { text: a + 'ちょう − ' + b + 'おく は いくつかな？', explain: [] };
      choiceQ(rng, q, ans, [(a - 1) + 'ちょう' + b + 'おく', a + 'ちょう' + (10000 - b) + 'おく', (a - 1) + 'ちょう']);
      q.explain = ['1ちょう は 10000おく だよ。', a + 'ちょう を ' + (a - 1) + 'ちょう と 10000おく に わけて かんがえよう。', '10000おく − ' + b + 'おく ＝ ' + (10000 - b) + 'おく。こたえは ' + ans + ' だよ。'];
      return q;
    }
    a = rng.int(12, 89); b = rng.int(11, 79);
    if (op === '-' && b > a) { var tt = a; a = b; b = tt; }
    if (op === '-' && a === b) a += 7;
    var v = op === '+' ? a + b : a - b;
    q = { text: a + unit + ' ' + (op === '+' ? '＋' : '−') + ' ' + b + unit + ' は いくつかな？', explain: [] };
    numQ(q, v, unit);
    q.explain = ['「' + unit + '」が いくつ ぶんか で かんがえよう。', a + ' ' + (op === '+' ? '＋' : '−') + ' ' + b + ' ＝ ' + v + ' だから、こたえは ' + v + unit + ' だよ。'];
    return q;
  });

  reg('big_mul0', 'big', 100, function (rng) {
    var a = rng.int(2, 9), b = rng.int(2, 9), za = rng.int(1, 3), zb = rng.int(2, 3);
    var A = a * Math.pow(10, za), B = b * Math.pow(10, zb);
    var v = A * B;
    var q = { text: A + ' × ' + B + ' を けいさん しよう。', explain: [] };
    numQ(q, v);
    q.explain = ['0を とって ' + a + ' × ' + b + ' ＝ ' + (a * b) + ' を さきに けいさん するよ。', 'とった 0は ' + (za + zb) + 'こ。' + (a * b) + ' の みぎに 0を ' + (za + zb) + 'こ つけて ' + v + ' だよ。'];
    return q;
  });

  reg('big_mul3', 'big', 210, function (rng, lv) {
    var a = rng.int(102, 489), b = lv >= 2 ? rng.int(203, 389) : rng.int(2, 9) * 100 + rng.int(11, 49);
    var v = a * b;
    var bs = String(b);
    var q = { text: a + ' × ' + b + ' を ひっさんで けいさん しよう。', explain: [] };
    numQ(q, v);
    var o = +bs[2], t = +bs[1], h = +bs[0];
    q.explain = [
      a + ' × ' + o + ' ＝ ' + (a * o),
      a + ' × ' + (t * 10) + ' ＝ ' + (a * t * 10),
      a + ' × ' + (h * 100) + ' ＝ ' + (a * h * 100),
      'ぜんぶ たして ' + (a * o) + ' ＋ ' + (a * t * 10) + ' ＋ ' + (a * h * 100) + ' ＝ ' + v + ' だよ。'
    ];
    return q;
  });

  reg('big_word', 'big', 130, function (rng) {
    var t = rng.int(0, 2), q, v;
    if (t === 0) {
      var a = rng.int(12, 48), b = rng.int(11, 39);
      v = a + b;
      q = { text: 'ある くにの こめの とれだかは、ことし ' + a + 'おく kg、きょねん ' + b + 'おく kg でした。2ねん ぶん あわせて なんおく kg かな？', explain: ['「おく」が いくつ ぶんか で かんがえるよ。', a + ' ＋ ' + b + ' ＝ ' + v + ' だから、' + v + 'おく kg だよ。'] };
      numQ(q, v, 'おく kg');
    } else if (t === 1) {
      var p = rng.int(2, 9) * 100, n = rng.pick([10, 100]);
      var man = p * 10000 * n; // えん
      v = SD.bigWords(String(p * 10000 * n * 10));
      q = { text: '1こ ' + p + 'えんの おかしが、1ねんで ' + (n * 10) + 'まんこ うれました。うりあげは ぜんぶで いくら かな？', explain: [p + ' × ' + (n * 10) + 'まん を かんがえるよ。', p + ' × ' + (n * 10) + ' ＝ ' + (p * n * 10) + ' だから、' + (p * n * 10) + 'まんえん。', 'まんが 10000こで 1おく なので、' + v + 'えん だよ。'] };
      choiceQ(rng, q, v + 'えん', [SD.bigWords(String(man)) + 'えん', SD.bigWords(String(man * 100)) + 'えん', (p * n * 10) + 'えん']);
    } else {
      var c = rng.int(3, 9) * 1000;
      var times = rng.pick([10, 100, 1000]);
      v = SD.bigWords(String(c * 10000 * times));
      q = { text: 'ある まちの 1ねんの よさんは ' + c + 'まんえん です。くには その ' + times + 'ばいの おかねを つかいます。くにの おかねは いくら かな？', explain: [times + 'ばい すると、0が ' + (String(times).length - 1) + 'こ ふえるよ。', c + 'まん × ' + times + ' ＝ ' + v + ' だよ。'] };
      choiceQ(rng, q, v + 'えん', [SD.bigWords(String(c * 1000 * times)) + 'えん', SD.bigWords(String(c * 100000 * times)) + 'えん', SD.bigWords(String(c * 10000)) + 'えん']);
    }
    return q;
  });

  /* =====================================================
     2. おれせんグラフ
     ===================================================== */
  function tempData(rng) {
    var hours = rng.chance(0.5);
    var labels = [], vals = [];
    var n = 7;
    var start = hours ? 9 : rng.int(1, 6);
    var v = hours ? rng.int(4, 8) * 2 : rng.int(2, 5) * 2;
    var peak = rng.int(2, 4);
    for (var i = 0; i < n; i++) {
      labels.push(hours ? (start + i) + 'じ' : (start + i) + 'がつ');
      vals.push(v);
      var d = i < peak ? rng.pick([2, 4, 6]) : rng.pick([-2, -4, 0, -2]);
      v = Math.max(2, Math.min(28, v + d));
    }
    return { labels: labels, values: vals, hours: hours };
  }
  function graphFig(d) {
    return F.lineGraph({ labels: d.labels, values: d.values, unit: 'ど', yMax: 30, yStep: 2, title: d.hours ? '1にちの きおん' : 'つきごとの きおん' });
  }

  reg('graph_read', 'graph', 100, function (rng) {
    var d = tempData(rng);
    var i = rng.int(0, d.labels.length - 1);
    var q = { text: 'おれせんグラフを みて こたえよう。' + d.labels[i] + 'の きおんは なんど かな？', fig: graphFig(d), explain: [] };
    numQ(q, d.values[i], 'ど');
    q.explain = ['よこの じくで ' + d.labels[i] + ' を さがして、てんの たかさを みよう。', 'たての じくの 1めもりは 2ど だよ。', 'こたえは ' + d.values[i] + 'ど だよ。'];
    return q;
  });

  reg('graph_up', 'graph', 120, function (rng) {
    var d, best, ok = false, guard = 0;
    while (!ok && guard++ < 50) {
      d = tempData(rng);
      var diffs = [];
      for (var i = 0; i < d.values.length - 1; i++) diffs.push(d.values[i + 1] - d.values[i]);
      var mx = Math.max.apply(null, diffs);
      ok = mx > 0 && diffs.filter(function (x) { return x === mx; }).length === 1;
      best = diffs.indexOf(mx);
    }
    var lab = function (i) { return d.labels[i] + ' から ' + d.labels[i + 1]; };
    var q = { text: 'きおんの あがりかたが いちばん 大きいのは どの あいだ かな？', fig: graphFig(d), explain: [] };
    var ws = [];
    for (var k = 0; k < d.values.length - 1; k++) if (k !== best) ws.push(lab(k));
    choiceQ(rng, q, lab(best), rng.shuffle(ws));
    q.explain = ['せんの かたむきが いちばん きゅうに のぼって いる ところを さがそう。', lab(best) + ' は ' + (d.values[best + 1] - d.values[best]) + 'ど あがって いるよ。'];
    return q;
  });

  reg('graph_diff', 'graph', 110, function (rng) {
    var d = tempData(rng);
    var mx = Math.max.apply(null, d.values), mn = Math.min.apply(null, d.values);
    var q = { text: 'いちばん たかい きおんと、いちばん ひくい きおんの ちがいは なんど かな？', fig: graphFig(d), explain: [] };
    numQ(q, mx - mn, 'ど');
    q.explain = ['いちばん たかいのは ' + mx + 'ど、いちばん ひくいのは ' + mn + 'ど。', mx + ' − ' + mn + ' ＝ ' + (mx - mn) + ' で、' + (mx - mn) + 'ど だよ。'];
    return q;
  });

  reg('graph_kind', 'graph', 70, function (rng) {
    var good = ['1にちの きおんの かわりかた', 'まいつきの たいじゅうの かわりかた', 'あさがおの せの のびかた', '1ねんかんの こうすいりょうの かわりかた'];
    var bad = ['クラスの すきな くだものの にんずう', 'どうぶつえんの どうぶつの かず', 'すきな スポーツしらべ', 'がっきゅうごとの けがの かず'];
    var line = rng.chance(0.6);
    var q = { text: line ? 'おれせんグラフに あらわすと よいのは どれかな？' : 'ぼうグラフに あらわすと よいのは どれかな？', explain: [] };
    if (line) choiceQ(rng, q, rng.pick(good), rng.shuffle(bad));
    else choiceQ(rng, q, rng.pick(bad), rng.shuffle(good));
    q.explain = ['おれせんグラフは「じかんと ともに かわって いく ようす」を あらわすのに むいて いるよ。', 'ぼうグラフは「しゅるいごとの おおきさ」を くらべるのに むいて いるよ。'];
    return q;
  });

  /* =====================================================
     3. わりざんの ひっさん①（1けたで わる）
     ===================================================== */
  reg('div1_tens', 'div1', 70, function (rng, lv) {
    var d = rng.int(2, 9), qv = rng.int(2, 9) * (lv >= 2 && rng.chance(0.5) ? 100 : 10);
    if (lv >= 2 && rng.chance(0.4)) qv = rng.int(11, 30) * 10;
    var a = d * qv;
    var q = { text: a + ' ÷ ' + d + ' を けいさん しよう。', explain: [] };
    numQ(q, qv);
    var u = qv % 100 === 0 ? 100 : 10;
    q.explain = [a + ' は ' + u + ' が ' + (a / u) + 'こ ぶん だよ。', (a / u) + ' ÷ ' + d + ' ＝ ' + (qv / u) + ' だから、' + u + ' が ' + (qv / u) + 'こ で ' + qv + ' だよ。'];
    return q;
  });

  function divSteps(a, d) { // ひっさんの すすめかた（ことば）
    var s = String(a), steps = [], r = 0, quo = '';
    for (var i = 0; i < s.length; i++) {
      var cur = r * 10 + (+s[i]);
      var qd = Math.floor(cur / d);
      if (quo === '' && qd === 0 && i < s.length - 1) { r = cur; continue; }
      quo += qd;
      var nr = cur - qd * d;
      steps.push('（' + cur + ' ÷ ' + d + '）たてる ' + qd + ' → ' + d + '×' + qd + '＝' + (qd * d) + ' を ひいて ' + nr + (i < s.length - 1 ? '、つぎの けたを おろす' : ''));
      r = nr;
    }
    return { steps: steps, q: +quo, r: r };
  }
  SD.divSteps = divSteps;

  reg('div1_2d', 'div1', 120, function (rng, lv) {
    var d = rng.int(2, 9), qv, r;
    if (lv <= 1) { qv = rng.int(11, Math.floor(99 / d)); r = 0; }
    else { qv = rng.int(Math.max(10, Math.ceil(10 / d)), Math.floor((99 - d + 1) / d)); r = rng.int(1, d - 1); }
    if (qv < 10) qv = 10 + rng.int(0, 3);
    var a = qv * d + r;
    if (a > 99) { r = 0; a = qv * d; }
    var q = { text: a + ' ÷ ' + d + ' を ひっさんで けいさん しよう。' + (lv >= 2 ? '\nあまりが なければ、あまりに 0 を いれてね。' : ''), explain: [] };
    if (lv <= 1) numQ(q, qv); else qrQ(q, qv, r);
    var st = divSteps(a, d);
    q.explain = st.steps.concat(['こたえは ' + (r ? qv + ' あまり ' + r : qv) + '。たしかめ：' + d + '×' + qv + (r ? '＋' + r : '') + '＝' + a]);
    return q;
  });

  reg('div1_3d', 'div1', 150, function (rng, lv) {
    var d = rng.int(2, 9), qv = lv >= 2 ? rng.int(Math.ceil(100 / d), Math.floor(999 / d)) : rng.int(Math.max(100, Math.ceil(100 / d)), Math.floor(999 / d));
    if (qv < 12) qv = 12;
    var r = rng.chance(0.6) ? rng.int(1, d - 1) : 0;
    var a = qv * d + r;
    if (a > 999) { a = qv * d; r = 0; }
    var q = { text: a + ' ÷ ' + d + ' を ひっさんで けいさん しよう。\nあまりが なければ、あまりに 0 を いれてね。', explain: [] };
    qrQ(q, qv, r);
    var st = divSteps(a, d);
    q.explain = (qv < 100 ? ['ひゃくの くらいは ' + String(a)[0] + ' ÷ ' + d + ' が できないので、じゅうの くらいから たてるよ。'] : []).concat(st.steps).concat(['こたえは ' + qv + ' あまり ' + r + '。たしかめ：' + d + '×' + qv + '＋' + r + '＝' + a]);
    return q;
  });

  reg('div1_check', 'div1', 100, function (rng) {
    var d = rng.int(3, 9), qv = rng.int(12, 48), r = rng.int(1, d - 1);
    var a = d * qv + r;
    var q = { text: 'ある かずを ' + d + ' で わると、こたえは ' + qv + ' で、あまりは ' + r + ' に なったよ。ある かずは いくつ かな？', explain: [] };
    numQ(q, a);
    q.explain = ['「わる かず × こたえ ＋ あまり ＝ わられる かず」だよ。', d + ' × ' + qv + ' ＋ ' + r + ' ＝ ' + a + ' だね。'];
    return q;
  });

  reg('div1_word', 'div1', 150, function (rng, lv) {
    var kind = rng.pick(lv >= 2 ? ['share', 'ceil', 'floor'] : ['share', 'floor']);
    var d = rng.int(3, 8), qv = rng.int(11, 24), r = rng.int(1, d - 1), a = d * qv + r;
    var q;
    if (kind === 'share') {
      var thing = rng.pick([['いろがみ', 'まい'], ['あめ', 'こ'], ['えんぴつ', 'ほん'], ['シール', 'まい']]);
      q = { text: thing[0] + 'が ' + a + thing[1] + ' あります。' + d + 'にんで おなじ かずずつ わけると、1にん なん' + thing[1] + 'ずつに なって、なん' + thing[1] + ' あまるかな？', explain: [] };
      qrQ(q, qv, r);
      q.explain = ['しき：' + a + ' ÷ ' + d, a + ' ÷ ' + d + ' ＝ ' + qv + ' あまり ' + r, '1にん ' + qv + thing[1] + 'ずつで、' + r + thing[1] + ' あまるよ。'];
    } else if (kind === 'ceil') {
      q = { text: 'こどもが ' + a + 'にん います。1だいの ボートに ' + d + 'にんずつ のります。みんなが のるには、ボートは なんだい いるかな？', explain: [] };
      numQ(q, qv + 1, 'だい');
      q.explain = ['しき：' + a + ' ÷ ' + d + ' ＝ ' + qv + ' あまり ' + r, qv + 'だいでは ' + r + 'にんが のれないよ。', 'のこりの ' + r + 'にんの ために もう 1だい いるので、' + qv + ' ＋ 1 ＝ ' + (qv + 1) + 'だい だよ。'];
    } else {
      q = { text: 'クッキーが ' + a + 'まい あります。1ふくろに ' + d + 'まいずつ いれると、' + d + 'まい はいった ふくろは なんふくろ できるかな？', explain: [] };
      numQ(q, qv, 'ふくろ');
      q.explain = ['しき：' + a + ' ÷ ' + d + ' ＝ ' + qv + ' あまり ' + r, 'あまりの ' + r + 'まいでは ' + d + 'まいの ふくろは できないので、' + qv + 'ふくろ だよ。'];
    }
    return q;
  });

  reg('div1_times', 'div1', 100, function (rng) {
    var d = rng.int(3, 9), k = rng.int(6, 23), a = d * k;
    var q = { text: 'あかい テープは ' + a + 'cm、あおい テープは ' + d + 'cm です。あかい テープの ながさは、あおい テープの なんばい かな？', explain: [] };
    numQ(q, k, 'ばい');
    q.explain = ['「なんばい」は わりざんで もとめるよ。', a + ' ÷ ' + d + ' ＝ ' + k + ' だから ' + k + 'ばい だよ。'];
    return q;
  });

  /* =====================================================
     4. かくの 大きさ
     ===================================================== */
  reg('angle_measure', 'angle', 90, function (rng) {
    var deg = rng.int(3, 35) * 5;
    if (deg === 90) deg = 95;
    var q = { text: 'ぶんどきで はかろう。あ の かくは なんど かな？', fig: F.protractor(deg), explain: [] };
    numQ(q, deg, '°');
    q.explain = ['ぶんどきの まんなかを かくの ちょうてんに あわせて、0° の せんを へんに かさねるよ。', 'もう 1つの へんが さして いる めもりを、0から かぞえて よもう。', 'こたえは ' + deg + '° だよ。'];
    return q;
  });

  reg('angle_reflex', 'angle', 100, function (rng) {
    var sm = rng.int(4, 32) * 5;
    if (sm === 90) sm = 100;
    var q = { text: 'あ の かくは なんど かな？（ちいさい ほうの かくは ' + sm + '° だよ）', fig: F.reflex(sm), explain: [] };
    numQ(q, 360 - sm, '°');
    q.explain = ['1まわりの かくは 360° だよ。', '360 − ' + sm + ' ＝ ' + (360 - sm) + ' で、' + (360 - sm) + '° だよ。'];
    return q;
  });

  reg('angle_calc', 'angle', 80, function (rng) {
    var kind = rng.pick(['line', 'right', 'cross']);
    var q;
    if (kind === 'line') {
      var a = rng.int(5, 33) * 5;
      q = { text: 'まっすぐな せんの うえで、2つに わけた かくの かたほうが ' + a + '° です。もう かたほうの かくは なんど かな？', explain: [] };
      numQ(q, 180 - a, '°');
      q.explain = ['まっすぐな せん（はんかいてん）の かくは 180° だよ。', '180 − ' + a + ' ＝ ' + (180 - a) + '°'];
    } else if (kind === 'right') {
      var n = rng.int(2, 4);
      q = { text: 'ちょっかく ' + n + 'つ ぶんの かくは なんど かな？', explain: [] };
      numQ(q, 90 * n, '°');
      q.explain = ['ちょっかくは 90° だよ。', '90 × ' + n + ' ＝ ' + (90 * n) + '°'];
    } else {
      var b = rng.int(5, 16) * 5;
      var opp = rng.chance(0.5);
      q = { text: '2ほんの まっすぐな せんが まじわって います。1つの かくが ' + b + '° の とき、' + (opp ? 'むかいあう' : 'となりの') + ' かくは なんど かな？', explain: [] };
      numQ(q, opp ? b : 180 - b, '°');
      q.explain = opp ? ['むかいあう かくは おなじ 大きさに なるよ。', 'こたえは ' + b + '° だよ。'] : ['となりの かくと あわせると まっすぐ（180°）に なるよ。', '180 − ' + b + ' ＝ ' + (180 - b) + '°'];
    }
    return q;
  });

  reg('angle_ruler', 'angle', 90, function (rng) {
    var pairs = [[45, 30, '+'], [45, 60, '+'], [90, 30, '+'], [90, 45, '+'], [90, 60, '+'], [45, 30, '-'], [60, 45, '-'], [90, 30, '-'], [90, 45, '-'], [30, 60, '+']];
    var p = rng.pick(pairs);
    var v = p[2] === '+' ? p[0] + p[1] : p[0] - p[1];
    var q = { text: '2まいの さんかくじょうぎの かく（30°・45°・60°・90°）を つかうよ。' + p[0] + '° の かくに ' + p[1] + '° の かくを ' + (p[2] === '+' ? 'あわせた（たした）' : 'かさねて へらした（ひいた）') + ' かくは なんど かな？', explain: [] };
    numQ(q, v, '°');
    q.explain = [p[0] + ' ' + (p[2] === '+' ? '＋' : '−') + ' ' + p[1] + ' ＝ ' + v + '° だよ。'];
    return q;
  });

  /* =====================================================
     5. しょうすうの しくみ・たしざん・ひきざん
     ===================================================== */
  var DPLACE = ['いちの くらい', '1/10の くらい', '1/100の くらい', '1/1000の くらい'];
  reg('dec_place', 'dec', 80, function (rng) {
    var ds = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    var s = ds[0] + '.' + ds[1] + ds[2] + ds[3];
    var k = rng.int(1, 3);
    var q = { text: s + ' の「' + s.replace('.', '')[k] + '」は なんの くらいの すうじ かな？', explain: [] };
    choiceQ(rng, q, DPLACE[k], DPLACE.filter(function (x, i) { return i !== k; }), { keepOrder: false });
    q.explain = ['しょうすうてんの すぐ みぎが 1/10の くらい、その みぎが 1/100の くらい、その みぎが 1/1000の くらい だよ。', '「' + s.replace('.', '')[k] + '」は ' + DPLACE[k] + ' だよ。'];
    return q;
  });

  reg('dec_compose', 'dec', 90, function (rng) {
    var q, v;
    if (rng.chance(0.5)) {
      var a = rng.int(1, 9), b = rng.int(0, 9), c = rng.int(1, 9);
      v = SD.dec(a + b / 10 + c / 100);
      q = { text: '1を ' + a + 'こ、0.1を ' + b + 'こ、0.01を ' + c + 'こ あわせた かずは いくつ かな？', explain: [] };
      numQ(q, v);
      q.explain = ['1が ' + a + 'こで ' + a + '、0.1が ' + b + 'こで ' + SD.dec(b / 10) + '、0.01が ' + c + 'こで ' + SD.dec(c / 100) + '。', 'あわせて ' + v + ' だよ。'];
    } else {
      var n = rng.int(105, 989);
      v = SD.dec(n / 100);
      q = { text: '0.01を ' + n + 'こ あつめた かずは いくつ かな？', explain: [] };
      numQ(q, v);
      q.explain = ['0.01が 100こで 1 だよ。', n + 'こ は ' + v + ' に なるよ。'];
    }
    return q;
  });

  reg('dec_compare', 'dec', 80, function (rng) {
    var a = rng.int(2, 8);
    var c = [a / 10 + rng.int(1, 9) / 100, a / 10, (a - 1) / 10 + rng.int(1, 9) / 100 + rng.int(1, 9) / 1000, a / 100 + rng.int(1, 9) / 1000];
    var vals = c.map(function (x) { return SD.dec(x); });
    var big = rng.chance(0.6);
    var ans = vals.slice().sort(function (x, y) { return big ? y - x : x - y; })[0];
    var q = { text: 'いちばん ' + (big ? '大きい' : 'ちいさい') + ' かずは どれ かな？', explain: [] };
    choiceQ(rng, q, ans, vals.filter(function (x) { return x !== ans; }));
    q.explain = ['くらいを そろえて、いちの くらい → 1/10の くらい → 1/100の くらい の じゅんに くらべよう。', 'いちばん ' + (big ? '大きい' : 'ちいさい') + ' のは ' + ans + ' だよ。'];
    return q;
  });

  reg('dec_add', 'dec', 100, function (rng, lv) {
    var a, b;
    if (lv <= 1) { a = rng.int(111, 499) / 100; b = rng.int(111, 499) / 100; }
    else if (lv === 2) { a = rng.int(11, 79) / 10; b = rng.int(111, 599) / 100; }
    else { a = rng.int(101, 699) / 100; b = rng.int(1, 9) - a % 1 + rng.int(1, 4); b = Math.round(b * 100) / 100; }
    var v = SD.dec(a + b);
    var q = { text: SD.dec(a) + ' ＋ ' + SD.dec(b) + ' を けいさん しよう。', explain: [] };
    numQ(q, v);
    q.explain = ['しょうすうてんの いちを そろえて かこう。', 'おなじ くらいどうしを たすよ。こたえは ' + v + ' だよ。' + (String(v).indexOf('.') < 0 ? '（しょうすうてんの みぎが 0に なったら けすよ）' : '')];
    return q;
  });

  reg('dec_sub', 'dec', 100, function (rng, lv) {
    var a, b;
    if (lv <= 1) { a = rng.int(500, 899) / 100; b = rng.int(111, 499) / 100; }
    else if (lv === 2) { a = rng.int(3, 9); b = rng.int(101, a * 100 - 50) / 100; }
    else { a = rng.int(31, 89) / 10; b = rng.int(101, Math.floor(a * 100) - 20) / 100; }
    var v = SD.dec(a - b);
    var q = { text: SD.dec(a) + ' − ' + SD.dec(b) + ' を けいさん しよう。', explain: [] };
    numQ(q, v);
    q.explain = ['しょうすうてんの いちを そろえて かこう。' + (String(SD.dec(a)).length < String(SD.dec(b)).length ? ' ' + SD.dec(a) + ' は ' + a.toFixed(2) + ' と かんがえると いいよ。' : ''), 'おなじ くらいどうしを ひくよ。こたえは ' + v + ' だよ。'];
    return q;
  });

  reg('dec_10x', 'dec', 70, function (rng) {
    var n = rng.int(12, 987) / 100;
    var mode = rng.pick(['x10', 'x100', 'd10', 'd100']);
    var v = mode === 'x10' ? n * 10 : mode === 'x100' ? n * 100 : mode === 'd10' ? n / 10 : n / 100;
    var lab = { x10: '10ばい', x100: '100ばい', d10: '1/10', d100: '1/100' }[mode];
    var q = { text: SD.dec(n) + ' を ' + lab + 'に した かずは いくつ かな？', explain: [] };
    numQ(q, SD.dec(v, 4));
    q.explain = [mode[0] === 'x' ? lab + ' すると、しょうすうてんが みぎへ ' + (mode === 'x10' ? 1 : 2) + 'けた うつるよ。' : lab + ' に すると、しょうすうてんが ひだりへ ' + (mode === 'd10' ? 1 : 2) + 'けた うつるよ。', 'こたえは ' + SD.dec(v, 4) + ' だよ。'];
    return q;
  });

  reg('dec_unit', 'dec', 80, function (rng) {
    var kind = rng.pick(['kg', 'km', 'L', 'g', 'm']);
    var q, v;
    if (kind === 'kg') { var a = rng.int(101, 3999) / 1000; v = Math.round(a * 1000); q = { text: SD.dec(a) + 'kg は なんg かな？', explain: ['1kg ＝ 1000g だよ。', SD.dec(a) + ' を 1000ばい して ' + v + 'g だよ。'] }; numQ(q, v, 'g'); }
    else if (kind === 'km') { var b = rng.int(11, 4999) / 1000; v = Math.round(b * 1000); q = { text: SD.dec(b) + 'km は なんm かな？', explain: ['1km ＝ 1000m だよ。', SD.dec(b) + ' を 1000ばい して ' + v + 'm だよ。'] }; numQ(q, v, 'm'); }
    else if (kind === 'L') { var c = rng.int(11, 39) / 10; v = Math.round(c * 1000); q = { text: SD.dec(c) + 'L は なんmL かな？', explain: ['1L ＝ 1000mL だよ。', SD.dec(c) + ' を 1000ばい して ' + v + 'mL だよ。'] }; numQ(q, v, 'mL'); }
    else if (kind === 'g') { var d = rng.int(30, 2900); v = SD.dec(d / 1000); q = { text: d + 'g は なんkg かな？', explain: ['1000g ＝ 1kg だよ。', d + ' を 1/1000 に して ' + v + 'kg だよ。'] }; numQ(q, v, 'kg'); }
    else { var e = rng.int(20, 2900); v = SD.dec(e / 1000); q = { text: e + 'm は なんkm かな？', explain: ['1000m ＝ 1km だよ。', e + ' を 1/1000 に して ' + v + 'km だよ。'] }; numQ(q, v, 'km'); }
    return q;
  });

  reg('dec_word', 'dec', 120, function (rng) {
    var kind = rng.pick(['add', 'sub', 'remain']);
    var q, v;
    if (kind === 'add') {
      var a = rng.int(11, 39) / 10, b = rng.int(105, 295) / 100;
      v = SD.dec(a + b);
      q = { text: 'ジュースが おおきい ペットボトルに ' + SD.dec(a) + 'L、ちいさい ペットボトルに ' + SD.dec(b) + 'L あります。あわせて なんL かな？', explain: ['しき：' + SD.dec(a) + ' ＋ ' + SD.dec(b), 'こたえは ' + v + 'L だよ。'] };
      numQ(q, v, 'L');
    } else if (kind === 'sub') {
      var c = rng.int(21, 49) / 10, d = rng.int(105, Math.floor(c * 100) - 30) / 100;
      v = SD.dec(c - d);
      q = { text: 'リボンが ' + SD.dec(c) + 'm あります。' + SD.dec(d) + 'm つかうと、のこりは なんm かな？', explain: ['しき：' + SD.dec(c) + ' − ' + SD.dec(d), 'こたえは ' + v + 'm だよ。'] };
      numQ(q, v, 'm');
    } else {
      var e = rng.int(2, 4), f = rng.int(105, e * 100 - 40) / 100;
      v = SD.dec(e - f);
      q = { text: 'にもつの おもさを ' + e + 'kg までに したいです。いま ' + SD.dec(f) + 'kg です。あと なんkg いれられる かな？', explain: ['しき：' + e + ' − ' + SD.dec(f), e + ' は ' + e + '.00 と かんがえて ひくよ。こたえは ' + v + 'kg だよ。'] };
      numQ(q, v, 'kg');
    }
    return q;
  });

  /* =====================================================
     6. わりざんの ひっさん②（2けたで わる）
     ===================================================== */
  reg('div2_tens', 'div2', 90, function (rng, lv) {
    var d = rng.int(2, 9) * 10, qv = rng.int(2, 9);
    var r = lv >= 2 && rng.chance(0.6) ? rng.int(1, d / 10 - 1) * 10 : 0;
    var a = d * qv + r;
    var q = { text: a + ' ÷ ' + d + ' を けいさん しよう。' + (lv >= 2 ? '\nあまりが なければ、あまりに 0 を いれてね。' : ''), explain: [] };
    if (lv >= 2) qrQ(q, qv, r); else numQ(q, qv);
    q.explain = ['10を 1つの まとまりと みると、' + (a / 10) + ' ÷ ' + (d / 10) + ' と おなじ だよ。', (a / 10) + ' ÷ ' + (d / 10) + ' ＝ ' + qv + (r ? ' あまり ' + (r / 10) : '') + '。', r ? 'あまりは 10の まとまりが ' + (r / 10) + 'こ だから ' + r + ' だよ。こたえは ' + qv + ' あまり ' + r + '。' : 'こたえは ' + qv + ' だよ。'];
    return q;
  });

  reg('div2_basic', 'div2', 170, function (rng, lv) {
    var d, qv, r, a;
    var guard = 0;
    do {
      if (lv <= 1) { d = rng.int(12, 39); qv = rng.int(2, Math.floor(99 / d)); }
      else if (lv === 2) { d = rng.int(13, 68); qv = rng.int(Math.max(2, Math.ceil(100 / d)), 9); }
      else { d = rng.int(12, 39); qv = rng.int(11, Math.floor(999 / d)); }
      r = rng.chance(0.6) ? rng.int(1, d - 1) : 0;
      a = d * qv + r;
    } while ((a > (lv <= 1 ? 99 : 999) || a < 10 || d % 10 === 0) && guard++ < 50);
    var q = { text: a + ' ÷ ' + d + ' を ひっさんで けいさん しよう。\nあまりが なければ、あまりに 0 を いれてね。', explain: [] };
    qrQ(q, qv, r);
    var st = divSteps(a, d);
    var tip = 'わる かずの ' + d + ' を ' + (Math.round(d / 10) * 10) + ' くらいと みて、こたえを みつもると いいよ。';
    q.explain = [tip].concat(st.steps).concat(['こたえは ' + qv + ' あまり ' + r + '。たしかめ：' + d + '×' + qv + '＋' + r + '＝' + a]);
    return q;
  });

  reg('div2_rule', 'div2', 90, function (rng) {
    var k = rng.pick([10, 100]);
    var d = rng.int(2, 9), qv = rng.int(2, 9);
    var a = d * qv * k * 10, b = d * k * 10;
    var mode = rng.chance(0.5);
    var q;
    if (mode) {
      q = { text: a + ' ÷ ' + b + ' ＝ ' + (a / k) + ' ÷ □ の □に はいる かずは いくつ かな？', explain: ['わられる かずと わる かずを おなじ かずで わっても、こたえは かわらないよ。', a + ' を ' + k + 'で わって ' + (a / k) + '、' + b + ' も ' + k + 'で わって ' + (b / k) + ' だよ。'] };
      numQ(q, b / k);
    } else {
      q = { text: a + ' ÷ ' + b + ' を くふうして けいさん しよう。', explain: ['りょうほうの 0を おなじ かずずつ けすと、' + (a / (b / d)) + ' ÷ ' + d + ' に なるよ。', 'こたえは ' + (a / b) + ' だよ。'] };
      numQ(q, a / b);
    }
    return q;
  });

  reg('div2_word', 'div2', 170, function (rng, lv) {
    var kind = rng.pick(['box', 'buy', 'ceil']);
    var d = rng.int(12, 36), qv = rng.int(lv >= 2 ? 11 : 3, lv >= 2 ? 25 : 9), r = rng.int(1, d - 1), a = d * qv + r;
    var q;
    if (kind === 'box') {
      q = { text: 'えんぴつが ' + a + 'ほん あります。1はこに ' + d + 'ほんずつ いれると、なんはこ できて なんぼん あまる かな？', explain: ['しき：' + a + ' ÷ ' + d, a + ' ÷ ' + d + ' ＝ ' + qv + ' あまり ' + r, qv + 'はこ できて、' + r + 'ほん あまるよ。'] };
      qrQ(q, qv, r);
    } else if (kind === 'buy') {
      q = { text: '1こ ' + d + 'えんの ガムを、' + a + 'えんで なんこ まで かえる かな？', explain: ['しき：' + a + ' ÷ ' + d + ' ＝ ' + qv + ' あまり ' + r, 'あまりの ' + r + 'えんでは かえないので、' + qv + 'こ だよ。'] };
      numQ(q, qv, 'こ');
    } else {
      q = { text: a + 'にんが、' + d + 'にんずつ バスに のります。みんなが のるには、バスは なんだい いる かな？', explain: ['しき：' + a + ' ÷ ' + d + ' ＝ ' + qv + ' あまり ' + r, 'のこりの ' + r + 'にんにも 1だい いるので、' + (qv + 1) + 'だい だよ。'] };
      numQ(q, qv + 1, 'だい');
    }
    return q;
  });

  reg('div2_check', 'div2', 110, function (rng) {
    var d = rng.int(12, 38), qv = rng.int(6, 29), r = rng.int(1, d - 1);
    var a = d * qv + r;
    var q = { text: '□ ÷ ' + d + ' ＝ ' + qv + ' あまり ' + r + ' の □に はいる かずは いくつ かな？', explain: ['「わる かず × こたえ ＋ あまり」で もとめるよ。', d + ' × ' + qv + ' ＋ ' + r + ' ＝ ' + a] };
    numQ(q, a);
    return q;
  });

  /* =====================================================
     7. がいすう
     ===================================================== */
  function roundTo(n, unit) { return Math.round(n / unit) * unit; }
  var UNIT_NAME = { 10: 'じゅう', 100: 'ひゃく', 1000: 'せん', 10000: 'いちまん' };

  reg('round_place', 'round', 90, function (rng, lv) {
    var unit = rng.pick(lv >= 2 ? [1000, 10000] : [100, 1000]);
    var n = rng.int(unit * 3, unit * 90) + rng.int(1, unit - 1);
    if (n % unit === unit / 2) n += 1;
    var v = roundTo(n, unit);
    var q = { text: n + ' を ししゃごにゅう して、' + UNIT_NAME[unit] + 'の くらいまでの がいすうに しよう。', explain: [] };
    numQ(q, v);
    var look = String(n)[String(n).length - String(unit).length + 1];
    q.explain = ['ひとつ したの くらい（' + UNIT_NAME[unit / 10] + 'の くらい）の すうじを みるよ。いまは「' + look + '」。', (+look >= 5 ? '5いじょう なので きりあげ' : '4いか なので きりすて') + ' するよ。', 'こたえは ' + v + ' だよ。'];
    return q;
  });

  reg('round_top', 'round', 90, function (rng) {
    var digits = rng.int(4, 6), k = rng.pick([1, 2]);
    var n = rng.int(Math.pow(10, digits - 1) + 1, Math.pow(10, digits) - 1);
    var unit = Math.pow(10, digits - k);
    if (Math.floor(n / (unit / 10)) % 10 === 5 && n % (unit / 10) === 0) n += 1;
    var v = roundTo(n, unit);
    var q = { text: n + ' を ししゃごにゅう して、うえから ' + k + 'けたの がいすうに しよう。', explain: [] };
    numQ(q, v);
    q.explain = ['うえから ' + (k + 1) + 'けためを ししゃごにゅう するよ。', 'うえから ' + (k + 1) + 'けための すうじは「' + String(n)[k] + '」だから ' + (+String(n)[k] >= 5 ? 'きりあげ' : 'きりすて') + '。', 'こたえは ' + v + ' だよ。'];
    return q;
  });

  reg('round_range', 'round', 110, function (rng) {
    var unit = rng.pick([10, 100]);
    var c = rng.int(2, 9) * unit * (unit === 10 ? rng.int(1, 9) : 1);
    if (unit === 10) c = rng.int(3, 98) * 10;
    var lo = c - unit / 2, hi = c + unit / 2;
    var q = { text: 'ししゃごにゅう して ' + UNIT_NAME[unit] + 'の くらいまでの がいすうに すると、' + c + ' に なる せいすうの はんいは どれ かな？', explain: [] };
    choiceQ(rng, q, lo + ' いじょう ' + hi + ' みまん', [lo + ' いじょう ' + (hi - 1) + ' みまん', c + ' いじょう ' + (c + unit) + ' みまん', (c - unit) + ' いじょう ' + c + ' みまん', (lo + 1) + ' いじょう ' + hi + ' みまん']);
    q.explain = ['いちばん ちいさいのは ' + lo + '（きりあげて ' + c + '）、いちばん 大きいのは ' + (hi - 1) + '（きりすてて ' + c + '）。', '「いじょう」は その かずを ふくむ、「みまん」は その かずを ふくまない よ。', 'だから ' + lo + ' いじょう ' + hi + ' みまん だよ。'];
    return q;
  });

  reg('round_est', 'round', 130, function (rng) {
    var kind = rng.pick(['sum', 'mul']);
    var q;
    if (kind === 'sum') {
      var ps = [rng.int(105, 495), rng.int(105, 495), rng.int(105, 495)].map(function (x) { return x % 100 === 50 ? x + 3 : x; });
      var rs = ps.map(function (x) { return roundTo(x, 100); });
      var v = rs[0] + rs[1] + rs[2];
      q = { text: ps[0] + 'えん、' + ps[1] + 'えん、' + ps[2] + 'えんの 3つの しなものを かいます。それぞれ ひゃくの くらいまでの がいすうに して、だいきんを みつもると やく なんえん かな？', explain: ['それぞれ がいすうに すると ' + rs.join('えん、') + 'えん。', 'たすと ' + rs.join(' ＋ ') + ' ＝ ' + v + ' で、やく ' + v + 'えん だよ。'] };
      numQ(q, v, 'えん');
    } else {
      var a = rng.int(2, 9) * 100 + rng.pick([-3, -2, -1, 1, 2, 3, 4]), b = rng.int(2, 9) * 10 + rng.pick([-2, -1, 1, 2, 3]);
      var ra = roundTo(a, 100), rb = roundTo(b, 10);
      q = { text: '1こ ' + a + 'えんの ものを ' + b + 'こ かいます。それぞれ うえから 1けたの がいすうに して みつもると、やく なんえん かな？', explain: ['' + a + ' は やく ' + ra + '、' + b + ' は やく ' + rb + '。', ra + ' × ' + rb + ' ＝ ' + (ra * rb) + ' で、やく ' + (ra * rb) + 'えん だよ。'] };
      numQ(q, ra * rb, 'えん');
    }
    return q;
  });

  /* =====================================================
     8. けいさんの きまり
     ===================================================== */
  reg('rule_order', 'rule', 90, function (rng, lv) {
    var a, b, c, d, txt, v, ex;
    var form = lv <= 1 ? rng.pick([0, 1]) : lv === 2 ? rng.pick([2, 3, 4]) : rng.pick([5, 6]);
    if (form === 0) { a = rng.int(10, 50); b = rng.int(2, 9); c = rng.int(2, 9); txt = a + ' ＋ ' + b + ' × ' + c; v = a + b * c; ex = ['かけざんを さきに：' + b + '×' + c + '＝' + (b * c), a + '＋' + (b * c) + '＝' + v]; }
    else if (form === 1) { b = rng.int(2, 9); c = rng.int(2, 9); a = b * c + rng.int(1, 30); txt = a + ' − ' + (b * c) + ' ÷ ' + c; v = a - b; ex = ['わりざんを さきに：' + (b * c) + '÷' + c + '＝' + b, a + '−' + b + '＝' + v]; }
    else if (form === 2) { a = rng.int(10, 40); b = rng.int(2, 20); c = rng.int(2, 6); txt = '（' + a + ' ＋ ' + b + '）× ' + c; v = (a + b) * c; ex = ['（ ）の なかを さきに：' + a + '＋' + b + '＝' + (a + b), (a + b) + '×' + c + '＝' + v]; }
    else if (form === 3) { c = rng.int(2, 9); a = rng.int(5, 15); b = rng.int(1, a - 1); var tot = c * a; txt = (tot) + ' ÷（' + (a + b) + ' − ' + b + '）'; v = c; ex = ['（ ）の なかを さきに：' + (a + b) + '−' + b + '＝' + a, tot + '÷' + a + '＝' + c]; }
    else if (form === 4) { a = rng.int(3, 9); b = rng.int(10, 20); c = rng.int(1, 9); txt = a + ' ×（' + b + ' − ' + c + '）'; v = a * (b - c); ex = ['（ ）の なかを さきに：' + b + '−' + c + '＝' + (b - c), a + '×' + (b - c) + '＝' + v]; }
    else if (form === 5) { a = rng.int(3, 9); b = rng.int(3, 9); d = rng.int(2, 6); c = d * rng.int(2, 6); txt = a + ' × ' + b + ' − ' + c + ' ÷ ' + d; v = a * b - c / d; if (v < 0) { v = a * b + c / d; txt = a + ' × ' + b + ' ＋ ' + c + ' ÷ ' + d; } ex = ['かけざんと わりざんを さきに：' + a + '×' + b + '＝' + (a * b) + '、' + c + '÷' + d + '＝' + (c / d), 'さいごに ' + (a * b) + (txt.indexOf('＋') >= 0 ? '＋' : '−') + (c / d) + '＝' + v]; }
    else { a = rng.int(20, 60); b = rng.int(2, 9); c = rng.int(2, 5); d = rng.int(1, 9); txt = a + ' −（' + b + ' ＋ ' + d + '）× ' + c; v = a - (b + d) * c; if (v < 0) { a += (b + d) * c; v = a - (b + d) * c; txt = a + ' −（' + b + ' ＋ ' + d + '）× ' + c; } ex = ['（ ）の なか：' + b + '＋' + d + '＝' + (b + d), 'かけざん：' + (b + d) + '×' + c + '＝' + ((b + d) * c), 'さいごに ' + a + '−' + ((b + d) * c) + '＝' + v]; }
    var q = { text: txt + ' を けいさん しよう。', explain: ['じゅんばん：（ ）の なか → かけざん・わりざん → たしざん・ひきざん'].concat(ex) };
    numQ(q, v);
    return q;
  });

  reg('rule_expr', 'rule', 120, function (rng) {
    var t = rng.int(0, 2);
    var q, a, b, c;
    if (t === 0) {
      a = rng.int(6, 12) * 10; b = rng.int(2, 5); c = rng.int(8, 15) * 10;
      q = { text: '1こ ' + a + 'えんの パンを ' + b + 'こと、' + c + 'えんの ジュースを 1ぽん かいました。だいきんを 1つの しきに あらわすと どれ かな？', explain: ['パンの だいきんは ' + a + '×' + b + '。それに ジュースの ' + c + 'えんを たすよ。', 'しきは ' + a + ' × ' + b + ' ＋ ' + c + '（＝' + (a * b + c) + 'えん）'] };
      choiceQ(rng, q, a + ' × ' + b + ' ＋ ' + c, ['（' + a + ' ＋ ' + c + '）× ' + b, a + ' ＋ ' + c + ' × ' + b, a + ' × （' + b + ' ＋ ' + c + '）']);
    } else if (t === 1) {
      a = rng.int(12, 30) * 10; b = rng.int(2, 3);
      q = { text: '1000えん だして、1さつ ' + a + 'えんの ノートを ' + b + 'さつ かいました。おつりを 1つの しきに あらわすと どれ かな？', explain: ['ノートの だいきんは ' + a + '×' + b + '。それを 1000から ひくよ。', 'しきは 1000 − ' + a + ' × ' + b + '（＝' + (1000 - a * b) + 'えん）'] };
      choiceQ(rng, q, '1000 − ' + a + ' × ' + b, ['（1000 − ' + a + '）× ' + b, '1000 − ' + a + ' ＋ ' + b, a + ' × ' + b + ' − 1000']);
    } else {
      a = rng.int(6, 15) * 10; b = rng.int(2, 6) * 10; c = rng.int(3, 6);
      q = { text: a + 'えんの ノートと ' + b + 'えんの えんぴつを 1くみに して、' + c + 'くみ かいます。だいきんを 1つの しきに あらわすと どれ かな？', explain: ['1くみの ねだんは ' + a + '＋' + b + '。それが ' + c + 'くみ ぶん。', 'しきは（' + a + ' ＋ ' + b + '）× ' + c + '（＝' + ((a + b) * c) + 'えん）'] };
      choiceQ(rng, q, '（' + a + ' ＋ ' + b + '）× ' + c, [a + ' ＋ ' + b + ' × ' + c, a + ' × ' + c + ' ＋ ' + b, a + ' ＋ ' + b + ' ＋ ' + c]);
    }
    return q;
  });

  reg('rule_trick', 'rule', 100, function (rng) {
    var t = rng.int(0, 3);
    var q, v;
    if (t === 0) { var k = rng.int(3, 19); v = 25 * 4 * k; q = { text: '25 × ' + (4 * k) + ' を くふうして けいさん しよう。', explain: [(4 * k) + ' を 4 × ' + k + ' と かんがえるよ。', '25 × 4 ＝ 100、100 × ' + k + ' ＝ ' + v] }; }
    else if (t === 1) { var m = rng.int(3, 9), n = rng.pick([98, 99, 102, 101, 198, 199]); v = n * m; var base = Math.round(n / 100) * 100, diff = n - base; q = { text: n + ' × ' + m + ' を くふうして けいさん しよう。', explain: [n + ' を（' + base + (diff < 0 ? ' − ' + (-diff) : ' ＋ ' + diff) + '）と かんがえるよ。', base + '×' + m + '＝' + (base * m) + '、' + Math.abs(diff) + '×' + m + '＝' + (Math.abs(diff) * m), (base * m) + (diff < 0 ? '−' : '＋') + (Math.abs(diff) * m) + '＝' + v] }; }
    else if (t === 2) { var a = rng.int(11, 89), b = 100 - a, c = rng.int(12, 88); v = a + c + b; q = { text: a + ' ＋ ' + c + ' ＋ ' + b + ' を くふうして けいさん しよう。', explain: [a + ' と ' + b + ' を さきに たすと 100 に なるよ。', '100 ＋ ' + c + ' ＝ ' + v] }; }
    else { var p = rng.int(11, 49), r2 = rng.int(2, 9); v = p * r2 + (100 - p) * r2; q = { text: p + ' × ' + r2 + ' ＋ ' + (100 - p) + ' × ' + r2 + ' を くふうして けいさん しよう。', explain: ['（' + p + ' ＋ ' + (100 - p) + '）× ' + r2 + ' と まとめられるよ。', '100 × ' + r2 + ' ＝ ' + v] }; }
    numQ(q, v);
    return q;
  });

  reg('rule_fill', 'rule', 90, function (rng) {
    var t = rng.int(0, 2), q, v;
    var a = rng.int(11, 39), b = rng.int(2, 9), c = rng.int(2, 9);
    if (t === 0) { q = { text: '（' + a + ' ＋ ' + b + '）× ' + c + ' ＝ ' + a + ' × ' + c + ' ＋ ' + b + ' × □ の □に はいる かずは？', explain: ['（ ）の なかの かずに、それぞれ ' + c + 'を かけるよ。', 'だから □ は ' + c + ' だよ。'] }; v = c; }
    else if (t === 1) { q = { text: a + ' × ' + c + ' ＋ ' + b + ' × ' + c + ' ＝（' + a + ' ＋ □）× ' + c + ' の □に はいる かずは？', explain: ['おなじ ' + c + ' を かけて いるので、まとめられるよ。', '□ は ' + b + ' だよ。'] }; v = b; }
    else { q = { text: b + ' × ' + c + ' ＝ ' + c + ' × □ の □に はいる かずは？', explain: ['かけざんは かける じゅんばんを かえても こたえは おなじ だよ。', '□ は ' + b + ' だよ。'] }; v = b; }
    numQ(q, v);
    return q;
  });
})(typeof window !== 'undefined' ? window : globalThis);
