/* Week 5 quick review (15 minutes): the points that went wrong in the Week 5 exam.
 * -ed / -ing adjectives, past simple vs past continuous, and a short story that uses both.
 * Answers and the timer are saved in this browser, so a refresh doesn't lose work.
 * When config.js has a scriptUrl, the final score and every answer go to the class score sheet. */
(function () {
  "use strict";

  var CFG = window.QUEST_CONFIG || {};
  var SCRIPT_URL = CFG.scriptUrl || "";
  var KEY = "ielts-exam-week5-review-v1";
  var GAME_KEY = "ielts-quest-v1";
  var MINUTES = 15;
  var EXAM_ID = "week-5-review";
  var LESSON = "Week 5 quick review";
  var ACTIVITY = "-ed / -ing + past tenses";
  var TFNG = ["TRUE", "FALSE", "NOT GIVEN"];

  /* ---------- Questions ---------- */
  function pick(prompt, options, answer, why) {
    return { kind: "choice", prompt: prompt, options: options, answer: answer, why: why };
  }
  function tf(prompt, answer, why) {
    return { kind: "choice", prompt: prompt, options: TFNG, answer: TFNG.indexOf(answer), why: why };
  }
  function gap(prompt, accept, why, opts) {
    return Object.assign({ kind: "text", prompt: prompt, accept: accept, why: why }, opts || {});
  }

  var PASSAGE = {
    title: "The Wrong Train",
    paras: [
      "Last summer, my cousin Linh and I decided to visit Hue. The night before the trip, I was so excited that I hardly slept. At the station, the signs were confusing, and while we were looking for our platform, Linh dropped her ticket. A kind man picked it up and gave it back to her.",
      "We got on the train and relaxed. An hour later, while I was reading, the ticket inspector looked at our tickets and frowned. We were on the wrong train! We were shocked. We got off at the next station and waited there for three hours. The waiting room was hot, and there was nothing to do.",
      "We finally arrived in Hue at midnight. The journey was exhausting, but the next morning we laughed about it over a hot bowl of noodles."
    ]
  };

  var SECTIONS = [
    {
      id: "A", title: "Section A: -ed or -ing?",
      parts: [
        {
          head: "Questions 1–5", instr: "Choose the correct answer.",
          items: [
            pick("The film was so ___ that I fell asleep.", ["bored", "boring", "bore"], 1, "The film causes the feeling, so -ing: boring."),
            pick("After the long walk, we were completely ___.", ["exhausting", "exhaust", "exhausted"], 2, "We FEEL it, so -ed: exhausted."),
            pick("It was an ___ day: we walked for ten hours.", ["exhausting", "exhausted", "exhaust"], 0, "The day causes the feeling, so -ing: exhausting."),
            pick("I was really ___ when I heard the good news.", ["exciting", "excited", "excite"], 1, "I feel it, so -ed: excited."),
            pick("Which sentence is correct?", ["I am very interesting in history.", "History is very interested.", "I am very interested in history."], 2, "A person is interested IN something. The subject itself (history) is interesting.")
          ]
        },
        {
          head: "Questions 6–8", instr: "Write the word in brackets with -ed or -ing.",
          items: [
            gap("The bus ride was {gap} (tire). I slept for two hours afterwards.", ["tiring"], "The ride causes the feeling: tiring. Drop the e: tire → tiring."),
            gap("We were {gap} (surprise) to see snow in April.", ["surprised"], "We feel it: surprised."),
            gap("The map was {gap} (confuse), so we got lost.", ["confusing"], "The map causes the feeling: confusing. We were confused.")
          ]
        }
      ]
    },
    {
      id: "B", title: "Section B: Telling a story in the past",
      parts: [
        {
          head: "Questions 9–12", instr: "Choose the correct answer.",
          items: [
            pick("I ___ my keys while I was running for the bus.", ["lose", "was losing", "lost"], 2, "A short, finished action during a longer one: past simple. Lose → lost."),
            pick("While my sister ___, I was washing the dishes.", ["was cooking", "cooks", "is cooking"], 0, "Two long actions at the same time in the past: both past continuous."),
            pick("We ___ at the hotel at midnight.", ["were arrived", "arrived", "are arrived"], 1, "Past simple needs no was / were: we arrived."),
            pick("She ___ a shower when the phone rang.", ["has", "is having", "was having"], 2, "The longer action that was interrupted: was having.")
          ]
        },
        {
          head: "Questions 13–14", instr: "Write the verb in brackets in the past simple or past continuous.",
          items: [
            gap("The train {gap} (leave) ten minutes ago.", ["left"], "“Ago” = a finished time: past simple. Leave → left (irregular)."),
            gap("I didn't hear the doorbell because I {gap} (listen) to music at that moment.", ["waslistening"], "In progress at that moment: was listening.", { wide: true, show: "was listening" })
          ]
        },
        {
          head: "Questions 15–16", instr: "Each first sentence has ONE mistake. Write the correct verb in the second sentence.",
          items: [
            gap("✗ The plane was landed at noon.  →  ✓ The plane {gap} at noon.", ["landed"], "Past simple has no was / were: landed. (The same mistake as “we were arrived”.)"),
            gap("✗ While he was cooking, he cuts his finger.  →  ✓ While he was cooking, he {gap} his finger.", ["cut"], "The story is in the past, so stay in the past. Cut → cut (it doesn't change).")
          ]
        }
      ]
    },
    {
      id: "C", title: "Section C: Short story",
      parts: [
        {
          head: "Questions 17–20", passage: PASSAGE,
          instr: "Read the story. Do the statements agree with the story? Choose TRUE, FALSE or NOT GIVEN.",
          items: [
            tf("The writer slept well the night before the trip.", "FALSE", "“I was so excited that I hardly slept”: hardly = almost not."),
            tf("The journey to Hue was very tiring.", "TRUE", "“The journey was exhausting”: exhausting = very tiring."),
            tf("The man who helped Linh worked at the station.", "NOT GIVEN", "The story says he was kind, but not where he worked."),
            tf("The signs at the station were easy to understand.", "FALSE", "“the signs were confusing”: confusing = difficult to understand.")
          ]
        },
        {
          head: "Questions 21–22", instr: "Complete the sentences. Write ONE WORD ONLY from the story for each answer.",
          items: [
            gap("Linh dropped her ticket while they were {gap} for their platform.", ["looking"], "“while we were looking for our platform, Linh dropped her ticket”. Longer action: past continuous."),
            gap("They were {gap} when they learned they were on the wrong train.", ["shocked"], "“We were shocked.” They feel it, so -ed.")
          ]
        }
      ]
    }
  ];

  // Number the questions and build a flat list.
  var ALL = [];
  SECTIONS.forEach(function (sec) {
    sec.parts.forEach(function (part) {
      part.items.forEach(function (q) {
        q.n = ALL.length + 1;
        q.id = "q" + q.n;
        q.sec = sec.id;
        q.part = part;
        ALL.push(q);
      });
    });
  });

  /* ---------- Storage ---------- */
  function load(key) {
    try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v && typeof v === "object" ? v : null; } catch (e) { return null; }
  }
  function store(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* private mode */ } }

  var S = load(KEY) || {};
  S.answers = S.answers || {};
  S.attempt = S.attempt || 1;
  S.history = S.history || [];
  function save() { store(KEY, S); }

  function game() { return load(GAME_KEY) || {}; }
  function gameName() { var g = game(); return typeof g.name === "string" ? g.name : ""; }
  function pid() {
    var g = game();
    if (typeof g.pid !== "string" || !g.pid) { g.pid = Math.random().toString(36).slice(2, 8); store(GAME_KEY, g); }
    return g.pid;
  }

  /* ---------- Helpers ---------- */
  var root = document.getElementById("exam");
  var timerEl = document.getElementById("timer");
  var tick = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function cleanName(s) { return String(s || "").replace(/\s+/g, " ").trim().slice(0, 40); }
  function mmss(ms) {
    var t = Math.max(0, Math.round(ms / 1000));
    return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2);
  }
  function norm(v) {
    return String(v || "").toLowerCase().replace(/\b(an?|the)\b/g, "").replace(/[^a-z0-9]/g, "");
  }
  function isRight(q) {
    var a = S.answers[q.id];
    if (q.kind === "choice") return a === q.answer;
    return q.accept.indexOf(norm(a)) !== -1;
  }
  function answered(q) {
    var a = S.answers[q.id];
    return q.kind === "choice" ? typeof a === "number" : !!String(a || "").trim();
  }
  function rightText(q) { return q.kind === "choice" ? q.options[q.answer] : (q.show || q.accept[0]); }
  function labelText(q) { return q.prompt ? q.prompt.replace("{gap}", "____") : q.options.join(" · "); }
  function newWorkId() {
    var a = new Uint8Array(12), out = "";
    (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < a.length; i++) out += ("0" + a[i].toString(36)).slice(-2);
    return out.slice(0, 20);
  }
  function workUrl(id) { return location.pathname + "?work=" + id; }
  function shown(q, idx) { return q.kind === "choice" ? (typeof idx === "number" ? q.options[idx] : "") : idx; }

  /* ---------- Start screen ---------- */
  function renderStart() {
    timerEl.hidden = true;
    var name = S.name || gameName();
    root.innerHTML =
      '<h1>Week 5 Quick Review</h1>' +
      '<p class="sub">-ed / -ing and past tenses · ' + ALL.length + ' questions · ' + MINUTES + ' minutes</p>' +
      '<div class="note">' +
      '<p><b>Section A</b> (8): -ed or -ing adjectives (bored / boring).</p>' +
      '<p><b>Section B</b> (8): past simple, past continuous, and fixing mistakes.</p>' +
      '<p><b>Section C</b> (6): a very short story.</p>' +
      '</div>' +
      '<p>The timer starts when you press <b>Start</b>. Spelling counts. Your answers are saved in this browser if the page reloads.</p>' +
      '<form class="field" id="start-form">' +
      '<label for="exam-name">Your name</label>' +
      '<input id="exam-name" autocomplete="given-name" maxlength="40" required value="' + esc(name) + '">' +
      '<button class="btn" type="submit">Start exam</button>' +
      '</form>' + historyHtml();
    document.getElementById("start-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var n = cleanName(document.getElementById("exam-name").value);
      if (!n) return;
      S.name = n;
      S.started = Date.now();
      save();
      var g = game();
      if (!g.name) { g.name = n; store(GAME_KEY, g); }
      renderExam();
      window.scrollTo(0, 0);
    });
  }

  function historyHtml() {
    var h = S.history.filter(function (x) { return x.workId; });
    if (!h.length) return "";
    return '<h2>Your past attempts</h2>' + h.slice().reverse().map(function (x) {
      return '<p>Attempt ' + x.attempt + ' · ' + x.got + ' / ' + x.of + ' · <a href="' + esc(workUrl(x.workId)) + '">View your work</a></p>';
    }).join("");
  }

  /* ---------- Exam ---------- */
  function passageHtml(p) {
    return '<div class="passage"><h4>' + esc(p.title) + '</h4>' + p.paras.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join("") + '</div>';
  }
  function bankHtml(words) {
    return '<div class="bank" aria-label="Word box">' + words.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join("") + '</div>';
  }

  function questionHtml(q) {
    var a = S.answers[q.id];
    var body;
    if (q.kind === "choice") {
      var label = q.prompt ? esc(q.prompt) : "Question " + q.n;
      body = (q.prompt && !q.inline ? '<p class="prompt">' + esc(q.prompt) + '</p>' : "") +
        (q.inline ? '<p class="prompt"><b>' + esc(q.prompt) + '</b></p>' : "") +
        '<div class="opts" role="group" aria-label="' + label + '">' +
        q.options.map(function (o, i) {
          return '<button type="button" class="opt" data-q="' + q.id + '" data-i="' + i + '" aria-pressed="' + (a === i) + '">' + esc(o) + '</button>';
        }).join("") + '</div>';
    } else {
      var input = '<input class="gap' + (q.wide ? " wide" : "") + '" data-q="' + q.id + '" aria-label="Answer ' + q.n + '" autocomplete="off" spellcheck="false" value="' + esc(a || "") + '">';
      body = '<p class="prompt">' + q.prompt.split("{gap}").map(esc).join(input) + '</p>';
    }
    return '<div class="q"><span class="num">' + q.n + '</span><div>' + body + '</div></div>';
  }

  function renderExam() {
    var html = '<h1>Week 5 Quick Review</h1><p class="sub">Name: <b>' + esc(S.name) + '</b></p>';
    SECTIONS.forEach(function (sec) {
      html += '<h2>' + esc(sec.title) + '</h2>';
      sec.parts.forEach(function (part) {
        if (part.passage) html += passageHtml(part.passage);
        html += '<h3>' + esc(part.head) + '</h3><p class="instr">' + esc(part.instr) + '</p>';
        if (part.bank) html += bankHtml(part.bank);
        html += part.items.map(questionHtml).join("");
      });
    });
    html += '<div class="submit-row"><button class="btn" type="button" id="submit">Submit exam</button><span id="submit-msg"></span></div>';
    root.innerHTML = html;

    root.querySelectorAll(".opt").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-q");
        S.answers[id] = +b.getAttribute("data-i");
        save();
        b.parentNode.querySelectorAll(".opt").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      });
    });
    root.querySelectorAll(".gap").forEach(function (inp) {
      inp.addEventListener("input", function () { S.answers[inp.getAttribute("data-q")] = inp.value.slice(0, 60); save(); });
    });

    var confirmBlank = false;
    document.getElementById("submit").addEventListener("click", function () {
      var blank = ALL.filter(function (q) { return !answered(q); }).length;
      if (blank && !confirmBlank) {
        confirmBlank = true;
        document.getElementById("submit-msg").innerHTML = '<span class="warn">' + blank + ' question' + (blank > 1 ? "s are" : " is") + ' blank. Press again to submit anyway.</span>';
        this.textContent = "Submit anyway";
        return;
      }
      finish(false);
    });
    startTimer();
  }

  function startTimer() {
    clearInterval(tick);
    timerEl.hidden = false;
    function step() {
      var left = S.started + MINUTES * 60000 - Date.now();
      timerEl.textContent = mmss(left);
      timerEl.classList.toggle("low", left < 3 * 60000);
      timerEl.setAttribute("aria-label", "Time left " + mmss(left));
      if (left <= 0) finish(true);
    }
    step();
    tick = setInterval(step, 1000);
  }

  /* ---------- Results ---------- */
  function tally() {
    var by = {};
    SECTIONS.forEach(function (s) { by[s.id] = { got: 0, of: 0 }; });
    ALL.forEach(function (q) { by[q.sec].of++; if (isRight(q)) by[q.sec].got++; });
    var got = ALL.filter(isRight).length;
    return { by: by, got: got, of: ALL.length };
  }

  function finish(timeUp) {
    if (S.done) return;
    clearInterval(tick);
    var t = tally();
    S.done = { at: Date.now(), timeUp: !!timeUp, got: t.got, of: t.of, used: Math.min(Date.now() - S.started, MINUTES * 60000), sent: "", workId: newWorkId() };
    S.history.push({ workId: S.done.workId, at: S.done.at, got: t.got, of: t.of, attempt: S.attempt });
    save();
    renderResults();
    sendScore();
    window.scrollTo(0, 0);
  }

  function sendScore() {
    var st = document.getElementById("send");
    if (!SCRIPT_URL) { if (st) st.textContent = "Show this page (or a screenshot) to your teacher."; return; }
    var t = tally(), d = S.done;
    var body = JSON.stringify({
      name: S.name, pid: pid(), lesson: LESSON, activity: ACTIVITY, type: "Exam",
      exam: EXAM_ID, workId: d.workId,
      work: ALL.map(function (q) {
        return { n: q.n, sec: q.sec, q: labelText(q), given: answered(q) ? String(shown(q, S.answers[q.id])) : "", right: rightText(q), ok: isRight(q) };
      }),
      score: t.got, total: t.of, seconds: Math.round(d.used / 1000),
      details: SECTIONS.map(function (s) { return s.id + " " + t.by[s.id].got + "/" + t.by[s.id].of; }).join(" · ") +
        " · " + mmss(d.used) + (d.timeUp ? " (time up)" : "") + " · attempt " + S.attempt
    });
    if (st) st.textContent = "Sending your score to your teacher…";
    fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body })
      .then(function () { S.done.sent = "ok"; save(); if (st) st.textContent = "✓ Sent to your teacher."; })
      .catch(function () { S.done.sent = "fail"; save(); if (st) st.textContent = "Couldn't send the score. Show this page to your teacher."; });
  }

  function renderResults() {
    timerEl.hidden = true;
    var t = tally(), d = S.done;
    var sentMsg = d.sent === "ok" ? "✓ Sent to your teacher." : d.sent === "fail" ? "Couldn't send the score. Show this page to your teacher." : "";
    var html = '<h1>Your results</h1>' +
      '<p class="sub">' + esc(S.name) + ' · time used ' + mmss(d.used) + (d.timeUp ? " · time ran out" : "") + (S.attempt > 1 ? " · attempt " + S.attempt : "") + '</p>' +
      '<div class="score">' +
      '<div class="total">Total<b>' + t.got + ' / ' + t.of + '</b></div>' +
      SECTIONS.map(function (s) { return '<div>Section ' + s.id + '<b>' + t.by[s.id].got + ' / ' + t.by[s.id].of + '</b></div>'; }).join("") +
      '</div><p class="send" id="send">' + sentMsg + '</p>' +
      (d.workId && SCRIPT_URL ? '<p class="send">Your teacher will mark each answer. Open <b>View your work</b> later to see the marks and comments.</p>' : "");

    html += '<div class="note">' +
      '<p><b>-ed</b> = how a person feels (I was <i>exhausted</i>). <b>-ing</b> = the thing that causes it (the trip was <i>exhausting</i>).</p>' +
      '<p><b>Past simple</b>: finished actions, with no was / were (we <i>arrived</i>, I <i>lost</i> it).</p>' +
      '<p><b>Past continuous</b>: the longer action in progress (while I <i>was waiting</i>…).</p></div>';

    SECTIONS.forEach(function (sec) {
      html += '<h2>' + esc(sec.title) + '</h2>';
      ALL.filter(function (q) { return q.sec === sec.id; }).forEach(function (q) {
        var ok = isRight(q), a = S.answers[q.id];
        html += '<div class="res ' + (ok ? "ok" : "bad") + '">' +
          '<span class="mark">' + q.n + '. ' + (ok ? "✓" : "✗") + '</span> ' + esc(labelText(q)) +
          '<div>Your answer: <b>' + (answered(q) ? esc(shown(q, a)) : "(blank)") + '</b>' + (ok ? "" : ' · Correct: <b>' + esc(rightText(q)) + '</b>') + '</div>' +
          '<div class="why">' + esc(q.why) + '</div></div>';
      });
    });

    html += '<h2>The story</h2><details><summary>' + esc(PASSAGE.title) + '</summary>' + passageHtml(PASSAGE) + '</details>' +
      '<div class="submit-row">' + (d.workId && SCRIPT_URL ? '<a class="btn" href="' + esc(workUrl(d.workId)) + '" style="text-decoration:none">View your work</a>' : "") +
      '<button class="btn ghost" type="button" id="again">Try again</button>' +
      '<a class="btn ghost" href="../../" style="text-decoration:none">Back to Practice Quest</a></div>';
    root.innerHTML = html;
    document.getElementById("again").addEventListener("click", function () {
      S = { name: S.name, answers: {}, attempt: (S.attempt || 1) + 1, history: S.history };
      save();
      renderStart();
      window.scrollTo(0, 0);
    });
  }

  function paper(sm) { return sm.lesson === LESSON ? window.ExamWork.fromSections(SECTIONS) : null; }
  if (window.ExamWork && window.ExamWork.route({ root: root, timerEl: timerEl, scriptUrl: SCRIPT_URL, paper: paper })) { /* work or marking page */ }
  else if (S.done) renderResults();
  else if (S.started) renderExam();
  else renderStart();

  window.EXAM_WEEK5_REVIEW = { questions: ALL, sections: SECTIONS };
})();
