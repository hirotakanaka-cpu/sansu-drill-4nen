/* さんすうドリル 4ねんせい — もんだいの つくりかた（その2）
   しかくけい・めんせき・しょうすうの かけざん わりざん・ぶんすう・かわりかた・ちょくほうたい・ひょう・なんばい */
(function (global) {
  'use strict';
  var SD = global.SD;
  var F = SD.FIG;
  var reg = SD.reg, numQ = SD.numQ, qrQ = SD.qrQ, choiceQ = SD.choiceQ;

  /* =====================================================
     9. すいちょく・へいこうと しかくけい
     ===================================================== */
  var QNAME = { daikei: 'だいけい', heikou: 'へいこうしへんけい', hishi: 'ひしがた', chouhou: 'ちょうほうけい', seihou: 'せいほうけい' };
  reg('quad_name', 'quad', 70, function (rng) {
    var type = rng.pick(['daikei', 'heikou', 'hishi', 'daikei', 'heikou']);
    var rot = rng.pick([0, 0, -12, 10, 18]);
    var q = { text: 'この しかくけいの なまえは どれ かな？', fig: F.quad(type, rot), explain: [] };
    var others = { daikei: ['heikou', 'hishi', 'chouhou'], heikou: ['daikei', 'hishi', 'chouhou'], hishi: ['daikei', 'chouhou', 'seihou'] }[type];
    choiceQ(rng, q, QNAME[type], others.map(function (k) { return QNAME[k]; }));
    q.explain = [{
      daikei: 'むかいあった 1くみの へんだけが へいこう なので、だいけい だよ。',
      heikou: 'むかいあった 2くみの へんが どちらも へいこうで、4つの へんの ながさは みんな おなじでは ないので、へいこうしへんけい だよ。',
      hishi: '4つの へんの ながさが みんな おなじ なので、ひしがた だよ。'
    }[type]];
    return q;
  });

  var PROPS = {
    daikei: { t: ['むかいあった 1くみの へんが へいこう'], f: ['4つの へんの ながさが かならず みんな おなじ', '4つの かくが かならず ちょっかく', 'たいかくせんが かならず ちょっかくに まじわる'] },
    heikou: { t: ['むかいあった かくの 大きさが おなじ', 'むかいあった へんの ながさが おなじ'], f: ['4つの へんの ながさが かならず みんな おなじ', 'たいかくせんが かならず ちょっかくに まじわる', 'へいこうな へんが 1くみだけ'] },
    hishi: { t: ['4つの へんの ながさが みんな おなじ', 'たいかくせんが ちょっかくに まじわる'], f: ['4つの かくが かならず ちょっかく', 'たいかくせんの ながさが かならず おなじ', 'へいこうな へんが 1くみだけ'] },
    chouhou: { t: ['たいかくせんの ながさが おなじ', '4つの かくが みんな ちょっかく'], f: ['4つの へんの ながさが かならず みんな おなじ', 'たいかくせんが かならず ちょっかくに まじわる', 'へいこうな へんが 1くみだけ'] }
  };
  reg('quad_prop', 'quad', 90, function (rng) {
    var type = rng.pick(['daikei', 'heikou', 'hishi', 'chouhou']);
    var p = PROPS[type];
    var q = { text: QNAME[type] + 'に ついて、かならず ただしいと いえるのは どれ かな？', explain: [] };
    var ans = rng.pick(p.t);
    choiceQ(rng, q, ans, rng.shuffle(p.f));
    q.explain = [QNAME[type] + 'は「' + p.t.join('」「') + '」という とくちょうが あるよ。'];
    return q;
  });

  reg('quad_angle', 'quad', 90, function (rng) {
    var shape = rng.pick(['heikou', 'hishi']);
    var a = rng.int(10, 16) * 5;
    var opp = rng.chance(0.5);
    var q = { text: QNAME[shape] + 'の 1つの かくが ' + a + '° です。' + (opp ? 'むかいあう' : 'となりあう') + ' かくは なんど かな？', fig: F.quad(shape, 0), explain: [] };
    numQ(q, opp ? a : 180 - a, '°');
    q.explain = opp ? [QNAME[shape] + 'の むかいあう かくは おなじ 大きさ だよ。', 'こたえは ' + a + '°'] : [QNAME[shape] + 'の となりあう 2つの かくを たすと 180° に なるよ。', '180 − ' + a + ' ＝ ' + (180 - a) + '°'];
    return q;
  });

  reg('quad_side', 'quad', 90, function (rng) {
    var shape = rng.pick(['heikou', 'hishi']);
    var q, v;
    if (shape === 'heikou') {
      var a = rng.int(5, 12), b = rng.int(3, a - 1);
      v = (a + b) * 2;
      q = { text: 'へいこうしへんけいの となりあう 2つの へんの ながさが ' + a + 'cm と ' + b + 'cm です。まわりの ながさは なんcm かな？', explain: ['へいこうしへんけいの むかいあう へんは おなじ ながさ だよ。', '（' + a + ' ＋ ' + b + '）× 2 ＝ ' + v + 'cm'] };
    } else {
      var s = rng.int(3, 15);
      v = s * 4;
      q = { text: '1つの へんが ' + s + 'cm の ひしがたの まわりの ながさは なんcm かな？', explain: ['ひしがたは 4つの へんの ながさが みんな おなじ だよ。', s + ' × 4 ＝ ' + v + 'cm'] };
    }
    numQ(q, v, 'cm');
    return q;
  });

  reg('parallel_angle', 'quad', 100, function (rng) {
    var a = rng.pick([45, 50, 55, 60, 65, 70, 75, 110, 115, 120, 125, 130]);
    var mark = rng.pick(['same', 'next', 'cross']);
    var v = mark === 'next' ? 180 - a : a;
    var q = { text: 'ちょくせん ア と イ は へいこう です。い の かくは なんど かな？', fig: F.parallel(a, mark), explain: [] };
    numQ(q, v, '°');
    q.explain = mark === 'same' ? ['へいこうな ちょくせんは、ほかの ちょくせんと おなじ かくどで まじわるよ。', 'い は ' + a + '° と おなじ いちの かく なので ' + a + '°'] :
      mark === 'cross' ? ['した の まじわりでも、上と おなじ ' + a + '° の かくが できるよ。', 'い は その かくと むかいあって いるので、おなじ ' + a + '°'] :
      ['した の まじわりでも、上と おなじ ' + a + '° の かくが できるよ。', 'い は それと あわせて まっすぐ（180°）だから、180 − ' + a + ' ＝ ' + v + '°'];
    return q;
  });

  reg('perp_word', 'quad', 60, function (rng) {
    var t = rng.int(0, 2), q;
    if (t === 0) {
      q = { text: '2ほんの ちょくせんが まじわって、ちょっかくが できる とき、この 2ほんの ちょくせんは「なに」に なって いると いうかな？', explain: ['ちょっかくに まじわる 2ほんの ちょくせんは「すいちょく」だよ。'] };
      choiceQ(rng, q, 'すいちょく', ['へいこう', 'たいかく', 'ななめ']);
    } else if (t === 1) {
      q = { text: '1ほんの ちょくせんに すいちょくな 2ほんの ちょくせんは、どんな かんけい かな？', explain: ['おなじ ちょくせんに すいちょくな 2ほんの ちょくせんは「へいこう」だよ。へいこうな せんは どこまで のばしても まじわらないよ。'] };
      choiceQ(rng, q, 'へいこう', ['すいちょく', 'どこかで まじわる', 'おなじ せん']);
    } else {
      var n = rng.pick([['せいほうけい', 2], ['ちょうほうけい', 2]]);
      q = { text: n[0] + 'の 1つの へんに すいちょくな へんは いくつ あるかな？', explain: ['となりあう へんは ちょっかくに まじわるので すいちょく だよ。', '1つの へんの りょうはしに 1つずつ、あわせて ' + n[1] + 'つ だよ。'] };
      numQ(q, n[1], 'つ');
    }
    return q;
  });

  /* =====================================================
     10. めんせき
     ===================================================== */
  reg('area_rect', 'area', 90, function (rng, lv) {
    var sq = rng.chance(0.3);
    var unit = lv >= 2 && rng.chance(0.4) ? 'm' : 'cm';
    var w = rng.int(3, 15), h = sq ? w : rng.int(2, 12);
    if (w === h && !sq) h = w - 1;
    var q = { text: 'この ' + (sq ? 'せいほうけい' : 'ちょうほうけい') + 'の めんせきは なん' + unit + '² かな？', fig: F.rect(w, h, unit), explain: [] };
    numQ(q, w * h, unit + '²');
    q.explain = [(sq ? 'せいほうけいの めんせき ＝ 1つの へん × 1つの へん' : 'ちょうほうけいの めんせき ＝ たて × よこ'), h + ' × ' + w + ' ＝ ' + (w * h) + unit + '²（1' + unit + '² の ますが ' + (w * h) + 'こ ぶん）'];
    return q;
  });

  reg('area_side', 'area', 100, function (rng) {
    var sq = rng.chance(0.3);
    var w = rng.int(3, 14), h = sq ? w : rng.int(2, 12);
    var A = w * h;
    var q;
    if (sq) {
      q = { text: 'めんせきが ' + A + 'cm² の せいほうけいが あります。1つの へんの ながさは なんcm かな？', explain: ['おなじ かずを 2かい かけて ' + A + ' に なる かずを さがすよ。', w + ' × ' + w + ' ＝ ' + A + ' だから ' + w + 'cm'] };
      numQ(q, w, 'cm');
    } else {
      q = { text: 'めんせきが ' + A + 'cm² で、たてが ' + h + 'cm の ちょうほうけいが あります。よこは なんcm かな？', fig: F.rect(w, h, 'cm', { wLabel: '□cm' }), explain: ['たて × よこ ＝ めんせき だから、よこ ＝ めんせき ÷ たて。', A + ' ÷ ' + h + ' ＝ ' + w + 'cm'] };
      numQ(q, w, 'cm');
    }
    return q;
  });

  reg('area_L', 'area', 150, function (rng) {
    var W = rng.int(8, 14), H = rng.int(7, 12), w = rng.int(2, W - 4), h = rng.int(2, H - 3);
    var v = W * H - w * h;
    var q = { text: 'この かたちの めんせきは なんcm² かな？（かどは みんな ちょっかく）', fig: F.lshape(W, H, w, h, 'cm'), explain: [] };
    numQ(q, v, 'cm²');
    q.explain = ['大きい ちょうほうけい（' + H + '×' + W + '＝' + (W * H) + '）から、かけて いる ところ（' + h + '×' + w + '＝' + (w * h) + '）を ひくよ。', (W * H) + ' − ' + (w * h) + ' ＝ ' + v + 'cm²', '2つの ちょうほうけいに わけて たしても おなじ こたえに なるよ。'];
    return q;
  });

  reg('area_unit', 'area', 80, function (rng) {
    var items = [
      function () { var n = rng.int(2, 9); return { t: n + 'm² は なんcm² かな？', v: n * 10000, s: 'cm²', e: ['1m² ＝ 10000cm²（100cm × 100cm）だよ。', n + ' × 10000 ＝ ' + (n * 10000)] }; },
      function () { var n = rng.int(2, 9); return { t: n + 'a（アール）は なんm² かな？', v: n * 100, s: 'm²', e: ['1a ＝ 100m²（10m × 10m）だよ。', n + ' × 100 ＝ ' + (n * 100)] }; },
      function () { var n = rng.int(2, 9); return { t: n + 'ha（ヘクタール）は なんa かな？', v: n * 100, s: 'a', e: ['1ha ＝ 100a ＝ 10000m²（100m × 100m）だよ。', n + ' × 100 ＝ ' + (n * 100)] }; },
      function () { var n = rng.int(2, 9); return { t: n + 'ha は なんm² かな？', v: n * 10000, s: 'm²', e: ['1ha ＝ 10000m² だよ。', n + ' × 10000 ＝ ' + (n * 10000)] }; },
      function () { var n = rng.int(2, 5); return { t: n + 'km² は なんm² かな？', v: n * 1000000, s: 'm²', e: ['1km² ＝ 1000000m²（1000m × 1000m）だよ。', n + ' × 1000000 ＝ ' + (n * 1000000)] }; },
      function () { var n = rng.int(2, 9); return { t: (n * 100) + 'm² は なんa かな？', v: n, s: 'a', e: ['100m² ＝ 1a だよ。', (n * 100) + ' ÷ 100 ＝ ' + n] }; }
    ];
    var it = rng.pick(items)();
    var q = { text: it.t, explain: it.e };
    numQ(q, it.v, it.s);
    return q;
  });

  reg('area_big', 'area', 120, function (rng) {
    var t = rng.int(0, 1), q;
    if (t === 0) {
      var a = rng.int(2, 9) * 10, b = rng.int(2, 9) * 10;
      q = { text: 'たて ' + a + 'm、よこ ' + b + 'm の はたけが あります。めんせきは なんa かな？', explain: [a + ' × ' + b + ' ＝ ' + (a * b) + 'm²', '100m² ＝ 1a だから、' + (a * b) + ' ÷ 100 ＝ ' + (a * b / 100) + 'a'] };
      numQ(q, a * b / 100, 'a');
    } else {
      var c = rng.int(2, 9), d = rng.int(2, 9);
      q = { text: 'たて ' + c + 'km、よこ ' + d + 'km の ちょうほうけいの かたちを した しまの めんせきは なんkm² かな？', explain: ['たて × よこ で もとめるよ。', c + ' × ' + d + ' ＝ ' + (c * d) + 'km²'] };
      numQ(q, c * d, 'km²');
    }
    return q;
  });

  reg('area_word', 'area', 120, function (rng) {
    var t = rng.int(0, 1), q;
    if (t === 0) {
      var s = rng.int(3, 12);
      q = { text: 'まわりの ながさが ' + (s * 4) + 'cm の せいほうけいの めんせきは なんcm² かな？', explain: ['1つの へんは ' + (s * 4) + ' ÷ 4 ＝ ' + s + 'cm', 'めんせきは ' + s + ' × ' + s + ' ＝ ' + (s * s) + 'cm²'] };
      numQ(q, s * s, 'cm²');
    } else {
      var w = rng.int(6, 12), h = rng.int(4, 9), p = rng.int(1, 2);
      var v = (w - p) * (h - p);
      q = { text: 'たて ' + h + 'm、よこ ' + w + 'm の にわに、はば ' + p + 'm の みちが たてと よこに 1ほんずつ とおって います。みち いがいの ところの めんせきは なんm² かな？', explain: ['みちを はしに よせて かんがえると、のこりは たて ' + (h - p) + 'm、よこ ' + (w - p) + 'm の ちょうほうけいに なるよ。', (h - p) + ' × ' + (w - p) + ' ＝ ' + v + 'm²'] };
      numQ(q, v, 'm²');
    }
    return q;
  });

  /* =====================================================
     11. しょうすうの かけざん・わりざん
     ===================================================== */
  reg('decmul', 'decmd', 110, function (rng, lv) {
    var a, b;
    var g0 = 0;
    do {
      if (lv <= 1) { a = rng.int(11, 59) / 10; b = rng.int(2, 9); }
      else if (lv === 2) { a = rng.int(105, 495) / 100; b = rng.int(2, 9); }
      else { a = rng.int(11, 79) / 10; b = rng.int(12, 46); }
    } while (String(SD.dec(a)).indexOf('.') < 0 && g0++ < 20);
    var v = SD.dec(a * b);
    var q = { text: SD.dec(a) + ' × ' + b + ' を けいさん しよう。', explain: [] };
    numQ(q, v);
    var k = (String(SD.dec(a)).split('.')[1] || '').length;
    var ai = Math.round(a * Math.pow(10, k));
    q.explain = ['しょうすうてんを わすれて ' + ai + ' × ' + b + ' ＝ ' + (ai * b) + ' と けいさん するよ。', SD.dec(a) + ' は しょうすうてんの みぎに ' + k + 'けた。こたえにも みぎから ' + k + 'けたの ところに しょうすうてんを うつよ。', 'こたえは ' + v + (String(SD.dec(ai * b / Math.pow(10, k), 6)) !== String(ai * b / Math.pow(10, k)) ? '' : '') + ' だよ。' + (/0$/.test(String(ai * b)) ? '（さいごの 0は けすよ）' : '')];
    return q;
  });

  reg('decdiv', 'decmd', 130, function (rng, lv) {
    var b, qv;
    if (lv <= 1) { b = rng.int(2, 9); qv = rng.int(11, 39) / 10; }
    else if (lv === 2) { b = rng.int(3, 9); qv = rng.pick([rng.int(1, 9) / 10, rng.int(101, 299) / 100]); }
    else { b = rng.int(12, 28); qv = rng.int(12, 49) / 10; }
    var a = SD.dec(qv * b);
    var q = { text: a + ' ÷ ' + b + ' を けいさん しよう。', explain: [] };
    numQ(q, SD.dec(qv));
    q.explain = ['ふつうの わりざんと おなじように けいさん するよ。', 'こたえの しょうすうてんは、わられる かずの しょうすうてんに そろえて うつよ。' + (qv < 1 ? ' いちの くらいに たたない ときは 0 を かくよ。' : ''), 'こたえは ' + SD.dec(qv) + '。たしかめ：' + SD.dec(qv) + ' × ' + b + ' ＝ ' + a];
    return q;
  });

  reg('decdiv_rem', 'decmd', 140, function (rng) {
    var b = rng.int(3, 9), qv = rng.int(2, 15);
    var r = rng.int(1, b * 10 - 1) / 10;
    if (r >= b) r = SD.dec(b - 0.1);
    var a = SD.dec(qv * b + r);
    var q = { text: a + ' ÷ ' + b + ' の こたえ（しょう）を いちの くらいまで もとめて、あまりも だそう。', explain: [] };
    qrQ(q, qv, SD.dec(r));
    q.explain = [a + ' ÷ ' + b + ' ＝ ' + qv + ' あまり ' + SD.dec(r), 'あまりの しょうすうてんは、わられる かずの しょうすうてんに そろえるよ。', 'たしかめ：' + b + ' × ' + qv + ' ＋ ' + SD.dec(r) + ' ＝ ' + a];
    return q;
  });

  reg('decdiv_more', 'decmd', 120, function (rng) {
    var pairs = [[3, 4], [1, 4], [7, 4], [5, 8], [3, 8], [7, 8], [9, 4], [1, 5], [7, 5], [9, 2], [6, 5], [13, 4], [3, 2], [11, 4]];
    var p = rng.pick(pairs);
    var k = p[1] === 8 ? 1 : rng.pick([1, 1, 10]);
    var a = p[0] * k, b = p[1];
    if (k === 10) { a = SD.dec(p[0] / 10); }
    var v = SD.dec(+a / b);
    var q = { text: a + ' ÷ ' + b + ' を、わりきれるまで けいさん しよう。', explain: [] };
    numQ(q, v);
    q.explain = ['わりきれない ときは、0を つけたして わりすすめるよ（' + a + ' は ' + (+a).toFixed(3).replace(/0+$/, '0') + ' と おなじ）。', 'こたえは ' + v + ' だよ。'];
    return q;
  });

  reg('decdiv_round', 'decmd', 130, function (rng) {
    var pairs = [[10, 3], [5, 3], [20, 3], [2, 7], [5, 7], [8, 3], [10, 7], [4, 9], [5, 6], [7, 6], [1, 3], [11, 6]];
    var p = rng.pick(pairs);
    var to = rng.pick(['tenth', 'hundredth']);
    var raw = p[0] / p[1];
    var v = to === 'tenth' ? SD.dec(Math.round(raw * 10) / 10) : SD.dec(Math.round(raw * 100) / 100);
    var q = { text: p[0] + ' ÷ ' + p[1] + ' の こたえを、ししゃごにゅう して ' + (to === 'tenth' ? '1/10の くらいまでの' : '1/100の くらいまでの') + ' がいすうで もとめよう。', explain: [] };
    numQ(q, v);
    q.explain = [(to === 'tenth' ? '1/100の くらい' : '1/1000の くらい') + 'まで けいさん して、その すうじを ししゃごにゅう するよ。', p[0] + ' ÷ ' + p[1] + ' ＝ ' + raw.toFixed(to === 'tenth' ? 2 : 3) + '…', 'こたえは やく ' + v + ' だよ。'];
    return q;
  });

  reg('decmd_word', 'decmd', 140, function (rng) {
    var t = rng.int(0, 3), q, v;
    if (t === 0) { var a = rng.int(12, 45) / 100, b = rng.int(3, 9); v = SD.dec(a * b); q = { text: '1ぽん ' + SD.dec(a) + 'L の ジュースが ' + b + 'ほん あります。ぜんぶで なんL かな？', explain: ['しき：' + SD.dec(a) + ' × ' + b, 'こたえは ' + v + 'L だよ。'] }; numQ(q, v, 'L'); }
    else if (t === 1) { var n = rng.int(2, 6), each = rng.int(2, 9) / 10 + rng.int(0, 1); v = SD.dec(each); var tot = SD.dec(each * n); q = { text: tot + 'm の リボンを ' + n + 'にんで おなじ ながさに わけると、1にん なんm かな？', explain: ['しき：' + tot + ' ÷ ' + n, 'こたえは ' + v + 'm だよ。'] }; numQ(q, v, 'm'); }
    else if (t === 2) { var w = rng.int(12, 38) / 10, c = rng.int(4, 9); v = SD.dec(w * c); q = { text: '1こ ' + SD.dec(w) + 'kg の にもつが ' + c + 'こ あります。ぜんぶで なんkg かな？', explain: ['しき：' + SD.dec(w) + ' × ' + c, 'こたえは ' + v + 'kg だよ。'] }; numQ(q, v, 'kg'); }
    else { var base = rng.pick([2, 4, 5, 6, 8]), kv = rng.pick([1.5, 2.5, 1.5, 3.5, 1.2]); var red = SD.dec(base * kv); q = { text: 'あかい テープは ' + red + 'm、しろい テープは ' + base + 'm です。あかい テープは しろい テープの なんばい かな？', explain: ['「なんばい」は わりざんで もとめるよ。', red + ' ÷ ' + base + ' ＝ ' + SD.dec(kv) + 'ばい（しょうすうの ばいも あるよ）'] }; numQ(q, SD.dec(kv), 'ばい'); }
    return q;
  });

  /* =====================================================
     12. ぶんすう
     ===================================================== */
  function fval(s) {
    var m = /^(?:(\d+)_)?(\d+)\/(\d+)$/.exec(String(s));
    if (!m) { var n = Number(s); return isNaN(n) ? null : n; }
    return (m[1] ? +m[1] : 0) + (+m[2]) / (+m[3]);
  }
  SD.fval = fval;
  function mixed(n, d) { // かぶんすう → たいぶんすう（わりきれる ときは せいすう）
    var w = Math.floor(n / d), r = n % d;
    if (r === 0) return String(w);
    return w ? w + '_' + r + '/' + d : r + '/' + d;
  }
  SD.mixed = mixed;
  function notEqual(ans) { var av = fval(ans); return function (x) { var v = fval(x); return v !== null && Math.abs(v - av) < 1e-9; }; }

  reg('frac_kind', 'frac', 60, function (rng) {
    var d = rng.int(3, 9), kind = rng.pick(['shin', 'ka', 'tai']);
    var s, name;
    if (kind === 'shin') { s = rng.int(1, d - 1) + '/' + d; name = 'しんぶんすう'; }
    else if (kind === 'ka') { s = rng.int(d, d * 2 + 1) + '/' + d; name = 'かぶんすう'; }
    else { s = rng.int(1, 3) + '_' + rng.int(1, d - 1) + '/' + d; name = 'たいぶんすう'; }
    var q = { text: s + ' は、どの なかまの ぶんすう かな？', explain: [] };
    choiceQ(rng, q, name, ['しんぶんすう', 'かぶんすう', 'たいぶんすう'].filter(function (x) { return x !== name; }));
    q.explain = ['ぶんしが ぶんぼより ちいさい → しんぶんすう（1より ちいさい）', 'ぶんしが ぶんぼと おなじか 大きい → かぶんすう', 'せいすうと しんぶんすうを あわせた もの → たいぶんすう'];
    return q;
  });

  reg('frac_to_mixed', 'frac', 90, function (rng) {
    var d = rng.int(2, 9), w = rng.int(1, 3), r = rng.int(1, d - 1), n = w * d + r;
    var ans = w + '_' + r + '/' + d;
    var q = { text: n + '/' + d + ' を たいぶんすうに すると どれ かな？', explain: [] };
    choiceQ(rng, q, ans, [d > 2 ? w + '_' + (r < d - 1 ? r + 1 : r - 1) + '/' + d : null, (w + 1) + '_' + r + '/' + d, w + '_' + r + '/' + n, (w > 1 ? (w - 1) + '_' + r + '/' + d : (w + 2) + '_' + r + '/' + d), r + '_' + w + '/' + d], { equal: notEqual(ans) });
    q.explain = [n + ' ÷ ' + d + ' ＝ ' + w + ' あまり ' + r, 'わりざんの こたえが せいすうの ぶぶん、あまりが ぶんし に なるよ。', 'こたえは ' + ans];
    return q;
  });

  reg('frac_to_improper', 'frac', 90, function (rng) {
    var d = rng.int(2, 9), w = rng.int(1, 3), r = rng.int(1, d - 1), n = w * d + r;
    var ans = n + '/' + d;
    var q = { text: w + '_' + r + '/' + d + ' を かぶんすうに すると どれ かな？', explain: [] };
    choiceQ(rng, q, ans, [(w + r) + '/' + d, (n + 1) + '/' + d, (w * r + d) + '/' + d, (n - 1) + '/' + d, n + '/' + (d + 1)], { equal: notEqual(ans) });
    q.explain = [w + ' は 1/' + d + ' が ' + (w * d) + 'こ ぶん。', 'それに ' + r + '/' + d + ' を あわせて、1/' + d + ' が ' + n + 'こ。', 'こたえは ' + ans];
    return q;
  });

  reg('frac_add', 'frac', 110, function (rng, lv) {
    var d = rng.int(3, 9), q, ans, a, b, n;
    if (lv <= 1) {
      a = rng.int(1, d - 2); b = rng.int(1, d - 1 - a); n = a + b; ans = n + '/' + d;
      q = { text: a + '/' + d + ' ＋ ' + b + '/' + d + ' を けいさん しよう。', explain: ['ぶんぼが おなじ ときは、ぶんしどうしを たすよ。', a + ' ＋ ' + b + ' ＝ ' + n + ' で、こたえは ' + ans] };
    } else if (lv === 2) {
      a = rng.int(2, d - 1); b = rng.int(d - a + 1, d - 1); n = a + b; if (n === d) b -= 1, n -= 1;
      if (n <= d) { b = d - 1; n = a + b; }
      ans = mixed(n, d);
      q = { text: a + '/' + d + ' ＋ ' + b + '/' + d + ' を けいさん しよう。（こたえは たいぶんすう か せいすうで）', explain: ['ぶんしどうしを たすと ' + n + '/' + d + '。', n + '/' + d + ' を たいぶんすうに すると ' + ans] };
    } else {
      var w1 = rng.int(1, 3), w2 = rng.int(1, 2), r1 = rng.int(1, d - 1), r2 = rng.int(1, d - 1);
      var tot = (w1 + w2) * d + r1 + r2;
      ans = mixed(tot, d);
      q = { text: w1 + '_' + r1 + '/' + d + ' ＋ ' + w2 + '_' + r2 + '/' + d + ' を けいさん しよう。（こたえは たいぶんすう か せいすうで）', explain: ['せいすうどうし：' + w1 + '＋' + w2 + '＝' + (w1 + w2) + '、ぶんすうどうし：' + r1 + '/' + d + '＋' + r2 + '/' + d + '＝' + (r1 + r2) + '/' + d, (r1 + r2 >= d ? (r1 + r2) + '/' + d + ' は 1と ' + (r1 + r2 - d) + '/' + d + ' なので、せいすうに 1 くりあがるよ。' : 'くりあがりは ないよ。'), 'こたえは ' + ans] };
    }
    var nv = fval(ans) * d;
    choiceQ(rng, q, ans, [mixed(nv + 1, d), mixed(nv - 1, d), (Math.round(nv)) + '/' + (d * 2), mixed(nv + d, d), Math.round(nv) + '/' + d], { equal: notEqual(ans) });
    return q;
  });

  reg('frac_sub', 'frac', 110, function (rng, lv) {
    var d = rng.int(3, 9), q, ans, nv;
    if (lv <= 1) {
      var a = rng.int(3, d - 1), b = rng.int(1, a - 1); nv = a - b; ans = nv + '/' + d;
      q = { text: a + '/' + d + ' − ' + b + '/' + d + ' を けいさん しよう。', explain: ['ぶんぼが おなじ ときは、ぶんしどうしを ひくよ。', a + ' − ' + b + ' ＝ ' + nv + ' で、こたえは ' + ans] };
    } else if (lv === 2) {
      var w = rng.int(1, 3), c = rng.int(1, d - 1); nv = w * d - c; ans = mixed(nv, d);
      q = { text: w + ' − ' + c + '/' + d + ' を けいさん しよう。（こたえは しんぶんすう か たいぶんすうで）', explain: [w + ' を ' + (w > 1 ? (w - 1) + '_' + d + '/' + d : d + '/' + d) + ' と かんがえるよ。', d + '/' + d + ' − ' + c + '/' + d + ' ＝ ' + (d - c) + '/' + d, 'こたえは ' + ans] };
    } else {
      var w1 = rng.int(2, 4), r1 = rng.int(1, d - 2), r2 = rng.int(r1 + 1, d - 1), w2 = rng.int(1, w1 - 1);
      nv = (w1 * d + r1) - (w2 * d + r2); ans = mixed(nv, d);
      q = { text: w1 + '_' + r1 + '/' + d + ' − ' + w2 + '_' + r2 + '/' + d + ' を けいさん しよう。（こたえは しんぶんすう か たいぶんすうで）', explain: [r1 + '/' + d + ' から ' + r2 + '/' + d + ' は ひけないので、' + w1 + '_' + r1 + '/' + d + ' を ' + (w1 - 1) + '_' + (d + r1) + '/' + d + ' に かえるよ。', (w1 - 1) + '_' + (d + r1) + '/' + d + ' − ' + w2 + '_' + r2 + '/' + d + ' ＝ ' + ans, 'かぶんすうに なおして ひいても いいよ。'] };
    }
    choiceQ(rng, q, ans, [mixed(nv + 1, d), mixed(nv + d, d), mixed(Math.max(1, nv - 1), d), nv + '/' + (d + 1)], { equal: notEqual(ans) });
    return q;
  });

  reg('frac_equal', 'frac', 90, function (rng) {
    var t = rng.int(0, 1), q;
    if (t === 0) {
      var d = rng.pick([4, 5, 6, 8, 10]), m = rng.int(1, d - 1);
      if (d === 10 && m % 2 === 0) m += 1;
      q = { text: 'すうちょくせんの ア の めもりが あらわす ぶんすうは どれ かな？', fig: F.fracLine(d, 1, m), explain: ['0から 1までが ' + d + 'こに わけて あるので、1めもりは 1/' + d + '。', 'ア は ' + m + 'めもりめ なので ' + m + '/' + d + ' だよ。'] };
      choiceQ(rng, q, m + '/' + d, [m + '/' + (d + 1), (m + 1) + '/' + d, m + '/' + (d - 1), (m > 1 ? m - 1 : m + 2) + '/' + d], { equal: notEqual(m + '/' + d) });
    } else {
      var base = rng.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]]), k = rng.int(2, 4);
      var ans = (base[0] * k) + '/' + (base[1] * k);
      q = { text: base[0] + '/' + base[1] + ' と おなじ 大きさの ぶんすうは どれ かな？', explain: ['ぶんぼと ぶんしに おなじ かずを かけると、おなじ 大きさの ぶんすうに なるよ。', base[0] + '/' + base[1] + ' の ぶんぼと ぶんしに ' + k + 'を かけて ' + ans + ' だよ。すうちょくせんで くらべても たしかめられるよ。'] };
      choiceQ(rng, q, ans, [(base[0] * k + 1) + '/' + (base[1] * k), (base[0] + k) + '/' + (base[1] + k), base[0] + '/' + (base[1] * k), (base[0] * k) + '/' + (base[1] * k + 1)], { equal: notEqual(ans) });
    }
    return q;
  });

  reg('frac_compare', 'frac', 80, function (rng) {
    var t = rng.int(0, 1), q, ans;
    if (t === 0) {
      var n = rng.int(1, 3), ds = rng.shuffle([n + 1, n + 2, n + 4, n + 6, n + 7]).slice(0, 4);
      var big = rng.chance(0.6);
      var fr = ds.map(function (d) { return n + '/' + d; });
      ans = fr.slice().sort(function (a, b) { return big ? fval(b) - fval(a) : fval(a) - fval(b); })[0];
      q = { text: 'いちばん ' + (big ? '大きい' : 'ちいさい') + ' ぶんすうは どれ かな？', explain: ['ぶんしが おなじ ときは、ぶんぼが ちいさい ほど 大きい ぶんすう だよ（1つ ぶんが 大きいから）。', 'こたえは ' + ans] };
      choiceQ(rng, q, ans, fr.filter(function (x) { return x !== ans; }));
    } else {
      var d = rng.int(3, 7), w = rng.int(1, 2), r = rng.int(1, d - 1);
      var imp = (w * d + r + rng.pick([-1, 1])) + '/' + d;
      var mx = w + '_' + r + '/' + d;
      ans = fval(imp) > fval(mx) ? imp : mx;
      q = { text: imp + ' と ' + mx + ' では、どちらが 大きい かな？', explain: [mx + ' を かぶんすうに すると ' + (w * d + r) + '/' + d + '。', 'ぶんしを くらべて、大きいのは ' + ans + ' だよ。'] };
      choiceQ(rng, q, ans, [ans === imp ? mx : imp, 'おなじ 大きさ']);
    }
    return q;
  });

  reg('frac_word', 'frac', 140, function (rng) {
    var d = rng.int(3, 9), t = rng.int(0, 2), q, nv, ans;
    if (t === 0) {
      var a = rng.int(1, d - 1), b = rng.int(1, d - 1); nv = a + b; ans = SD.mixed(nv, d);
      q = { text: 'ジュースが ' + a + '/' + d + 'L と ' + b + '/' + d + 'L あります。あわせて なんL かな？（こたえは しんぶんすう・たいぶんすう・せいすうの どれかで）', explain: ['しき：' + a + '/' + d + ' ＋ ' + b + '/' + d, 'ぶんしどうしを たして ' + nv + '/' + d + (nv >= d ? '。たいぶんすうに すると ' + ans : ''), 'こたえは ' + ans + 'L だよ。'] };
    } else if (t === 1) {
      var w = rng.int(1, 3), r = rng.int(1, d - 1), c = rng.int(1, d - 1); nv = w * d + r - c; if (nv <= 0) nv = 1; ans = SD.mixed(nv, d);
      q = { text: 'リボンが ' + w + '_' + r + '/' + d + 'm あります。' + c + '/' + d + 'm つかうと、のこりは なんm かな？（こたえは しんぶんすう か たいぶんすうで）', explain: ['しき：' + w + '_' + r + '/' + d + ' − ' + c + '/' + d, (r < c ? r + '/' + d + ' から ' + c + '/' + d + ' は ひけないので、せいすうから 1 を ' + d + '/' + d + ' に して かりてくるよ。' : 'ぶんすうの ぶぶんどうしを ひくよ。'), 'こたえは ' + ans + 'm だよ。'] };
    } else {
      var k = rng.int(3, 6), e = rng.int(1, d - 1); nv = e * k; ans = SD.mixed(nv, d);
      q = { text: '1にち ' + e + '/' + d + 'L ずつ みずを あげます。' + k + 'にち で なんL つかう かな？（こたえは しんぶんすう・たいぶんすう・せいすうの どれかで）', explain: [e + '/' + d + 'L が ' + k + 'こ ぶん だから、1/' + d + ' が ' + e + ' × ' + k + ' ＝ ' + nv + 'こ。', nv + '/' + d + (nv >= d ? ' を たいぶんすうに すると ' + ans : ''), 'こたえは ' + ans + 'L だよ。'] };
    }
    choiceQ(rng, q, ans, [SD.mixed(nv + 1, d), SD.mixed(nv + d, d), nv > 1 ? SD.mixed(nv - 1, d) : null, nv + '/' + (d * 2)], { equal: notEqual(ans) });
    return q;
  });

  /* =====================================================
     13. かわりかた
     ===================================================== */
  reg('change_match', 'change', 140, function (rng) {
    var k = rng.int(7, 20);
    var q = { text: 'マッチぼうで せいほうけいを よこに つなげて いきます。\nせいほうけいが 1こ → 4ほん、2こ → 7ほん、3こ → 10ほん …\nせいほうけいを ' + k + 'こ つくるには、マッチぼうは なんぼん いる かな？', fig: F.matches(3), explain: [] };
    numQ(q, 3 * k + 1, 'ほん');
    q.explain = ['せいほうけいが 1こ ふえると、マッチぼうは 3ぼん ふえるよ。', 'さいしょの 1ぽんに、3ぼんずつ たしていくと かんがえて、○ ＝ 3 × □ ＋ 1', '3 × ' + k + ' ＋ 1 ＝ ' + (3 * k + 1) + 'ほん'];
    return q;
  });

  reg('change_sum', 'change', 110, function (rng) {
    var P = rng.int(8, 14) * 2, half = P / 2;
    var x = rng.int(2, half - 2);
    var rows = [];
    for (var i = 1; i <= 4; i++) rows.push([i + 'cm', (half - i) + 'cm']);
    var q = { text: 'まわりの ながさが ' + P + 'cm の ちょうほうけいを つくります。たてが ' + x + 'cm の とき、よこは なんcm かな？', fig: F.table(['たて', 'よこ'], rows), explain: [] };
    numQ(q, half - x, 'cm');
    q.explain = ['たてと よこを たすと、いつも ' + P + ' ÷ 2 ＝ ' + half + 'cm に なるよ。', '□ ＋ ○ ＝ ' + half, half + ' − ' + x + ' ＝ ' + (half - x) + 'cm'];
    return q;
  });

  reg('change_formula', 'change', 90, function (rng) {
    var t = rng.int(0, 3), q;
    if (t === 0) { q = { text: 'せいほうけいの 1つの へんの ながさを □cm、まわりの ながさを ○cm と します。□と○の かんけいを あらわす しきは どれ かな？', explain: ['まわりの ながさは 1つの へんの 4つ ぶん。', '○ ＝ □ × 4'] }; choiceQ(rng, q, '○ ＝ □ × 4', ['○ ＝ □ ＋ 4', '○ ＝ □ ÷ 4', '○ ＝ □ × □']); }
    else if (t === 1) { var g = rng.int(2, 5); q = { text: 'あには おとうとより ' + g + 'さい としうえ です。おとうとの としを □さい、あにの としを ○さい と すると、しきは どれ かな？', explain: ['あには いつも ' + g + 'さい 上。', '○ ＝ □ ＋ ' + g] }; choiceQ(rng, q, '○ ＝ □ ＋ ' + g, ['○ ＝ □ − ' + g, '○ ＝ □ × ' + g, '□ ＝ ○ ＋ ' + g]); }
    else if (t === 2) { var s = rng.int(10, 20); q = { text: s + 'この おはじきを、あねと いもうとで わけます。あねの かずを □こ、いもうとの かずを ○こ と すると、しきは どれ かな？', explain: ['ふたりの かずを たすと いつも ' + s + 'こ。', '□ ＋ ○ ＝ ' + s] }; choiceQ(rng, q, '□ ＋ ○ ＝ ' + s, ['□ − ○ ＝ ' + s, '□ × ○ ＝ ' + s, '○ ＝ □ ＋ ' + s]); }
    else { var p = rng.int(3, 9) * 10; q = { text: '1こ ' + p + 'えんの あめを □こ かうと、だいきんは ○えん です。しきは どれ かな？', explain: ['だいきんは ' + p + 'えんの □こ ぶん。', '○ ＝ ' + p + ' × □'] }; choiceQ(rng, q, '○ ＝ ' + p + ' × □', ['○ ＝ ' + p + ' ＋ □', '○ ＝ □ ÷ ' + p, '□ ＝ ' + p + ' × ○']); }
    return q;
  });

  reg('change_diff', 'change', 90, function (rng) {
    var a = rng.int(7, 11), g = rng.int(2, 5), later = rng.int(14, 30);
    var q = { text: 'わたしが ' + a + 'さいの とき、いもうとは ' + (a - g) + 'さい でした。わたしが ' + later + 'さいに なった とき、いもうとは なんさい かな？', explain: ['ふたりの としの ちがいは いつも ' + g + 'さい。', later + ' − ' + g + ' ＝ ' + (later - g) + 'さい'] };
    numQ(q, later - g, 'さい');
    return q;
  });

  /* =====================================================
     14. ちょくほうたいと りっぽうたい
     ===================================================== */
  reg('cube_count', 'cube', 60, function (rng) {
    var it = rng.pick([['めん', 6], ['へん', 12], ['ちょうてん', 8]]);
    var shape = rng.pick(['ちょくほうたい', 'りっぽうたい']);
    var q = { text: shape + 'の ' + it[0] + 'の かずは いくつ かな？', fig: F.cuboid(shape === 'りっぽうたい' ? 4 : 6, shape === 'りっぽうたい' ? 4 : 3, shape === 'りっぽうたい' ? 4 : 4, ''), explain: [] };
    numQ(q, it[1], 'こ');
    q.explain = [shape + 'の めんは 6こ、へんは 12こ、ちょうてんは 8こ だよ。', 'みえない ところ（てんせん）も わすれずに かぞえよう。'];
    return q;
  });

  reg('cube_rel', 'cube', 80, function (rng) {
    var it = rng.pick([
      ['1つの めんに すいちょくな めん', 4, 'まわりの 4つの めんが すいちょく だよ。'],
      ['1つの めんに へいこうな めん', 1, 'むかいあう 1つの めんだけが へいこう だよ。'],
      ['1つの へんに へいこうな へん（その へん いがい）', 3, 'おなじ むきの へんは 4ほん。その へん いがいで 3ぼん だよ。'],
      ['1つの へんに すいちょくに まじわる へん', 4, 'へんの りょうはしで、2ほんずつ ちょっかくに まじわるよ。']
    ]);
    var q = { text: 'ちょくほうたいで、' + it[0] + 'は いくつ あるかな？', fig: F.cuboid(6, 3, 4, ''), explain: [it[2]] };
    numQ(q, it[1], 'つ');
    return q;
  });

  reg('cube_edges', 'cube', 110, function (rng) {
    var a = rng.int(3, 9), b = rng.int(2, 6), c = rng.int(2, 7);
    var v = (a + b + c) * 4;
    var q = { text: 'この ちょくほうたいの へんの ながさを ぜんぶ たすと なんcm かな？', fig: F.cuboid(a, b, c, 'cm'), explain: ['おなじ ながさの へんが 4ほんずつ あるよ。', '（' + a + ' ＋ ' + b + ' ＋ ' + c + '）× 4 ＝ ' + v + 'cm'] };
    numQ(q, v, 'cm');
    return q;
  });

  /* てんかいずが りっぽうたいに なるか しらべる（さいころを ころがす） */
  function foldNet(cells) {
    var key = function (c) { return c[0] + ',' + c[1]; };
    var map = {};
    cells.forEach(function (c, i) { map[key(c)] = i; });
    var faces = new Array(cells.length);
    var neg = function (v) { return v[0] === '-' ? v.slice(1) : '-' + v; };
    var seen = {};
    var stack = [[0, { down: '-z', north: 'y', east: 'x' }]];
    var ok = true;
    while (stack.length) {
      var it = stack.pop(), idx = it[0], o = it[1];
      if (seen[idx]) { if (faces[idx] !== o.down) ok = false; continue; }
      seen[idx] = true; faces[idx] = o.down;
      var c = cells[idx];
      var moves = [
        [[1, 0], { down: o.east, north: o.north, east: neg(o.down) }],
        [[-1, 0], { down: neg(o.east), north: o.north, east: o.down }],
        [[0, -1], { down: o.north, north: neg(o.down), east: o.east }],
        [[0, 1], { down: neg(o.north), north: o.down, east: o.east }]
      ];
      moves.forEach(function (m) {
        var k = key([c[0] + m[0][0], c[1] + m[0][1]]);
        if (map[k] !== undefined && !seen[map[k]]) stack.push([map[k], m[1]]);
      });
    }
    var uniq = {};
    faces.forEach(function (f) { uniq[f] = 1; });
    return { ok: ok && Object.keys(uniq).length === 6 && cells.length === 6, faces: faces };
  }
  SD.foldNet = foldNet;
  function norm(cells) {
    var mx = Math.min.apply(null, cells.map(function (c) { return c[0]; })), my = Math.min.apply(null, cells.map(function (c) { return c[1]; }));
    return cells.map(function (c) { return [c[0] - mx, c[1] - my]; }).sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; });
  }
  function canon(cells) {
    var best = null;
    var tr = [function (c) { return [c[0], c[1]]; }, function (c) { return [-c[1], c[0]]; }, function (c) { return [-c[0], -c[1]]; }, function (c) { return [c[1], -c[0]]; }];
    [false, true].forEach(function (flip) {
      tr.forEach(function (f) {
        var s = JSON.stringify(norm(cells.map(function (c) { return f(flip ? [-c[0], c[1]] : c); })));
        if (best === null || s < best) best = s;
      });
    });
    return best;
  }
  function randomHexomino(rng) {
    var cells = [[0, 0]], set = { '0,0': 1 };
    while (cells.length < 6) {
      var c = rng.pick(cells), d = rng.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]);
      var n = [c[0] + d[0], c[1] + d[1]], k = n[0] + ',' + n[1];
      if (!set[k]) { set[k] = 1; cells.push(n); }
    }
    return norm(cells);
  }
  function validNet(rng) { // 1-4-1 / 2-3-1 / 2-2-2 / 3-3 から
    var guard = 0, cells;
    do { cells = randomHexomino(rng); } while (!foldNet(cells).ok && guard++ < 400);
    return cells;
  }
  SD.validNet = validNet;
  reg('cube_net', 'cube', 120, function (rng) {
    var good = validNet(rng);
    var bads = [], seen = {}, guard = 0;
    seen[canon(good)] = 1;
    function has2x2(c) {
      var set = {}; c.forEach(function (p) { set[p[0] + ',' + p[1]] = 1; });
      return c.some(function (p) { return set[(p[0] + 1) + ',' + p[1]] && set[p[0] + ',' + (p[1] + 1)] && set[(p[0] + 1) + ',' + (p[1] + 1)]; });
    }
    while (bads.length < 3 && guard++ < 1500) {
      var c = randomHexomino(rng);
      var w = Math.max.apply(null, c.map(function (x) { return x[0]; })), h = Math.max.apply(null, c.map(function (x) { return x[1]; }));
      if (w > 4 || h > 4) continue;
      if (has2x2(c) && guard < 1000 && bads.length < 3) continue; // まぎらわしい ものを さきに
      var k = canon(c);
      if (seen[k] || foldNet(c).ok) continue;
      seen[k] = 1; bads.push(c);
    }
    var all = { A: good, B: bads[0], C: bads[1], D: bads[2] };
    var q = { text: 'くみたてると りっぽうたい（さいころの かたち）に なる てんかいずは どれ かな？', explain: [] };
    var labels = ['A', 'B', 'C', 'D'];
    q.choiceHtml = {};
    labels.forEach(function (l) { q.choiceHtml[l] = F.net(all[l]); });
    choiceQ(rng, q, 'A', ['B', 'C', 'D']);
    q.explain = ['あたまの なかで、1つの めんを そこに して、まわりの めんを おりまげて みよう。', 'めんが かさなったり、すきまが できたり すると りっぽうたいに ならないよ。', '4つ ならんだ めんの りょうがわに 1つずつ ある かたちは、かならず さいころに なるよ。'];
    return q;
  });

  reg('cube_opposite', 'cube', 120, function (rng) {
    var cells = validNet(rng);
    var f = foldNet(cells).faces;
    var L = ['あ', 'い', 'う', 'え', 'お', 'か'];
    var i = rng.int(0, 5);
    var neg = f[i][0] === '-' ? f[i].slice(1) : '-' + f[i];
    var j = f.indexOf(neg);
    var q = { text: 'この てんかいずを くみたてて りっぽうたいを つくります。めん「' + L[i] + '」と むかいあう（へいこうな）めんは どれ かな？', fig: F.net(cells, L, 40), explain: [] };
    choiceQ(rng, q, L[j], L.filter(function (x, k) { return k !== i && k !== j; }));
    q.explain = ['いっちょくせんに ならんだ めんは、1つ とばした めんどうしが むかいあうよ。', 'となりあう めんは むかいあわないよ。こたえは「' + L[j] + '」だよ。'];
    return q;
  });

  reg('position', 'cube', 90, function (rng) {
    var pts = [], used = {};
    var Ls = ['イ', 'ウ', 'エ'];
    for (var i = 0; i < 3; i++) {
      var x, y;
      do { x = rng.int(1, 6); y = rng.int(1, 6); } while (used[x + ',' + y] || x === y);
      used[x + ',' + y] = 1;
      pts.push({ x: x, y: y, label: Ls[i] });
    }
    var tgt = rng.pick(pts);
    var q = { text: 'てん ア（0の ところ）を もとに して、てんの いちを（よこ、たて）で あらわします。てん ' + tgt.label + ' の いちは どれ かな？', fig: F.grid(pts), explain: [] };
    var ans = '（よこ ' + tgt.x + '、たて ' + tgt.y + '）';
    choiceQ(rng, q, ans, ['（よこ ' + tgt.y + '、たて ' + tgt.x + '）', '（よこ ' + (tgt.x + 1) + '、たて ' + tgt.y + '）', '（よこ ' + tgt.x + '、たて ' + (tgt.y - 1) + '）']);
    q.explain = ['さきに よこへ いくつ、つぎに たてへ いくつ すすむか を かぞえよう。', 'てん ' + tgt.label + ' は ' + ans + ' だよ。ものの いちを あらわす ときは、たかさも くわえて（よこ、たて、たかさ）の 3つで あらわせるよ。'];
    return q;
  });

  /* =====================================================
     15. せいりの しかた（ひょう）
     ===================================================== */
  reg('table2', 'table', 130, function (rng) {
    var a = rng.int(3, 12), b = rng.int(2, 10), c = rng.int(2, 10), d = rng.int(1, 8);
    var topic = rng.pick([['いぬを かっている', 'いぬを かっていない', 'ねこを かっている', 'ねこを かっていない'], ['あさ ごはんに パン', 'あさ ごはんに ごはん', 'おとこのこ', 'おんなのこ']]);
    var head = ['', topic[2], topic[3], 'ごうけい'];
    var cells = [[topic[0], a, b, a + b], [topic[1], c, d, c + d], ['ごうけい', a + c, b + d, a + b + c + d]];
    var hide = rng.pick([[0, 1], [0, 2], [1, 1], [1, 2], [2, 3]]);
    var ans = cells[hide[0]][hide[1]];
    var shown = cells.map(function (r, i) { return r.map(function (x, j) { return (i === hide[0] && j === hide[1]) ? 'ア' : x; }); });
    // ア いがいに 1つ かくして むずかしく しない
    var q = { text: 'クラスで しらべた けっかを ひょうに しました。ア に はいる かずは いくつ かな？', fig: F.table(head, shown, { rowHead: true }), explain: [] };
    numQ(q, ans, 'にん');
    var r = hide[0], cIdx = hide[1];
    q.explain = r === 2 && cIdx === 3 ? ['いちばん したの「ごうけい」の よこの ならびを たすか、みぎの「ごうけい」の たての ならびを たして もとめるよ。', 'こたえは ' + ans + 'にん'] : ['よこの ならびで「ごうけい」から ほかの かずを ひくと もとめられるよ。', cells[r][3] + ' − ' + cells[r][cIdx === 1 ? 2 : 1] + ' ＝ ' + ans + 'にん（たての ならびで たしかめても おなじ）'];
    return q;
  });

  reg('table_tally', 'table', 110, function (rng) {
    var places = ['きょうしつ', 'ろうか', 'うんどうじょう', 'たいいくかん'];
    var kinds = ['すりきず', 'うちみ', 'きりきず'];
    var data = places.map(function () { return kinds.map(function () { return rng.int(0, 9); }); });
    var pi = rng.int(0, 3), ki = rng.int(0, 2);
    var mode = rng.pick(['cell', 'place']);
    var rows = places.map(function (p, i) { return [p].concat(data[i]); });
    var q;
    if (mode === 'cell') {
      q = { text: 'けがの しらべの ひょうです。' + places[pi] + 'で「' + kinds[ki] + '」を した ひとは なんにん かな？', fig: F.table(['ばしょ'].concat(kinds), rows, { rowHead: true }), explain: ['よこの ならびで ' + places[pi] + '、たての ならびで ' + kinds[ki] + ' が まじわる ところを みよう。', 'こたえは ' + data[pi][ki] + 'にん'] };
      numQ(q, data[pi][ki], 'にん');
    } else {
      var s = data[pi][0] + data[pi][1] + data[pi][2];
      q = { text: 'けがの しらべの ひょうです。' + places[pi] + 'で けがを した ひとは ぜんぶで なんにん かな？', fig: F.table(['ばしょ'].concat(kinds), rows, { rowHead: true }), explain: [places[pi] + 'の よこの ならびを ぜんぶ たすよ。', data[pi].join(' ＋ ') + ' ＝ ' + s + 'にん'] };
      numQ(q, s, 'にん');
    }
    return q;
  });

  /* =====================================================
     16. かんたんな わりあい（なんばい）
     ===================================================== */
  reg('times_compare', 'times', 130, function (rng) {
    var a0 = rng.pick([10, 20, 30]), b0 = rng.pick([20, 40, 50]);
    while (b0 === a0) b0 = rng.pick([20, 40, 50, 60]);
    var ka = rng.int(2, 4), kb = rng.int(2, 4);
    while (kb === ka) kb = rng.int(2, 5);
    var q = { text: 'ゴム A は ' + a0 + 'cm が ' + (a0 * ka) + 'cm に、ゴム B は ' + b0 + 'cm が ' + (b0 * kb) + 'cm に のびました。もとの ながさを もとに すると、よく のびるのは どちら かな？', explain: [] };
    var ans = ka > kb ? 'ゴム A' : 'ゴム B';
    choiceQ(rng, q, ans, [ka > kb ? 'ゴム B' : 'ゴム A', 'おなじ'], { keepOrder: true });
    q.choices = rng.shuffle(q.choices);
    q.explain = ['のびた ながさの ちがいではなく、「なんばいに なったか」で くらべるよ。', 'A は ' + (a0 * ka) + ' ÷ ' + a0 + ' ＝ ' + ka + 'ばい、B は ' + (b0 * kb) + ' ÷ ' + b0 + ' ＝ ' + kb + 'ばい。', 'だから ' + ans + ' の ほうが よく のびる と いえるよ。'];
    return q;
  });

  reg('times_find', 'times', 100, function (rng) {
    var t = rng.int(0, 2), q, v;
    if (t === 0) { var p = rng.int(2, 9) * 50, k = rng.int(2, 5); v = k; q = { text: 'ねあがりする まえ ' + p + 'えん だった ものが、' + (p * k) + 'えんに なりました。ねだんは まえの なんばいに なった かな？', explain: [(p * k) + ' ÷ ' + p + ' ＝ ' + k, 'こたえは ' + k + 'ばい'] }; numQ(q, v, 'ばい'); }
    else if (t === 1) { var b = rng.int(3, 9) * 10, k2 = rng.int(2, 4); v = b * k2; q = { text: 'こうえんの きの たかさは ' + b + 'cm の なえぎの ' + k2 + 'ばい です。きの たかさは なんcm かな？', explain: ['もとに する ' + b + 'cm の ' + k2 + 'ばい だから かけざん。', b + ' × ' + k2 + ' ＝ ' + v + 'cm'] }; numQ(q, v, 'cm'); }
    else { var c = rng.int(2, 4) * 10, k3 = rng.int(2, 3); v = c; q = { text: 'おとうさんの たいじゅうは ' + (c * k3) + 'kg で、{NAME}の たいじゅうの ' + k3 + 'ばい です。{NAME}の たいじゅうは なんkg かな？', explain: ['{NAME}の たいじゅうを □kg と すると、□ × ' + k3 + ' ＝ ' + (c * k3) + '。', '□ ＝ ' + (c * k3) + ' ÷ ' + k3 + ' ＝ ' + c + 'kg'] }; numQ(q, v, 'kg'); }
    return q;
  });
})(typeof window !== 'undefined' ? window : globalThis);
