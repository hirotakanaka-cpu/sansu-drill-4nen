/* さんすうドリル 4ねんせい — 3かげつの がくしゅう よてい（1がつ1にち〜3がつ31にち・90かい）
   1かいは 5もん。たんげんの もんだい 4もん ＋ まえに ならった たんげんの ふくしゅう 1もん。
   7かいごとに「ふくしゅうの ひ」、さいごの 2かいは「まとめテスト」。 */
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
      ['big_mul3:2', 'big_add:2', 'big_place:2', 'big_10x:2', 'big_mul0']] },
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
      ['area_word', 'area_word', 'area_L', 'area_unit']] },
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
      ['frac_add:3', 'frac_add:3', 'frac_sub:3', 'frac_sub:3']] },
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

  var FINALS = [
    ['big_mul3:1', 'div1_3d:2', 'dec_sub:2', 'div2_basic:3', 'area_L'],
    ['frac_add:3', 'decdiv:2', 'quad_angle', 'round_place:2', 'rule_order:3']
  ];

  /* よていを つくる */
  function buildPlan() {
    var plan = [];
    var queue = [];
    SD.UNITS.forEach(function (u) {
      u.days.forEach(function (d, i) { queue.push({ unit: u.key, day: i + 1, of: u.days.length, slots: d }); });
    });
    var total = 90, n = 1, qi = 0;
    while (n <= total) {
      var item;
      if (n > total - FINALS.length) {
        var fi = n - (total - FINALS.length) - 1;
        item = { type: 'final', title: 'まとめテスト ' + (fi + 1), slots: FINALS[fi] };
      } else if (n % 7 === 0 || qi >= queue.length) {
        // それまでに ならった たんげんから
        var lastUnit = queue[Math.max(0, qi - 1)].unit;
        var learned = SD.UNITS.slice(0, UNIT_BY_KEY[lastUnit].index + 1);
        item = { type: 'review', title: 'ふくしゅうの ひ', learned: learned.map(function (u) { return u.key; }) };
      } else {
        var c = queue[qi++];
        item = { type: 'lesson', unit: c.unit, day: c.day, of: c.of, title: UNIT_BY_KEY[c.unit].name, slots: c.slots.slice() };
      }
      item.no = n;
      item.date = SD.addDays(SD.START, n - 1);
      plan.push(item);
      n++;
    }
    return plan;
  }
  SD.PLAN = buildPlan();

  function parseSlot(s) { var p = s.split(':'); return { key: p[0], lv: p[1] ? +p[1] : 1 }; }
  SD.parseSlot = parseSlot;

  /* その かいの 5もんの なかみ（ジェネレータ名の リスト） */
  SD.lessonSlots = function (no, mistakes) {
    var it = SD.PLAN[no - 1];
    var rng = SD.makeRng('slots-' + no);
    var slots;
    if (it.type === 'lesson') {
      slots = it.slots.slice(0, 4);
      if (it.slots.length >= 5) slots.push(it.slots[4]);
      else {
        // まえの たんげんから 1もん（じゅんばんに まわす）
        var ui = UNIT_BY_KEY[it.unit].index;
        var prev = SD.UNITS.slice(0, ui);
        var pu = prev[(no * 7) % prev.length];
        // ちかい たんげんを すこし おおめに
        if (rng.chance(0.4) && ui > 1) pu = prev[ui - 1 - rng.int(0, Math.min(1, ui - 1))];
        slots.push(rng.pick(pu.review));
      }
    } else if (it.type === 'review') {
      var learned = it.learned.map(function (k) { return UNIT_BY_KEY[k]; });
      // さいきんの 2たんげんから 3もん、それより まえから 2もん
      var recent = learned.slice(-2), older = learned.slice(0, -2);
      if (!older.length) older = recent;
      slots = [rng.pick(rng.pick(recent).review), rng.pick(rng.pick(recent).review), rng.pick(rng.pick(recent).review), rng.pick(rng.pick(older).review), rng.pick(rng.pick(older).review)];
      // まちがえた もんだいを 2もんまで いれる
      if (mistakes && mistakes.length) {
        var ms = mistakes.slice(-6).reverse();
        var used = 0;
        for (var i = 0; i < ms.length && used < 2; i++) {
          if (slots.indexOf(ms[i]) < 0 && SD.GEN[parseSlot(ms[i]).key]) { slots[used] = ms[i]; used++; }
        }
      }
    } else {
      slots = it.slots.slice();
    }
    return slots;
  };

  /* その かいの もんだいを つくる（attempt: なんかいめ。0なら きまった もんだい） */
  SD.buildLesson = function (no, attempt, mistakes) {
    var slots = SD.lessonSlots(no, mistakes);
    return slots.map(function (s, i) { return SD.makeQ(s, 'L' + no + '-' + (attempt || 0) + '-' + i); });
  };
  SD.makeQ = function (slot, seed) {
    var p = parseSlot(slot);
    var g = SD.GEN[p.key];
    var q = g.fn(SD.makeRng(seed), p.lv);
    q.slot = slot; q.key = p.key; q.unit = g.unit; q.est = g.est;
    return q;
  };
})(typeof window !== 'undefined' ? window : globalThis);
