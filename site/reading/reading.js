/* IELTS Reading practice tests (questions in tests.js).
 * Progress is saved in this browser: the name, every answer as it is typed, the timer, and past results.
 * When config.js has a scriptUrl, each finished test sends the score and every answer to the class
 * sheet, so the teacher can follow progress and mark answers (see ../exam/work.js). */
(function () {
  "use strict";

  var CFG = window.QUEST_CONFIG || {};
  var SCRIPT_URL = CFG.scriptUrl || "";
  var KEY = "ielts-reading-v1";
  var GAME_KEY = "ielts-quest-v1";
  var TESTS = window.READING_TESTS || [];
  var ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];
  var TFNG = ["TRUE", "FALSE", "NOT GIVEN"], YNG = ["YES", "NO", "NOT GIVEN"];
  var TYPE_NAME = { headings: "Matching headings", info: "Matching information", tfng: "True / False / Not Given", yng: "Yes / No / Not Given", mcq: "Multiple choice", complete: "Completion", short: "Short answers" };

  /* ---------- Build the questions ---------- */
  TESTS.forEach(function (t) {
    var n = 0, letters = t.paras.map(function (p) { return p[0]; });
    t.all = [];
    t.groups.forEach(function (g, gi) {
      g.from = n + 1;
      g.qs = g.items.map(function (it) {
        var q = { n: ++n, group: gi, type: g.type, why: it.why };
        if (g.type === "headings") {
          q.kind = "choice"; q.ui = "select"; q.prompt = "Paragraph " + it.para;
          q.options = g.list.map(function (h, i) { return ROMAN[i] + ". " + h; }); q.short = ROMAN.slice(0, g.list.length); q.answer = it.answer;
        } else if (g.type === "info") {
          q.kind = "choice"; q.ui = "select"; q.prompt = it.s; q.options = letters; q.short = letters; q.answer = letters.indexOf(it.answer);
        } else if (g.type === "tfng" || g.type === "yng") {
          q.kind = "choice"; q.ui = "buttons"; q.prompt = it.s; q.options = g.type === "tfng" ? TFNG : YNG; q.answer = q.options.indexOf(it.answer);
        } else if (g.type === "mcq") {
          q.kind = "choice"; q.ui = "list"; q.prompt = it.q; q.options = it.options; q.answer = it.answer;
        } else {
          q.kind = "text"; q.prompt = it.q.indexOf("{gap}") === -1 ? it.q + " {gap}" : it.q; q.accept = it.accept; q.maxWords = g.maxWords;
        }
        q.id = "q" + q.n;
        t.all.push(q);
        return q;
      });
      g.to = n;
    });
  });

  /* ---------- Storage ---------- */
  function load(key) {
    try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v && typeof v === "object" ? v : null; } catch (e) { return null; }
  }
  function store(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  var R = load(KEY) || {};
  R.tests = R.tests || {};
  function save() { store(KEY, R); }
  function st(id) {
    var s = R.tests[id] || (R.tests[id] = {});
    s.answers = s.answers || {}; s.attempt = s.attempt || 1; s.history = s.history || [];
    return s;
  }
  function game() { return load(GAME_KEY) || {}; }
  function pid() {
    var g = game();
    if (typeof g.pid !== "string" || !g.pid) { g.pid = Math.random().toString(36).slice(2, 8); store(GAME_KEY, g); }
    return g.pid;
  }

  /* ---------- Helpers ---------- */
  var root = document.getElementById("reading");
  var timerEl = document.getElementById("timer");
  var titleEl = document.querySelector(".bar .title");
  var tick = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function cleanName(s) { return String(s || "").replace(/\s+/g, " ").trim().slice(0, 40); }
  function mmss(ms) { var t = Math.max(0, Math.round(ms / 1000)); return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2); }
  function norm(v) { return String(v || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/'/g, "").replace(/\s+/g, " ").trim(); }
  function words(v) { var x = norm(v); return x ? x.split(" ").length : 0; }
  function tooLong(q, a) { return q.kind === "text" && words(a) > q.maxWords; }
  function isRight(q, a) {
    if (q.kind === "choice") return a === q.answer;
    if (tooLong(q, a)) return false;
    var x = norm(a);
    return !!x && q.accept.some(function (acc) { return norm(acc) === x; });
  }
  function answered(q, a) { return q.kind === "choice" ? typeof a === "number" : !!String(a || "").trim(); }
  function shown(q, a) { return q.kind === "choice" ? (typeof a === "number" ? q.options[a] : "") : String(a || ""); }
  function rightText(q) { return q.kind === "choice" ? q.options[q.answer] : q.accept[0]; }
  function labelText(q) { return q.prompt.replace("{gap}", "____"); }
  function newWorkId() {
    var a = new Uint8Array(12), out = "";
    window.crypto.getRandomValues(a);
    for (var i = 0; i < a.length; i++) out += ("0" + a[i].toString(36)).slice(-2);
    return out.slice(0, 20);
  }
  function workUrl(id) { return location.pathname + "?work=" + id; }
  function testUrl(id) { return location.pathname + "?test=" + id; }
  function findTest(id) { return TESTS.filter(function (t) { return t.id === id; })[0]; }
  // Academic Reading, approximate: raw score out of 40 → band.
  function band(got, of) {
    var raw = Math.round(got / of * 40);
    var table = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];
    for (var i = 0; i < table.length; i++) if (raw >= table[i][0]) return table[i][1];
    return 2;
  }
  function tally(t, s) {
    var by = t.groups.map(function () { return { got: 0, of: 0 }; });
    t.all.forEach(function (q) { by[q.group].of++; if (isRight(q, s.answers[q.id])) by[q.group].got++; });
    var got = by.reduce(function (x, b) { return x + b.got; }, 0);
    return { by: by, got: got, of: t.all.length };
  }
  function linkBtn(href, text, ghost) { return '<a class="btn' + (ghost ? " ghost" : "") + '" href="' + esc(href) + '" style="text-decoration:none">' + esc(text) + '</a>'; }

  /* ---------- Menu ---------- */
  function renderMenu() {
    stopTimer();
    root.classList.remove("wide");
    var html = '<h1>IELTS Reading practice</h1>' +
      '<p class="sub">Three passages from the Reading tips lesson. Together they make 40 questions, like the real test.</p>' +
      '<div class="note"><p>Skim first, then scan. Read the word limit before every completion question. Never leave a blank: wrong answers lose nothing.</p>' +
      '<p>Your answers save in this browser as you go, so you can close the page and come back.' + (SCRIPT_URL ? ' Finished tests are sent to your teacher.' : '') + '</p></div>';
    TESTS.forEach(function (t) {
      var s = st(t.id), last = s.history[s.history.length - 1];
      var types = t.groups.map(function (g) { return TYPE_NAME[g.type]; }).join(" · ");
      var status = s.done ? "Finished: " + s.done.got + " / " + s.done.of
        : s.started ? "In progress: " + t.all.filter(function (q) { return answered(q, s.answers[q.id]); }).length + " / " + t.all.length + " answered"
        : last ? "Last score: " + last.got + " / " + last.of : "Not started";
      html += '<div class="test-card"><div><h2>' + esc(t.title) + '</h2>' +
        '<p class="sub">' + esc(t.level) + ' · ' + t.all.length + ' questions · ' + t.minutes + ' minutes</p>' +
        '<p class="types">' + esc(types) + '</p><p class="status">' + esc(status) + '</p>' +
        (s.history.length && SCRIPT_URL ? '<p class="sub">' + s.history.slice().reverse().map(function (x) {
          return 'Attempt ' + x.attempt + ': ' + x.got + ' / ' + x.of + ' · <a href="' + esc(workUrl(x.workId)) + '">View your work</a>';
        }).join("<br>") + '</p>' : "") +
        '</div><div>' + linkBtn(testUrl(t.id), s.done ? "See results" : s.started ? "Continue" : "Start") + '</div></div>';
    });
    root.innerHTML = html;
  }

  /* ---------- One test ---------- */
  function renderTest(t) {
    var s = st(t.id);
    titleEl.textContent = "Reading · " + t.title;
    if (s.done) return renderResults(t);
    if (!s.started) return renderStart(t);
    renderDoing(t);
  }

  function renderStart(t) {
    stopTimer();
    root.classList.remove("wide");
    var name = R.name || (typeof game().name === "string" ? game().name : "");
    root.innerHTML = '<p><a href="' + esc(location.pathname) + '">&larr; All reading tests</a></p>' +
      '<h1>' + esc(t.title) + '</h1><p class="sub">' + esc(t.level) + ' · ' + t.all.length + ' questions · ' + t.minutes + ' minutes</p>' +
      '<div class="note">' + t.groups.map(function (g) {
        return '<p><b>Questions ' + g.from + '–' + g.to + '</b>: ' + esc(TYPE_NAME[g.type]) + (g.limit ? ' (' + esc(g.limit) + ')' : "") + '</p>';
      }).join("") + '</div>' +
      '<p>The timer starts when you press <b>Start</b>. When time runs out, your answers are sent automatically. Answers are saved in this browser as you type.</p>' +
      '<form class="field" id="start-form"><label for="rd-name">Your name</label>' +
      '<input id="rd-name" autocomplete="given-name" maxlength="40" required value="' + esc(name) + '">' +
      '<button class="btn" type="submit">Start</button></form>';
    document.getElementById("start-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var n = cleanName(document.getElementById("rd-name").value);
      if (!n) return;
      R.name = n;
      var s = st(t.id);
      s.started = Date.now();
      save();
      var g = game();
      if (!g.name) { g.name = n; store(GAME_KEY, g); }
      renderDoing(t);
      window.scrollTo(0, 0);
    });
  }

  function questionHtml(q, a) {
    var body;
    if (q.ui === "select") {
      body = '<p class="prompt">' + (q.type === "headings" ? "<b>" + esc(q.prompt) + "</b>" : esc(q.prompt)) + '</p>' +
        '<select class="pick" data-q="' + q.id + '" aria-label="Answer ' + q.n + '"><option value="">Choose…</option>' +
        q.short.map(function (o, i) { return '<option value="' + i + '"' + (a === i ? " selected" : "") + '>' + esc(o) + '</option>'; }).join("") + '</select>';
    } else if (q.ui === "buttons" || q.ui === "list") {
      body = '<p class="prompt">' + esc(q.prompt) + '</p><div class="opts' + (q.ui === "list" ? " list" : "") + '" role="group" aria-label="Question ' + q.n + '">' +
        q.options.map(function (o, i) {
          return '<button type="button" class="opt" data-q="' + q.id + '" data-i="' + i + '" aria-pressed="' + (a === i) + '">' +
            (q.ui === "list" ? "<b>" + "ABCDEFG"[i] + "</b> " : "") + esc(o) + '</button>';
        }).join("") + '</div>';
    } else {
      var input = '<input class="gap wide" data-q="' + q.id + '" aria-label="Answer ' + q.n + '" autocomplete="off" spellcheck="false" maxlength="60" value="' + esc(a || "") + '">';
      body = '<p class="prompt">' + q.prompt.split("{gap}").map(esc).join(input) + '</p><p class="count" data-count="' + q.id + '"></p>';
    }
    return '<div class="q" id="' + q.id + '"><span class="num">' + q.n + '</span><div>' + body + '</div></div>';
  }

  function passageHtml(t) {
    return '<h2 class="p-title">' + esc(t.title) + '</h2>' + t.paras.map(function (p) {
      return '<p class="para"><b class="pl">' + esc(p[0]) + '</b>' + esc(p[1]) + '</p>';
    }).join("");
  }

  // Narrow screens: two tabs switch between the passage and the questions.
  function wireTabs() {
    var rd = root.querySelector(".rd");
    root.querySelectorAll(".tab").forEach(function (b) {
      b.addEventListener("click", function () {
        rd.setAttribute("data-view", b.getAttribute("data-view"));
        root.querySelectorAll(".tab").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
        window.scrollTo(0, 0);
      });
    });
  }

  function renderDoing(t) {
    var s = st(t.id);
    root.classList.add("wide");
    var html = '<div class="tabs" role="tablist"><button type="button" class="tab" data-view="p" aria-selected="true">Passage</button><button type="button" class="tab" data-view="q" aria-selected="false">Questions</button></div>' +
      '<div class="rd" data-view="p"><section class="passage" aria-label="Passage">' + passageHtml(t) + '</section><section class="questions" aria-label="Questions">';
    t.groups.forEach(function (g) {
      html += '<h3>Questions ' + g.from + '–' + g.to + '</h3><p class="instr">' + esc(g.instr) + (g.limit ? ' Write <b>' + esc(g.limit) + '</b> from the passage for each answer.' : "") + '</p>';
      if (g.type === "headings") html += '<div class="box"><div class="box-h">List of Headings</div><ol class="headings">' + g.list.map(function (hd, i) { return '<li><b>' + ROMAN[i] + '</b> ' + esc(hd) + '</li>'; }).join("") + '</ol></div>';
      html += g.qs.map(function (q) { return questionHtml(q, s.answers[q.id]); }).join("");
    });
    html += '<div class="submit-row"><button class="btn" type="button" id="submit">Submit answers</button><span id="submit-msg"></span></div></section></div>';
    root.innerHTML = html;

    wireTabs();
    function q(id) { return t.all[+id.slice(1) - 1]; }
    root.querySelectorAll(".opt").forEach(function (b) {
      b.addEventListener("click", function () {
        s.answers[b.getAttribute("data-q")] = +b.getAttribute("data-i"); save();
        b.parentNode.querySelectorAll(".opt").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      });
    });
    root.querySelectorAll("select.pick").forEach(function (sel) {
      sel.addEventListener("change", function () {
        var id = sel.getAttribute("data-q");
        if (sel.value === "") delete s.answers[id]; else s.answers[id] = +sel.value;
        save();
      });
    });
    function count(inp) {
      var qq = q(inp.getAttribute("data-q")), el = root.querySelector('[data-count="' + qq.id + '"]'), n = words(inp.value);
      el.textContent = n ? n + " word" + (n > 1 ? "s" : "") + (n > qq.maxWords ? ": over the limit" : "") : "";
      el.classList.toggle("warn", n > qq.maxWords);
    }
    root.querySelectorAll("input.gap").forEach(function (inp) {
      count(inp);
      inp.addEventListener("input", function () { s.answers[inp.getAttribute("data-q")] = inp.value.slice(0, 60); save(); count(inp); });
    });

    var confirmBlank = false;
    document.getElementById("submit").addEventListener("click", function () {
      var blank = t.all.filter(function (x) { return !answered(x, s.answers[x.id]); }).length;
      if (blank && !confirmBlank) {
        confirmBlank = true;
        document.getElementById("submit-msg").innerHTML = '<span class="warn">' + blank + ' question' + (blank > 1 ? "s are" : " is") + ' blank. Wrong answers lose nothing, so guess! Press again to submit anyway.</span>';
        this.textContent = "Submit anyway";
        return;
      }
      finish(t, false);
    });
    startTimer(t);
  }

  function stopTimer() { clearInterval(tick); timerEl.hidden = true; }
  function startTimer(t) {
    var s = st(t.id);
    clearInterval(tick);
    timerEl.hidden = false;
    function step() {
      var left = s.started + t.minutes * 60000 - Date.now();
      timerEl.textContent = mmss(left);
      timerEl.classList.toggle("low", left < 3 * 60000);
      if (left <= 0) finish(t, true);
    }
    step();
    tick = setInterval(step, 1000);
  }

  function finish(t, timeUp) {
    var s = st(t.id);
    if (s.done) return;
    stopTimer();
    var r = tally(t, s);
    s.done = { at: Date.now(), timeUp: !!timeUp, got: r.got, of: r.of, used: Math.min(Date.now() - s.started, t.minutes * 60000), sent: "", workId: newWorkId() };
    s.history.push({ workId: s.done.workId, at: s.done.at, got: r.got, of: r.of, attempt: s.attempt });
    save();
    renderResults(t);
    send(t);
    window.scrollTo(0, 0);
  }

  function send(t) {
    var s = st(t.id), d = s.done, el = document.getElementById("send");
    if (!SCRIPT_URL) { if (el) el.textContent = "Show this page (or a screenshot) to your teacher."; return; }
    var r = tally(t, s);
    var body = JSON.stringify({
      name: R.name, pid: pid(), lesson: "Reading: " + t.title, activity: t.level, type: "Reading",
      exam: "reading-" + t.id, workId: d.workId,
      work: t.all.map(function (q) {
        var a = s.answers[q.id];
        return { n: q.n, sec: q.type, q: labelText(q), given: answered(q, a) ? shown(q, a) : "", right: rightText(q), ok: isRight(q, a) };
      }),
      score: r.got, total: r.of, seconds: Math.round(d.used / 1000),
      details: t.groups.map(function (g, i) { return TYPE_NAME[g.type] + " " + r.by[i].got + "/" + r.by[i].of; }).join(" · ") +
        " · " + mmss(d.used) + (d.timeUp ? " (time up)" : "") + " · attempt " + s.attempt
    });
    if (el) el.textContent = "Sending your answers to your teacher…";
    fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body })
      .then(function () { d.sent = "ok"; save(); if (el) el.textContent = "✓ Sent to your teacher."; })
      .catch(function () { d.sent = "fail"; save(); if (el) el.textContent = "Couldn't send. Show this page to your teacher."; });
  }

  function renderResults(t) {
    stopTimer();
    root.classList.add("wide");
    var s = st(t.id), d = s.done, r = tally(t, s), i = TESTS.indexOf(t), next = TESTS[i + 1];
    var sent = d.sent === "ok" ? "✓ Sent to your teacher." : d.sent === "fail" ? "Couldn't send. Show this page to your teacher." : "";
    var html = '<p><a href="' + esc(location.pathname) + '">&larr; All reading tests</a></p>' +
      '<h1>' + esc(t.title) + ': results</h1>' +
      '<p class="sub">' + esc(R.name || "") + ' · time used ' + mmss(d.used) + (d.timeUp ? " · time ran out" : "") + (s.attempt > 1 ? " · attempt " + s.attempt : "") + '</p>' +
      '<div class="score"><div class="total">Score<b>' + r.got + ' / ' + r.of + '</b></div>' +
      '<div>Band (approx.)<b>' + band(r.got, r.of).toFixed(1) + '</b></div>' +
      t.groups.map(function (g, gi) { return '<div>' + esc(TYPE_NAME[g.type]) + '<b>' + r.by[gi].got + ' / ' + r.by[gi].of + '</b></div>'; }).join("") +
      '</div><p class="send" id="send">' + sent + '</p>' +
      (SCRIPT_URL ? '<p class="send">Your teacher can mark each answer. Open <b>View your work</b> later to see the marks and comments.</p>' : "") +
      '<p class="sub">The band is a rough guide: it imagines you scored like this on all 40 questions.</p>' +
      '<div class="tabs" role="tablist"><button type="button" class="tab" data-view="p" aria-selected="false">Passage</button><button type="button" class="tab" data-view="q" aria-selected="true">Answers</button></div>' +
      '<div class="rd" data-view="q"><section class="passage" aria-label="Passage">' + passageHtml(t) + '</section><section class="questions" aria-label="Answers">';
    t.groups.forEach(function (g) {
      html += '<h2>Questions ' + g.from + '–' + g.to + ': ' + esc(TYPE_NAME[g.type]) + '</h2>';
      g.qs.forEach(function (q) {
        var a = s.answers[q.id], ok = isRight(q, a);
        html += '<div class="res ' + (ok ? "ok" : "bad") + '"><span class="mark">' + q.n + '. ' + (ok ? "✓" : "✗") + '</span> ' + esc(labelText(q)) +
          '<div>Your answer: <b>' + (answered(q, a) ? esc(shown(q, a)) : "(blank)") + '</b>' + (ok ? "" : ' · Correct: <b>' + esc(rightText(q)) + '</b>') + '</div>' +
          (!ok && tooLong(q, a) ? '<div class="why warn">Too many words: the limit is ' + q.maxWords + '.</div>' : "") +
          '<div class="why">' + esc(q.why) + '</div></div>';
      });
    });
    html += '<div class="submit-row">' + (d.workId && SCRIPT_URL ? linkBtn(workUrl(d.workId), "View your work") : "") +
      '<button class="btn ghost" type="button" id="again">Try again</button>' +
      (next ? linkBtn(testUrl(next.id), "Next: " + next.title, true) : linkBtn(location.pathname, "All reading tests", true)) + '</div></section></div>';
    root.innerHTML = html;
    wireTabs();
    document.getElementById("again").addEventListener("click", function () {
      R.tests[t.id] = { answers: {}, attempt: (s.attempt || 1) + 1, history: s.history };
      save();
      renderStart(t);
      window.scrollTo(0, 0);
    });
  }

  /* ---------- Route ---------- */
  var params = new URLSearchParams(location.search);
  // The work and marking pages show the whole test. Submissions store the lesson as "Reading: <title>".
  function paper(sm) {
    var t = TESTS.filter(function (x) { return "Reading: " + x.title === sm.lesson; })[0];
    if (!t) return null;
    return [{ left: passageHtml(t), groups: t.groups.map(function (g) {
      return {
        head: "Questions " + g.from + "–" + g.to, instr: g.instr + (g.limit ? " Write " + g.limit + " from the passage for each answer." : ""),
        box: g.type === "headings" ? { title: "List of Headings", rows: g.list.map(function (h, i) { return [ROMAN[i], h]; }) } : null,
        items: g.qs.map(function (q) { return { n: q.n, ui: { select: "select", buttons: "row", list: "list" }[q.ui] || "text", prompt: q.prompt, options: q.options, letters: q.ui === "list", answer: q.answer, why: q.why }; })
      };
    }) }];
  }
  if (window.ExamWork && window.ExamWork.route({ root: root, timerEl: timerEl, scriptUrl: SCRIPT_URL, paper: paper })) { /* work or marking page */ }
  else if (params.get("test") && findTest(params.get("test"))) renderTest(findTest(params.get("test")));
  else renderMenu();

  window.READING = { tests: TESTS, norm: norm, isRight: isRight, band: band };
})();
