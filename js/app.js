/* さんすうドリル 4ねんせい — がめんの うごき */
(function (global) {
  'use strict';
  var SD = global.SD;
  var $ = function (id) { return document.getElementById(id); };
  var pct = function (x) { return Math.round(x * 100); };

  /* ---------- きろく（localStorage） ----------
     prog: { slot: {seen, ok, last} }  しゅるいごとの きろく
     days: [{no, date, score, sec, slots}]  おわった ひ
     cur:  {no, picks}  いま やっている ひの 5もん（とちゅうで やめても おなじ もんだい）
     mistakes: [slot]  まちがえた しゅるい（あたらしい じゅん） */
  var KEY = 'sansu4.v2';
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.prog) return s; } catch (e) { /* むし */ }
    return { prog: {}, days: [], cur: null, mistakes: [] };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* むし */ } }
  var st = load();
  var today = function () { return SD.dateKey(); };
  function doneToday() { return st.days.filter(function (d) { return d.date === today(); }).length; }

  /* ---------- がめんの きりかえ ---------- */
  var screens = ['home', 'log', 'quiz', 'result'];
  function show(name) {
    screens.forEach(function (s) { $('screen-' + s).hidden = (s !== name); });
    window.scrollTo(0, 0);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-back]'), function (b) { b.onclick = renderHome; });

  function bar(x, cls) { return '<span class="mini-bar ' + (cls || '') + '"><span style="width:' + pct(x) + '%"></span></span>'; }

  /* ---------- ホーム ---------- */
  function greeting() {
    var h = new Date().getHours();
    return h < 10 ? 'おはよう' : h < 17 ? 'こんにちは' : 'こんばんは';
  }
  function renderHome() {
    var name = SD.getName() || 'きみ';
    $('today-label').textContent = SD.dateLabel(today());
    $('home-daruma').src = SD.CONFIG.DARUMA_IMAGE;
    $('name-label').textContent = SD.getName() || '（なし）';
    var cov = SD.totalCov(st.prog), exp = SD.expectedCov(today());
    var dayNo = st.days.length + 1;
    var dt = doneToday();
    $('start-title').textContent = dt ? 'もう 5もん やる' : 'きょうの 5もん（' + dayNo + 'にちめ）';
    $('start-sub').innerHTML = 'ぶんすう 1もん ＋ めんせき 1もん ＋ いろいろ 3もん・' + SD.CONFIG.GOAL_MIN + 'ふん くらい';
    $('btn-start').classList.toggle('done', !!dt);

    var msg;
    if (cov >= 0.999) msg = name + '、4ねんせいの さんすうの もんだいを ぜんぶ しょうか したよ！ すごい！ これからは ふくしゅうの もんだいが でるよ。';
    else if (dt) msg = name + '、きょうの 5もんは おわったね！ えらい！ もっと やりたい ときは、もう 5もん できるよ。';
    else if (!st.days.length) msg = greeting() + '、' + name + '！ まいにち 5もん、16この たんげんから いろいろな もんだいが でるよ。いっしょに がんばろう！';
    else msg = greeting() + '、' + name + '！ きょうも 5もん がんばろう。まだ やって いない もんだいが ちゅうしんに でるよ。';
    $('home-bubble').innerHTML = SD.ruby(msg);

    $('total-cov').textContent = pct(cov) + '%';
    $('total-bar').style.width = pct(cov) + '%';
    var started = SD.dayNumber(today()) >= SD.dayNumber(SD.START);
    $('goal-mark').hidden = !started || exp >= 1;
    $('goal-mark').style.left = pct(exp) + '%';
    var pace;
    if (!started) pace = '1がつ1にちから 3がつ31にちまでに、ぜんぶ 100% が めあて だよ。';
    else if (exp >= 1) pace = cov >= 0.999 ? 'ぜんぶ おわり！ よく がんばったね。' : 'よていの ひは すぎたけど、のこりも じぶんの ペースで やろう。';
    else if (cov >= exp) pace = 'きょうの めあては ' + pct(exp) + '%。よていより すすんで いるよ！';
    else pace = 'きょうの めあては ' + pct(exp) + '%（たての せん）。あせらず まいにち つづけよう。';
    $('pace').innerHTML = SD.ruby(pace);

    $('unit-mini').innerHTML = SD.UNITS.map(function (u, i) {
      var c = SD.unitCov(st.prog, u);
      return '<div class="um-row' + (c >= 0.999 ? ' done' : '') + '"><span class="um-name">' + u.icon + ' ' + (i + 1) + '. ' + SD.ruby(u.name) + '</span>' + bar(c) + '<span class="um-pct">' + (c >= 0.999 ? '✅' : pct(c) + '%') + '</span></div>';
    }).join('');
    var mc = st.mistakes.length;
    $('miss-count').textContent = mc ? '（' + Math.min(mc, 99) + '）' : '';
    $('btn-miss').disabled = !mc;
    show('home');
  }

  $('btn-start').onclick = function () { startDay(); };
  $('btn-log').onclick = renderLog;
  $('btn-miss').onclick = startMistakes;
  $('btn-name').onclick = function () {
    var n = prompt('なまえを いれてね（からに すると「' + SD.CONFIG.DEFAULT_NAME + '」に もどるよ）', SD.getName());
    if (n === null) return;
    SD.setName(n.trim().slice(0, 12));
    renderHome();
  };

  /* ---------- きろく ---------- */
  function renderLog() {
    var html = '';
    if (!st.days.length) html = '<p class="list-note">まだ きろくが ないよ。きょうの 5もんから はじめよう！</p>';
    st.days.slice().reverse().forEach(function (d) {
      html += '<div class="log-row"><span class="lg-date">' + SD.esc(SD.dateLabel(d.date)) + '</span><span class="lg-body"><b>' + d.no + 'にちめ</b> ' + d.score + '/5 せいかい・' + Math.floor(d.sec / 60) + 'ふん</span><span class="lg-cov">' + pct(d.cov || 0) + '%</span></div>';
    });
    $('log-list').innerHTML = html;
    show('log');
  }

  /* ---------- もんだい ---------- */
  var S = null; // いまの セッション
  var timerId = null;

  function startDay() {
    var no = st.days.length + 1;
    // まえの 版で えらんだ とちゅうの 5もんに ぶんすう・めんせきが ない ときは えらびなおす（きろくは そのまま）
    if (!st.cur || st.cur.no !== no || !SD.hasDaily(st.cur.picks)) {
      st.cur = { no: no, picks: SD.pickDay(st.prog, st.mistakes, no) };
      save();
    }
    var qs = SD.buildDay(st.cur.picks, no, 0);
    S = { mode: 'day', no: no, qs: qs, i: 0, results: [], t0: Date.now() };
    beginQuiz();
  }
  function startMistakes() {
    if (!st.mistakes.length) return;
    var ms = st.mistakes.slice(-5).reverse();
    var seed = 'M' + Date.now();
    var qs = ms.map(function (s, i) { return SD.makeQ(s, seed + '-' + i); });
    S = { mode: 'miss', qs: qs, i: 0, results: [], t0: Date.now() };
    beginQuiz();
  }
  function beginQuiz() {
    show('quiz');
    clearInterval(timerId);
    timerId = setInterval(tick, 1000);
    tick();
    renderQ();
  }
  function tick() {
    if (!S) return;
    var s = Math.floor((Date.now() - S.t0) / 1000);
    $('timer').textContent = Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
    $('timer').className = 'timer' + (s > SD.CONFIG.GOAL_MIN * 60 ? ' over' : '');
  }
  $('btn-quit').onclick = function () {
    if (confirm('とちゅうで やめる？（つぎは おなじ 5もんを さいしょから やるよ）')) { stopSpeech(); clearInterval(timerId); S = null; renderHome(); }
  };

  function renderDots() {
    var h = '';
    for (var i = 0; i < S.qs.length; i++) {
      var r = S.results[i];
      h += '<span class="dot' + (i === S.i ? ' cur' : '') + (S.qs[i].kind === 'applied' ? ' app' : '') + (r === true ? ' ok' : r === false ? ' ng' : '') + '"></span>';
    }
    $('dots').innerHTML = h;
  }

  var inputState = null;
  function renderQ() {
    var q = S.qs[S.i];
    renderDots();
    var u = SD.unitOf(q.unit);
    $('chip-kind').textContent = q.kind === 'applied' ? 'おうよう' : 'かんたん';
    $('chip-kind').className = 'chip chip-kind ' + q.kind;
    $('chip-unit').innerHTML = SD.ruby(u.icon + ' ' + u.name);
    $('chip-new').hidden = !q.isNew;
    $('q-text').innerHTML = SD.ruby(q.text);
    $('q-fig').innerHTML = q.fig || '';
    $('feedback').hidden = true;
    $('memo').hidden = true;
    clearMemo();
    q.t0 = Date.now();
    var area = $('answer-area');
    if (q.input) {
      inputState = { vals: q.input === 'qr' ? ['', ''] : [''], cur: 0 };
      var boxes = q.input === 'qr'
        ? '<div class="ans-line"><span class="ans-box" data-i="0"></span><span class="ans-word">あまり</span><span class="ans-box" data-i="1"></span></div>'
        : '<div class="ans-line"><span class="ans-box" data-i="0"></span><span class="ans-word">' + SD.ruby(q.suffix || '') + '</span></div>';
      var keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '⌫'];
      area.innerHTML = boxes + '<div class="keypad">' + keys.map(function (k) { return '<button class="key" data-k="' + k + '">' + k + '</button>'; }).join('') + '</div>' +
        '<button class="big-btn answer" id="btn-answer">こたえる</button>';
      Array.prototype.forEach.call(area.querySelectorAll('.ans-box'), function (b) {
        b.onclick = function () { inputState.cur = +b.getAttribute('data-i'); paintBoxes(); };
      });
      Array.prototype.forEach.call(area.querySelectorAll('.key'), function (b) {
        b.onclick = function () { press(b.getAttribute('data-k')); };
      });
      $('btn-answer').onclick = submitInput;
      paintBoxes();
    } else {
      area.innerHTML = '<div class="choices' + (q.choiceHtml ? ' pics' : '') + '">' + q.choices.map(function (c, i) {
        var inner = q.choiceHtml ? '<span class="pic-label">' + SD.esc(c) + '</span>' + q.choiceHtml[c] : SD.fmtAnswer(c);
        return '<button class="choice" data-i="' + i + '">' + inner + '</button>';
      }).join('') + '</div>';
      Array.prototype.forEach.call(area.querySelectorAll('.choice'), function (b) {
        b.onclick = function () { answer(q.choices[+b.getAttribute('data-i')], b); };
      });
    }
  }
  function paintBoxes() {
    Array.prototype.forEach.call(document.querySelectorAll('.ans-box'), function (b) {
      var i = +b.getAttribute('data-i');
      b.textContent = inputState.vals[i] || (S.qs[S.i].input === 'qr' && i === 0 ? 'こたえ' : '');
      b.className = 'ans-box' + (i === inputState.cur ? ' cur' : '') + (inputState.vals[i] ? '' : ' empty');
    });
  }
  function press(k) {
    var v = inputState.vals[inputState.cur];
    if (k === '⌫') v = v.slice(0, -1);
    else if (k === '.') { if (v.indexOf('.') < 0) v = (v || '0') + '.'; }
    else if (v.replace('.', '').length < 14) v = (v === '0' ? '' : v) + k;
    inputState.vals[inputState.cur] = v;
    paintBoxes();
  }
  function sameNum(a, b) { return a !== '' && !isNaN(+a) && Math.abs(+a - +b) < 1e-9; }
  function submitInput() {
    var q = S.qs[S.i];
    if (q.input === 'qr') {
      if (inputState.vals[0] === '') { inputState.cur = 0; paintBoxes(); return; }
      if (inputState.vals[1] === '') { inputState.cur = 1; paintBoxes(); return; }
      var ok = sameNum(inputState.vals[0], q.qr[0]) && sameNum(inputState.vals[1], q.qr[1]);
      finish(ok, inputState.vals[0] + ' あまり ' + inputState.vals[1]);
    } else {
      if (inputState.vals[0] === '') return;
      finish(sameNum(inputState.vals[0], q.answer), inputState.vals[0] + (q.suffix || ''));
    }
  }
  function answer(c, btn) {
    var q = S.qs[S.i];
    var ok = c === q.answer;
    Array.prototype.forEach.call(document.querySelectorAll('.choice'), function (b) {
      b.disabled = true;
      if (q.choices[+b.getAttribute('data-i')] === q.answer) b.classList.add('right');
    });
    if (!ok) btn.classList.add('wrong');
    finish(ok, c);
  }
  function finish(ok, given) {
    var q = S.qs[S.i];
    stopSpeech();
    S.results[S.i] = ok;
    renderDots();
    if (q.input) {
      $('answer-area').querySelector('.keypad').remove();
      $('btn-answer').remove();
    }
    var ans = q.input === 'qr' ? q.qr[0] + ' あまり ' + q.qr[1] : q.answer + (q.input ? (q.suffix || '') : '');
    var fb = $('feedback');
    fb.hidden = false;
    fb.className = 'feedback ' + (ok ? 'ok' : 'ng');
    fb.innerHTML = '<div class="fb-head">' + (ok ? '⭕ せいかい！' : '❌ おしい！') + '</div>' +
      (ok ? '' : '<div class="fb-ans">' + (q.input ? 'きみの こたえ：' + SD.fmtAnswer(given) + '<br>' : '') + 'せいかいは <b>' + (q.choiceHtml ? SD.esc(ans) : SD.fmtAnswer(ans)) + '</b></div>') +
      '<div class="fb-ex"><div class="fb-ex-title">💡 かいせつ</div><ul>' + q.explain.map(function (e) { return '<li>' + SD.ruby(e) + '</li>'; }).join('') + '</ul></div>' +
      '<button class="big-btn main" id="btn-next">' + (S.i < S.qs.length - 1 ? 'つぎの もんだいへ' : 'けっかを みる') + '</button>';
    $('btn-next').onclick = next;
    setTimeout(function () { fb.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
  }
  function next() {
    if (S.i < S.qs.length - 1) { S.i++; renderQ(); window.scrollTo(0, 0); return; }
    showResult();
  }

  /* ---------- けっかと きろく ---------- */
  function commit() { // こたえを きろくに いれる（さいごまで やった ときだけ）
    var before = {};
    SD.UNITS.forEach(function (u) { before[u.key] = SD.unitCov(st.prog, u); });
    if (S.test) return before;
    S.qs.forEach(function (q, i) {
      var ok = S.results[i];
      var r = st.prog[q.slot] || (st.prog[q.slot] = { seen: 0, ok: 0 });
      r.seen++; if (ok) r.ok++; r.last = today();
      st.mistakes = st.mistakes.filter(function (m) { return m !== q.slot; });
      if (!ok) st.mistakes.push(q.slot);
    });
    if (st.mistakes.length > 30) st.mistakes = st.mistakes.slice(-30);
    return before;
  }
  function showResult() {
    clearInterval(timerId);
    var score = S.results.filter(Boolean).length;
    var sec = Math.round((Date.now() - S.t0) / 1000);
    var name = SD.getName() || 'きみ';
    var before = commit();
    if (S.mode === 'day') {
      st.days.push({ no: S.no, date: today(), score: score, sec: sec, slots: S.qs.map(function (q) { return q.slot; }), cov: SD.totalCov(st.prog) });
      st.cur = null;
    }
    if (!S.test) save();
    $('result-daruma').src = SD.CONFIG.DARUMA_IMAGE;
    $('result-title').textContent = S.mode === 'day' ? S.no + 'にちめ おわり！' : 'れんしゅう おわり！';
    $('result-score').innerHTML = '<b>' + score + '</b> / ' + S.qs.length + 'もん せいかい';
    $('result-time').textContent = 'かかった じかん：' + Math.floor(sec / 60) + 'ふん' + (sec % 60) + 'びょう';
    var msg = score === S.qs.length ? name + '、ぜんもん せいかい！ すごいね！' : score >= 3 ? name + '、よく できたね！ まちがえた もんだいは、また でて くるよ。' : name + '、むずかしかったね。かいせつを よんで、また ちょうせん しよう！';
    if (SD.totalCov(st.prog) >= 0.999) msg = name + '、4ねんせいの さんすうの もんだいを ぜんぶ しょうか したよ！ 🎉';
    else if (S.mode === 'day') msg += ' あしたも、まだ やって いない もんだいが ちゅうしんに でるよ。';
    $('result-msg').innerHTML = SD.ruby(msg);
    $('result-list').innerHTML = '<ol class="res-list">' + S.qs.map(function (q, i) {
      return '<li>' + (S.results[i] ? '⭕' : '❌') + ' <span class="tag ' + q.kind + '">' + (q.kind === 'applied' ? 'おうよう' : 'かんたん') + '</span> ' + SD.ruby(SD.unitOf(q.unit).name) + '</li>';
    }).join('') + '</ol>';
    // きょう ふえた しょうかりつ
    var touched = [];
    S.qs.forEach(function (q) { if (touched.indexOf(q.unit) < 0) touched.push(q.unit); });
    $('result-cov').innerHTML = '<h3 class="rc-title">しょうかりつ</h3>' + touched.map(function (k) {
      var u = SD.unitOf(k), a = before[k], b = SD.unitCov(st.prog, u);
      return '<div class="um-row"><span class="um-name">' + u.icon + ' ' + SD.ruby(u.name) + '</span>' + bar(b) + '<span class="um-pct">' + pct(a) + '→' + pct(b) + '%</span></div>';
    }).join('') + '<div class="um-row total"><span class="um-name">ぜんぶ</span>' + bar(SD.totalCov(st.prog)) + '<span class="um-pct">' + pct(SD.totalCov(st.prog)) + '%</span></div>';
    $('btn-again').onclick = function () { startDay(); };
    S = null;
    show('result');
  }
  $('btn-home').onclick = renderHome;

  /* ---------- よみあげ ---------- */
  function stopSpeech() { try { if (global.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* むし */ } }
  $('btn-say').onclick = function () {
    if (!global.speechSynthesis) { alert('この たんまつでは よみあげが つかえないよ'); return; }
    stopSpeech();
    var q = S.qs[S.i];
    var u = new SpeechSynthesisUtterance(SD.speech(q.text));
    u.lang = 'ja-JP'; u.rate = 0.9;
    var v = speechSynthesis.getVoices().filter(function (x) { return /ja/i.test(x.lang); })[0];
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  };

  /* ---------- メモ（てがき） ---------- */
  var cv = $('memo-canvas'), ctx = cv.getContext('2d'), drawing = false, last = null;
  function sizeMemo() {
    var w = cv.parentNode.clientWidth || 320, ratio = global.devicePixelRatio || 1;
    cv.width = w * ratio; cv.height = 300 * ratio;
    cv.style.width = w + 'px'; cv.style.height = '300px';
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1f2a44';
  }
  function clearMemo() { ctx.clearRect(0, 0, cv.width, cv.height); }
  function pos(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  cv.addEventListener('pointerdown', function (e) { drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId); e.preventDefault(); });
  cv.addEventListener('pointermove', function (e) {
    if (!drawing) return;
    var p = pos(e);
    ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
    last = p; e.preventDefault();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { cv.addEventListener(ev, function () { drawing = false; }); });
  $('btn-memo').onclick = function () {
    var m = $('memo');
    m.hidden = !m.hidden;
    if (!m.hidden) sizeMemo();
  };
  $('memo-clear').onclick = clearMemo;

  /* ---------- はじめる ---------- */
  // index.html#test=しゅるい（例 #test=frac_add:3）で その しゅるいを 5もん ためせる（かくにん用。きろくには のこらない）
  var mt = /#test=([\w:]+)/.exec(location.hash);
  if (mt && SD.typeOf(mt[1])) {
    var qs = [0, 1, 2, 3, 4].map(function (i) { var q = SD.makeQ(mt[1], 'test-' + i); return q; });
    S = { mode: 'miss', qs: qs, i: 0, results: [], t0: Date.now(), test: true };
    beginQuiz();
  } else renderHome();
})(window);
