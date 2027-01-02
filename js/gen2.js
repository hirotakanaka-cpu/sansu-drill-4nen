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
    var a = rng.int(52, 84);
    var opp = rng.chance(0.3);
    var q = { text: QNAME[shape] + 'の 1つの かくが ' + a + '° です。' + (opp ? 'むかいあう' : 'となりあう') + ' かくは なんど かな？', fig: F.quad(shape, 0), explain: [] };
    numQ(q, opp ? a : 180 - a, '°');
    q.explain = opp ? [QNAME[shape] + 'の むかいあう かくは おなじ 大きさ だよ。', 'こたえは ' + a + '°'] : [QNAME[shape] + 'の となりあう 2つの かくを たすと 180° に なるよ。', '180 − ' + a + ' ＝ ' + (180 - a) + '°'];
    return q;
  });

  reg('quad_side', 'quad', 110, function (rng) {
    var q, v, a = rng.int(12, 28), b = rng.int(7, a - 2), t = rng.int(0, 2);
    if (t === 0) {
      v = (a + b) * 2;
      q = { text: 'へいこうしへんけいの となりあう 2つの へんの ながさが ' + a + 'cm と ' + b + 'cm です。まわりの ながさは なんcm かな？', explain: ['へいこうしへんけいの むかいあう へんは おなじ ながさ だよ。', '（' + a + ' ＋ ' + b + '）× 2 ＝ ' + v + 'cm'] };
    } else if (t === 1) {
      v = b;
      q = { text: 'まわりの ながさが ' + ((a + b) * 2) + 'cm の へいこうしへんけいが あります。1つの へんは ' + a + 'cm です。その となりの へんは なんcm かな？', explain: ['となりあう 2つの へんを たすと、まわりの はんぶん だよ。' + ((a + b) * 2) + ' ÷ 2 ＝ ' + (a + b) + 'cm', (a + b) + ' − ' + a + ' ＝ ' + b + 'cm'] };
    } else {
      v = a;
      q = { text: 'まわりの ながさが ' + (a * 4) + 'cm の ひしがたの 1つの へんの ながさは なんcm かな？', explain: ['ひしがたは 4つの へんの ながさが みんな おなじ だよ。', (a * 4) + ' ÷ 4 ＝ ' + a + 'cm'] };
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
  reg('area_rect', 'area', 100, function (rng, lv) {
    var w, h, q;
    if (lv >= 2) { // たんいが ちがう もんだい
      var m = rng.int(2, 6); h = rng.int(15, 85); w = m * 100;
      q = { text: 'たて ' + h + 'cm、よこ ' + m + 'm の ちょうほうけいの めんせきは なんcm² かな？', fig: F.rect(w, h, 'cm', { wLabel: m + 'm' }), explain: ['さきに たんいを そろえるよ。' + m + 'm ＝ ' + w + 'cm', h + ' × ' + w + ' ＝ ' + (w * h) + 'cm²'] };
      numQ(q, w * h, 'cm²');
      return q;
    }
    var sq = rng.chance(0.25), unit = rng.pick(['cm', 'm']);
    w = rng.int(13, 29); h = sq ? w : rng.int(6, 24);
    if (w === h && !sq) h = w - 1;
    q = { text: 'この ' + (sq ? 'せいほうけい' : 'ちょうほうけい') + 'の めんせきは なん' + unit + '² かな？', fig: F.rect(w, h, unit), explain: [] };
    numQ(q, w * h, unit + '²');
    q.explain = [(sq ? 'せいほうけいの めんせき ＝ 1つの へん × 1つの へん' : 'ちょうほうけいの めんせき ＝ たて × よこ'), h + ' × ' + w + ' ＝ ' + (w * h) + unit + '²（1' + unit + '² の ますが ' + (w * h) + 'こ ぶん）'];
    return q;
  });

  reg('area_side', 'area', 100, function (rng) {
    var sq = rng.chance(0.2);
    var w = sq ? rng.int(7, 15) : rng.int(13, 38), h = sq ? w : rng.int(6, 18);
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
    var W = rng.int(13, 24), H = rng.int(11, 18), w = rng.int(4, W - 5), h = rng.int(3, H - 5);
    var v = W * H - w * h;
    var q = { text: 'この かたちの めんせきは なんcm² かな？（かどは みんな ちょっかく）', fig: F.lshape(W, H, w, h, 'cm'), explain: [] };
    numQ(q, v, 'cm²');
    q.explain = ['大きい ちょうほうけい（' + H + '×' + W + '＝' + (W * H) + '）から、かけて いる ところ（' + h + '×' + w + '＝' + (w * h) + '）を ひくよ。', (W * H) + ' − ' + (w * h) + ' ＝ ' + v + 'cm²', '2つの ちょうほうけいに わけて たしても おなじ こたえに なるよ。'];
    return q;
  });

  reg('area_unit', 'area', 90, function (rng) {
    // [大きい たんい, ちいさい たんい, なんこ ぶん, せつめい]
    var u = rng.pick([['m²', 'cm²', 10000, '100cm × 100cm'], ['a', 'm²', 100, '10m × 10m'], ['ha', 'a', 100, '1ha は 10000m²、1a は 100m²'], ['ha', 'm²', 10000, '100m × 100m'], ['km²', 'm²', 1000000, '1000m × 1000m']]);
    var n = rng.int(3, u[2] >= 1000000 ? 9 : 48), down = rng.chance(0.5);
    var yomi = { a: 'a（アール）', ha: 'ha（ヘクタール）' };
    var ex = '1' + u[0] + ' ＝ ' + u[2] + u[1] + '（' + u[3] + '）だよ。';
    var q;
    if (down) {
      q = { text: n + (yomi[u[0]] || u[0]) + ' は なん' + u[1] + ' かな？', explain: [ex, n + ' × ' + u[2] + ' ＝ ' + (n * u[2])] };
      numQ(q, n * u[2], u[1]);
    } else {
      q = { text: (n * u[2]) + u[1] + ' は なん' + (yomi[u[0]] || u[0]) + ' かな？', explain: [ex, (n * u[2]) + ' ÷ ' + u[2] + ' ＝ ' + n] };
      numQ(q, n, u[0]);
    }
    return q;
  });

  reg('area_big', 'area', 130, function (rng) {
    var t = rng.int(0, 2), q, a, b;
    if (t === 0) {
      a = rng.int(3, 12) * 10; b = rng.int(13, 36) * 10;
      q = { text: 'たて ' + a + 'm、よこ ' + b + 'm の はたけが あります。めんせきは なんa かな？', explain: [a + ' × ' + b + ' ＝ ' + (a * b) + 'm²', '100m² ＝ 1a だから、' + (a * b) + ' ÷ 100 ＝ ' + (a * b / 100) + 'a'] };
      numQ(q, a * b / 100, 'a');
    } else if (t === 1) {
      a = rng.int(3, 9) * 100; b = rng.int(4, 18) * 100;
      q = { text: 'たて ' + a + 'm、よこ ' + b + 'm の ぼくじょうが あります。めんせきは なんha かな？', explain: [a + ' × ' + b + ' ＝ ' + (a * b) + 'm²', '10000m² ＝ 1ha だから、' + (a * b) + ' ÷ 10000 ＝ ' + (a * b / 10000) + 'ha'] };
      numQ(q, a * b / 10000, 'ha');
    } else {
      a = rng.int(4, 12); b = rng.int(13, 28);
      q = { text: 'めんせきが ' + (a * b) + 'km² の ちょうほうけいの かたちを した しまが あります。たては ' + a + 'km です。よこは なんkm かな？', explain: ['よこ ＝ めんせき ÷ たて だよ。', (a * b) + ' ÷ ' + a + ' ＝ ' + b + 'km'] };
      numQ(q, b, 'km');
    }
    return q;
  });

  reg('area_word', 'area', 120, function (rng) {
    var t = rng.int(0, 1), q;
    if (t === 0) {
      var s = rng.int(8, 25);
      q = { text: 'まわりの ながさが ' + (s * 4) + 'cm の せいほうけいの めんせきは なんcm² かな？', explain: ['1つの へんは ' + (s * 4) + ' ÷ 4 ＝ ' + s + 'cm', 'めんせきは ' + s + ' × ' + s + ' ＝ ' + (s * s) + 'cm²'] };
      numQ(q, s * s, 'cm²');
    } else {
      var w = rng.int(14, 32), h = rng.int(10, 24), p = rng.int(1, 3);
      var v = (w - p) * (h - p);
      q = { text: 'たて ' + h + 'm、よこ ' + w + 'm の にわに、はば ' + p + 'm の みちが たてと よこに 1ほんずつ とおって います。みち いがいの ところの めんせきは なんm² かな？', explain: ['みちを はしに よせて かんがえると、のこりは たて ' + (h - p) + 'm、よこ ' + (w - p) + 'm の ちょうほうけいに なるよ。', (h - p) + ' × ' + (w - p) + ' ＝ ' + v + 'm²'] };
      numQ(q, v, 'm²');
    }
    return q;
  });

  // まわりの ながさと 1つの へん から めんせき
  reg('area_perim', 'area', 140, function (rng) {
    var h = rng.int(6, 14), w = rng.int(h + 2, 28), P = (w + h) * 2;
    var q = { text: 'まわりの ながさが ' + P + 'cm で、たてが ' + h + 'cm の ちょうほうけいが あります。めんせきは なんcm² かな？', explain: ['たてと よこを たすと、まわりの はんぶん。' + P + ' ÷ 2 ＝ ' + (w + h) + 'cm', 'よこは ' + (w + h) + ' − ' + h + ' ＝ ' + w + 'cm', 'めんせきは ' + h + ' × ' + w + ' ＝ ' + (w * h) + 'cm²'] };
    return numQ(q, w * h, 'cm²');
  });

  // おなじ めんせきの べつの ちょうほうけい
  reg('area_same', 'area', 140, function (rng) {
    var p = rng.int(3, 8), r = rng.int(3, 9), k = rng.int(2, 4), g = 0;
    while (r === k && g++ < 20) r = rng.int(3, 9);
    var h1 = p * k, w1 = r * 3, h2 = p * 3, w2 = r * k; // h1×w1 ＝ h2×w2
    if (k === 3) { h2 = p; w2 = r * 9; }
    var A = h1 * w1;
    var q = { text: 'たて ' + h1 + 'cm、よこ ' + w1 + 'cm の ちょうほうけいと おなじ めんせきで、たてが ' + h2 + 'cm の ちょうほうけいを つくります。よこは なんcm に すれば よい かな？', explain: ['もとの めんせきは ' + h1 + ' × ' + w1 + ' ＝ ' + A + 'cm²', 'よこ ＝ めんせき ÷ たて だから、' + A + ' ÷ ' + h2 + ' ＝ ' + w2 + 'cm'] };
    return numQ(q, w2, 'cm');
  });

  // まんなかに あなが ある かたち
  reg('area_hole', 'area', 160, function (rng) {
    var W = rng.int(14, 25), H = rng.int(11, 18), w = rng.int(5, W - 7), h = rng.int(3, H - 6);
    var v = W * H - w * h;
    var q = { text: '大きい ちょうほうけいの なかに、しろい ちょうほうけいの あなが あります。いろの ついた ところの めんせきは なんcm² かな？', fig: F.hole(W, H, w, h, 'cm'), explain: ['大きい ちょうほうけいは ' + H + ' × ' + W + ' ＝ ' + (W * H) + 'cm²', 'あなは ' + h + ' × ' + w + ' ＝ ' + (w * h) + 'cm²', (W * H) + ' − ' + (w * h) + ' ＝ ' + v + 'cm²'] };
    return numQ(q, v, 'cm²');
  });

  // まんなかが へこんだ かたち
  reg('area_dent', 'area', 170, function (rng) {
    var a = rng.int(4, 8), w = rng.int(4, 9), c = rng.int(4, 8), H = rng.int(10, 16), h = rng.int(3, H - 4), W = a + w + c;
    var v = W * H - w * h;
    var q = { text: 'この かたちの めんせきは なんcm² かな？（かどは みんな ちょっかく）', fig: F.dent(a, w, c, H, h, 'cm'), explain: ['よこは ぜんぶで ' + a + ' ＋ ' + w + ' ＋ ' + c + ' ＝ ' + W + 'cm', 'へこんで いない ときの めんせきは ' + H + ' × ' + W + ' ＝ ' + (W * H) + 'cm²', 'へこんだ ところは ' + h + ' × ' + w + ' ＝ ' + (w * h) + 'cm²', (W * H) + ' − ' + (w * h) + ' ＝ ' + v + 'cm²'] };
    return numQ(q, v, 'cm²');
  });

  // タイルを しきつめる（たんいを そろえる）
  reg('area_tile', 'area', 160, function (rng) {
    var s = rng.pick([20, 25, 50]), k = 100 / s, h = rng.int(2, 5), w = rng.int(h + 1, 8);
    var v = h * k * w * k;
    var q = { text: 'たて ' + h + 'm、よこ ' + w + 'm の ゆかに、1つの へんが ' + s + 'cm の せいほうけいの タイルを すきまなく しきつめます。タイルは なんまい いる かな？', explain: ['1m ＝ 100cm だから、1m に タイルは 100 ÷ ' + s + ' ＝ ' + k + 'まい ならぶよ。', 'たてに ' + h + ' × ' + k + ' ＝ ' + (h * k) + 'まい、よこに ' + w + ' × ' + k + ' ＝ ' + (w * k) + 'まい。', (h * k) + ' × ' + (w * k) + ' ＝ ' + v + 'まい'] };
    return numQ(q, v, 'まい');
  });

  /* =====================================================
     11. しょうすうの かけざん・わりざん
     ===================================================== */
  reg('decmul', 'decmd', 110, function (rng, lv) {
    var a, b;
    var g0 = 0;
    do {
      if (lv <= 1) { a = rng.int(23, 98) / 10; b = rng.int(3, 9); }
      else if (lv === 2) { a = rng.int(214, 989) / 100; b = rng.int(3, 9); }
      else { a = rng.pick([rng.int(23, 98) / 10, rng.int(105, 389) / 100]); b = rng.int(14, 58); }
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
    if (lv <= 1) { b = rng.int(3, 9); qv = rng.int(13, 98) / 10; }
    else if (lv === 2) { b = rng.int(3, 9); qv = rng.pick([rng.int(12, 98) / 100, rng.int(101, 489) / 100]); }
    else { b = rng.int(13, 38); qv = rng.int(12, 69) / 10; }
    var a = SD.dec(qv * b);
    var q = { text: a + ' ÷ ' + b + ' を けいさん しよう。', explain: [] };
    numQ(q, SD.dec(qv));
    q.explain = ['ふつうの わりざんと おなじように けいさん するよ。', 'こたえの しょうすうてんは、わられる かずの しょうすうてんに そろえて うつよ。' + (qv < 1 ? ' いちの くらいに たたない ときは 0 を かくよ。' : ''), 'こたえは ' + SD.dec(qv) + '。たしかめ：' + SD.dec(qv) + ' × ' + b + ' ＝ ' + a];
    return q;
  });

  reg('decdiv_rem', 'decmd', 140, function (rng) {
    var b = rng.chance(0.4) ? rng.int(12, 24) : rng.int(3, 9), qv = rng.int(4, 19);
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
    if (t === 0) { var a = rng.int(35, 95) / 100, b = rng.int(4, 9), dr = rng.int(3, 12) / 10; v = SD.dec(a * b - dr); q = { text: '1ぽん ' + SD.dec(a) + 'L の ジュースが ' + b + 'ほん あります。みんなで ' + SD.dec(dr) + 'L のむと、のこりは なんL かな？', explain: ['ぜんぶで ' + SD.dec(a) + ' × ' + b + ' ＝ ' + SD.dec(a * b) + 'L', SD.dec(a * b) + ' − ' + SD.dec(dr) + ' ＝ ' + v, 'こたえは ' + v + 'L だよ。'] }; numQ(q, v, 'L'); }
    else if (t === 1) { var n = rng.int(6, 15), each = rng.int(12, 48) / 10; v = SD.dec(each); var tot = SD.dec(each * n); q = { text: tot + 'm の リボンを ' + n + 'にんで おなじ ながさに わけると、1にん なんm かな？', explain: ['しき：' + tot + ' ÷ ' + n, 'こたえは ' + v + 'm だよ。'] }; numQ(q, v, 'm'); }
    else if (t === 2) { var w = rng.int(12, 48) / 10, c = rng.int(6, 18), bx = rng.int(3, 9) / 10; v = SD.dec(w * c + bx); q = { text: '1こ ' + SD.dec(w) + 'kg の にもつ ' + c + 'こを、' + SD.dec(bx) + 'kg の はこに いれました。ぜんぶで なんkg かな？', explain: ['にもつは ' + SD.dec(w) + ' × ' + c + ' ＝ ' + SD.dec(w * c) + 'kg', SD.dec(w * c) + ' ＋ ' + SD.dec(bx) + ' ＝ ' + v, 'こたえは ' + v + 'kg だよ。'] }; numQ(q, v, 'kg'); }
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

  reg('frac_kind', 'frac', 70, function (rng) { // 4つの なかから なかまを えらぶ
    var ds = rng.shuffle([4, 5, 6, 7, 8, 9, 11]);
    var make = [
      function (d) { return rng.int(1, d - 1) + '/' + d; },
      function (d) { return rng.chance(0.3) ? d + '/' + d : rng.int(d + 1, d * 3 - 1) + '/' + d; },
      function (d) { return rng.int(1, 5) + '_' + rng.int(1, d - 1) + '/' + d; }
    ];
    var k = rng.int(0, 2), o = [0, 1, 2].filter(function (x) { return x !== k; });
    var name = ['しんぶんすう', 'かぶんすう', 'たいぶんすう'][k], ans = make[k](ds[0]);
    var q = { text: '「' + name + '」は どれ かな？', explain: ['ぶんしが ぶんぼより ちいさい → しんぶんすう（1より ちいさい）', 'ぶんしが ぶんぼと おなじか 大きい → かぶんすう', 'せいすうと しんぶんすうを あわせた もの → たいぶんすう', 'こたえは ' + ans] };
    return choiceQ(rng, q, ans, [make[o[0]](ds[1]), make[o[1]](ds[2]), make[o[1]](ds[3])], { equal: notEqual(ans), fill: function () { return make[o[0]](rng.pick(ds.slice(1))); } });
  });

  reg('frac_to_mixed', 'frac', 90, function (rng) {
    var d = rng.int(3, 12), w = rng.int(2, 7), r = rng.int(1, d - 1), n = w * d + r;
    var ans = w + '_' + r + '/' + d;
    var q = { text: n + '/' + d + ' を たいぶんすうに すると どれ かな？', explain: [] };
    choiceQ(rng, q, ans, [d > 2 ? w + '_' + (r < d - 1 ? r + 1 : r - 1) + '/' + d : null, (w + 1) + '_' + r + '/' + d, w + '_' + r + '/' + n, (w > 1 ? (w - 1) + '_' + r + '/' + d : (w + 2) + '_' + r + '/' + d), r + '_' + w + '/' + d], { equal: notEqual(ans) });
    q.explain = [n + ' ÷ ' + d + ' ＝ ' + w + ' あまり ' + r, 'わりざんの こたえが せいすうの ぶぶん、あまりが ぶんし に なるよ。', 'こたえは ' + ans];
    return q;
  });

  reg('frac_to_improper', 'frac', 90, function (rng) {
    var d = rng.int(3, 12), w = rng.int(2, 7), r = rng.int(1, d - 1), n = w * d + r;
    var ans = n + '/' + d;
    var q = { text: w + '_' + r + '/' + d + ' を かぶんすうに すると どれ かな？', explain: [] };
    choiceQ(rng, q, ans, [(w + r) + '/' + d, (n + 1) + '/' + d, (w * r + d) + '/' + d, (n - 1) + '/' + d, n + '/' + (d + 1)], { equal: notEqual(ans) });
    q.explain = [w + ' は 1/' + d + ' が ' + (w * d) + 'こ ぶん。', 'それに ' + r + '/' + d + ' を あわせて、1/' + d + ' が ' + n + 'こ。', 'こたえは ' + ans];
    return q;
  });

  reg('frac_add', 'frac', 110, function (rng, lv) {
    var d = rng.int(3, 9), q, ans, a, b, n;
    if (lv <= 1) {
      d = rng.int(7, 13); a = rng.int(1, d - 4); b = rng.int(1, d - 2 - a); var c3 = rng.int(1, d - 1 - a - b); n = a + b + c3; ans = n + '/' + d;
      q = { text: a + '/' + d + ' ＋ ' + b + '/' + d + ' ＋ ' + c3 + '/' + d + ' を けいさん しよう。', explain: ['ぶんぼが おなじ ときは、ぶんしどうしを たすよ。', a + ' ＋ ' + b + ' ＋ ' + c3 + ' ＝ ' + n + ' で、こたえは ' + ans] };
    } else if (lv === 2) {
      d = rng.int(5, 13); a = rng.int(2, d - 1); b = rng.int(d - a + 1, d - 1); n = a + b; if (n === d) b -= 1, n -= 1;
      if (n <= d) { b = d - 1; n = a + b; }
      ans = mixed(n, d);
      q = { text: a + '/' + d + ' ＋ ' + b + '/' + d + ' を けいさん しよう。（こたえは たいぶんすう か せいすうで）', explain: ['ぶんしどうしを たすと ' + n + '/' + d + '。', n + '/' + d + ' を たいぶんすうに すると ' + ans] };
    } else {
      d = rng.int(4, 12);
      var w1 = rng.int(2, 6), w2 = rng.int(1, 5), r1 = rng.int(2, d - 1), r2 = rng.int(d - r1, d - 1); // かならず くりあがる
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
      d = rng.int(7, 13);
      var a = rng.int(5, d - 1), b = rng.int(1, a - 2), c3 = rng.int(1, a - b - 1); nv = a - b - c3; ans = nv + '/' + d;
      q = { text: a + '/' + d + ' − ' + b + '/' + d + ' − ' + c3 + '/' + d + ' を けいさん しよう。', explain: ['ぶんぼが おなじ ときは、ぶんしどうしを ひくよ。', a + ' − ' + b + ' − ' + c3 + ' ＝ ' + nv + ' で、こたえは ' + ans] };
    } else if (lv === 2) {
      var w = rng.int(3, 7), ws = rng.int(1, w - 2), c = rng.int(1, d - 1); nv = (w - ws) * d - c; ans = mixed(nv, d);
      q = { text: w + ' − ' + ws + '_' + c + '/' + d + ' を けいさん しよう。（こたえは しんぶんすう か たいぶんすうで）', explain: [w + ' を ' + (w - 1) + '_' + d + '/' + d + ' と かんがえるよ。', 'せいすうどうし：' + (w - 1) + ' − ' + ws + ' ＝ ' + (w - 1 - ws) + '、ぶんすうどうし：' + d + '/' + d + ' − ' + c + '/' + d + ' ＝ ' + (d - c) + '/' + d, 'こたえは ' + ans] };
    } else {
      d = rng.int(4, 12);
      var w1 = rng.int(3, 7), r1 = rng.int(1, d - 2), r2 = rng.int(r1 + 1, d - 1), w2 = rng.int(1, w1 - 1);
      nv = (w1 * d + r1) - (w2 * d + r2); ans = mixed(nv, d);
      q = { text: w1 + '_' + r1 + '/' + d + ' − ' + w2 + '_' + r2 + '/' + d + ' を けいさん しよう。（こたえは しんぶんすう か たいぶんすうで）', explain: [r1 + '/' + d + ' から ' + r2 + '/' + d + ' は ひけないので、' + w1 + '_' + r1 + '/' + d + ' を ' + (w1 - 1) + '_' + (d + r1) + '/' + d + ' に かえるよ。', (w1 - 1) + '_' + (d + r1) + '/' + d + ' − ' + w2 + '_' + r2 + '/' + d + ' ＝ ' + ans, 'かぶんすうに なおして ひいても いいよ。'] };
    }
    choiceQ(rng, q, ans, [mixed(nv + 1, d), mixed(nv + d, d), mixed(Math.max(1, nv - 1), d), nv + '/' + (d + 1)], { equal: notEqual(ans) });
    return q;
  });

  reg('frac_equal', 'frac', 90, function (rng) {
    var t = rng.chance(0.3) ? 0 : 1, q;
    if (t === 0) {
      var d = rng.pick([6, 7, 8, 9, 10]), m = rng.int(1, d - 1);
      if (d === 10 && m % 2 === 0) m += 1;
      q = { text: 'すうちょくせんの ア の めもりが あらわす ぶんすうは どれ かな？', fig: F.fracLine(d, 1, m), explain: ['0から 1までが ' + d + 'こに わけて あるので、1めもりは 1/' + d + '。', 'ア は ' + m + 'めもりめ なので ' + m + '/' + d + ' だよ。'] };
      choiceQ(rng, q, m + '/' + d, [m + '/' + (d + 1), (m + 1) + '/' + d, m + '/' + (d - 1), (m > 1 ? m - 1 : m + 2) + '/' + d], { equal: notEqual(m + '/' + d) });
    } else {
      var base = rng.pick([[1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7]]), k = rng.int(3, 6);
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
      var d = rng.int(4, 11), w = rng.int(3, 6), r = rng.int(1, d - 1);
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
      var wa = rng.int(1, 3), a = rng.int(1, d - 1), b = rng.int(d - a, d - 1); nv = wa * d + a + b; ans = SD.mixed(nv, d);
      q = { text: 'ジュースが ' + wa + '_' + a + '/' + d + 'L と ' + b + '/' + d + 'L あります。あわせて なんL かな？（こたえは しんぶんすう・たいぶんすう・せいすうの どれかで）', explain: ['しき：' + wa + '_' + a + '/' + d + ' ＋ ' + b + '/' + d, 'ぶんすうの ぶぶんを たすと ' + (a + b) + '/' + d + '。1 くりあがるよ。', 'こたえは ' + ans + 'L だよ。'] };
    } else if (t === 1) {
      var w = rng.int(2, 5), r = rng.int(1, d - 2), c = rng.int(r + 1, d - 1); nv = w * d + r - c; ans = SD.mixed(nv, d);
      q = { text: 'リボンが ' + w + '_' + r + '/' + d + 'm あります。' + c + '/' + d + 'm つかうと、のこりは なんm かな？（こたえは しんぶんすう か たいぶんすうで）', explain: ['しき：' + w + '_' + r + '/' + d + ' − ' + c + '/' + d, (r < c ? r + '/' + d + ' から ' + c + '/' + d + ' は ひけないので、せいすうから 1 を ' + d + '/' + d + ' に して かりてくるよ。' : 'ぶんすうの ぶぶんどうしを ひくよ。'), 'こたえは ' + ans + 'm だよ。'] };
    } else {
      var k = rng.int(5, 9), e = rng.int(2, d - 1); nv = e * k; ans = SD.mixed(nv, d);
      q = { text: '1にち ' + e + '/' + d + 'L ずつ みずを あげます。' + k + 'にち で なんL つかう かな？（こたえは しんぶんすう・たいぶんすう・せいすうの どれかで）', explain: [e + '/' + d + 'L が ' + k + 'こ ぶん だから、1/' + d + ' が ' + e + ' × ' + k + ' ＝ ' + nv + 'こ。', nv + '/' + d + (nv >= d ? ' を たいぶんすうに すると ' + ans : ''), 'こたえは ' + ans + 'L だよ。'] };
    }
    choiceQ(rng, q, ans, [SD.mixed(nv + 1, d), SD.mixed(nv + d, d), nv > 1 ? SD.mixed(nv - 1, d) : null, nv + '/' + (d * 2)], { equal: notEqual(ans) });
    return q;
  });

  function fracChoices(rng, q, nv, d) {
    var ans = mixed(nv, d);
    return choiceQ(rng, q, ans, [mixed(nv + 1, d), mixed(nv + d, d), nv > 1 ? mixed(nv - 1, d) : null, nv > d ? mixed(nv - d, d) : null, mixed(nv + 2, d)], { equal: notEqual(ans) });
  }
  var FNOTE = '（こたえは しんぶんすう・たいぶんすう・せいすうの どれかで）';

  // 3つの ぶんすうの たしざん・ひきざん
  reg('frac_three', 'frac', 150, function (rng) {
    var d = rng.int(5, 11), a = rng.int(d + 1, d * 3 - 1), b = rng.int(d + 1, d * 3 - 1), c = rng.int(2, d * 2 - 1);
    if (a % d === 0) a++; if (b % d === 0) b++; if (c % d === 0) c--;
    var nv = a + b - c, A = mixed(a, d), B = mixed(b, d), C = mixed(c, d);
    var q = { text: A + ' ＋ ' + B + ' − ' + C + ' を けいさん しよう。' + FNOTE, explain: ['かぶんすうに なおすと ' + a + '/' + d + ' ＋ ' + b + '/' + d + ' − ' + c + '/' + d, a + ' ＋ ' + b + ' − ' + c + ' ＝ ' + nv + ' だから ' + nv + '/' + d, 'こたえは ' + mixed(nv, d)] };
    return fracChoices(rng, q, nv, d);
  });

  // □に はいる ぶんすう
  reg('frac_fill', 'frac', 140, function (rng) {
    var d = rng.int(4, 11), x = rng.int(2, d * 2 - 1), b = rng.int(d + 1, d * 3 - 1), sub = rng.chance(0.5);
    if (x % d === 0) x++; if (b % d === 0) b++;
    var t = x + b, X = mixed(x, d), B = mixed(b, d), T = mixed(t, d), q;
    if (sub) {
      q = { text: '□ − ' + B + ' ＝ ' + X + ' の □に はいる かずは どれ かな？', explain: ['ひく まえの かずは、たしざんで もどせるよ。□ ＝ ' + X + ' ＋ ' + B, 'こたえは ' + T] };
      return fracChoices(rng, q, t, d);
    }
    q = { text: '□ ＋ ' + B + ' ＝ ' + T + ' の □に はいる かずは どれ かな？', explain: ['たす まえの かずは、ひきざんで もとめるよ。□ ＝ ' + T + ' − ' + B, 'かぶんすうに なおすと ' + t + '/' + d + ' − ' + b + '/' + d + ' ＝ ' + x + '/' + d, 'こたえは ' + X] };
    return fracChoices(rng, q, x, d);
  });

  // 2つの しきが いる ぶんしょうだい
  reg('frac_word2', 'frac', 170, function (rng) {
    var d = rng.int(5, 10), a = rng.int(d * 3 + 1, d * 5 - 1), b = rng.int(2, d - 1), c = rng.int(d + 1, d * 2 - 1), nv, q;
    if (a % d === 0) a++;
    var A = mixed(a, d), B = b + '/' + d, C = mixed(c, d);
    if (rng.chance(0.5)) {
      nv = a - b - c;
      q = { text: 'リボンが ' + A + 'm あります。きのう ' + B + 'm、きょう ' + C + 'm つかいました。のこりは なんm かな？' + FNOTE, explain: ['つかった ぶんは ' + B + ' ＋ ' + C + ' ＝ ' + mixed(b + c, d) + 'm', A + ' − ' + mixed(b + c, d) + ' ＝ ' + mixed(nv, d) + 'm'] };
    } else {
      nv = a - b + c;
      q = { text: 'みずが ' + A + 'L ありました。' + B + 'L のんで、そのあと ' + C + 'L たしました。いま なんL かな？' + FNOTE, explain: ['のんだ あとは ' + A + ' − ' + B + ' ＝ ' + mixed(a - b, d) + 'L', mixed(a - b, d) + ' ＋ ' + C + ' ＝ ' + mixed(nv, d) + 'L'] };
    }
    return fracChoices(rng, q, nv, d);
  });

  // 3つの ぶんすうを ちいさい じゅんに
  reg('frac_order', 'frac', 130, function (rng) {
    var d = rng.int(5, 11), w = rng.int(2, 4), r = rng.int(2, d - 2);
    var n = w * d + r, lo = n - 1, hi = n + 1;
    var L = rng.chance(0.5) ? [lo + '/' + d, mixed(n, d), hi + '/' + d] : [mixed(lo, d), n + '/' + d, mixed(hi, d)];
    var j = function (i, k, m) { return L[i] + ' → ' + L[k] + ' → ' + L[m]; };
    var q = { text: rng.shuffle(L).join('、') + ' を ちいさい じゅんに ならべると どれ かな？', explain: ['ぜんぶ かぶんすうに そろえて、ぶんしを くらべよう。', mixed(n, d) + ' ＝ ' + n + '/' + d + '、' + mixed(lo, d) + ' ＝ ' + lo + '/' + d + '、' + mixed(hi, d) + ' ＝ ' + hi + '/' + d, 'ちいさい じゅんは ' + j(0, 1, 2)] };
    return choiceQ(rng, q, j(0, 1, 2), rng.shuffle([j(0, 2, 1), j(1, 0, 2), j(1, 2, 0), j(2, 0, 1), j(2, 1, 0)]));
  });

  /* =====================================================
     13. かわりかた
     ===================================================== */
  reg('change_match', 'change', 140, function (rng) {
    var k = rng.int(18, 45);
    var q = { text: 'マッチぼうで せいほうけいを よこに つなげて いきます。\nせいほうけいが 1こ → 4ほん、2こ → 7ほん、3こ → 10ほん …\nせいほうけいを ' + k + 'こ つくるには、マッチぼうは なんぼん いる かな？', fig: F.matches(3), explain: [] };
    numQ(q, 3 * k + 1, 'ほん');
    q.explain = ['せいほうけいが 1こ ふえると、マッチぼうは 3ぼん ふえるよ。', 'さいしょの 1ぽんに、3ぼんずつ たしていくと かんがえて、○ ＝ 3 × □ ＋ 1', '3 × ' + k + ' ＋ 1 ＝ ' + (3 * k + 1) + 'ほん'];
    return q;
  });

  reg('change_sum', 'change', 110, function (rng) {
    var P = rng.int(14, 29) * 2, half = P / 2;
    var x = rng.int(5, half - 2);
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
    var a = rng.int(9, 18), b = rng.int(5, 9), c = rng.int(6, 14);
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
    var a = rng.int(6, 24), b = rng.int(5, 19), c = rng.int(5, 19), d = rng.int(3, 16);
    var topic = rng.pick([['いぬを かっている', 'いぬを かっていない', 'ねこを かっている', 'ねこを かっていない'], ['あさ ごはんに パン', 'あさ ごはんに ごはん', 'おとこのこ', 'おんなのこ']]);
    var head = ['', topic[2], topic[3], 'ごうけい'];
    var cells = [[topic[0], a, b, a + b], [topic[1], c, d, c + d], ['ごうけい', a + c, b + d, a + b + c + d]];
    var hide = rng.pick([[0, 1], [0, 2], [1, 1], [1, 2], [2, 3]]);
    var ans = cells[hide[0]][hide[1]];
    var two = hide[0] < 2; // ごうけいも かくして、2かい けいさん する もんだいに
    var shown = cells.map(function (r, i) { return r.map(function (x, j) { return (i === hide[0] && j === hide[1]) ? 'ア' : two && ((i === hide[0] && j === 3) || (i === 2 && j === hide[1])) ? '？' : x; }); });
    var q = { text: 'クラスで しらべた けっかを ひょうに しました。ア に はいる かずは いくつ かな？' + (two ? '（？の ところも けいさんで わかるよ）' : ''), fig: F.table(head, shown, { rowHead: true }), explain: [] };
    numQ(q, ans, 'にん');
    var r = hide[0], cIdx = hide[1];
    q.explain = r === 2 && cIdx === 3 ? ['いちばん したの「ごうけい」の よこの ならびを たすか、みぎの「ごうけい」の たての ならびを たして もとめるよ。', 'こたえは ' + ans + 'にん'] : ['さきに、ア の よこの「ごうけい」を もとめるよ。ぜんぶの ' + cells[2][3] + 'にんから ほかの ごうけいを ひいて、' + cells[2][3] + ' − ' + cells[1 - r][3] + ' ＝ ' + cells[r][3] + 'にん', cells[r][3] + ' − ' + cells[r][cIdx === 1 ? 2 : 1] + ' ＝ ' + ans + 'にん'];
    return q;
  });

  reg('table_tally', 'table', 130, function (rng) {
    var places = ['きょうしつ', 'ろうか', 'うんどうじょう', 'たいいくかん'];
    var kinds = ['すりきず', 'うちみ', 'きりきず'];
    var data = places.map(function () { return kinds.map(function () { return rng.int(2, 15); }); });
    var rows = places.map(function (p, i) { return [p].concat(data[i]); });
    var fig = F.table(['ばしょ'].concat(kinds), rows, { rowHead: true });
    var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
    var head = 'けがの しらべの ひょうです。', q, v;
    if (rng.chance(0.4)) {
      var ki = rng.int(0, 2), col = data.map(function (r) { return r[ki]; });
      v = sum(col);
      q = { text: head + '「' + kinds[ki] + '」を した ひとは、4つの ばしょを あわせて なんにん かな？', fig: fig, explain: [kinds[ki] + 'の たての ならびを ぜんぶ たすよ。', col.join(' ＋ ') + ' ＝ ' + v + 'にん'] };
    } else {
      var ps = rng.shuffle([0, 1, 2, 3]), a = ps[0], b = ps[1], sa = sum(data[a]), sb = sum(data[b]);
      if (sa < sb) { var t = a; a = b; b = t; t = sa; sa = sb; sb = t; }
      v = sa - sb;
      q = { text: head + places[a] + 'で けがを した ひとは、' + places[b] + 'で けがを した ひとより なんにん おおい かな？', fig: fig, explain: [places[a] + '：' + data[a].join(' ＋ ') + ' ＝ ' + sa + 'にん', places[b] + '：' + data[b].join(' ＋ ') + ' ＝ ' + sb + 'にん', sa + ' − ' + sb + ' ＝ ' + v + 'にん'] };
      if (v === 0) q.text = head + places[a] + 'と ' + places[b] + 'で けがを した ひとの かずの ちがいは なんにん かな？';
    }
    return numQ(q, v, 'にん');
  });

  /* =====================================================
     16. かんたんな わりあい（なんばい）
     ===================================================== */
  reg('times_compare', 'times', 130, function (rng) {
    var a0 = rng.pick([15, 20, 30, 35]), b0 = rng.pick([25, 40, 50, 60]);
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
    if (t === 0) { var p = rng.int(3, 19) * 15, k = rng.int(3, 8); v = k; q = { text: 'ねあがりする まえ ' + p + 'えん だった ものが、' + (p * k) + 'えんに なりました。ねだんは まえの なんばいに なった かな？', explain: [(p * k) + ' ÷ ' + p + ' ＝ ' + k, 'こたえは ' + k + 'ばい'] }; numQ(q, v, 'ばい'); }
    else if (t === 1) { var b = rng.int(34, 98), k2 = rng.int(4, 9); v = b * k2; q = { text: 'こうえんの きの たかさは ' + b + 'cm の なえぎの ' + k2 + 'ばい です。きの たかさは なんcm かな？', explain: ['もとに する ' + b + 'cm の ' + k2 + 'ばい だから かけざん。', b + ' × ' + k2 + ' ＝ ' + v + 'cm'] }; numQ(q, v, 'cm'); }
    else { var c = rng.int(26, 38), k3 = 2; v = c; q = { text: 'おとうさんの たいじゅうは ' + (c * k3) + 'kg で、{NAME}の たいじゅうの ' + k3 + 'ばい です。{NAME}の たいじゅうは なんkg かな？', explain: ['{NAME}の たいじゅうを □kg と すると、□ × ' + k3 + ' ＝ ' + (c * k3) + '。', '□ ＝ ' + (c * k3) + ' ÷ ' + k3 + ' ＝ ' + c + 'kg'] }; numQ(q, v, 'kg'); }
    return q;
  });
})(typeof window !== 'undefined' ? window : globalThis);
