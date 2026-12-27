/* さんすうドリル 4ねんせい — 共通の道具（乱数・日付・表記・選択肢） */
(function (global) {
  'use strict';
  var SD = global.SD = global.SD || {};

  /* ---------- 乱数（シード付き） ---------- */
  function hashStr(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function makeRng(seed) {
    var f = mulberry32(typeof seed === 'number' ? seed : hashStr(String(seed)));
    return {
      next: f,
      int: function (lo, hi) { return lo + Math.floor(f() * (hi - lo + 1)); },
      pick: function (arr) { return arr[Math.floor(f() * arr.length)]; },
      chance: function (p) { return f() < p; },
      shuffle: function (arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) {
          var j = Math.floor(f() * (i + 1));
          var t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
      }
    };
  }
  SD.hashStr = hashStr;
  SD.makeRng = makeRng;

  /* ---------- 日付 ---------- */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  SD.dateKey = function (d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  };
  SD.dayNumber = function (k) {
    var p = k.split('-');
    return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
  };
  SD.addDays = function (k, n) {
    var p = k.split('-');
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
    return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
  };
  SD.WEEK = ['にち', 'げつ', 'か', 'すい', 'もく', 'きん', 'ど'];
  SD.dateLabel = function (k) { // "1がつ5にち（げつ）"
    var p = k.split('-');
    var w = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay();
    return (+p[1]) + 'がつ' + (+p[2]) + 'にち（' + SD.WEEK[w] + '）';
  };

  /* ---------- 数の整形 ---------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  SD.gcd = gcd;
  // 3けたごとの カンマ（大きい数を 読みやすく）
  SD.comma = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  // 小数を きれいに（誤差を けす）
  SD.dec = function (x, digits) {
    var d = digits === undefined ? 3 : digits;
    var s = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s;
  };
  // 大きい数を「3おく5000まん」の ように
  SD.bigWords = function (n) {
    // n は 数（Number で あつかえる 範囲）か 文字列
    var s = String(n);
    var units = ['', 'まん', 'おく', 'ちょう'];
    var out = '';
    var groups = [];
    while (s.length > 0) { groups.unshift(s.slice(-4)); s = s.slice(0, -4); }
    for (var i = 0; i < groups.length; i++) {
      var g = parseInt(groups[i], 10);
      var u = units[groups.length - 1 - i];
      if (g > 0) out += g + u;
    }
    return out || '0';
  };

  /* ---------- 表記：{漢字|かな} を ふりがなに ---------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  SD.esc = esc;
  var NAME_KEY = 'sansu4.name';
  SD.getName = function () {
    var n = '';
    try { n = (global.localStorage && global.localStorage.getItem(NAME_KEY)) || ''; } catch (e) { n = ''; }
    return n || (SD.CONFIG && SD.CONFIG.DEFAULT_NAME) || '';
  };
  SD.setName = function (n) {
    try { if (n) global.localStorage.setItem(NAME_KEY, n); else global.localStorage.removeItem(NAME_KEY); } catch (e) { /* むし */ }
  };
  function withName(s) { return String(s).replace(/\{NAME\}/g, SD.getName() || 'きみ'); }
  SD.withName = withName;

  // 分数の表記： "3/5" は たて書きの 分数、"2_1/3" は 帯分数（2と 3ぶんの1）
  function fracHtml(n, d) {
    return '<span class="fr"><span class="fr-n">' + n + '</span><span class="fr-d">' + d + '</span></span>';
  }
  function mathHtml(html) {
    return html
      .replace(/(\d+)_(\d+)\/(\d+)/g, function (_, w, n, d) { return '<span class="mx">' + w + '</span>' + fracHtml(n, d); })
      .replace(/(\d+)\/(\d+)/g, function (_, n, d) { return fracHtml(n, d); });
  }
  SD.ruby = function (s) {
    var h = esc(withName(s)).replace(/\{([^|{}]+)\|([^{}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>');
    return mathHtml(h).replace(/\n/g, '<br>');
  };
  SD.plain = function (s) { // ふりがな記法を かなに
    return withName(s).replace(/\{([^|{}]+)\|([^{}]+)\}/g, '$2');
  };
  // 読み上げ用の 文
  SD.speech = function (s) {
    return SD.plain(s)
      .replace(/(\d+)_(\d+)\/(\d+)/g, '$1と $3ぶんの$2')
      .replace(/(\d+)\/(\d+)/g, '$2ぶんの$1')
      .replace(/cm²/g, 'へいほうセンチメートル').replace(/km²/g, 'へいほうキロメートル').replace(/m²/g, 'へいほうメートル')
      .replace(/cm³/g, 'りっぽうセンチメートル')
      .replace(/km/g, 'キロメートル').replace(/cm/g, 'センチメートル').replace(/mm/g, 'ミリメートル')
      .replace(/kg/g, 'キログラム').replace(/(\d)\s*g/g, '$1グラム').replace(/(\d)\s*m(?![a-zA-Z])/g, '$1メートル')
      .replace(/(\d)\s*L/g, '$1リットル').replace(/(\d)\s*a(?![a-zA-Z])/g, '$1アール').replace(/ha/g, 'ヘクタール')
      .replace(/°/g, 'ど').replace(/×/g, ' かける ').replace(/÷/g, ' わる ').replace(/＋|\+/g, ' たす ')
      .replace(/−|－/g, ' ひく ').replace(/＝|=/g, ' は ').replace(/□/g, 'しかく').replace(/○/g, 'まる')
      .replace(/,(?=\d{3})/g, '');
  };
  SD.fmtAnswer = function (s) { return SD.ruby(String(s)); };

  /* ---------- 選択肢づくり ---------- */
  SD.makeChoices = function (rng, answer, wrongs, opts) {
    opts = opts || {};
    var n = opts.n || 4;
    var ans = String(answer);
    var same = opts.equal || function (x) { return x === ans; };
    var out = [];
    function add(x) {
      if (x === null || x === undefined) return;
      x = String(x);
      if (x === ans || same(x)) return;
      if (out.indexOf(x) >= 0) return;
      out.push(x);
    }
    for (var i = 0; i < wrongs.length && out.length < n - 1; i++) add(wrongs[i]);
    var guard = 0;
    while (out.length < n - 1 && opts.fill && guard++ < 80) add(opts.fill(rng));
    out.push(ans);
    return opts.keepOrder ? out : rng.shuffle(out);
  };
})(typeof window !== 'undefined' ? window : globalThis);
