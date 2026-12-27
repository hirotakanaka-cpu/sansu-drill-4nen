/* さんすうドリル 4ねんせい — がめんの うごき */
(function (global) {
  'use strict';
  var SD = global.SD;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- きろく（localStorage） ---------- */
  var KEY = 'sansu4.v1';
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.lessons) return s; } catch (e) { /* むし */ }
    return { lessons: {}, mistakes: [] };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* むし */ } }
  var st = load();

  function doneCount() { return Object.keys(st.lessons).length; }
  function nextLesson() {
    for (var i = 1; i <= SD.PLAN.length; i++) if (!st.lessons[i]) return i;
    return null;
  }
  function todayPlanNo() { // きょうの よていの かい（1〜90）
    var d = SD.dayNumber(SD.dateKey()) - SD.dayNumber(SD.START) + 1;
    return d;
  }

  /* ---------- がめんの きりかえ ---------- */
  var screens = ['home', 'plan', 'units', 'quiz', 'result'];
  function show(name) {
    screens.forEach(function (s) { $('screen-' + s).hidden = (s !== name); });
    window.scrollTo(0, 0);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-back]'), function (b) { b.onclick = renderHome; });

  /* ---------- ホーム ---------- */
  function greeting() {
    var h = new Date().getHours();
    return h < 10 ? 'おはよう' : h < 17 ? 'こんにちは' : 'こんばんは';
  }
  function itemLabel(it) {
    if (it.type === 'lesson') return SD.unitOf(it.unit).icon + ' ' + it.title + '（' + it.day + 'にちめ）';
    if (it.type === 'review') return '🌟 ' + it.title;
    return '🏆 ' + it.title;
  }
  function renderHome() {
    var name = SD.getName() || 'きみ';
    $('today-label').textContent = SD.dateLabel(SD.dateKey());
    $('home-daruma').src = SD.CONFIG.DARUMA_IMAGE;
    $('name-label').textContent = SD.getName() || '（なし）';
    var nx = nextLesson();
    var dc = doneCount();
    $('done-count').textContent = dc + ' / ' + SD.PLAN.length + 'かい';
    $('done-bar').style.width = (dc / SD.PLAN.length * 100) + '%';
    var tp = todayPlanNo();
    var msg, pace = '';
    if (nx === null) {
      $('start-title').textContent = 'ぜんぶ おわったよ！ 🎉';
      $('start-sub').textContent = 'すきな かいを えらんで もういちど できるよ';
      $('btn-start').onclick = renderPlan;
      msg = name + '、90かい ぜんぶ おわったね！ 4ねんせいの さんすうを ひととおり べんきょう できたよ。すごい！';
    } else {
      var it = SD.PLAN[nx - 1];
      $('start-title').textContent = 'だい ' + nx + 'かい を はじめる';
      $('start-sub').innerHTML = SD.ruby(itemLabel(it)) + '<br>5もん・' + SD.CONFIG.GOAL_MIN + 'ふん くらい';
      $('btn-start').onclick = function () { startLesson(nx, 0); };
      if (tp < 1) {
        msg = greeting() + '、' + name + '！ 1がつ1にちから まいにち 1かいずつ すすめると、3がつの おわりに 4ねんせいの さんすうが ぜんぶ おわるよ。ためしに はじめても いいよ。';
      } else {
        msg = greeting() + '、' + name + '！ きょうも 5もん、いっしょに がんばろう。';
        var diff = Math.min(tp, SD.PLAN.length) - (nx - 1);
        if (tp > SD.PLAN.length) pace = 'よていの ひは すぎたけど、のこりも じぶんの ペースで やろう。';
        else if (diff <= 0) pace = 'よていより ' + (1 - diff) + 'かい すすんで いるよ！ きょうの ぶんは おわり。もっと やっても いいよ。';
        else if (diff === 1) pace = 'きょうの よていは だい ' + tp + 'かい。ちょうど いい ペース だよ。';
        else pace = 'きょうの よていは だい ' + tp + 'かい。' + (diff - 1) + 'かい ぶん おくれて いるけど、あせらなくて だいじょうぶ。';
        if (diff <= 0) msg = name + '、きょうの ぶんは もう おわって いるよ。えらい！';
      }
    }
    $('home-bubble').innerHTML = SD.ruby(msg);
    $('pace').innerHTML = SD.ruby(pace);
    $('pace').hidden = !pace;
    var mc = st.mistakes.length;
    $('miss-count').textContent = mc ? '（' + Math.min(mc, 99) + '）' : '';
    $('btn-miss').disabled = !mc;
    show('home');
  }

  $('btn-plan').onclick = renderPlan;
  $('btn-units').onclick = renderUnits;
  $('btn-miss').onclick = startMistakes;
  $('btn-name').onclick = function () {
    var n = prompt('なまえを いれてね（からに すると「' + SD.CONFIG.DEFAULT_NAME + '」に もどるよ）', SD.getName());
    if (n === null) return;
    SD.setName(n.trim().slice(0, 12));
    renderHome();
  };

  /* ---------- よてい ---------- */
  function renderPlan() {
    var nx = nextLesson(), tp = todayPlanNo();
    var html = '', month = '';
    SD.PLAN.forEach(function (it) {
      var m = +it.date.split('-')[1];
      if (m + '' !== month) { month = m + ''; html += '<h3 class="month">' + m + 'がつ</h3>'; }
      var rec = st.lessons[it.no];
      var cls = 'plan-row' + (rec ? ' done' : '') + (it.no === nx ? ' next' : '') + (it.no === tp ? ' today' : '') + (it.type !== 'lesson' ? ' special' : '');
      html += '<button class="' + cls + '" data-no="' + it.no + '"><span class="pr-date">' + SD.esc(SD.dateLabel(it.date)) + '</span>' +
        '<span class="pr-title"><b>だい' + it.no + 'かい</b> ' + SD.ruby(itemLabel(it)) + '</span>' +
        '<span class="pr-mark">' + (rec ? '✅ ' + rec.score + '/5' : it.no === nx ? '▶︎' : '') + '</span></button>';
    });
    $('plan-list').innerHTML = html;
    Array.prototype.forEach.call(document.querySelectorAll('.plan-row'), function (b) {
      b.onclick = function () {
        var no = +b.getAttribute('data-no');
        if (st.lessons[no] || no === nx) { startLesson(no, st.lessons[no] ? (st.lessons[no].tries || 1) : 0); return; }
        if (confirm('だい' + no + 'かい は まだ さきの かい だよ。さきに やって みる？')) startLesson(no, 0);
      };
    });
    show('plan');
    var cur = document.querySelector('.plan-row.next') || document.querySelector('.plan-row.today');
    if (cur) setTimeout(function () { cur.scrollIntoView({ block: 'center' }); }, 30);
  }

  /* ---------- たんげん ---------- */
  function renderUnits() {
    var html = '';
    SD.UNITS.forEach(function (u, i) {
      var items = SD.PLAN.filter(function (it) { return it.unit === u.key; });
      var done = items.filter(function (it) { return st.lessons[it.no]; }).length;
      var first = items[0], last = items[items.length - 1];
      html += '<div class="unit-row' + (done === items.length ? ' done' : '') + '"><span class="ur-icon">' + u.icon + '</span><span class="ur-body"><b>' + (i + 1) + '. ' + SD.ruby(u.name) + '</b>' +
        '<small>' + SD.esc(SD.dateLabel(first.date).replace(/（.*/, '')) + ' 〜 ' + SD.esc(SD.dateLabel(last.date).replace(/（.*/, '')) + '・' + items.length + 'かい</small></span>' +
        '<span class="ur-mark">' + (done === items.length ? '✅' : done + '/' + items.length) + '</span></div>';
    });
    $('unit-list').innerHTML = html;
    show('units');
  }

  /* ---------- もんだい ---------- */
  var S = null; // いまの セッション
  var timerId = null;

  function startLesson(no, attempt) {
    var qs = SD.buildLesson(no, attempt, st.mistakes);
    S = { mode: 'lesson', no: no, attempt: attempt, qs: qs, i: 0, results: [], t0: Date.now() };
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
    if (confirm('とちゅうで やめる？（この かいは もういちど さいしょから だよ）')) { stopSpeech(); clearInterval(timerId); S = null; renderHome(); }
  };

  function renderDots() {
    var h = '';
    for (var i = 0; i < S.qs.length; i++) {
      var r = S.results[i];
      h += '<span class="dot' + (i === S.i ? ' cur' : '') + (r === true ? ' ok' : r === false ? ' ng' : '') + '"></span>';
    }
    $('dots').innerHTML = h;
  }

  var inputState = null;
  function renderQ() {
    var q = S.qs[S.i];
    renderDots();
    var u = SD.unitOf(q.unit);
    $('chip-unit').innerHTML = SD.ruby(u.icon + ' ' + u.name);
    $('chip-no').textContent = S.mode === 'miss' ? 'まちがえた もんだい' : 'だい' + S.no + 'かい ' + (S.i + 1) + 'もんめ';
    $('q-text').innerHTML = SD.ruby(q.text);
    $('q-fig').innerHTML = q.fig || '';
    $('feedback').hidden = true;
    $('memo').hidden = true;
    clearMemo();
    q.t0 = Date.now();
    var area = $('answer-area');
    area.hidden = false;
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
      b.textContent = inputState.vals[i] || (S.qs[S.i].input === 'qr' ? (i === 0 ? 'こたえ' : '') : '');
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
      var cc = q.choices[+b.getAttribute('data-i')];
      if (cc === q.answer) b.classList.add('right');
    });
    if (!ok) btn.classList.add('wrong');
    finish(ok, c);
  }
  function finish(ok, given) {
    var q = S.qs[S.i];
    stopSpeech();
    S.results[S.i] = ok;
    q.sec = Math.round((Date.now() - q.t0) / 1000);
    if (!ok) {
      st.mistakes = st.mistakes.filter(function (m) { return m !== q.slot; });
      st.mistakes.push(q.slot);
      if (st.mistakes.length > 30) st.mistakes = st.mistakes.slice(-30);
    } else if (S.mode === 'miss') {
      st.mistakes = st.mistakes.filter(function (m) { return m !== q.slot; });
    }
    save();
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

  /* ---------- けっか ---------- */
  function showResult() {
    clearInterval(timerId);
    var score = S.results.filter(Boolean).length;
    var sec = Math.round((Date.now() - S.t0) / 1000);
    var name = SD.getName() || 'きみ';
    if (S.mode === 'lesson') {
      var prev = st.lessons[S.no];
      st.lessons[S.no] = { date: SD.dateKey(), score: prev ? Math.max(prev.score, score) : score, sec: sec, tries: (prev ? prev.tries || 1 : 0) + 1 };
      save();
    }
    $('result-daruma').src = SD.CONFIG.DARUMA_IMAGE;
    $('result-title').textContent = S.mode === 'lesson' ? 'だい' + S.no + 'かい おわり！' : 'れんしゅう おわり！';
    $('result-score').innerHTML = '<b>' + score + '</b> / ' + S.qs.length + 'もん せいかい';
    $('result-time').textContent = 'かかった じかん：' + Math.floor(sec / 60) + 'ふん' + (sec % 60) + 'びょう';
    var msg = score === S.qs.length ? name + '、ぜんもん せいかい！ すごいね！' : score >= 3 ? name + '、よく できたね！ まちがえた もんだいは「まちがえた もんだい」で また れんしゅう できるよ。' : name + '、むずかしかったね。かいせつを よんで、また ちょうせん しよう！';
    if (S.mode === 'lesson' && SD.PLAN[S.no - 1].type === 'lesson') {
      var it = SD.PLAN[S.no - 1];
      if (it.day === it.of) msg += '「' + it.title + '」の たんげんは これで おわり！';
    }
    if (S.mode === 'lesson' && nextLesson() === null) msg = name + '、90かい ぜんぶ おわったよ！ 4ねんせいの さんすう、ひととおり べんきょう できたね！ 🎉';
    $('result-msg').innerHTML = SD.ruby(msg);
    $('result-list').innerHTML = '<ol class="res-list">' + S.qs.map(function (q, i) {
      return '<li class="' + (S.results[i] ? 'ok' : 'ng') + '">' + (S.results[i] ? '⭕' : '❌') + ' ' + SD.ruby(SD.unitOf(q.unit).name) + '</li>';
    }).join('') + '</ol>';
    var mode = S.mode, no = S.no;
    $('btn-again').hidden = mode !== 'lesson';
    $('btn-again').onclick = function () { startLesson(no, st.lessons[no] ? st.lessons[no].tries : 1); };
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
    if (!m.hidden) { sizeMemo(); }
  };
  $('memo-clear').onclick = clearMemo;

  /* ---------- はじめる ---------- */
  // index.html#test=10 で その かいを ためせる（かくにん用）
  var mt = /#test=(\d+)/.exec(location.hash);
  if (mt) startLesson(+mt[1], 0); else renderHome();
})(window);
