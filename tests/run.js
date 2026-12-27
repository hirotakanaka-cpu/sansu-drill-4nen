/* さんすうドリル 4ねんせい — 自動テスト（node tests/run.js [くりかえし回数]）
   90回 × くりかえし で もんだいを つくり、つぎを しらべる：
   - もんだい文・こたえ・かいせつが ある
   - えらぶ もんだいは 正解が ちょうど 1つ、同じ選択肢なし、分数は 同じ大きさの 選択肢なし
   - 入力の こたえが 数（しょう・あまりも）
   - 漢字は 1年生の 漢字だけ（それ以外は {漢字|かな} の ふりがな つき）
   - 1回の めやす時間（5もん）
   - いくつかの もんだいは べつの 計算で こたえを たしかめる */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var root = path.join(__dirname, '..');
var ctx = { console: console, Math: Math, JSON: JSON };
ctx.globalThis = ctx; ctx.window = undefined;
vm.createContext(ctx);
['js/config.js', 'js/core.js', 'js/svg.js', 'js/gen1.js', 'js/gen2.js', 'js/plan.js'].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
});
var SD = ctx.SD;
var N = +(process.argv[2] || 40);

var G1 = '一右雨円王音下火花貝学気九休玉金空月犬見五口校左三山子四糸字耳七車手十出女小上森人水正生青夕石赤千川先早草足村大男竹中虫町天田土二日入年白八百文木本名目立力林六';
function kanjiErrors(s) {
  var t = String(s).replace(/\{([^|{}]+)\|([^{}]+)\}/g, '');
  var bad = [];
  for (var i = 0; i < t.length; i++) {
    var c = t[i];
    if (/[\u4e00-\u9fff]/.test(c) && G1.indexOf(c) < 0) bad.push(c);
  }
  return bad;
}
var errors = [], count = 0, keysSeen = {}, estMax = 0, estMin = 1e9, estSum = 0;
function err(msg, q) { if (errors.length < 60) errors.push(msg + ' :: ' + (q ? (q.slot + ' / ' + q.text.slice(0, 80) + ' / ans=' + q.answer + (q.choices ? ' / ' + q.choices.join(' | ') : '')) : '')); }

function check(q) {
  count++;
  keysSeen[q.key] = (keysSeen[q.key] || 0) + 1;
  if (!q.text) err('もんだい文が ない', q);
  if (q.answer === undefined || q.answer === null || q.answer === '' || /undefined|NaN|null/.test(q.answer)) err('こたえが へん', q);
  if (!q.explain || !q.explain.length) err('かいせつが ない', q);
  var all = [q.text, q.answer, q.suffix || ''].concat(q.explain || []).concat(q.choices || []).join('\n');
  if (/undefined|NaN|Infinity|\[object/.test(all)) err('へんな もじ', q);
  if (/(^|[^\d.])0\/\d|_0\/|\/0(?!\d)|\/1(?![\d])/.test([q.answer].concat(q.choices || []).join(' '))) err('へんな 分数', q);
  var kb = kanjiErrors(all);
  if (kb.length) err('1年生いがいの 漢字: ' + kb.join(''), q);
  if (q.input === 'num') {
    if (!/^\d+(\.\d+)?$/.test(q.answer)) err('入力の こたえが 数でない', q);
    if (+q.answer < 0) err('こたえが マイナス', q);
  } else if (q.input === 'qr') {
    if (!/^\d+$/.test(q.qr[0]) || !/^\d+(\.\d+)?$/.test(q.qr[1])) err('しょう・あまりが 数でない', q);
  } else {
    if (!q.choices || q.choices.length < 2) err('選択肢が すくない', q);
    else {
      var c = q.choices.filter(function (x) { return x === q.answer; }).length;
      if (c !== 1) err('正解が 選択肢に ' + c + 'こ', q);
      var u = {};
      q.choices.forEach(function (x) { if (u[x]) err('同じ選択肢', q); u[x] = 1; });
      var av = SD.fval(q.answer);
      if (av !== null && /\//.test(q.answer)) q.choices.forEach(function (x) {
        if (x !== q.answer) { var v = SD.fval(x); if (v !== null && Math.abs(v - av) < 1e-9) err('同じ大きさの 分数', q); }
      });
      if (q.choiceHtml) q.choices.forEach(function (x) { if (!q.choiceHtml[x]) err('選択肢の 図が ない', q); });
    }
  }
  verify(q);
}

/* べつの 計算で たしかめる */
function nums(s) { return (s.match(/\d+(\.\d+)?/g) || []).map(Number); }
function near(a, b) { return Math.abs(a - b) < 1e-9; }
function verify(q) {
  var m;
  if (/^(div1_2d|div1_3d|div2_basic|div2_tens)$/.test(q.key)) {
    m = /^(\d+) ÷ (\d+)/.exec(q.text);
    var a = +m[1], d = +m[2];
    var qq = Math.floor(a / d), rr = a % d;
    if (q.input === 'qr') { if (+q.qr[0] !== qq || +q.qr[1] !== rr) err('わりざんの こたえが ちがう', q); }
    else if (+q.answer !== a / d) err('わりざんの こたえが ちがう', q);
  }
  if (q.key === 'big_mul3' || q.key === 'big_mul0') { m = /^(\d+) × (\d+)/.exec(q.text); if (+q.answer !== (+m[1]) * (+m[2])) err('かけざん', q); }
  if (q.key === 'dec_add' || q.key === 'dec_sub') {
    m = /^([\d.]+) (＋|−) ([\d.]+)/.exec(q.text);
    var v = m[2] === '＋' ? +m[1] + +m[3] : +m[1] - +m[3];
    if (!near(+q.answer, Math.round(v * 1000) / 1000)) err('しょうすうの けいさん', q);
  }
  if (q.key === 'decmul') { m = /^([\d.]+) × (\d+)/.exec(q.text); if (!near(+q.answer, Math.round(+m[1] * +m[2] * 1000) / 1000)) err('しょうすう×', q); }
  if (q.key === 'decdiv') { m = /^([\d.]+) ÷ (\d+)/.exec(q.text); if (!near(+q.answer * +m[2], +m[1])) err('しょうすう÷', q); }
  if (q.key === 'decdiv_more') { m = /^([\d.]+) ÷ (\d+)/.exec(q.text); if (!near(+q.answer, +m[1] / +m[2])) err('わりすすめ', q); }
  if (q.key === 'decdiv_rem') { m = /^([\d.]+) ÷ (\d+)/.exec(q.text); if (!near(+q.qr[0] * +m[2] + +q.qr[1], +m[1]) || +q.qr[1] >= +m[2]) err('しょうすうの あまり', q); }
  if (q.key === 'rule_order') {
    var expr = q.text.split(' を ')[0].replace(/（/g, '(').replace(/）/g, ')').replace(/×/g, '*').replace(/÷/g, '/').replace(/＋/g, '+').replace(/−/g, '-');
    var val = Function('return ' + expr)();
    if (!near(val, +q.answer)) err('けいさんの じゅんじょ', q);
  }
  if (q.key === 'round_place') {
    m = /^(\d+) を .*、(\S+)の くらいまで/.exec(q.text);
    var unit = { 'ひゃく': 100, 'せん': 1000, 'いちまん': 10000 }[m[2]];
    if (+q.answer !== Math.round(+m[1] / unit) * unit) err('がいすう', q);
  }
  if (q.key === 'angle_reflex') { m = /ちいさい ほうの かくは (\d+)°/.exec(q.text); if (+q.answer !== 360 - +m[1]) err('かく', q); }
  if (q.key === 'frac_add' || q.key === 'frac_sub') {
    var parts = q.text.split(' を ')[0].split(/ (＋|−) /);
    var lv = SD.fval(parts[0]), rv = SD.fval(parts[2]);
    var want = parts[1] === '＋' ? lv + rv : lv - rv;
    if (!near(SD.fval(q.answer), want)) err('ぶんすうの けいさん', q);
  }
  if (q.key === 'cube_net') {
    // せいかいの 図だけが りっぽうたいに なるか（図から マスを よみとる）
    q.choices.forEach(function (c) {
      var svg = q.choiceHtml[c], cells = [];
      var re = /<rect x="([\d.]+)" y="([\d.]+)"/g, mm;
      while ((mm = re.exec(svg))) cells.push([Math.round((+mm[1] - 4) / 22), Math.round((+mm[2] - 4) / 22)]);
      var ok = SD.foldNet(cells).ok;
      if (ok !== (c === q.answer)) err('てんかいずの 正解が ちがう', q);
    });
  }
}

// 1) しゅるいごとに たくさん つくって しらべる
SD.TYPES.forEach(function (t) {
  for (var k = 0; k < N; k++) {
    try { check(SD.makeQ(t.slot, 'T' + t.slot + '-' + k)); } catch (e) { errors.push(t.slot + ' で エラー: ' + e.stack.split('\n').slice(0, 2).join(' ')); break; }
  }
});
var unused = Object.keys(SD.GEN).filter(function (k) { return !keysSeen[k]; });

// 2) 90にち ぶん つかって みる（せいかいりつ ごとに）
function simulate(acc, seed) {
  var rng = SD.makeRng('sim' + seed + acc);
  var prog = {}, mistakes = [], doneDay = null, estMax = 0, estSum = 0, dup = 0, newCount = 0;
  for (var day = 1; day <= SD.TOTAL_DAYS; day++) {
    var picks = SD.pickDay(prog, mistakes, day);
    var kinds = picks.map(function (p) { return p.kind; }).join(',');
    if (kinds !== 'basic,basic,basic,applied,applied') err('かんたん3・おうよう2 に なって いない（' + day + 'にちめ）: ' + kinds);
    var units = picks.map(function (p) { return SD.typeOf(p.slot).unit; });
    var u = {}; units.forEach(function (x) { if (u[x]) dup++; u[x] = 1; });
    var qs = SD.buildDay(picks, day, 0);
    var est = 0;
    qs.forEach(function (q) {
      check(q); est += q.est;
      if (q.isNew) newCount++;
      var ok = rng.next() < acc;
      var r = prog[q.slot] || (prog[q.slot] = { seen: 0, ok: 0 });
      r.seen++; if (ok) r.ok++; r.last = SD.addDays(SD.START, day - 1);
      mistakes = mistakes.filter(function (m) { return m !== q.slot; });
      if (!ok) mistakes.push(q.slot);
    });
    estSum += est; estMax = Math.max(estMax, est);
    if (doneDay === null && SD.totalCov(prog) >= 0.999) doneDay = day;
  }
  return { doneDay: doneDay, cov: SD.totalCov(prog), dup: dup, est: estSum / SD.TOTAL_DAYS, estMax: estMax, newCount: newCount };
}
console.log('しゅるい: ' + SD.TYPES.length + '（かんたん ' + SD.TYPES.filter(function (t) { return t.kind === 'basic'; }).length + '・おうよう ' + SD.TYPES.filter(function (t) { return t.kind === 'applied'; }).length + '）、ジェネレータ ' + Object.keys(SD.GEN).length);
[1, 0.85, 0.7].forEach(function (acc) {
  var r = simulate(acc, 1);
  console.log('せいかいりつ ' + Math.round(acc * 100) + '%: ぜんぶ しょうか ' + (r.doneDay ? r.doneDay + 'にちめ' : 'まだ（' + Math.round(r.cov * 100) + '%）') +
    '、おなじ たんげんの かさなり ' + r.dup + 'かい/90にち、めやす へいきん ' + Math.round(r.est / 6) / 10 + 'ふん（さいだい ' + Math.round(r.estMax / 6) / 10 + '）、あたらしい もんだい ' + r.newCount + 'もん');
});
console.log('つくった もんだい: ' + count);
if (unused.length) console.log('つかって いない もんだい: ' + unused.join(', '));
if (errors.length) { console.log('NG ' + errors.length + '件'); errors.forEach(function (e) { console.log(' - ' + e); }); process.exit(1); }
console.log('OK');
