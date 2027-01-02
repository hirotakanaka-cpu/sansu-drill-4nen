/* さんすうドリル 4ねんせい — 1にち 5もんの えらびかた と しょうかりつ
   16たんげんの もんだいの しゅるい（TYPES）から、まいにち ランダムに
   ぶんすう 1もん ＋ めんせき 1もん ＋ ほかの たんげん 3もん を えらぶ。まだ やっていない しゅるいを ちゅうしんに。
   しゅるいごとに REQ かい せいかい すると「しょうか」。3がつ31にちまでに ぜんぶ しょうか が めあて。 */
(function (global) {
  'use strict';
  var SD = global.SD;

  SD.START = '2027-01-01';

  // name: たんげんめい（ひらがな）。days: 1にち ぶんの もんだい（ジェネレータ名:レベル）。review: ふくしゅうで つかう もんだい
  SD.UNITS = [
    { key: 'big', name: '大きい かず（おく・ちょう）', icon: '🔢', review: ['big_place:2', 'big_10x:2', 'big_mul3:1', 'big_add:2', 'big_read:2'], days: [
      ['big_read:1', 'big_words:1', 'big_place:1', 'big_count:1', 'big_10x:1'],
      ['big_place:2', 'big_read:2', 'big_count:2', 'big_words:2', 'big_add:1'],
      ['big_10x:1', 'big_10x:2', 'big_add:1', 'big_add:2', 'big_place:2'],
      ['big_mul0', 'big_mul0', 'big_mul3:1', 'big_mul3:1', 'big_read:2'],
      ['big_mul3:2', 'big_add:2', 'big_place:2', 'big_10x:2', 'big_mul0'], ['big_word']] },
    { key: 'graph', name: 'おれせんグラフ', icon: '📈', review: ['graph_read', 'graph_up', 'graph_diff'], days: [
      ['graph_read', 'graph_read', 'graph_diff', 'graph_kind'],
      ['graph_up', 'graph_read', 'graph_diff', 'graph_up'],
      ['graph_kind', 'graph_up', 'graph_diff', 'graph_read']] },
    { key: 'div1', name: 'わりざんの ひっさん（1けたで わる）', icon: '➗', review: ['div1_2d:2', 'div1_3d:2', 'div1_word:2', 'div1_check'], days: [
      ['div1_tens:1', 'div1_tens:1', 'div1_tens:2', 'div1_2d:1'],
      ['div1_2d:1', 'div1_2d:1', 'div1_2d:2', 'div1_2d:2'],
      ['div1_2d:2', 'div1_check', 'div1_2d:2', 'div1_word:1'],
      ['div1_3d:1', 'div1_3d:1', 'div1_3d:2', 'div1_tens:2'],
      ['div1_3d:2', 'div1_3d:2', 'div1_check', 'div1_word:1'],
      ['div1_word:2', 'div1_word:2', 'div1_times', 'div1_3d:2'],
      ['div1_times', 'div1_word:2', 'div1_3d:2', 'div1_2d:2']] },
    { key: 'angle', name: 'かくの 大きさ', icon: '📐', review: ['angle_measure', 'angle_reflex', 'angle_calc', 'angle_ruler'], days: [
      ['angle_measure', 'angle_measure', 'angle_measure', 'angle_calc'],
      ['angle_measure', 'angle_reflex', 'angle_reflex', 'angle_calc'],
      ['angle_ruler', 'angle_ruler', 'angle_calc', 'angle_measure'],
      ['angle_calc', 'angle_reflex', 'angle_ruler', 'angle_measure']] },
    { key: 'dec', name: 'しょうすうの しくみと たしざん・ひきざん', icon: '🔟', review: ['dec_add:2', 'dec_sub:2', 'dec_compare', 'dec_unit', 'dec_10x'], days: [
      ['dec_place', 'dec_compose', 'dec_place', 'dec_compose'],
      ['dec_compare', 'dec_compare', 'dec_10x', 'dec_unit'],
      ['dec_add:1', 'dec_add:1', 'dec_add:2', 'dec_add:2'],
      ['dec_sub:1', 'dec_sub:1', 'dec_sub:2', 'dec_sub:2'],
      ['dec_add:3', 'dec_sub:3', 'dec_10x', 'dec_unit'],
      ['dec_word', 'dec_word', 'dec_add:3', 'dec_sub:3']] },
    { key: 'div2', name: 'わりざんの ひっさん（2けたで わる）', icon: '➗', review: ['div2_basic:2', 'div2_basic:3', 'div2_word:2', 'div2_tens:2', 'div2_rule'], days: [
      ['div2_tens:1', 'div2_tens:1', 'div2_tens:2', 'div2_tens:2'],
      ['div2_basic:1', 'div2_basic:1', 'div2_basic:1', 'div2_tens:2'],
      ['div2_basic:1', 'div2_basic:2', 'div2_basic:2', 'div2_basic:2'],
      ['div2_basic:2', 'div2_basic:2', 'div2_check', 'div2_word:1'],
      ['div2_basic:3', 'div2_basic:3', 'div2_rule', 'div2_rule'],
      ['div2_basic:3', 'div2_word:2', 'div2_word:2', 'div2_check'],
      ['div2_basic:3', 'div2_basic:2', 'div2_word:2', 'div2_rule']] },
    { key: 'round', name: 'がいすう', icon: '🎯', review: ['round_place:2', 'round_top', 'round_range', 'round_est'], days: [
      ['round_place:1', 'round_place:1', 'round_place:1', 'round_top'],
      ['round_place:2', 'round_top', 'round_top', 'round_range'],
      ['round_range', 'round_range', 'round_est', 'round_place:2'],
      ['round_est', 'round_est', 'round_top', 'round_range']] },
    { key: 'rule', name: 'けいさんの きまり', icon: '🧮', review: ['rule_order:2', 'rule_order:3', 'rule_expr', 'rule_trick', 'rule_fill'], days: [
      ['rule_order:1', 'rule_order:1', 'rule_order:2', 'rule_order:2'],
      ['rule_expr', 'rule_expr', 'rule_order:2', 'rule_order:3'],
      ['rule_fill', 'rule_fill', 'rule_trick', 'rule_trick'],
      ['rule_trick', 'rule_expr', 'rule_order:3', 'rule_fill']] },
    { key: 'quad', name: 'すいちょく・へいこうと しかくけい', icon: '🔷', review: ['quad_name', 'quad_prop', 'quad_angle', 'parallel_angle', 'quad_side'], days: [
      ['perp_word', 'perp_word', 'parallel_angle', 'parallel_angle'],
      ['parallel_angle', 'quad_name', 'quad_name', 'perp_word'],
      ['quad_name', 'quad_prop', 'quad_prop', 'quad_side'],
      ['quad_angle', 'quad_angle', 'quad_side', 'quad_prop'],
      ['quad_prop', 'quad_name', 'parallel_angle', 'quad_angle'],
      ['quad_side', 'quad_prop', 'parallel_angle', 'quad_angle']] },
    { key: 'area', name: 'めんせき', icon: '🟩', review: ['area_rect:2', 'area_side', 'area_L', 'area_unit', 'area_big'], days: [
      ['area_rect:1', 'area_rect:1', 'area_rect:1', 'area_side'],
      ['area_side', 'area_side', 'area_rect:2', 'area_word'],
      ['area_L', 'area_L', 'area_rect:2', 'area_side'],
      ['area_unit', 'area_unit', 'area_unit', 'area_big'],
      ['area_big', 'area_big', 'area_unit', 'area_L'],
      ['area_word', 'area_word', 'area_L', 'area_unit'],
      ['area_perim', 'area_same', 'area_hole', 'area_dent', 'area_tile']] },
    { key: 'decmd', name: 'しょうすうの かけざん・わりざん', icon: '✖️', review: ['decmul:2', 'decmul:3', 'decdiv:2', 'decdiv:3', 'decdiv_more', 'decmd_word'], days: [
      ['decmul:1', 'decmul:1', 'decmul:1', 'decmul:2'],
      ['decmul:2', 'decmul:2', 'decmul:3', 'decmul:3'],
      ['decdiv:1', 'decdiv:1', 'decdiv:1', 'decdiv:2'],
      ['decdiv:2', 'decdiv:2', 'decdiv:3', 'decdiv:3'],
      ['decdiv_rem', 'decdiv_rem', 'decdiv_more', 'decdiv_more'],
      ['decdiv_round', 'decdiv_round', 'decdiv_more', 'decmd_word'],
      ['decmd_word', 'decmd_word', 'decmd_word', 'decmul:3']] },
    { key: 'frac', name: 'ぶんすう', icon: '🍕', review: ['frac_to_mixed', 'frac_to_improper', 'frac_add:2', 'frac_sub:2', 'frac_add:3', 'frac_compare'], days: [
      ['frac_kind', 'frac_kind', 'frac_equal', 'frac_equal'],
      ['frac_to_mixed', 'frac_to_mixed', 'frac_to_improper', 'frac_to_improper'],
      ['frac_compare', 'frac_compare', 'frac_equal', 'frac_to_mixed'],
      ['frac_add:1', 'frac_add:1', 'frac_sub:1', 'frac_sub:1'],
      ['frac_add:2', 'frac_add:2', 'frac_sub:2', 'frac_sub:2'],
      ['frac_add:3', 'frac_add:3', 'frac_sub:3', 'frac_sub:3'], ['frac_word'],
      ['frac_order', 'frac_three', 'frac_fill', 'frac_word2']] },
    { key: 'change', name: 'かわりかた', icon: '🔁', review: ['change_match', 'change_sum', 'change_formula'], days: [
      ['change_formula', 'change_formula', 'change_sum', 'change_diff'],
      ['change_match', 'change_sum', 'change_formula', 'change_diff'],
      ['change_match', 'change_match', 'change_formula', 'change_sum']] },
    { key: 'cube', name: 'ちょくほうたいと りっぽうたい', icon: '🎲', review: ['cube_net', 'cube_opposite', 'cube_rel', 'cube_edges'], days: [
      ['cube_count', 'cube_count', 'cube_rel', 'cube_rel'],
      ['cube_net', 'cube_net', 'cube_opposite', 'cube_edges'],
      ['cube_opposite', 'cube_net', 'cube_rel', 'cube_edges'],
      ['position', 'position', 'cube_net', 'cube_opposite']] },
    { key: 'table', name: 'せいりの しかた（ひょう）', icon: '📋', review: ['table2', 'table_tally'], days: [
      ['table2', 'table2', 'table_tally', 'table_tally'],
      ['table2', 'table_tally', 'table2', 'table_tally']] },
    { key: 'times', name: 'なんばい かな（かんたんな わりあい）', icon: '🔍', review: ['times_compare', 'times_find'], days: [
      ['times_compare', 'times_compare', 'times_find', 'times_find'],
      ['times_find', 'times_find', 'times_compare', 'times_find']] }
  ];
  var UNIT_BY_KEY = {};
  SD.UNITS.forEach(function (u, i) { u.index = i; UNIT_BY_KEY[u.key] = u; });
  SD.unitOf = function (key) { return UNIT_BY_KEY[key]; };

  SD.END = '2027-03-31';
  SD.TOTAL_DAYS = SD.dayNumber(SD.END) - SD.dayNumber(SD.START) + 1; // 90
  SD.REQ = { basic: 2, applied: 2 }; // しょうかに ひつような せいかいの かず

  function parseSlot(s) { var p = s.split(':'); return { key: p[0], lv: p[1] ? +p[1] : 1 }; }
  SD.parseSlot = parseSlot;
  function normSlot(s) { var p = parseSlot(s); return p.key + ':' + p.lv; }

  /* おうよう（ぶんしょうだい・いくつかの ステップが いる もんだい） */
  var APPLIED = ['big_word', 'graph_up', 'graph_diff', 'div1_check', 'div1_word', 'div1_times', 'angle_ruler', 'angle_reflex',
    'dec_word', 'div2_check', 'div2_word', 'round_range', 'round_est', 'rule_expr', 'rule_trick', 'parallel_angle', 'quad_angle',
    'quad_side', 'area_L', 'area_big', 'area_word', 'area_perim', 'area_same', 'area_hole', 'area_dent', 'area_tile', 'decdiv_round', 'decmd_word', 'change_match', 'change_sum', 'change_diff',
    'cube_edges', 'cube_opposite', 'cube_net', 'frac_word', 'frac_order', 'frac_three', 'frac_fill', 'frac_word2', 'table2', 'table_tally', 'times_compare', 'times_find'];
  // さきに すこし ならって おきたい たんげん
  var PREREQ = { div2: ['div1'], decmd: ['dec', 'div1'], round: ['big'], quad: ['angle'], cube: ['quad'], times: ['div1'] }; // めんせきと ぶんすうは まいにち でるので、さいしょから あける
  SD.PREREQ_MIN = 0.3;

  /* もんだいの しゅるい（たんげんの なかでは かんたんな じゅん） */
  SD.TYPES = [];
  SD.TYPE_BY_SLOT = {};
  SD.UNITS.forEach(function (u) {
    u.types = [];
    var add = function (raw) {
      var slot = normSlot(raw);
      if (SD.TYPE_BY_SLOT[slot]) return;
      var p = parseSlot(slot);
      var t = { slot: slot, key: p.key, lv: p.lv, unit: u.key, kind: APPLIED.indexOf(p.key) >= 0 ? 'applied' : 'basic', order: u.types.length };
      SD.TYPES.push(t); SD.TYPE_BY_SLOT[slot] = t; u.types.push(t);
    };
    u.days.forEach(function (d) { d.forEach(add); });
    u.review.forEach(add);
  });
  SD.typeOf = function (slot) { return SD.TYPE_BY_SLOT[normSlot(slot)]; };

  /* しょうかりつ（0〜1）  prog: { slot: {seen, ok, last} } */
  function okOf(prog, t) { var r = prog[t.slot]; return r ? Math.min(SD.REQ[t.kind], r.ok || 0) : 0; }
  function covOf(prog, types) {
    var s = 0, n = 0; types.forEach(function (t) { s += okOf(prog, t); n += SD.REQ[t.kind]; });
    return n ? s / n : 0;
  }
  SD.unitCov = function (prog, u) {
    if (typeof u === 'string') u = UNIT_BY_KEY[u];
    return covOf(prog, u.types);
  };
  SD.totalCov = function (prog) { return covOf(prog, SD.TYPES); };
  SD.isMastered = function (prog, t) { return okOf(prog, t) >= SD.REQ[t.kind]; };
  SD.unitSeen = function (prog, u) { // やった ことの ある しゅるいの かず
    return u.types.filter(function (t) { return prog[t.slot] && prog[t.slot].seen > 0; }).length;
  };
  // その ひまでに めざしたい しょうかりつ（1がつ1にち〜3がつ31にち）
  SD.expectedCov = function (dateKey) {
    var d = SD.dayNumber(dateKey) - SD.dayNumber(SD.START) + 1;
    return Math.max(0, Math.min(1, d / SD.TOTAL_DAYS));
  };
  function unitOpen(prog, u) {
    return (PREREQ[u.key] || []).every(function (k) { return SD.unitCov(prog, k) >= SD.PREREQ_MIN; });
  }
  SD.unitOpen = unitOpen;
  // おうようは、その たんげんの かんたんな もんだいを すこし やってから
  function appliedReady(prog, u) {
    var b = u.types.filter(function (t) { return t.kind === 'basic'; });
    if (!b.length) return true;
    var seen = b.filter(function (t) { return prog[t.slot] && prog[t.slot].seen > 0; }).length;
    return seen / b.length >= 0.3 || seen >= 3;
  }
  SD.appliedReady = appliedReady;

  // まいにち かならず 1もんずつ だす たんげん
  SD.DAILY_UNITS = ['frac', 'area'];
  SD.hasDaily = function (picks) {
    return SD.DAILY_UNITS.every(function (k) { return picks.some(function (p) { var t = SD.typeOf(p.slot); return t && t.unit === k; }); });
  };

  /* その ひの 5もんを えらぶ
     ぶんすう 1もん・めんせき 1もん：まだ やっていない しゅるい（3かいに 1かいは まちがえた／とちゅうの しゅるい）
     ほかの 14たんげん 3もん：かんたん（あたらしい 1もん ＋ まちがえた／とちゅうの 1もん）＋ おうよう 1もん
     「あたらしい」は、たんげんごとに まだ やっていない いちばん かんたんな しゅるい。たんげんは ランダム（しょうかりつが ひくい ほど でやすい）。 */
  SD.pickDay = function (prog, mistakes, dayNo) {
    var rng = SD.makeRng('day-' + dayNo);
    var chosen = [], usedUnit = {};
    mistakes = (mistakes || []).map(normSlot).filter(function (s) { return SD.TYPE_BY_SLOT[s]; });
    function seen(t) { var r = prog[t.slot]; return !!(r && r.seen > 0); }
    // f: えらんで よい しゅるいの じょうけん
    function free(f) { return SD.TYPES.filter(function (t) { return f(t) && chosen.indexOf(t.slot) < 0; }); }
    function preferNewUnit(list) {
      var a = list.filter(function (t) { return !usedUnit[t.unit]; });
      return a.length ? a : list;
    }
    function weighted(list) {
      var tot = 0, ws = list.map(function (t) { var w = 1 + 2 * (1 - SD.unitCov(prog, t.unit)); tot += w; return w; });
      var x = rng.next() * tot;
      for (var i = 0; i < list.length; i++) { x -= ws[i]; if (x <= 0) return list[i]; }
      return list[list.length - 1];
    }
    function pickNew(f) {
      var first = {};
      var list = free(f).filter(function (t) {
        var u = UNIT_BY_KEY[t.unit], k = t.unit + t.kind;
        if (seen(t) || first[k] || !unitOpen(prog, u) || (t.kind === 'applied' && !appliedReady(prog, u))) return false;
        return (first[k] = true);
      });
      return list.length ? weighted(preferNewUnit(list)) : null;
    }
    function pickReinforce(f) {
      var ok = free(f);
      var ms = preferNewUnit(mistakes.slice().reverse().map(function (s) { return SD.TYPE_BY_SLOT[s]; }).filter(function (t) { return ok.indexOf(t) >= 0; }));
      if (ms.length) return ms[0];
      var learning = preferNewUnit(ok.filter(function (t) { return seen(t) && !SD.isMastered(prog, t); }));
      if (learning.length) {
        var minOk = Math.min.apply(null, learning.map(function (t) { return prog[t.slot].ok || 0; }));
        return rng.pick(learning.filter(function (t) { return (prog[t.slot].ok || 0) === minOk; }));
      }
      return null;
    }
    function pickReview(f) { // しょうか した あとの ふくしゅう：さいごに やった ひが ふるい ものから
      var done = preferNewUnit(free(f).filter(seen));
      if (!done.length) return null;
      done.sort(function (a, b) { var x = prog[a.slot].last || '', y = prog[b.slot].last || ''; return x < y ? -1 : x > y ? 1 : 0; });
      return rng.pick(done.slice(0, Math.max(3, Math.ceil(done.length / 4))));
    }
    function pick(f, mode) {
      var t = mode === 'new' ? (pickNew(f) || pickReinforce(f)) : (pickReinforce(f) || pickNew(f));
      if (!t) t = pickReview(f);
      if (!t) { // どれも ない ときは その なかまから ランダム
        var any = free(f).filter(function (x) { return unitOpen(prog, UNIT_BY_KEY[x.unit]); });
        var ready = any.filter(function (x) { return x.kind !== 'applied' || appliedReady(prog, UNIT_BY_KEY[x.unit]); });
        t = weighted(preferNewUnit(ready.length ? ready : any));
      }
      chosen.push(t.slot); usedUnit[t.unit] = true;
      return { slot: t.slot, kind: t.kind, isNew: !seen(t) };
    }
    var out = SD.DAILY_UNITS.map(function (k, i) {
      return pick(function (t) { return t.unit === k; }, (dayNo + i) % 3 === 0 ? 'again' : 'new');
    });
    function other(kind) { return function (t) { return t.kind === kind && SD.DAILY_UNITS.indexOf(t.unit) < 0; }; }
    out.push(pick(other('basic'), 'new'), pick(other('basic'), 'again'), pick(other('applied'), dayNo % 3 === 0 ? 'again' : 'new'));
    out = rng.shuffle(out);
    return out.filter(function (x) { return x.kind === 'basic'; }).concat(out.filter(function (x) { return x.kind === 'applied'; }));
  };

  /* もんだいを つくる */
  SD.makeQ = function (slot, seed) {
    var p = parseSlot(slot);
    var g = SD.GEN[p.key];
    var q = g.fn(SD.makeRng(seed), p.lv);
    var t = SD.typeOf(slot);
    q.slot = normSlot(slot); q.key = p.key; q.unit = g.unit; q.est = g.est; q.kind = t ? t.kind : 'basic';
    return q;
  };
  SD.buildDay = function (picks, dayNo, attempt) {
    return picks.map(function (pk, i) {
      var q = SD.makeQ(pk.slot, 'D' + dayNo + '-' + (attempt || 0) + '-' + i);
      q.isNew = pk.isNew;
      return q;
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
