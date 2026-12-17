/* Shared pages for every exam and reading test:
 *   ?work=<id>            a student's own submission, with the teacher's marks and comments
 *   ?teacher              the teacher's list of all submissions (needs the teacher's Google sign-in, see teacher-signin.js)
 *   ?teacher&mark=<id>    mark one submission answer by answer
 * Use: ExamWork.route({ root, timerEl, scriptUrl, paper }) returns true when it drew one of these pages.
 *
 * paper(summary) gives the test as the student saw it, so answers are shown on the paper itself; return null
 * for another test's submission (then it falls back to a plain list). It is a list of pages:
 *   { title, nav, left, groups: [{ head, instr, before, box: { title, rows: [[key, text]] }, items: [question] }] }
 *   left / before are ready-made HTML (passage, recording, map); everything else is plain text.
 *   question: { n, num, sub, ui: "list" | "row" | "select" | "text", prompt, options, values, letters, answer, why }
 *     n = number in the sheet, num = number shown, values = how each option is saved (default: its text).
 * Weekly exams build it with ExamWork.fromSections(SECTIONS). */
(function () {
  "use strict";
  var root, timerEl, SCRIPT_URL, paperFor;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function workUrl(id) { return location.pathname + "?work=" + id; }

  /* ---------- View your work (student) ---------- */
  function getJson(url) { return fetch(url).then(function (r) { return r.json(); }); }
  function markOf(it) { return it.mark === "✓" ? true : it.mark === "✗" ? false : !!it.auto; }
  // Free answers (essays, speaking recordings) have "—" as the correct answer: the teacher writes feedback, no ✓/✗.
  function isFree(it) { return String(it.right) === "—"; }
  function scored(items) { return items.filter(function (it) { return !isFree(it); }); }
  function freeAnswer(it) {
    var g = String(it.given || "");
    if (/^https:\/\/drive\.google\.com\//.test(g)) return '<p><a href="' + esc(g) + '" target="_blank" rel="noopener">▶ Listen to the recording</a></p>';
    if (!g.trim()) return '<p><b>(blank)</b></p>';
    return '<div class="essay">' + esc(g) + '</div>';
  }

  /* ---------- The test paper with the answers on it ---------- */
  function same(a, b) { return String(a).trim().slice(0, 120).trim() === String(b).trim().slice(0, 120).trim(); } // the sheet keeps 120 characters
  function indexOfAnswer(list, v) { for (var i = 0; i < list.length; i++) if (same(list[i], v)) return i; return -1; }
  function answerHtml(q, it, who) {
    var given = String(it.given == null ? "" : it.given).trim();
    var key = it.auto ? "" : '<p class="pkey">Correct answer: <b>' + esc(it.right) + '</b></p>';
    var none = '<p class="pnone">' + who + ': <b>(blank)</b></p>';
    if (q.ui === "text") {
      var gap = '<span class="pgap" title="' + who + '">' + (given ? esc(given) : "(blank)") + '</span>';
      var text = q.prompt.indexOf("{gap}") === -1 ? q.prompt + " {gap}" : q.prompt;
      return '<p class="prompt">' + text.split("{gap}").map(esc).join(gap) + '</p>' + key;
    }
    var pick = given ? indexOfAnswer(q.values || q.options, given) : -1;
    var head = q.prompt ? '<p class="prompt">' + esc(q.prompt) + '</p>' : "";
    if (given && pick === -1) return head + '<p class="pnone">' + who + ': <b>' + esc(given) + '</b></p>' + key; // the question has changed since
    if (q.ui === "select") return '<div class="pselrow">' + head + '<span class="pgap" title="' + who + '">' + (given ? esc(q.options[pick]) : "(blank)") + '</span></div>' + key;
    return head + '<ul class="popts ' + q.ui + '">' + q.options.map(function (o, i) {
      var chosen = i === pick, right = i === q.answer;
      return '<li class="popt' + (chosen ? " chosen" : "") + (right ? " right" : "") + '"><span class="pdot" aria-hidden="true">' + (right ? "✓" : chosen ? "✗" : "") + '</span><span>' +
        (q.letters ? '<b>' + "ABCDEFGHIJ"[i] + '</b> ' : "") + esc(o) + '</span>' +
        (chosen || right ? '<em>' + (chosen ? who : "") + (chosen && right ? " · " : "") + (right ? "Correct" : "") + '</em>' : "") + '</li>';
    }).join("") + '</ul>' + (given ? "" : none);
  }
  // card(question, item) draws one question; pages with a left side put it next to the questions.
  function paperHtml(sm, items, card) {
    var pages = paperFor ? paperFor(sm) : null, byN = {}, nav = "";
    root.classList.toggle("wide", !!pages);
    items.forEach(function (it) { byN[it.n] = it; });
    function num(n, label) { nav += '<button type="button" class="pnum" data-jump="' + esc(n) + '">' + esc(label) + '</button>'; }
    var html = (pages || []).map(function (p) {
      if (p.nav) nav += '<span class="pnavl">' + esc(p.nav) + '</span>';
      var qs = p.groups.map(function (g) {
        return '<div class="pgroup">' + (g.head ? '<h3>' + esc(g.head) + '</h3>' : "") + (g.instr ? '<p class="instr">' + esc(g.instr) + '</p>' : "") + (g.before || "") +
          (g.box ? '<div class="pbox">' + (g.box.title ? '<div class="pbox-h">' + esc(g.box.title) + '</div>' : "") + g.box.rows.map(function (r) { return '<p>' + (r[0] ? '<b>' + esc(r[0]) + '</b> ' : "") + esc(r[1]) + '</p>'; }).join("") + '</div>' : "") +
          g.items.map(function (q) {
            var it = byN[q.n]; if (!it) return "";
            delete byN[q.n]; num(q.n, q.num || q.n);
            return (q.sub ? '<h4 class="psub">' + esc(q.sub) + '</h4>' : "") + card(q, it);
          }).join("") + '</div>';
      }).join("");
      return '<section class="ppage">' + (p.title ? '<h2>' + esc(p.title) + '</h2>' : "") +
        (p.left ? '<div class="pp"><aside class="pleft" tabindex="0">' + p.left + '</aside><div class="pright">' + qs + '</div></div>' : qs) + '</section>';
    }).join("");
    var rest = items.filter(function (it) { return byN[it.n]; });
    if (rest.length) html += (pages ? '<h2>' + (rest[0].sec === "S" ? "Speaking" : "Other answers") + '</h2>' : "") + rest.map(function (it) {
      num(it.n, it.n);
      return card({ n: it.n, ui: "text", prompt: it.q + " {gap}" }, it);
    }).join("");
    return html + '<nav class="pnav" aria-label="Questions">' + nav + '</nav>';
  }
  function wirePaper() {
    root.querySelector(".pnav").addEventListener("click", function (e) {
      var b = e.target.closest("[data-jump]"); if (!b) return;
      var el = root.querySelector('.res[data-n="' + b.getAttribute("data-jump") + '"]');
      if (el) el.scrollIntoView({ block: "center" });
    });
  }
  function paintNum(n, ok) {
    var b = root.querySelector('.pnum[data-jump="' + n + '"]');
    if (b) { b.classList.toggle("ok", ok); b.classList.toggle("bad", !ok); }
  }
  function whyHtml(q) { return q.why ? '<p class="why">' + esc(q.why) + '</p>' : ""; }

  function fromSections(sections, leftFor) {
    var pages = [];
    sections.forEach(function (sec) {
      var page = null, left = "";
      sec.parts.forEach(function (part) {
        var l = (leftFor && leftFor(part)) || (part.passage ? '<h4>' + esc(part.passage.title) + '</h4>' + part.passage.paras.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join("") : "");
        if (!page || (l && l !== left)) { page = { title: page ? "" : sec.title, left: l, groups: [] }; left = l; pages.push(page); }
        page.groups.push({
          head: part.head, instr: part.instr,
          box: part.bank ? { title: "Word box", rows: [["", part.bank.join("  ·  ")]] } : part.form ? { rows: [[part.form, ""]] } : null,
          items: part.items.map(function (q) {
            var short = q.kind === "choice" && q.options.every(function (o) { return o.length <= 14; });
            return { n: q.n, ui: q.kind === "text" ? "text" : short ? "row" : "list", prompt: q.prompt, options: q.options, answer: q.answer, why: q.why };
          })
        });
      });
    });
    return pages;
  }

  // Each submission opens on its own test's page (one list shows every test).
  function pageOf(lesson) {
    var m, path = /^Reading: /.test(lesson) ? "reading/" : /^Mock test /.test(lesson) ? "mock/" :
      (m = /^Week (\d+) exam$/.exec(lesson)) ? "exam/week-" + m[1] + "/" : (m = /^Week (\d+) quick review$/.exec(lesson)) ? "exam/week-" + m[1] + "-review/" : "";
    return path ? new URL("../" + path, HERE).pathname : location.pathname;
  }

  // Older rows: the sheet turned the answers TRUE / FALSE into booleans.
  function asText(it) {
    ["given", "right"].forEach(function (k) { if (typeof it[k] === "boolean") it[k] = String(it[k]).toUpperCase(); });
    return it;
  }

  function renderWork(id) {
    timerEl.hidden = true;
    root.innerHTML = '<h1>Your work</h1><p class="sub">Loading…</p>';
    if (!SCRIPT_URL) { root.innerHTML = '<h1>Your work</h1><p>Saving work is not turned on for this site.</p>'; return; }
    getJson(SCRIPT_URL + "?action=work&id=" + encodeURIComponent(id)).then(function (res) {
      if (!res.ok) throw new Error(res.error || "error");
      var sm = res.summary, items = res.items.map(asText), marked = items.some(function (i) { return i.mark || i.comment; }) || !!sm.marked;
      var got = scored(items).filter(markOf).length;
      var head = '<h1>Your work</h1><p class="sub">' + esc(sm.student) + ' · ' + esc(sm.lesson) + ' · ' + esc(new Date(sm.time).toLocaleString()) + '</p>' +
        '<div class="score"><div class="total">' + (marked ? "Marked by teacher" : "Auto score") + '<b>' + got + ' / ' + scored(items).length + '</b></div>' +
        (marked ? '<div>Auto score<b>' + esc(sm.score) + ' / ' + esc(sm.total) + '</b></div>' : '') + '</div>' +
        (marked ? "" : '<p class="send">Your teacher hasn\'t marked this yet. Check back later.</p>') +
        (sm.note ? '<div class="note"><p><b>Teacher\'s note:</b> ' + esc(sm.note) + '</p></div>' : "");
      var html = paperHtml(sm, items, function (q, it) {
        var num = '<span class="mark">' + esc(q.num || it.n) + '.';
        if (isFree(it)) return '<div class="res free" data-n="' + esc(it.n) + '">' + num + '</span> ' + esc(it.q) + freeAnswer(it) +
          (it.comment ? '<div class="comment"><b>Teacher:</b> ' + esc(it.comment) + '</div>' : (marked ? "" : '<div class="why">Your teacher will give feedback on this.</div>')) + '</div>';
        var ok = markOf(it), changed = it.mark && (it.mark === "✓") !== !!it.auto;
        return '<div class="res pq ' + (ok ? "ok" : "bad") + '" data-n="' + esc(it.n) + '">' + num + ' ' + (ok ? "✓" : "✗") + '</span><div class="pbody">' + answerHtml(q, it, "Your answer") + whyHtml(q) +
          (changed ? '<div class="why">Teacher changed the mark to ' + (ok ? "correct" : "wrong") + '.</div>' : "") +
          (it.comment ? '<div class="comment"><b>Teacher:</b> ' + esc(it.comment) + '</div>' : "") + '</div></div>';
      });
      html += '<div class="submit-row"><a class="btn ghost" href="' + esc(location.pathname) + '" style="text-decoration:none">Back</a></div>';
      root.innerHTML = head + html;
      wirePaper();
      scored(items).forEach(function (it) { paintNum(it.n, markOf(it)); });
    }).catch(function () {
      root.innerHTML = '<h1>Your work</h1><p>Couldn\'t load this work. Check the link, or try again in a minute.</p>';
    });
  }

  /* ---------- Marking (teacher) ---------- */
  function markTitle() { var t = document.querySelector(".bar .title"); if (!/Marking/.test(t.textContent)) t.textContent += " · Marking"; }
  var Auth = window.TeacherAuth;
  // teacher-signin.js sits next to this file, wherever the page that loads it is.
  var HERE = (document.currentScript && document.currentScript.src) ||
    ((document.querySelector('script[src*="exam/work.js"], script[src^="../work.js"]') || {}).src) || new URL("../exam/work.js", location.href).href;
  // If the sign-in script didn't run (a blocker, or a stale cached copy), fetch it once more, fresh.
  function retryAuth(src, done) {
    if (window.TeacherAuth) return done(true);
    var s = document.createElement("script");
    s.src = src + "?retry=" + Date.now();
    s.onload = function () { done(!!window.TeacherAuth); };
    s.onerror = function () { done(false); };
    document.head.appendChild(s);
  }
  var AUTH_BLOCKED = '<p class="warn">Couldn\'t load the sign-in script (teacher-signin.js). If you use an ad or privacy blocker, allow this site, then reload.</p>';
  // Shows the Google sign-in button; then runs again(). Returns true when the page must wait for sign-in.
  function needSignIn(msg, again) {
    if (Auth && Auth.token()) return false;
    root.innerHTML = '<h1>Marking</h1>' + (msg ? '<p class="warn">' + esc(msg) + '</p>' : "") +
      '<p>Sign in with the teacher\'s Google account to mark work.</p><div id="g-signin"></div>';
    if (!Auth) {
      var el = document.getElementById("g-signin");
      el.innerHTML = '<p>Loading Google sign-in…</p>';
      retryAuth(new URL("teacher-signin.js", HERE).href, function (ok) { if (ok) { Auth = window.TeacherAuth; again(); } else el.innerHTML = AUTH_BLOCKED; });
      return true;
    }
    Auth.signIn(document.getElementById("g-signin"), again);
    return true;
  }
  function signedInLine() {
    return '<p class="sub">Signed in as ' + esc(Auth.email()) + ' · <a href="#" id="signout">Sign out</a></p>';
  }
  function wireSignOut(again) {
    var a = document.getElementById("signout");
    if (a) a.addEventListener("click", function (e) { e.preventDefault(); Auth.signOut(); again(); });
  }

  function renderTeacher(msg, filter) {
    timerEl.hidden = true;
    markTitle();
    if (!SCRIPT_URL) { root.innerHTML = '<h1>Marking</h1><p>Turn on the class script first (scriptUrl in config.js).</p>'; return; }
    if (needSignIn(msg, function () { renderTeacher("", filter); })) return;
    root.innerHTML = '<h1>Marking</h1><p class="sub">Loading submissions…</p>';
    Auth.post(SCRIPT_URL, { action: "list" }).then(function (res) {
      if (!res.ok) {
        if (!Auth.token()) return renderTeacher(Auth.message(res.error), filter);
        throw new Error(res.error);
      }
      var all = res.items, lessons = [];
      all.forEach(function (x) { if (lessons.indexOf(x.lesson) === -1) lessons.push(x.lesson); });
      var pick = lessons.indexOf(filter) !== -1 ? filter : "";
      var items = all.filter(function (x) { return !pick || x.lesson === pick; });
      var todo = items.filter(function (x) { return !x.marked; }).length;
      var html = '<h1>Marking</h1><p class="sub">' + items.length + ' submission' + (items.length === 1 ? "" : "s") + (todo ? ', ' + todo + ' not marked yet' : "") + '. Newest first.</p>' +
        (lessons.length > 1 ? '<p class="field"><label for="lesson-filter">Show</label><select id="lesson-filter"><option value="">All tests</option>' +
          lessons.map(function (l) { return '<option' + (l === pick ? " selected" : "") + '>' + esc(l) + '</option>'; }).join("") + '</select></p>' : "");
      if (!items.length) html += '<p>No submissions yet.</p>';
      else html += '<table class="list"><thead><tr><th>Student</th><th>Test</th><th>Submitted</th><th>Auto</th><th>Marked</th><th></th></tr></thead><tbody>' +
        items.map(function (x) {
          return '<tr><td>' + esc(x.student) + '</td><td>' + esc(x.lesson) + '</td><td>' + esc(new Date(x.time).toLocaleString()) + '</td><td>' + esc(x.score) + ' / ' + esc(x.total) + '</td><td>' + (x.marked ? esc(x.marked) : '<span class="warn">not yet</span>') + '</td>' +
            '<td><a href="' + esc(pageOf(x.lesson) + "?teacher&mark=" + x.workId) + '">' + (x.marked ? "Review" : "Mark") + '</a></td></tr>';
        }).join("") + '</tbody></table>';
      root.innerHTML = signedInLine() + html;
      var sel = document.getElementById("lesson-filter");
      if (sel) sel.addEventListener("change", function () { renderTeacher("", sel.value); });
      wireSignOut(function () { renderTeacher(); });
    }).catch(function () { root.innerHTML = '<h1>Marking</h1><p>Couldn\'t load submissions. Try again in a minute.</p>'; });
  }

  function renderMark(id) {
    timerEl.hidden = true;
    markTitle();
    if (!SCRIPT_URL) { root.innerHTML = '<h1>Marking</h1><p>Turn on the class script first (scriptUrl in config.js).</p>'; return; }
    if (needSignIn("", function () { renderMark(id); })) return;
    root.innerHTML = '<h1>Marking</h1><p class="sub">Loading…</p>';
    getJson(SCRIPT_URL + "?action=work&id=" + encodeURIComponent(id)).then(function (res) {
      if (!res.ok) throw new Error(res.error);
      var sm = res.summary, items = res.items.map(asText);
      var state = {};
      items.forEach(function (it) { state[it.n] = { mark: it.mark === "✓" ? "ok" : it.mark === "✗" ? "bad" : "", comment: it.comment || "", auto: !!it.auto }; });
      var head = '<p><a href="' + esc(location.pathname + "?teacher") + '">&larr; All submissions</a></p>' +
        '<h1>' + esc(sm.student) + '</h1><p class="sub">' + esc(sm.lesson) + ' · ' + esc(new Date(sm.time).toLocaleString()) + ' · ' + esc(sm.details) + '</p>' +
        '<div class="score"><div class="total">Marked<b id="mark-total"></b></div><div>Auto<b>' + esc(sm.score) + ' / ' + esc(sm.total) + '</b></div></div>' +
        '<p class="sub">Each answer starts with the automatic mark. Click ✓ or ✗ to change it, and add a comment if you like.</p>';
      var who = esc(sm.student) + "'s answer";
      var html = paperHtml(sm, items, function (q, it) {
        var label = esc(q.num || it.n);
        if (isFree(it)) return '<div class="res free mark-item" data-n="' + esc(it.n) + '" data-free="1"><span class="mark">' + label + '.</span> ' + esc(it.q) + freeAnswer(it) +
          '<div class="mark-row"><textarea class="note-in comment-in" rows="3" maxlength="1000" placeholder="Band and feedback" aria-label="Feedback for ' + esc(it.q) + '">' + esc(it.comment || "") + '</textarea></div></div>';
        return '<div class="res pq mark-item" data-n="' + esc(it.n) + '"><span class="mark">' + label + '.</span><div class="pbody">' + answerHtml(q, it, who) + whyHtml(q) +
          '<div class="mark-row"><button type="button" class="opt" data-v="ok">✓ Correct</button><button type="button" class="opt" data-v="bad">✗ Wrong</button>' +
          '<input class="gap wide comment-in" placeholder="Comment (optional)" maxlength="300" value="' + esc(it.comment || "") + '" aria-label="Comment for question ' + label + '"></div></div></div>';
      });
      html += '<h2>Note to the student</h2><textarea id="note" rows="3" maxlength="500" class="note-in">' + esc(sm.note || "") + '</textarea>' +
        '<div class="submit-row"><button class="btn" type="button" id="save-marks">Save marks</button><span id="save-msg"></span></div>' +
        '<p class="sub">Student\'s link to see your marks: <a href="' + esc(workUrl(id)) + '">View their work</a></p>';
      root.innerHTML = head + html;
      wirePaper();

      function paint() {
        var got = 0;
        root.querySelectorAll(".mark-item:not([data-free])").forEach(function (el) {
          var st = state[el.getAttribute("data-n")], ok = st.mark ? st.mark === "ok" : st.auto;
          if (ok) got++;
          el.classList.toggle("ok", ok); el.classList.toggle("bad", !ok);
          paintNum(el.getAttribute("data-n"), ok);
          el.querySelectorAll(".opt").forEach(function (b) { b.setAttribute("aria-pressed", String((st.mark || (st.auto ? "ok" : "bad")) === b.getAttribute("data-v"))); });
        });
        document.getElementById("mark-total").textContent = got + " / " + scored(items).length;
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
        Auth.post(SCRIPT_URL, { action: "mark", workId: id, note: document.getElementById("note").value,
          marks: Object.keys(state).map(function (n) { return { n: +n, mark: state[n].mark, comment: state[n].comment }; }) }).then(function (r) {
          btn.disabled = false;
          if (!r.ok) {
            // Sign-in expired: keep the marks on screen, show the button, and let the teacher press Save again.
            msgEl.innerHTML = '<span class="warn">Not saved. ' + esc(Auth.message(r.error)) + '</span><span id="g-again"></span>';
            if (!Auth.token()) Auth.signIn(document.getElementById("g-again"), function () { msgEl.textContent = "Signed in. Press Save marks again."; });
            return;
          }
          msgEl.textContent = "✓ Saved. Marked score " + r.marked + " / " + r.total + ".";
        }).catch(function () { btn.disabled = false; msgEl.innerHTML = '<span class="warn">Not saved. Check your connection and try again.</span>'; });
      });
    }).catch(function () { root.innerHTML = '<h1>Marking</h1><p>Couldn\'t load this submission.</p>'; });
  }


  window.ExamWork = {
    workUrl: workUrl,
    fromSections: fromSections,
    route: function (o) {
      root = o.root; timerEl = o.timerEl || { hidden: true }; SCRIPT_URL = o.scriptUrl || ""; paperFor = o.paper || null;
      var params = new URLSearchParams(location.search);
      if (params.has("teacher") && params.get("mark")) renderMark(params.get("mark"));
      else if (params.has("teacher")) renderTeacher();
      else if (params.get("work")) renderWork(params.get("work"));
      else return false;
      return true;
    }
  };
})();
