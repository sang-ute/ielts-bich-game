/* Teacher dashboard: every homework page in one place, with links to open, copy and mark,
 * plus the latest submissions after the teacher signs in with Google (checked by the class script).
 * Add a new homework page by adding one entry to SITES. */
(function () {
  "use strict";

  var CFG = window.QUEST_CONFIG || {};
  var SCRIPT_URL = CFG.scriptUrl || "";
  var BASE = CFG.siteUrl || "../";
  var Auth = window.TeacherAuth;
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

  // kind: "game" (scores only), "exam" / "reading" (every answer saved, can be marked), "fun" (nothing sent)
  var SITES = [
    { title: "Week 5 quick review", sub: "-ed / -ing adjectives and past tenses, from the Week 5 mistakes · 22 questions, 15 min", path: "exam/week-5-review/", kind: "exam", lessons: ["Week 5 quick review"], color: "gold" },
    { title: "IELTS mock test 1", sub: "Full computer-style test: Listening 40 · Reading 40 · Writing 2 tasks · Speaking with you (recorded to Drive)", path: "mock/", kind: "exam", lessons: ["Mock test 1"], color: "coral" },
    { title: "Week 5 exam", sub: "A memorable trip · travel words, past tenses, a short story · 36 questions, 35 min", path: "exam/week-5/", kind: "exam", lessons: ["Week 5 exam"], color: "sky" },
    { title: "Week 4 exam", sub: "-ed sounds and listening · 34 questions, 30 min", path: "exam/week-4/", kind: "exam", lessons: ["Week 4 exam"], color: "grape" },
    { title: "Reading tests", sub: "3 passages, 40 questions · headings, T/F/NG, multiple choice, completion", path: "reading/", kind: "reading", prefix: "Reading: ", color: "gold" },
    { title: "Build your hometown", sub: "Hometown lesson · 7 mini-games · just for fun, nothing is sent", path: "hometown/", kind: "fun", color: "mint" },
    { title: "Practice Quest", sub: "All lesson games, mixed challenge and the speaking judge", path: "", kind: "game", color: "grape" }
  ];
  var KIND = { exam: "Marked homework", reading: "Marked homework", game: "Scores only", fun: "Not tracked" };

  var app = document.getElementById("app");
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function url(p) { return BASE + p; }
  function signedIn() { return !!(Auth && Auth.token()); }
  function dur(s) { s = Number(s) || 0; if (!s) return ""; var m = Math.floor(s / 60); return m >= 60 ? Math.floor(m / 60) + " h " + (m % 60) + " min" : m + " min " + ("0" + (s % 60)).slice(-2) + " s"; }
  function when(t) { var d = new Date(t); return isNaN(d) ? esc(t) : d.toLocaleDateString(undefined, { day: "numeric", month: "short" }) + " " + d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" }); }
  function siteOf(x) {
    return SITES.filter(function (s) { return (s.lessons && s.lessons.indexOf(x.lesson) !== -1) || (s.prefix && String(x.lesson).indexOf(s.prefix) === 0); })[0];
  }

  function render(items, msg) {
    var byPage = {};
    (items || []).forEach(function (x) { var s = siteOf(x); if (!s) return; var b = byPage[s.path] || (byPage[s.path] = { n: 0, todo: 0 }); b.n++; if (!x.marked) b.todo++; });
    var html = '<section class="hero"><p class="eyebrow">Teacher</p><h1>Homework dashboard</h1>' +
      '<p class="lede">Every homework page in one place. Open it, copy the link for your student, or mark what she sent.</p></section>';

    html += '<div class="db-sites">' + SITES.map(function (s) {
      var b = byPage[s.path], marking = s.kind === "exam" || s.kind === "reading";
      return '<article class="db-site" style="--u: var(--' + s.color + ')">' +
        '<div class="db-head"><h2>' + esc(s.title) + '</h2><span class="db-kind ' + s.kind + '">' + KIND[s.kind] + '</span></div>' +
        '<p class="db-sub">' + esc(s.sub) + '</p>' +
        (marking && items ? '<p class="db-count">' + (b ? b.n + ' submission' + (b.n === 1 ? "" : "s") + (b.todo ? ' · <b>' + b.todo + ' to mark</b>' : ' · all marked') : 'No submissions yet') + '</p>' : "") +
        '<div class="db-actions">' +
        '<a class="btn small primary" href="' + esc(url(s.path)) + '" target="_blank" rel="noopener">Open</a>' +
        '<button class="btn small" type="button" data-copy="' + esc(url(s.path)) + '">Copy link</button>' +
        (marking ? '<a class="btn small" href="' + esc(url(s.path) + "?teacher") + '" target="_blank" rel="noopener">Mark</a>' : "") +
        '</div></article>';
    }).join("") + '</div>';

    html += '<div class="db-latest"><div class="section-head"><h2>Latest submissions</h2>' + (signedIn() ? '<button class="linkish" type="button" id="refresh">Refresh</button>' : "") + '</div>';
    if (!SCRIPT_URL) html += '<p class="lede">Score saving is off (no scriptUrl in config.js).</p>';
    else if (!signedIn()) html += (msg ? '<p class="warn">' + esc(msg) + '</p>' : "") +
      '<p class="lede">Sign in with the teacher\'s Google account to see what your students sent.</p><div id="g-signin"></div>';
    else if (msg) html += '<p class="lede">' + esc(msg) + '</p>';
    else if (!items) html += '<p class="lede">Loading…</p>';
    else if (!items.length) html += '<p class="lede">Nothing yet.</p>';
    else {
      html += '<div class="db-table"><table><thead><tr><th>Student</th><th>Homework</th><th>Sent</th><th>Score</th><th>Time spent</th><th>Marked</th><th></th></tr></thead><tbody>' +
        items.slice(0, 15).map(function (x) {
          var s = siteOf(x), mark = s ? url(s.path) + "?teacher&mark=" + x.workId : "";
          return '<tr><td>' + esc(x.student) + '</td><td>' + esc(x.lesson) + '</td><td>' + when(x.time) + '</td><td>' + esc(x.score) + ' / ' + esc(x.total) + '</td>' +
            '<td>' + (dur(x.seconds) || "–") + '</td><td>' + (x.marked ? esc(x.marked) : '<span class="db-todo">to mark</span>') + '</td>' +
            '<td>' + (mark ? '<a href="' + esc(mark) + '" target="_blank" rel="noopener">' + (x.marked ? "Review" : "Mark") + '</a>' : "") + '</td></tr>';
        }).join("") + '</tbody></table></div>';
      var total = items.reduce(function (t, x) { return t + (Number(x.seconds) || 0); }, 0);
      html += '<p class="db-total">Time on marked homework so far: <b>' + (dur(total) || "–") + '</b>. Game activities are timed too; see the <i>By student</i> tab in the score sheet for everything.</p>' +
        '<p class="db-total">Signed in as ' + esc(Auth.email()) + ' · <button class="linkish" type="button" id="forget">Sign out</button></p>';
    }
    html += '</div>';
    app.innerHTML = html;

    app.querySelectorAll("[data-copy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var text = b.getAttribute("data-copy");
        function done(ok) { b.textContent = ok ? "Copied ✓" : text; setTimeout(function () { b.textContent = "Copy link"; }, 1800); }
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); }); else done(false);
      });
    });
    var g = document.getElementById("g-signin");
    if (g) {
      if (Auth) Auth.signIn(g, load);
      else {
        g.innerHTML = '<p>Loading Google sign-in…</p>';
        retryAuth(new URL("../exam/teacher-signin.js", location.href).href, function (ok) { if (ok) { Auth = window.TeacherAuth; render(null); } else g.innerHTML = AUTH_BLOCKED; });
      }
    }
    var r = document.getElementById("refresh"); if (r) r.addEventListener("click", load);
    var fg = document.getElementById("forget");
    if (fg) fg.addEventListener("click", function () { Auth.signOut(); render(null); });
  }

  function load() {
    if (!SCRIPT_URL || !signedIn()) return render(null);
    render(null);
    Auth.post(SCRIPT_URL, { action: "list" }).then(function (res) {
      if (!res.ok && !signedIn()) return render(null, Auth.message(res.error));
      if (!res.ok) return render(null, "Couldn't load submissions. Try Refresh in a minute.");
      render(res.items);
    }).catch(function () { render(null, "Couldn't load submissions. Check your connection and press Refresh."); });
  }

  window.DASHBOARD = { sites: SITES };
  load();
})();
