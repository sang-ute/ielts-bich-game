/* Shared pages for every exam and reading test:
 *   ?work=<id>            a student's own submission, with the teacher's marks and comments
 *   ?teacher              the teacher's list of all submissions (needs the teacher's Google sign-in, see teacher-signin.js)
 *   ?teacher&mark=<id>    mark one submission answer by answer
 * Use: ExamWork.route({ root, timerEl, scriptUrl, passage }) returns true when it drew one of these pages. */
(function () {
  "use strict";
  var root, timerEl, SCRIPT_URL, passageFor;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function workUrl(id) { return location.pathname + "?work=" + id; }

  /* Reading tests: the passage on the left, the answers on the right, like the computer IELTS test.
   * On a narrow screen, two tabs switch between them. Pages with no passage stay one column. */
  function layout(head, body, sm) {
    var p = passageFor ? passageFor(sm) : "";
    root.classList.toggle("wide", !!p);
    if (!p) { root.innerHTML = head + body; return; }
    root.innerHTML = head +
      '<div class="tabs" role="tablist"><button type="button" class="tab" data-view="p" aria-selected="false">Passage</button><button type="button" class="tab" data-view="q" aria-selected="true">Answers</button></div>' +
      '<div class="rd" data-view="q"><section class="passage" aria-label="Passage">' + p + '</section><section class="questions" aria-label="Answers">' + body + '</section></div>';
    var rd = root.querySelector(".rd");
    root.querySelectorAll(".tab").forEach(function (b) {
      b.addEventListener("click", function () {
        rd.setAttribute("data-view", b.getAttribute("data-view"));
        root.querySelectorAll(".tab").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
      });
    });
  }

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

  function renderWork(id) {
    timerEl.hidden = true;
    root.innerHTML = '<h1>Your work</h1><p class="sub">Loading…</p>';
    if (!SCRIPT_URL) { root.innerHTML = '<h1>Your work</h1><p>Saving work is not turned on for this site.</p>'; return; }
    getJson(SCRIPT_URL + "?action=work&id=" + encodeURIComponent(id)).then(function (res) {
      if (!res.ok) throw new Error(res.error || "error");
      var sm = res.summary, items = res.items, marked = items.some(function (i) { return i.mark || i.comment; }) || !!sm.marked;
      var got = scored(items).filter(markOf).length;
      var head = '<h1>Your work</h1><p class="sub">' + esc(sm.student) + ' · ' + esc(sm.lesson) + ' · ' + esc(new Date(sm.time).toLocaleString()) + '</p>' +
        '<div class="score"><div class="total">' + (marked ? "Marked by teacher" : "Auto score") + '<b>' + got + ' / ' + scored(items).length + '</b></div>' +
        (marked ? '<div>Auto score<b>' + esc(sm.score) + ' / ' + esc(sm.total) + '</b></div>' : '') + '</div>' +
        (marked ? "" : '<p class="send">Your teacher hasn\'t marked this yet. Check back later.</p>') +
        (sm.note ? '<div class="note"><p><b>Teacher\'s note:</b> ' + esc(sm.note) + '</p></div>' : "");
      var html = "";
      items.forEach(function (it) {
        if (isFree(it)) {
          html += '<div class="res free"><span class="mark">' + esc(it.n) + '.</span> ' + esc(it.q) + freeAnswer(it) +
            (it.comment ? '<div class="comment"><b>Teacher:</b> ' + esc(it.comment) + '</div>' : (marked ? "" : '<div class="why">Your teacher will give feedback on this.</div>')) + '</div>';
          return;
        }
        var ok = markOf(it), changed = it.mark && (it.mark === "✓") !== !!it.auto;
        html += '<div class="res ' + (ok ? "ok" : "bad") + '"><span class="mark">' + esc(it.n) + '. ' + (ok ? "✓" : "✗") + '</span> ' + esc(it.q) +
          '<div>Your answer: <b>' + (String(it.given).trim() ? esc(it.given) : "(blank)") + '</b>' + (ok ? "" : ' · Correct: <b>' + esc(it.right) + '</b>') + '</div>' +
          (changed ? '<div class="why">Teacher changed the mark to ' + (ok ? "correct" : "wrong") + '.</div>' : "") +
          (it.comment ? '<div class="comment"><b>Teacher:</b> ' + esc(it.comment) + '</div>' : "") + '</div>';
      });
      html += '<div class="submit-row"><a class="btn ghost" href="' + esc(location.pathname) + '" style="text-decoration:none">Back</a></div>';
      layout(head, html, sm);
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
            '<td><a href="' + esc(location.pathname + "?teacher&mark=" + x.workId) + '">' + (x.marked ? "Review" : "Mark") + '</a></td></tr>';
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
      var sm = res.summary, items = res.items;
      var state = {};
      items.forEach(function (it) { state[it.n] = { mark: it.mark === "✓" ? "ok" : it.mark === "✗" ? "bad" : "", comment: it.comment || "", auto: !!it.auto }; });
      var head = '<p><a href="' + esc(location.pathname + "?teacher") + '">&larr; All submissions</a></p>' +
        '<h1>' + esc(sm.student) + '</h1><p class="sub">' + esc(sm.lesson) + ' · ' + esc(new Date(sm.time).toLocaleString()) + ' · ' + esc(sm.details) + '</p>' +
        '<div class="score"><div class="total">Marked<b id="mark-total"></b></div><div>Auto<b>' + esc(sm.score) + ' / ' + esc(sm.total) + '</b></div></div>' +
        '<p class="sub">Each answer starts with the automatic mark. Click ✓ or ✗ to change it, and add a comment if you like.</p>';
      var html = "";
      items.forEach(function (it) {
        if (isFree(it)) {
          html += '<div class="res free mark-item" data-n="' + esc(it.n) + '" data-free="1"><span class="mark">' + esc(it.n) + '.</span> ' + esc(it.q) + freeAnswer(it) +
            '<div class="mark-row"><textarea class="note-in comment-in" rows="3" maxlength="1000" placeholder="Band and feedback" aria-label="Feedback for ' + esc(it.q) + '">' + esc(it.comment || "") + '</textarea></div></div>';
          return;
        }
        html += '<div class="res mark-item" data-n="' + esc(it.n) + '"><span class="mark">' + esc(it.n) + '.</span> ' + esc(it.q) +
          '<div>Answer: <b>' + (String(it.given).trim() ? esc(it.given) : "(blank)") + '</b> · Correct: <b>' + esc(it.right) + '</b> · Auto: ' + (it.auto ? "✓" : "✗") + '</div>' +
          '<div class="mark-row"><button type="button" class="opt" data-v="ok">✓ Correct</button><button type="button" class="opt" data-v="bad">✗ Wrong</button>' +
          '<input class="gap wide comment-in" placeholder="Comment (optional)" maxlength="300" value="' + esc(it.comment || "") + '" aria-label="Comment for question ' + esc(it.n) + '"></div></div>';
      });
      html += '<h2>Note to the student</h2><textarea id="note" rows="3" maxlength="500" class="note-in">' + esc(sm.note || "") + '</textarea>' +
        '<div class="submit-row"><button class="btn" type="button" id="save-marks">Save marks</button><span id="save-msg"></span></div>' +
        '<p class="sub">Student\'s link to see your marks: <a href="' + esc(workUrl(id)) + '">View their work</a></p>';
      layout(head, html, sm);

      function paint() {
        var got = 0;
        root.querySelectorAll(".mark-item:not([data-free])").forEach(function (el) {
          var st = state[el.getAttribute("data-n")], ok = st.mark ? st.mark === "ok" : st.auto;
          if (ok) got++;
          el.classList.toggle("ok", ok); el.classList.toggle("bad", !ok);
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
    route: function (o) {
      root = o.root; timerEl = o.timerEl || { hidden: true }; SCRIPT_URL = o.scriptUrl || ""; passageFor = o.passage || null;
      var params = new URLSearchParams(location.search);
      if (params.has("teacher") && params.get("mark")) renderMark(params.get("mark"));
      else if (params.has("teacher")) renderTeacher();
      else if (params.get("work")) renderWork(params.get("work"));
      else return false;
      return true;
    }
  };
})();
