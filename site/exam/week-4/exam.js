/* Week 4 homework exam: -ed sounds and listening.
 * Answers and the timer are saved in this browser, so a refresh doesn't lose work.
 * When config.js has a scriptUrl, the final score is sent to the class score sheet. */
(function () {
  "use strict";

  var CFG = window.QUEST_CONFIG || {};
  var SCRIPT_URL = CFG.scriptUrl || "";
  var KEY = "ielts-exam-week4-v1";
  var GAME_KEY = "ielts-quest-v1";
  var MINUTES = 30;
  var MAX_PLAYS = 2;
  var EXAM_ID = "week-4";
  var LESSON = "Week 4 exam";
  var TEACHER_KEY_STORE = "ielts-teacher-key";
  var SND = ["/t/", "/d/", "/ɪd/"];

  /* ---------- Questions ---------- */
  function snd(word, answer, why) {
    return { kind: "choice", prompt: word, options: SND, answer: SND.indexOf(answer), why: why, inline: true };
  }
  function pick(prompt, options, answer, why) {
    return { kind: "choice", prompt: prompt, options: options, answer: answer, why: why };
  }
  function gap(prompt, accept, why, opts) {
    return Object.assign({ kind: "text", prompt: prompt, accept: accept, why: why }, opts || {});
  }

  var SECTIONS = [
    {
      id: "A", title: "Section A: -ed sounds",
      parts: [
        {
          head: "Questions 1–8", instr: "Choose the sound of the -ed ending.",
          items: [
            snd("jumped", "/t/", "Last sound /p/ = Phải → /t/."),
            snd("opened", "/d/", "Last sound /n/ is not Tiền Đô or Khi Sang Sông… → Còn lại → /d/."),
            snd("started", "/ɪd/", "Ends in t → Tiền Đô → /ɪd/: start-ed, 2 syllables."),
            snd("kissed", "/t/", "Last sound /s/ = Sang → /t/."),
            snd("studied", "/d/", "Last sound is the vowel /i/ → Còn lại → /d/."),
            snd("coughed", "/t/", "gh sounds /f/ = Phí → /t/. Follow the sound, not the spelling."),
            snd("ended", "/ɪd/", "Ends in d → Tiền Đô → /ɪd/: end-ed."),
            snd("fixed", "/t/", "x sounds /ks/, so the last sound is /s/ = Sang → /t/.")
          ]
        },
        {
          head: "Questions 9–11", instr: "Odd one out: which word has a different -ed sound?",
          items: [
            pick("", ["helped", "smiled", "asked", "finished"], 1, "smiled is /d/. helped, asked and finished are /t/."),
            pick("", ["wanted", "painted", "added", "looked"], 3, "looked is /t/. wanted, painted and added are /ɪd/."),
            pick("", ["mixed", "enjoyed", "cried", "arrived"], 0, "mixed is /t/ (x = /ks/). enjoyed, cried and arrived are /d/.")
          ]
        },
        {
          head: "Questions 12–14", instr: "Choose the correct answer.",
          items: [
            pick("Which word has an extra syllable?", ["walked", "waited", "played"], 1, "wait-ed: after t, -ed adds a syllable /ɪd/."),
            pick("Which word has an extra syllable?", ["missed", "cleaned", "needed"], 2, "need-ed: after d, -ed adds a syllable /ɪd/."),
            pick("“My grandfather has a crooked walking stick.” How does crooked end?", SND, 2, "crooked here is an adjective. Adjectives like crooked, naked, wicked and beloved say /ɪd/.")
          ]
        }
      ]
    },
    {
      id: "B", title: "Section B: Listening",
      parts: [
        {
          head: "Questions 15–19", clip: "clip1",
          instr: "Listen to a phone call. Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.",
          form: "Riverside Cooking School: Booking form",
          items: [
            gap("Surname: {gap}", ["hartley"], "He spells it: H-A-R-T-L-E-Y. Spelling must be correct.", { show: "HARTLEY" }),
            gap("Phone number: {gap}", ["0903452618"], "“Oh” means 0: 0903 452 618.", { digits: true, wide: true, show: "0903 452 618" }),
            gap("Day of the class: {gap}", ["sunday"], "He says Saturday first, then “actually, no… Sunday”. Listen for the change of mind."),
            gap("Price: ${gap}", ["35", "thirtyfive"], "“It used to be forty, but now it's thirty-five.” Forty is the old price, a trap."),
            gap("Students must bring an {gap}", ["apron"], "The school gives the food and knives. Students bring an apron.")
          ]
        },
        {
          head: "Questions 20–24", clip: "clip2",
          instr: "Listen to a student talking about last weekend. Complete the sentences. Write ONE WORD ONLY for each answer.",
          items: [
            gap("On Saturday morning, they {gap} to the market.", ["walked"], "“we walked to the market together”"),
            gap("The grandmother {gap} a big lunch.", ["cooked"], "“my grandmother cooked a big lunch”"),
            gap("In the afternoon, it {gap} heavily.", ["rained"], "“it rained heavily”"),
            gap("They stayed inside and {gap} an old comedy.", ["watched"], "“we stayed inside and watched an old comedy”"),
            gap("On Sunday, they {gap} some tomatoes.", ["planted"], "“We planted some tomatoes in the garden.”")
          ]
        },
        {
          head: "Questions 25–26", clip: "clip2", noPlayer: true,
          instr: "Same recording. Choose the correct answer.",
          items: [
            pick("Why did they stay inside?", ["It was too hot.", "It rained heavily.", "The grandfather was ill.", "The market was closed."], 1, "“it rained heavily, so we stayed inside”"),
            pick("What did the grandfather do?", ["He told funny stories.", "He fell asleep.", "He laughed until he cried.", "He cooked lunch."], 2, "The grandmother told the stories. The grandfather laughed until he cried.")
          ]
        }
      ]
    },
    {
      id: "C", title: "Section C: Sounds you heard",
      parts: [
        {
          head: "Questions 27–34", instr: "These verbs are from the second recording. Choose the sound of each -ed ending.",
          items: [
            snd("visited", "/ɪd/", "Ends in t → Tiền Đô → /ɪd/: vis-it-ed."),
            snd("walked", "/t/", "Last sound /k/ = Khi → /t/."),
            snd("rained", "/d/", "Last sound /n/ → Còn lại → /d/."),
            snd("watched", "/t/", "Last sound /tʃ/ = Chờ → /t/."),
            snd("laughed", "/t/", "gh sounds /f/ = Phí → /t/."),
            snd("cried", "/d/", "Last sound is a vowel → Còn lại → /d/."),
            snd("planted", "/ɪd/", "Ends in t → Tiền Đô → /ɪd/: plant-ed."),
            snd("enjoyed", "/d/", "Last sound is a vowel → Còn lại → /d/.")
          ]
        }
      ]
    }
  ];

  var SCRIPTS = {
    clip1: "Receptionist: Good morning, Riverside Cooking School. How can I help you?\n" +
      "Caller: Hi. I'd like to book a place on the weekend cooking class, please.\n" +
      "Receptionist: Of course. Can I have your surname?\n" +
      "Caller: Yes, it's Hartley. That's H-A-R-T-L-E-Y.\n" +
      "Receptionist: Thank you, Mr Hartley. And a contact phone number?\n" +
      "Caller: It's oh nine oh three, four five two, six one eight.\n" +
      "Receptionist: Oh nine oh three, four five two, six one eight. Great. Which day would you like, Saturday or Sunday?\n" +
      "Caller: Saturday, please. Oh, actually, no. I work on Saturdays. Sunday is better.\n" +
      "Receptionist: Sunday it is. The class starts at ten in the morning.\n" +
      "Caller: And how much does it cost? A friend told me it was forty dollars.\n" +
      "Receptionist: It used to be forty, but now it's thirty-five dollars.\n" +
      "Caller: Great. Do I need to bring anything?\n" +
      "Receptionist: We give you all the food and the knives. Just bring an apron.\n" +
      "Caller: An apron. No problem. Thank you very much!",
    clip2: "Last weekend, I visited my grandparents in the countryside. On Saturday morning, we walked to the market together. " +
      "Then my grandmother cooked a big lunch: fish soup, rice and fried vegetables. In the afternoon, it rained heavily, so we stayed inside " +
      "and watched an old comedy. My grandmother told funny stories about my mum, and my grandfather laughed until he cried. " +
      "On Sunday, the sun came out. We planted some tomatoes in the garden. After lunch, I started my trip home. I really enjoyed the weekend."
  };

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
  S.plays = S.plays || {};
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
  var audios = {};

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function cleanName(s) { return String(s || "").replace(/\s+/g, " ").trim().slice(0, 40); }
  function mmss(ms) {
    var t = Math.max(0, Math.round(ms / 1000));
    return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2);
  }
  function norm(q, v) {
    v = String(v || "").toLowerCase();
    if (q.digits) return v.replace(/\D/g, "");
    v = v.replace(/\b(an?|the|dollars?|usd)\b/g, "").replace(/[^a-z0-9]/g, "");
    return v;
  }
  function isRight(q) {
    var a = S.answers[q.id];
    if (q.kind === "choice") return a === q.answer;
    return q.accept.indexOf(norm(q, a)) !== -1;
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
      '<h1>Week 4 Homework Exam</h1>' +
      '<p class="sub">-ed sounds and Listening · 34 questions · ' + MINUTES + ' minutes</p>' +
      '<div class="note">' +
      '<p><b>Section A</b> (14): the three -ed sounds /t/, /d/ and /ɪd/.</p>' +
      '<p><b>Section B</b> (12): two recordings. You can play each recording <b>' + MAX_PLAYS + ' times</b>.</p>' +
      '<p><b>Section C</b> (8): the -ed sounds of verbs from the second recording.</p>' +
      '</div>' +
      '<p>Use headphones and find a quiet place. The timer starts when you press <b>Start</b>. Your answers are saved in this browser if the page reloads.</p>' +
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
  function playerHtml(clip) {
    var left = MAX_PLAYS - (S.plays[clip] || 0);
    return '<div class="player" data-clip="' + clip + '">' +
      '<button class="btn play" type="button"' + (left <= 0 ? " disabled" : "") + '>' + (left <= 0 ? "No plays left" : "▶ Play recording") + '</button>' +
      '<span class="meter" aria-hidden="true"><i></i></span>' +
      '<span class="left">' + left + ' of ' + MAX_PLAYS + ' plays left</span>' +
      '</div>';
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
    var html = '<h1>Week 4 Homework Exam</h1><p class="sub">Name: <b>' + esc(S.name) + '</b></p>';
    SECTIONS.forEach(function (sec) {
      html += '<h2>' + esc(sec.title) + '</h2>';
      sec.parts.forEach(function (part) {
        html += '<h3>' + esc(part.head) + '</h3><p class="instr">' + esc(part.instr) + '</p>';
        if (part.clip && !part.noPlayer) html += playerHtml(part.clip);
        var qs = part.items.map(questionHtml).join("");
        html += part.form ? '<div class="form"><div class="form-h">' + esc(part.form) + '</div>' + qs + '</div>' : qs;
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
    root.querySelectorAll(".player").forEach(wirePlayer);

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

  function wirePlayer(box) {
    var clip = box.getAttribute("data-clip");
    var btn = box.querySelector(".play");
    var bar = box.querySelector(".meter i");
    var left = box.querySelector(".left");
    var au = audios[clip] || (audios[clip] = new Audio("audio/" + clip + ".mp3"));
    au.preload = "auto";
    function refresh() {
      var n = MAX_PLAYS - (S.plays[clip] || 0);
      left.textContent = n + " of " + MAX_PLAYS + " plays left";
      btn.disabled = n <= 0 || !au.paused;
      btn.textContent = n <= 0 ? "No plays left" : (!au.paused ? "Playing…" : (n < MAX_PLAYS ? "▶ Play again" : "▶ Play recording"));
    }
    btn.addEventListener("click", function () {
      if ((S.plays[clip] || 0) >= MAX_PLAYS) return;
      Object.keys(audios).forEach(function (k) { if (k !== clip) audios[k].pause(); });
      S.plays[clip] = (S.plays[clip] || 0) + 1;
      save();
      au.currentTime = 0;
      var p = au.play();
      if (p && p.catch) p.catch(function () { S.plays[clip]--; save(); refresh(); left.textContent = "The audio didn't start. Try again."; });
      refresh();
    });
    au.addEventListener("timeupdate", function () { if (au.duration) bar.style.width = (100 * au.currentTime / au.duration) + "%"; });
    au.addEventListener("play", refresh);
    au.addEventListener("ended", function () { bar.style.width = "100%"; refresh(); });
    au.addEventListener("pause", refresh);
    refresh();
  }

  function startTimer() {
    clearInterval(tick);
    timerEl.hidden = false;
    function step() {
      var left = S.started + MINUTES * 60000 - Date.now();
      timerEl.textContent = mmss(left);
      timerEl.classList.toggle("low", left < 5 * 60000);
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
    Object.keys(audios).forEach(function (k) { audios[k].pause(); });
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
      name: S.name, pid: pid(), lesson: LESSON, activity: "-ed sounds + Listening", type: "Exam",
      exam: EXAM_ID, workId: d.workId,
      work: ALL.map(function (q) {
        return { n: q.n, sec: q.sec, q: labelText(q), given: answered(q) ? String(shown(q, S.answers[q.id])) : "", right: rightText(q), ok: isRight(q) };
      }),
      score: t.got, total: t.of,
      details: "A " + t.by.A.got + "/" + t.by.A.of + " · B " + t.by.B.got + "/" + t.by.B.of + " · C " + t.by.C.got + "/" + t.by.C.of +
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

    html += '<div class="note"><p><b>Remember:</b> <i>Tiền Đô</i> (t, d) → /ɪd/ · <i>Khi Sang Sông Phải Chờ Thu Phí</i> (k, s, sh, p, ch, th, f) → /t/ · <i>Còn lại</i> → /d/</p></div>';

    SECTIONS.forEach(function (sec) {
      html += '<h2>' + esc(sec.title) + '</h2>';
      ALL.filter(function (q) { return q.sec === sec.id; }).forEach(function (q) {
        var ok = isRight(q), a = S.answers[q.id];
        var right = q.kind === "choice" ? q.options[q.answer] : (q.show || q.accept[0]);
        var label = q.prompt ? q.prompt.replace("{gap}", "____") : q.options.join(" · ");
        html += '<div class="res ' + (ok ? "ok" : "bad") + '">' +
          '<span class="mark">' + q.n + '. ' + (ok ? "✓" : "✗") + '</span> ' + esc(label) +
          '<div>Your answer: <b>' + (answered(q) ? esc(shown(q, a)) : "(blank)") + '</b>' + (ok ? "" : ' · Correct: <b>' + esc(right) + '</b>') + '</div>' +
          '<div class="why">' + esc(q.why) + '</div></div>';
      });
    });

    html += '<h2>Recording scripts</h2>' +
      '<details><summary>Recording 1: phone call</summary><p class="script">' + esc(SCRIPTS.clip1) + '</p></details>' +
      '<details><summary>Recording 2: last weekend</summary><p class="script">' + esc(SCRIPTS.clip2) + '</p></details>' +
      '<div class="submit-row">' + (d.workId && SCRIPT_URL ? '<a class="btn" href="' + esc(workUrl(d.workId)) + '" style="text-decoration:none">View your work</a>' : "") +
      '<button class="btn ghost" type="button" id="again">Try again</button>' +
      '<a class="btn ghost" href="../../" style="text-decoration:none">Back to Practice Quest</a></div>';
    root.innerHTML = html;
    document.getElementById("again").addEventListener("click", function () {
      S = { name: S.name, answers: {}, plays: {}, attempt: (S.attempt || 1) + 1, history: S.history };
      save();
      renderStart();
      window.scrollTo(0, 0);
    });
  }

  /* ---------- View your work (student) ---------- */
  function getJson(url) { return fetch(url).then(function (r) { return r.json(); }); }
  function markOf(it) { return it.mark === "✓" ? true : it.mark === "✗" ? false : !!it.auto; }

  function renderWork(id) {
    timerEl.hidden = true;
    root.innerHTML = '<h1>Your work</h1><p class="sub">Loading…</p>';
    if (!SCRIPT_URL) { root.innerHTML = '<h1>Your work</h1><p>Saving work is not turned on for this site.</p>'; return; }
    getJson(SCRIPT_URL + "?action=work&id=" + encodeURIComponent(id)).then(function (res) {
      if (!res.ok) throw new Error(res.error || "error");
      var sm = res.summary, items = res.items, marked = items.some(function (i) { return i.mark || i.comment; }) || !!sm.marked;
      var got = items.filter(markOf).length;
      var html = '<h1>Your work</h1><p class="sub">' + esc(sm.student) + ' · ' + esc(sm.lesson) + ' · ' + esc(new Date(sm.time).toLocaleString()) + '</p>' +
        '<div class="score"><div class="total">' + (marked ? "Marked by teacher" : "Auto score") + '<b>' + got + ' / ' + items.length + '</b></div>' +
        (marked ? '<div>Auto score<b>' + esc(sm.score) + ' / ' + esc(sm.total) + '</b></div>' : '') + '</div>' +
        (marked ? "" : '<p class="send">Your teacher hasn\'t marked this yet. Check back later.</p>') +
        (sm.note ? '<div class="note"><p><b>Teacher\'s note:</b> ' + esc(sm.note) + '</p></div>' : "");
      items.forEach(function (it) {
        var ok = markOf(it), changed = it.mark && (it.mark === "✓") !== !!it.auto;
        html += '<div class="res ' + (ok ? "ok" : "bad") + '"><span class="mark">' + esc(it.n) + '. ' + (ok ? "✓" : "✗") + '</span> ' + esc(it.q) +
          '<div>Your answer: <b>' + (String(it.given).trim() ? esc(it.given) : "(blank)") + '</b>' + (ok ? "" : ' · Correct: <b>' + esc(it.right) + '</b>') + '</div>' +
          (changed ? '<div class="why">Teacher changed the mark to ' + (ok ? "correct" : "wrong") + '.</div>' : "") +
          (it.comment ? '<div class="comment"><b>Teacher:</b> ' + esc(it.comment) + '</div>' : "") + '</div>';
      });
      html += '<div class="submit-row"><a class="btn ghost" href="' + esc(location.pathname) + '" style="text-decoration:none">Back to the exam</a></div>';
      root.innerHTML = html;
    }).catch(function () {
      root.innerHTML = '<h1>Your work</h1><p>Couldn\'t load this work. Check the link, or try again in a minute.</p>';
    });
  }

  /* ---------- Marking (teacher) ---------- */
  function markTitle() { var t = document.querySelector(".bar .title"); if (!/Marking/.test(t.textContent)) t.textContent += " · Marking"; }
  function teacherKey() { try { return localStorage.getItem(TEACHER_KEY_STORE) || ""; } catch (e) { return ""; } }

  function renderTeacher(msg) {
    timerEl.hidden = true;
    markTitle();
    var key = teacherKey();
    if (!SCRIPT_URL) { root.innerHTML = '<h1>Marking</h1><p>Turn on the class script first (scriptUrl in config.js).</p>'; return; }
    if (!key) {
      root.innerHTML = '<h1>Marking</h1>' + (msg ? '<p class="warn">' + esc(msg) + '</p>' : "") +
        '<form class="field" id="key-form"><label for="tkey">Teacher key</label><input id="tkey" type="password" autocomplete="off" required>' +
        '<button class="btn" type="submit">Open</button></form><p class="sub">The key is in the score sheet\'s Settings tab (cell B1). It stays in this browser.</p>';
      document.getElementById("key-form").addEventListener("submit", function (e) {
        e.preventDefault();
        try { localStorage.setItem(TEACHER_KEY_STORE, document.getElementById("tkey").value.trim()); } catch (err) { /* ignore */ }
        renderTeacher();
      });
      return;
    }
    root.innerHTML = '<h1>Marking</h1><p class="sub">Loading submissions…</p>';
    getJson(SCRIPT_URL + "?action=list&key=" + encodeURIComponent(key)).then(function (res) {
      if (!res.ok) {
        if (res.error === "bad_key") { try { localStorage.removeItem(TEACHER_KEY_STORE); } catch (e) { /* ignore */ } return renderTeacher("That key didn't work."); }
        throw new Error(res.error);
      }
      var items = res.items.filter(function (x) { return x.lesson === LESSON; });
      var html = '<h1>Marking</h1><p class="sub">' + items.length + ' submission' + (items.length === 1 ? "" : "s") + ' for ' + esc(LESSON) + '. Newest first.</p>';
      if (!items.length) html += '<p>No submissions yet.</p>';
      else html += '<table class="list"><thead><tr><th>Student</th><th>Submitted</th><th>Auto</th><th>Marked</th><th></th></tr></thead><tbody>' +
        items.map(function (x) {
          return '<tr><td>' + esc(x.student) + '</td><td>' + esc(new Date(x.time).toLocaleString()) + '</td><td>' + esc(x.score) + ' / ' + esc(x.total) + '</td><td>' + (x.marked ? esc(x.marked) : '<span class="warn">not yet</span>') + '</td>' +
            '<td><a href="' + esc(location.pathname + "?teacher&mark=" + x.workId) + '">' + (x.marked ? "Review" : "Mark") + '</a></td></tr>';
        }).join("") + '</tbody></table>';
      html += '<p class="sub"><a href="#" id="forget">Forget the key on this device</a></p>';
      root.innerHTML = html;
      document.getElementById("forget").addEventListener("click", function (e) { e.preventDefault(); try { localStorage.removeItem(TEACHER_KEY_STORE); } catch (err) { /* ignore */ } renderTeacher(); });
    }).catch(function () { root.innerHTML = '<h1>Marking</h1><p>Couldn\'t load submissions. Try again in a minute.</p>'; });
  }

  function renderMark(id) {
    timerEl.hidden = true;
    markTitle();
    var key = teacherKey();
    if (!key) return renderTeacher();
    root.innerHTML = '<h1>Marking</h1><p class="sub">Loading…</p>';
    getJson(SCRIPT_URL + "?action=work&id=" + encodeURIComponent(id)).then(function (res) {
      if (!res.ok) throw new Error(res.error);
      var sm = res.summary, items = res.items;
      var state = {};
      items.forEach(function (it) { state[it.n] = { mark: it.mark === "✓" ? "ok" : it.mark === "✗" ? "bad" : "", comment: it.comment || "", auto: !!it.auto }; });
      var html = '<p><a href="' + esc(location.pathname + "?teacher") + '">&larr; All submissions</a></p>' +
        '<h1>' + esc(sm.student) + '</h1><p class="sub">' + esc(sm.lesson) + ' · ' + esc(new Date(sm.time).toLocaleString()) + ' · ' + esc(sm.details) + '</p>' +
        '<div class="score"><div class="total">Marked<b id="mark-total"></b></div><div>Auto<b>' + esc(sm.score) + ' / ' + esc(sm.total) + '</b></div></div>' +
        '<p class="sub">Each answer starts with the automatic mark. Click ✓ or ✗ to change it, and add a comment if you like.</p>';
      items.forEach(function (it) {
        html += '<div class="res mark-item" data-n="' + esc(it.n) + '"><span class="mark">' + esc(it.n) + '.</span> ' + esc(it.q) +
          '<div>Answer: <b>' + (String(it.given).trim() ? esc(it.given) : "(blank)") + '</b> · Correct: <b>' + esc(it.right) + '</b> · Auto: ' + (it.auto ? "✓" : "✗") + '</div>' +
          '<div class="mark-row"><button type="button" class="opt" data-v="ok">✓ Correct</button><button type="button" class="opt" data-v="bad">✗ Wrong</button>' +
          '<input class="gap wide comment-in" placeholder="Comment (optional)" maxlength="300" value="' + esc(it.comment || "") + '" aria-label="Comment for question ' + esc(it.n) + '"></div></div>';
      });
      html += '<h2>Note to the student</h2><textarea id="note" rows="3" maxlength="500" class="note-in">' + esc(sm.note || "") + '</textarea>' +
        '<div class="submit-row"><button class="btn" type="button" id="save-marks">Save marks</button><span id="save-msg"></span></div>' +
        '<p class="sub">Student\'s link to see your marks: <a href="' + esc(workUrl(id)) + '">View their work</a></p>';
      root.innerHTML = html;

      function paint() {
        var got = 0;
        root.querySelectorAll(".mark-item").forEach(function (el) {
          var st = state[el.getAttribute("data-n")], ok = st.mark ? st.mark === "ok" : st.auto;
          if (ok) got++;
          el.classList.toggle("ok", ok); el.classList.toggle("bad", !ok);
          el.querySelectorAll(".opt").forEach(function (b) { b.setAttribute("aria-pressed", String((st.mark || (st.auto ? "ok" : "bad")) === b.getAttribute("data-v"))); });
        });
        document.getElementById("mark-total").textContent = got + " / " + items.length;
      }
      root.querySelectorAll(".mark-item").forEach(function (el) {
        var st = state[el.getAttribute("data-n")];
        el.querySelectorAll(".opt").forEach(function (b) {
          b.addEventListener("click", function () { var v = b.getAttribute("data-v"); st.mark = (v === "ok") === st.auto ? "" : v; paint(); });
        });
        el.querySelector(".comment-in").addEventListener("input", function (e) { st.comment = e.target.value; });
      });
      paint();
      document.getElementById("save-marks").addEventListener("click", function () {
        var btn = this, msgEl = document.getElementById("save-msg");
        btn.disabled = true; msgEl.textContent = "Saving…";
        var body = JSON.stringify({ action: "mark", key: key, workId: id, note: document.getElementById("note").value,
          marks: Object.keys(state).map(function (n) { return { n: +n, mark: state[n].mark, comment: state[n].comment }; }) });
        fetch(SCRIPT_URL, { method: "POST", body: body }).then(function (r) { return r.json(); }).then(function (r) {
          btn.disabled = false;
          if (!r.ok) { msgEl.innerHTML = '<span class="warn">Not saved: ' + esc(r.error) + '</span>'; return; }
          msgEl.textContent = "✓ Saved. Marked score " + r.marked + " / " + r.total + ".";
        }).catch(function () { btn.disabled = false; msgEl.innerHTML = '<span class="warn">Not saved. Check your connection and try again.</span>'; });
      });
    }).catch(function () { root.innerHTML = '<h1>Marking</h1><p>Couldn\'t load this submission.</p>'; });
  }

  var params = new URLSearchParams(location.search);
  if (params.has("teacher") && params.get("mark")) renderMark(params.get("mark"));
  else if (params.has("teacher")) renderTeacher();
  else if (params.get("work")) renderWork(params.get("work"));
  else if (S.done) renderResults();
  else if (S.started) renderExam();
  else renderStart();

  window.EXAM_WEEK4 = { questions: ALL, sections: SECTIONS };
})();
