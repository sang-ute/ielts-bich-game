/* Week 5 homework exam: "A memorable trip" (lesson 7 Dec).
 * Travel words, past simple vs past continuous, a short reading story, and -ed sounds.
 * Answers and the timer are saved in this browser, so a refresh doesn't lose work.
 * When config.js has a scriptUrl, the final score and every answer go to the class score sheet. */
(function () {
  "use strict";

  var CFG = window.QUEST_CONFIG || {};
  var SCRIPT_URL = CFG.scriptUrl || "";
  var KEY = "ielts-exam-week5-v1";
  var GAME_KEY = "ielts-quest-v1";
  var MINUTES = 35;
  var EXAM_ID = "week-5";
  var LESSON = "Week 5 exam";
  var ACTIVITY = "A memorable trip";
  var SND = ["/t/", "/d/", "/ɪd/"];
  var TFNG = ["TRUE", "FALSE", "NOT GIVEN"];

  /* ---------- Questions ---------- */
  function snd(word, answer, why) {
    return { kind: "choice", prompt: word, options: SND, answer: SND.indexOf(answer), why: why, inline: true };
  }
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
    title: "A Day I Will Never Forget",
    paras: [
      "Last April, my two best friends and I went to Ha Long Bay. We booked a small hotel online. It was really affordable, only 300,000 dong a night, but it was clean and the staff were friendly. We set off from Hanoi at six in the morning by bus. The journey took four hours, and it was exhausting because the bus was packed and the air conditioning was broken.",
      "On the second day, we went on a boat trip around the bay. The sun was shining and the sea was calm. While we were sailing past the islands, our guide told us old stories about dragons. The view was breathtaking: hundreds of limestone islands rising out of the green water. My friend Mai took more than two hundred photos.",
      "In the afternoon, we were kayaking into a cave when it suddenly started to rain. We paddled back to the boat as fast as we could, but we got completely wet. Unfortunately, my phone fell into the water, so I lost all my photos from the trip. At first, I was very upset. However, Mai sent me her photos that evening, and we laughed about it over a seafood dinner.",
      "In the end, it was an unforgettable trip. It taught me two things: always bring a waterproof bag, and always travel with good friends."
    ]
  };

  var SECTIONS = [
    {
      id: "A", title: "Section A: Travel words",
      parts: [
        {
          head: "Questions 1–5", instr: "Complete each sentence with a word or phrase from the box. Use each one once.",
          bank: ["set off", "packed", "breathtaking", "affordable", "sightseeing"],
          items: [
            gap("Our flight was at 7 a.m., so we had to {gap} for the airport before sunrise.", ["setoff"], "Set off = start a journey.", { show: "set off" }),
            gap("The beach was {gap} with families, so we couldn't find a place to sit.", ["packed"], "Packed (with people) = very crowded."),
            gap("From the top of Fansipan, the view was {gap}.", ["breathtaking"], "Breathtaking = so beautiful that you stop and look."),
            gap("Street food in Hoi An is very {gap}: a bowl of noodles costs about 30,000 dong.", ["affordable"], "Affordable = not expensive. The price is the clue."),
            gap("We went {gap} in the Old Quarter all morning.", ["sightseeing"], "Go sightseeing = visit the famous places as a tourist.")
          ]
        },
        {
          head: "Questions 6–10", instr: "Choose the correct answer.",
          items: [
            pick("After a 12-hour flight, I felt really ___.", ["exhaust", "exhausting", "exhausted"], 2, "People FEEL exhausted (-ed). The flight IS exhausting (-ing)."),
            pick("The walk to the waterfall was long and ___.", ["exhausted", "exhausting", "exhaust"], 1, "The walk causes the feeling, so -ing: exhausting."),
            pick("Which phrase means “start a journey”?", ["set up", "set off", "get off", "put off"], 1, "Set off = start a journey. Set up = start a business; get off = leave a bus; put off = delay."),
            pick("Which word makes the strongest, band-6+ sentence? “The sunset over the sea was ___.”", ["nice", "good", "breathtaking", "okay"], 2, "Breathtaking is much stronger and more precise than nice or good."),
            pick("“The night market was packed.” Packed means…", ["closed", "very crowded", "full of boxes", "quiet"], 1, "Packed with people = very crowded.")
          ]
        }
      ]
    },
    {
      id: "B", title: "Section B: Past simple or past continuous?",
      parts: [
        {
          head: "Questions 11–16", instr: "Choose the correct answer.",
          items: [
            pick("When we arrived at the hotel, it ___ heavily.", ["rained", "was raining", "rains"], 1, "Background to the story, already in progress when we arrived: past continuous."),
            pick("I ___ my passport while I was waiting at the gate.", ["was losing", "lost", "lose"], 1, "A short, finished action that happens during a longer one: past simple."),
            pick("While my dad ___ the car, my mum was reading the map.", ["drove", "was driving", "drives"], 1, "Two long actions at the same time: both past continuous."),
            pick("Two years ago, we ___ to Da Lat for Tet.", ["were travelling", "travelled", "travel"], 1, "A finished trip at a finished time (two years ago): past simple."),
            pick("We ___ dinner when the lights went out.", ["had", "were having", "have"], 1, "The longer action that was interrupted: past continuous."),
            pick("We waited for three hours. ___, the ferry arrived.", ["In the end", "At the end", "In the end of", "Suddenly of"], 0, "In the end = finally, after a long time. “At the end” needs “of” + a noun: at the end of the trip.")
          ]
        },
        {
          head: "Questions 17–20", instr: "Write the verb in brackets in the past simple or past continuous.",
          items: [
            gap("I {gap} (take) a photo when a monkey grabbed my hat.", ["wastaking"], "The longer action that was interrupted: was taking.", { wide: true, show: "was taking" }),
            gap("The monkey {gap} (run) away with it into the trees.", ["ran"], "A short, finished action: past simple. Run → ran (irregular)."),
            gap("While we {gap} (sleep) on the night bus, it crossed the mountains.", ["weresleeping"], "While + the longer action in progress: were sleeping.", { wide: true, show: "were sleeping" }),
            gap("We finally {gap} (arrive) in Sa Pa at 5 a.m.", ["arrived"], "A finished action at a time in the past: past simple. Arrived ends in /d/.")
          ]
        }
      ]
    },
    {
      id: "C", title: "Section C: Reading",
      parts: [
        {
          head: "Questions 21–26", passage: PASSAGE,
          instr: "Read the story. Do the statements agree with the story? Choose TRUE, FALSE or NOT GIVEN.",
          items: [
            tf("The writer went to Ha Long Bay with two friends.", "TRUE", "“my two best friends and I went to Ha Long Bay”"),
            tf("The hotel was expensive but comfortable.", "FALSE", "“It was really affordable”: affordable means NOT expensive."),
            tf("The bus journey was very tiring.", "TRUE", "“it was exhausting”: exhausting = very tiring. A paraphrase, not the same word."),
            tf("The guide spoke to them in English.", "NOT GIVEN", "The guide told stories, but the story never says which language."),
            tf("It was raining during the boat trip in the morning.", "FALSE", "“The sun was shining and the sea was calm.” The rain came in the afternoon."),
            tf("The writer bought a new phone after the trip.", "NOT GIVEN", "The phone fell into the water, but the story doesn't say she bought a new one.")
          ]
        },
        {
          head: "Questions 27–31", instr: "Complete the sentences. Write ONE WORD ONLY from the story for each answer.",
          items: [
            gap("The bus was {gap}, and the air conditioning didn't work.", ["packed"], "“the bus was packed and the air conditioning was broken”"),
            gap("The view of the islands was {gap}.", ["breathtaking"], "“The view was breathtaking”"),
            gap("It started to rain while they were {gap} into a cave.", ["kayaking"], "“we were kayaking into a cave when it suddenly started to rain”. Past continuous for the longer action."),
            gap("That evening, Mai sent the writer her {gap}.", ["photos", "photographs", "pictures"], "“Mai sent me her photos that evening”"),
            gap("The writer's advice is to always bring a {gap} bag.", ["waterproof"], "“always bring a waterproof bag”")
          ]
        },
        {
          head: "Question 32", instr: "Choose the correct answer.",
          items: [
            pick("Why does the writer remember the trip?", [
              "Because the hotel was the best she had stayed in.",
              "Because it was beautiful, things went wrong, and her friends helped.",
              "Because she took more than two hundred photos.",
              "Because it was her first time on a boat."
            ], 1, "The last paragraph: the trip was unforgettable and taught her to bring a waterproof bag and travel with good friends. Mai took the 200 photos, not the writer.")
          ]
        }
      ]
    },
    {
      id: "D", title: "Section D: -ed sounds from the story",
      parts: [
        {
          head: "Questions 33–36", instr: "These verbs are from the story. Choose the sound of each -ed ending.",
          items: [
            snd("booked", "/t/", "Last sound /k/ = Khi → /t/."),
            snd("started", "/ɪd/", "Ends in t → Tiền Đô → /ɪd/: start-ed, 2 syllables."),
            snd("paddled", "/d/", "Last sound /l/ → Còn lại → /d/."),
            snd("laughed", "/t/", "gh sounds /f/ = Phí → /t/. Follow the sound, not the spelling.")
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
      '<h1>Week 5 Homework Exam</h1>' +
      '<p class="sub">A memorable trip · ' + ALL.length + ' questions · ' + MINUTES + ' minutes</p>' +
      '<div class="note">' +
      '<p><b>Section A</b> (10): travel words from the lesson.</p>' +
      '<p><b>Section B</b> (10): past simple or past continuous.</p>' +
      '<p><b>Section C</b> (12): a short story about a trip. True / False / Not Given and one-word answers.</p>' +
      '<p><b>Section D</b> (4): the -ed sounds of verbs from the story.</p>' +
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
    var html = '<h1>Week 5 Homework Exam</h1><p class="sub">Name: <b>' + esc(S.name) + '</b></p>';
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
      '<p><b>Past simple</b>: a finished action or the main events of the story (we <i>set off</i>, it <i>started</i> to rain).</p>' +
      '<p><b>Past continuous</b>: the background, or the longer action that gets interrupted (the sun <i>was shining</i>; we <i>were kayaking</i> when…).</p>' +
      '<p><b>-ing or -ed?</b> The trip is <i>exhausting</i>; I feel <i>exhausted</i>.</p></div>';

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

  window.EXAM_WEEK5 = { questions: ALL, sections: SECTIONS };
})();
