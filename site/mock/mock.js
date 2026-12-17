/* IELTS computer-delivered style mock test (content in test1.js).
 * Listening (audio plays once, then 2 minutes to check) → Reading (60 min) → Writing (60 min) →
 * Speaking, run live by the teacher while this page records each part.
 * Exam rules in the browser: full screen is required (leaving it covers the test and is counted),
 * only Ctrl/Cmd + C, X and V work (no Ctrl+F, no select-all, no printing), no spellcheck, own right-click
 * menu for highlighting. Everything is saved in this browser as she goes; at the end of Writing the
 * answers go to the score sheet with a work ID (View your work / teacher marking), and each speaking
 * part is uploaded to the teacher's Drive. */
(function () {
  "use strict";

  var T = window.MOCK_TEST;
  var CFG = window.QUEST_CONFIG || {};
  var SCRIPT_URL = CFG.scriptUrl || "";
  var KEY = "ielts-" + T.id + "-v1";
  var GAME_KEY = "ielts-quest-v1";
  var IN_TEST = { listening: 1, "l-check": 1, "break-r": 1, reading: 1, "break-w": 1, writing: 1 };
  var BREAK_SECONDS = 60;
  var TFNG = ["TRUE", "FALSE", "NOT GIVEN"], YNNG = ["YES", "NO", "NOT GIVEN"];
  var LETTERS = "ABCDEFGHIJ";

  /* ================================================================ questions */
  var Q = {}, ORDER = { L: [], R: [] };
  function add(sec, q) { q.sec = sec; q.id = sec.toLowerCase() + q.num; Q[q.id] = q; ORDER[sec].push(q.id); return q; }
  function register(sec, group) {
    if (group.type === "notes") {
      group.lines.forEach(function (line) {
        line.replace(/\{(\d+)\}/g, function (m, n) {
          add(sec, { num: +n, kind: "text", accept: group.answers[n], label: line.replace(/^## /, "").replace(/\{\d+\}/g, "____") });
        });
      });
    } else if (group.type === "summary") {
      group.text.replace(/\{(\d+)\}/g, function (m, n) {
        add(sec, { num: +n, kind: "letter", answer: group.answers[n], opts: group.box.map(function (b) { return b[0]; }), label: (group.title || "Summary") + ": gap " + n });
      });
    } else {
      group.items.forEach(function (it) {
        if (group.type === "mcq") add(sec, { num: it.n, kind: "choice", opts: it.opts, answer: it.a, label: it.q });
        else if (group.type === "tfng" || group.type === "ynng") {
          var o = group.type === "tfng" ? TFNG : YNNG;
          add(sec, { num: it.n, kind: "choice", opts: o, answer: o.indexOf(it.a), label: it.q });
        } else add(sec, { num: it.n, kind: "letter", opts: group.options.map(function (x) { return x[0]; }), answer: it.a, label: it.q });
      });
    }
  }
  T.listening.parts.forEach(function (p, i) { p.ids = []; p.groups.forEach(function (g) { var before = ORDER.L.length; register("L", g); p.ids = p.ids.concat(ORDER.L.slice(before)); }); p.index = i; });
  T.reading.passages.forEach(function (p, i) { p.ids = []; p.groups.forEach(function (g) { var before = ORDER.R.length; register("R", g); p.ids = p.ids.concat(ORDER.R.slice(before)); }); p.index = i; });
  ORDER.L.sort(function (a, b) { return Q[a].num - Q[b].num; });
  ORDER.R.sort(function (a, b) { return Q[a].num - Q[b].num; });

  /* ================================================================ state */
  function load(key) { try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v && typeof v === "object" ? v : null; } catch (e) { return null; } }
  function store(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* full or private */ } }
  var S;
  function fresh(keep) {
    return { stage: "start", name: (keep && keep.name) || "", answers: {}, flags: {}, writing: ["", ""], times: {}, audio: { part: 0, t: 0 },
      hl: {}, ui: (keep && keep.ui) || { size: "m", theme: "std", vol: 1 }, view: { L: 0, R: 0, W: 0 }, fsExits: 0, away: 0,
      blocked: 0, history: (keep && keep.history) || [], attempt: keep ? (keep.attempt || 1) + 1 : 1, speaking: {}, notes: "" };
  }
  S = load(KEY) || fresh();
  function save() { store(KEY, S); }
  function game() { return load(GAME_KEY) || {}; }
  function pid() { var g = game(); if (typeof g.pid !== "string" || !g.pid) { g.pid = Math.random().toString(36).slice(2, 8); store(GAME_KEY, g); } return g.pid; }

  /* ================================================================ helpers */
  var app = document.getElementById("mock");
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function mmss(sec) { sec = Math.max(0, Math.ceil(sec)); return Math.floor(sec / 60) + ":" + ("0" + (sec % 60)).slice(-2); }
  function now() { return Date.now(); }
  function strip(v) { return String(v || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }
  function words(t) { return String(t || "").trim().split(/\s+/).filter(Boolean).length; }
  function given(id) { var v = S.answers[id]; return v == null ? "" : v; }
  function answered(id) { var v = S.answers[id]; return Q[id].kind === "choice" ? typeof v === "number" : !!String(v || "").trim(); }
  function isRight(id) {
    var q = Q[id], v = S.answers[id];
    if (q.kind === "choice") return v === q.answer;
    if (q.kind === "letter") return v === q.answer;
    var s = strip(v);
    return !!s && q.accept.some(function (a) { return strip(a) === s; });
  }
  function shown(id) { var q = Q[id], v = S.answers[id]; return q.kind === "choice" ? (typeof v === "number" ? LETTERS[v] + " " + q.opts[v] : "") : String(v || ""); }
  function rightText(id) { var q = Q[id]; return q.kind === "choice" ? LETTERS[q.answer] + " " + q.opts[q.answer] : q.kind === "letter" ? q.answer : q.accept[0]; }
  function raw(sec) { return ORDER[sec].filter(isRight).length; }
  function band(sec, n) {
    var L = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0]];
    var R = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0]];
    var t = sec === "L" ? L : R;
    for (var i = 0; i < t.length; i++) if (n >= t[i][0]) return t[i][1];
    return 0;
  }
  function newWorkId() {
    var a = new Uint8Array(12), out = "";
    (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < a.length; i++) out += ("0" + a[i].toString(36)).slice(-2);
    return out.slice(0, 20);
  }
  function inTest() { return !!IN_TEST[S.stage]; }
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById("mk-toast");
    if (!t) { t = document.createElement("div"); t.id = "mk-toast"; t.className = "mk-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function applyUi() {
    document.body.className = "mk mk-size-" + S.ui.size + " mk-theme-" + S.ui.theme;
  }

  /* ================================================================ exam rules: keys, menu, full screen */
  window.addEventListener("keydown", function (e) {
    if (!inTest()) return;
    var k = (e.key || "").toLowerCase();
    if ((e.ctrlKey || e.metaKey) && !e.altKey) {
      if (k === "c" || k === "v" || k === "x" || k === "control" || k === "meta" || k === "shift") return;
      e.preventDefault(); e.stopPropagation(); S.blocked++; save();
      toast(k === "f" ? "Search (Ctrl+F) is not allowed in the test." : "Only copy (Ctrl+C), cut (Ctrl+X) and paste (Ctrl+V) work in the test.");
      return;
    }
    if (/^f\d+$/.test(k) || (e.altKey && (k === "arrowleft" || k === "arrowright" || k === "home"))) {
      e.preventDefault(); e.stopPropagation(); S.blocked++; save();
      toast("That key is not allowed in the test.");
    }
  }, true);
  window.addEventListener("beforeprint", function () { if (inTest()) toast("Printing is not allowed."); });
  window.addEventListener("beforeunload", function (e) { if (inTest()) { e.preventDefault(); e.returnValue = ""; } });
  document.addEventListener("dragstart", function (e) { if (inTest() && !(e.target.closest && e.target.closest("textarea,input"))) e.preventDefault(); });

  var fsSupported = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
  function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function enterFs() {
    var el = document.documentElement, p;
    try { p = el.requestFullscreen ? el.requestFullscreen({ navigationUI: "hide" }) : el.webkitRequestFullscreen(); } catch (e) { p = null; }
    return Promise.resolve(p).then(function () {
      if (navigator.keyboard && navigator.keyboard.lock) navigator.keyboard.lock(["Escape", "F11"]).catch(function () {});
    }).catch(function () {});
  }
  function exitFs() { if (isFs()) { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) { /* ignore */ } } }
  function fsGuard() {
    var o = document.getElementById("mk-fs");
    var need = inTest() && fsSupported && !isFs();
    if (need && !o) {
      o = document.createElement("div"); o.id = "mk-fs"; o.className = "mk-cover";
      o.innerHTML = '<div class="mk-dialog"><h2>Return to full screen</h2><p>The test must stay in full screen. The clock is still running.</p>' +
        '<p class="mk-small">Leaving full screen is recorded for your teacher.</p><button class="mk-btn" type="button" id="mk-fs-back">Return to the test</button></div>';
      document.body.appendChild(o);
      document.getElementById("mk-fs-back").addEventListener("click", function () { enterFs(); });
    } else if (!need && o) o.remove();
  }
  function onFsChange() {
    if (inTest() && !isFs()) { S.fsExits++; save(); }
    fsGuard();
  }
  document.addEventListener("fullscreenchange", onFsChange);
  document.addEventListener("webkitfullscreenchange", onFsChange);
  document.addEventListener("visibilitychange", function () { if (document.hidden && inTest()) { S.away++; save(); } });

  /* ================================================================ highlighting */
  var menu = null, menuRange = null;
  function closeMenu() { if (menu) { menu.remove(); menu = null; } menuRange = null; }
  function zoneOf(node) { var el = node && (node.nodeType === 1 ? node : node.parentNode); return el && el.closest ? el.closest(".hl-zone") : null; }
  function textNodesIn(range) {
    var rootNode = range.commonAncestorContainer.nodeType === 3 ? range.commonAncestorContainer.parentNode : range.commonAncestorContainer;
    var out = [], w = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue.trim() && !/\S/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        if (n.parentNode.closest("select,option,button,textarea,input,.mk-nohl")) return NodeFilter.FILTER_REJECT;
        return range.intersectsNode(n) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  }
  function highlight(range, color) {
    var zone = zoneOf(range.commonAncestorContainer);
    textNodesIn(range).forEach(function (n) {
      var s = n === range.startContainer ? range.startOffset : 0;
      var e = n === range.endContainer ? range.endOffset : n.nodeValue.length;
      if (e <= s) return;
      if (n.parentNode.classList && n.parentNode.classList.contains("hl")) { n.parentNode.className = "hl hl-" + color; return; }
      var mid = n.splitText(s); mid.splitText(e - s);
      var m = document.createElement("mark"); m.className = "hl hl-" + color;
      mid.parentNode.replaceChild(m, mid); m.appendChild(mid);
    });
    persist(zone);
  }
  function unwrap(m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); }
  function clearIn(range, zone) {
    (zone || document).querySelectorAll("mark.hl").forEach(function (m) { if (range.intersectsNode(m)) unwrap(m); });
    persist(zone);
  }
  function persist(zone) { if (zone && zone.dataset.hlKey) { S.hl[zone.dataset.hlKey] = zone.innerHTML; save(); } }
  function openMenu(x, y, range, onMark) {
    closeMenu();
    menuRange = range;
    menu = document.createElement("div");
    menu.className = "mk-menu"; menu.setAttribute("role", "menu");
    menu.innerHTML = (range ? ["yellow", "green", "blue", "pink"].map(function (c) {
      return '<button type="button" role="menuitem" class="mk-sw mk-sw-' + c + '" data-c="' + c + '" title="Highlight ' + c + '" aria-label="Highlight ' + c + '"></button>';
    }).join("") : "") + '<button type="button" role="menuitem" class="mk-clear" data-c="clear">Clear</button>';
    document.body.appendChild(menu);
    var r = menu.getBoundingClientRect();
    menu.style.left = Math.max(6, Math.min(x, window.innerWidth - r.width - 6)) + "px";
    menu.style.top = Math.max(6, Math.min(y, window.innerHeight - r.height - 6)) + "px";
    menu.addEventListener("mousedown", function (e) { e.preventDefault(); });
    menu.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var c = b.getAttribute("data-c");
      if (c === "clear") { if (onMark) { var z = zoneOf(onMark); unwrap(onMark); persist(z); } else if (menuRange) clearIn(menuRange, zoneOf(menuRange.commonAncestorContainer)); }
      else if (menuRange) highlight(menuRange, c);
      var sel = window.getSelection(); if (sel) sel.removeAllRanges();
      closeMenu();
    });
  }
  function selectionInZone() {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    var r = sel.getRangeAt(0);
    var z1 = zoneOf(r.startContainer), z2 = zoneOf(r.endContainer);
    return z1 && z1 === z2 && !(r.commonAncestorContainer.nodeType === 1 && r.commonAncestorContainer.closest && r.commonAncestorContainer.closest("textarea,input")) ? r : null;
  }
  document.addEventListener("contextmenu", function (e) {
    if (!inTest() && S.stage !== "speaking") return;
    if (e.target.closest && e.target.closest("textarea,input")) return; // the browser's own copy / paste menu
    e.preventDefault();
    var mark = e.target.closest && e.target.closest("mark.hl");
    var r = selectionInZone();
    if (r) openMenu(e.clientX, e.clientY, r.cloneRange(), null);
    else if (mark) openMenu(e.clientX, e.clientY, null, mark);
  });
  document.addEventListener("mouseup", function (e) {
    if (menu && menu.contains(e.target)) return;
    setTimeout(function () {
      if (!inTest()) return;
      var r = selectionInZone();
      if (r) { var b = r.getBoundingClientRect ? r.getBoundingClientRect() : { left: e.clientX, bottom: e.clientY }; openMenu(b.left, b.bottom + 6, r.cloneRange(), null); }
      else if (menu && !(e.target.closest && e.target.closest(".mk-menu"))) closeMenu();
    }, 0);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* ================================================================ rendering pieces */
  function qnum(n) { return '<span class="mk-qn">' + n + '</span>'; }
  function gapInput(id, n) {
    return '<input class="mk-gap" data-id="' + id + '" placeholder="' + n + '" aria-label="Question ' + n + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="40" value="' + esc(given(id)) + '">';
  }
  function letterSelect(id, n, opts) {
    var v = given(id);
    return '<select class="mk-sel" data-id="' + id + '" aria-label="Question ' + n + '"><option value=""></option>' +
      opts.map(function (o) { return '<option value="' + esc(o) + '"' + (v === o ? " selected" : "") + '>' + esc(o) + '</option>'; }).join("") + '</select>';
  }
  function groupHtml(sec, g) {
    var pre = sec.toLowerCase(), h = '<div class="mk-group"><h3 class="mk-gh">' + esc(g.head) + '</h3><p class="mk-instr">' + esc(g.instr) + '</p>';
    if (g.type === "notes") {
      h += '<div class="mk-notes">' + (g.title ? '<h4>' + esc(g.title) + '</h4>' : "") + g.lines.map(function (line) {
        if (/^## /.test(line)) return '<h5>' + esc(line.slice(3)) + '</h5>';
        var nums = [];
        var html = esc(line).replace(/\{(\d+)\}/g, function (m, n) { nums.push(n); return qnum(n) + gapInput(pre + n, n); });
        return '<p class="mk-q" id="q-' + pre + nums[0] + '">' + html + '</p>';
      }).join("") + '</div>';
    } else if (g.type === "mcq" || g.type === "tfng" || g.type === "ynng") {
      h += g.items.map(function (it) {
        var id = pre + it.n, q = Q[id], v = given(id);
        return '<div class="mk-q" id="q-' + id + '"><p class="mk-stem">' + qnum(it.n) + esc(it.q) + '</p><div class="mk-opts" role="radiogroup" aria-label="Question ' + it.n + '">' +
          q.opts.map(function (o, i) {
            return '<label class="mk-opt"><input type="radio" name="' + id + '" data-id="' + id + '" value="' + i + '"' + (v === i ? " checked" : "") + '>' +
              (g.type === "mcq" ? '<b>' + LETTERS[i] + '</b> ' : "") + esc(o) + '</label>';
          }).join("") + '</div></div>';
      }).join("");
    } else if (g.type === "match") {
      if (g.map) h += mapSvg(g.map);
      var texts = g.options.some(function (o) { return o[1]; });
      if (texts) h += '<div class="mk-box">' + (g.boxTitle ? '<h4>' + esc(g.boxTitle) + '</h4>' : "") + g.options.map(function (o) { return '<p><b>' + esc(o[0]) + '</b> ' + esc(o[1]) + '</p>'; }).join("") + '</div>';
      h += g.items.map(function (it) {
        var id = pre + it.n;
        return '<div class="mk-q mk-row" id="q-' + id + '">' + qnum(it.n) + '<span class="mk-stem2">' + esc(it.q) + '</span>' + letterSelect(id, it.n, Q[id].opts) + '</div>';
      }).join("");
    } else if (g.type === "summary") {
      h += '<div class="mk-notes">' + (g.title ? '<h4>' + esc(g.title) + '</h4>' : "") + '<p class="mk-q" id="q-' + pre + (g.text.match(/\{(\d+)\}/) || [0, 0])[1] + '">' +
        esc(g.text).replace(/\{(\d+)\}/g, function (m, n) { return '<span id="q-' + pre + n + '" class="mk-inl">' + qnum(n) + letterSelect(pre + n, n, Q[pre + n].opts) + '</span>'; }) + '</p></div>' +
        '<div class="mk-box mk-box-cols">' + g.box.map(function (b) { return '<p><b>' + esc(b[0]) + '</b> ' + esc(b[1]) + '</p>'; }).join("") + '</div>';
    }
    return h + '</div>';
  }

  function mapSvg(name) {
    if (name !== "ashby") return "";
    function pin(l, x, y) { return '<g class="pin"><circle cx="' + x + '" cy="' + y + '" r="13"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle">' + l + '</text></g>'; }
    return '<figure class="mk-map mk-nohl"><svg viewBox="0 0 600 430" role="img" aria-label="Map of Ashby Wetland Reserve with places marked A to H">' +
      '<rect x="1" y="1" width="598" height="428" class="land"/>' +
      '<path d="M10 10 h120 v90 q-40 20 -120 10 z" class="wood"/><text x="22" y="34" class="lbl">Woodland</text>' +
      '<path d="M470 60 q60 -20 120 0 v70 q-60 10 -120 -10 z" class="reed"/><text x="495" y="108" class="lbl">Reedbeds</text>' +
      '<ellipse cx="300" cy="150" rx="185" ry="115" class="path"/>' +
      '<ellipse cx="300" cy="150" rx="150" ry="80" class="water"/><text x="300" y="156" text-anchor="middle" class="lbl big">Lake</text>' +
      '<path d="M300 265 V360" class="path"/><path d="M300 380 H140 M340 380 H470" class="path"/>' +
      '<path d="M485 150 Q560 120 560 40 M115 150 Q50 120 55 50" class="path thin"/>' +
      '<ellipse cx="385" cy="305" rx="38" ry="20" class="water"/><text x="385" y="310" text-anchor="middle" class="lbl">Pond</text>' +
      '<rect x="255" y="360" width="90" height="44" rx="4" class="bld"/><text x="300" y="380" text-anchor="middle" class="lbl">Visitor</text><text x="300" y="396" text-anchor="middle" class="lbl">Centre</text>' +
      '<text x="300" y="422" text-anchor="middle" class="lbl you">▲ You are here</text>' +
      '<rect x="470" y="352" width="110" height="56" rx="4" class="park"/><text x="525" y="385" text-anchor="middle" class="lbl">Car park</text>' +
      '<text x="572" y="420" class="lbl">N↑</text>' +
      pin("A", 175, 380) + pin("B", 115, 150) + pin("C", 70, 70) + pin("D", 300, 58) + pin("E", 540, 40) + pin("F", 485, 150) + pin("G", 445, 380) + pin("H", 335, 305) +
      '</svg></figure>';
  }

  function chartSvg(c) {
    var W = 560, H = 320, L = 50, R = 20, Tp = 40, B = 46, w = W - L - R, h = H - Tp - B;
    var x = function (i) { return L + (w * i) / (c.years.length - 1); }, y = function (v) { return Tp + h - (h * v) / c.max; };
    var s = '<figure class="mk-chart mk-nohl"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(c.title) + '">' +
      '<text x="' + (W / 2) + '" y="20" text-anchor="middle" class="ct">' + esc(c.title) + '</text>';
    for (var v = 0; v <= c.max; v += 10) s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(v) + '" y2="' + y(v) + '" class="grid"/><text x="' + (L - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end" class="ax">' + v + '</text>';
    c.years.forEach(function (yr, i) { s += '<text x="' + x(i) + '" y="' + (H - B + 18) + '" text-anchor="middle" class="ax">' + yr + '</text>'; });
    var pi = c.years.indexOf(c.projectedFrom);
    s += '<text x="' + ((x(pi) + x(c.years.length - 1)) / 2) + '" y="' + (Tp + 12) + '" text-anchor="middle" class="ax">projected</text>' +
      '<line x1="' + x(pi) + '" x2="' + x(pi) + '" y1="' + Tp + '" y2="' + (Tp + h) + '" class="proj"/>';
    c.series.forEach(function (se) {
      var pts = se.values.map(function (v, i) { return x(i) + "," + y(v); });
      s += '<polyline points="' + pts.slice(0, pi + 1).join(" ") + '" fill="none" stroke="' + se.color + '" stroke-width="3"/>' +
        '<polyline points="' + pts.slice(pi).join(" ") + '" fill="none" stroke="' + se.color + '" stroke-width="3" stroke-dasharray="7 6"/>' +
        se.values.map(function (v, i) { return '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="3.5" fill="' + se.color + '"/>'; }).join("");
    });
    s += c.series.map(function (se, i) { var lx = L + 10 + i * 160; return '<line x1="' + lx + '" x2="' + (lx + 24) + '" y1="' + (H - 10) + '" y2="' + (H - 10) + '" stroke="' + se.color + '" stroke-width="3"/><text x="' + (lx + 30) + '" y="' + (H - 6) + '" class="ax">' + esc(se.name) + '</text>'; }).join("");
    return s + '</svg></figure>';
  }

  /* ================================================================ screens: frame */
  var tick = null;
  function frame(sectionName, mainHtml, navHtml) {
    app.innerHTML =
      '<header class="mk-top"><div class="mk-id"><b>IELTS</b><span>' + esc(S.name) + '</span></div>' +
      '<div class="mk-clock" id="mk-clock" aria-live="off"></div>' +
      '<div class="mk-tools">' + (sectionName === "Listening" ? '<label class="mk-vol">Volume <input type="range" id="mk-vol" min="0" max="1" step="0.05" value="' + S.ui.vol + '"></label>' : "") +
      '<button type="button" class="mk-tool" id="mk-settings" aria-haspopup="dialog">Settings</button></div></header>' +
      '<div class="mk-body">' + mainHtml + '</div>' +
      (navHtml ? '<footer class="mk-nav">' + navHtml + '</footer>' : "");
    document.getElementById("mk-settings").addEventListener("click", openSettings);
    var vol = document.getElementById("mk-vol");
    if (vol) vol.addEventListener("input", function () { S.ui.vol = +vol.value; save(); if (audio) audio.volume = S.ui.vol; });
    fsGuard();
  }
  function openSettings() {
    var o = document.createElement("div"); o.className = "mk-cover";
    o.innerHTML = '<div class="mk-dialog" role="dialog" aria-label="Settings"><h2>Settings</h2>' +
      '<p><b>Text size</b></p><div class="mk-seg">' + [["m", "Standard"], ["l", "Large"], ["xl", "Extra large"]].map(function (x) { return '<button type="button" data-size="' + x[0] + '" aria-pressed="' + (S.ui.size === x[0]) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
      '<p><b>Colours</b></p><div class="mk-seg">' + [["std", "Black on white"], ["wb", "White on black"], ["yb", "Yellow on black"]].map(function (x) { return '<button type="button" data-theme="' + x[0] + '" aria-pressed="' + (S.ui.theme === x[0]) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
      '<p><button class="mk-btn" type="button" id="mk-close">Done</button></p></div>';
    document.body.appendChild(o);
    o.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.size) S.ui.size = b.dataset.size;
      if (b.dataset.theme) S.ui.theme = b.dataset.theme;
      if (b.id === "mk-close") { o.remove(); return; }
      save(); applyUi();
      o.querySelectorAll("[data-size]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.size === S.ui.size)); });
      o.querySelectorAll("[data-theme]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.theme === S.ui.theme)); });
    });
  }
  function setClock(text, low) {
    var c = document.getElementById("mk-clock"); if (!c) return;
    c.textContent = text; c.classList.toggle("low", !!low);
  }

  /* --- question sections (listening, reading) --- */
  function navHtml(sec, parts, cur) {
    return '<div class="mk-parts">' + parts.map(function (p, i) {
      return '<div class="mk-part' + (i === cur ? " on" : "") + '"><button type="button" class="mk-pbtn" data-part="' + i + '">' + esc(sec === "L" ? p.title : "Part " + (i + 1)) + '</button>' +
        '<span class="mk-nums">' + p.ids.map(function (id) {
          return '<button type="button" class="mk-num" data-go="' + id + '" aria-label="Question ' + Q[id].num + '">' + Q[id].num + '</button>';
        }).join("") + '</span><span class="mk-count" data-count="' + i + '"></span></div>';
    }).join("") + '</div>' +
      '<div class="mk-navr"><label class="mk-flag"><input type="checkbox" id="mk-flag"> Review</label>' +
      '<button type="button" class="mk-arrow" id="mk-prev" aria-label="Previous question">&#9664;</button>' +
      '<button type="button" class="mk-arrow" id="mk-next" aria-label="Next question">&#9654;</button>' +
      (sec === "R" ? '<button type="button" class="mk-btn mk-finish" id="mk-finish">Finish section</button>' : '<span id="mk-finish-slot"></span>') + '</div>';
  }
  var current = null;
  function refreshNav(sec, parts) {
    document.querySelectorAll(".mk-num").forEach(function (b) {
      var id = b.getAttribute("data-go");
      b.classList.toggle("done", answered(id));
      b.classList.toggle("flag", !!S.flags[id]);
      b.classList.toggle("cur", id === current);
    });
    parts.forEach(function (p, i) {
      var c = document.querySelector('[data-count="' + i + '"]');
      if (c) c.textContent = p.ids.filter(answered).length + " of " + p.ids.length;
    });
    var f = document.getElementById("mk-flag");
    if (f) f.checked = !!(current && S.flags[current]);
  }
  function showPart(sec, i) {
    S.view[sec] = i; save();
    document.querySelectorAll(".mk-panel").forEach(function (p) { p.hidden = +p.getAttribute("data-part") !== i; });
    document.querySelectorAll(".mk-part").forEach(function (p, j) { p.classList.toggle("on", j === i); });
    document.querySelectorAll(".mk-scroll").forEach(function (s) { s.scrollTop = 0; });
  }
  function goTo(sec, parts, id) {
    var pi = parts.findIndex(function (p) { return p.ids.indexOf(id) !== -1; });
    if (pi !== S.view[sec]) showPart(sec, pi);
    current = id;
    var el = document.getElementById("q-" + id);
    if (el) {
      el.scrollIntoView({ block: "center" });
      var inp = el.querySelector('[data-id="' + id + '"]');
      if (inp) inp.focus({ preventScroll: true });
    }
    refreshNav(sec, parts);
  }
  function wireQuestions(sec, parts) {
    var order = ORDER[sec];
    var body = document.querySelector(".mk-body");
    function onChange(e) {
      var t = e.target, id = t.getAttribute && t.getAttribute("data-id");
      if (!id) return;
      if (t.type === "radio") S.answers[id] = +t.value;
      else if (t.tagName === "SELECT") S.answers[id] = t.value;
      else S.answers[id] = t.value.slice(0, 40);
      current = id; save(); refreshNav(sec, parts);
    }
    body.addEventListener("input", onChange);
    body.addEventListener("change", onChange);
    body.addEventListener("focusin", function (e) { var id = e.target.getAttribute && e.target.getAttribute("data-id"); if (id) { current = id; refreshNav(sec, parts); } });
    document.querySelector(".mk-nav").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.go) goTo(sec, parts, b.dataset.go);
      else if (b.dataset.part) { showPart(sec, +b.dataset.part); current = parts[+b.dataset.part].ids[0]; refreshNav(sec, parts); }
      else if (b.id === "mk-prev" || b.id === "mk-next") {
        var i = Math.max(0, order.indexOf(current));
        if (current) i += b.id === "mk-next" ? 1 : -1;
        goTo(sec, parts, order[Math.max(0, Math.min(order.length - 1, i))]);
      }
    });
    document.getElementById("mk-flag").addEventListener("change", function () {
      if (!current) current = parts[S.view[sec]].ids[0];
      if (this.checked) S.flags[current] = true; else delete S.flags[current];
      save(); refreshNav(sec, parts);
    });
    current = parts[S.view[sec]].ids[0];
    refreshNav(sec, parts);
  }
  function confirmBox(title, text, okText, onOk) {
    var o = document.createElement("div"); o.className = "mk-cover";
    o.innerHTML = '<div class="mk-dialog" role="alertdialog"><h2>' + esc(title) + '</h2><p>' + text + '</p>' +
      '<p class="mk-btns"><button class="mk-btn ghost" type="button" data-a="no">Go back</button><button class="mk-btn" type="button" data-a="yes">' + esc(okText) + '</button></p></div>';
    document.body.appendChild(o);
    o.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; o.remove(); if (b.dataset.a === "yes") onOk(); });
  }

  /* ================================================================ start */
  function renderStart() {
    clearInterval(tick); stopAudio();
    applyUi();
    var name = S.name || (typeof game().name === "string" ? game().name : "");
    app.innerHTML = '<div class="mk-page"><div class="mk-card">' +
      '<p class="mk-eyebrow">Computer-delivered practice</p><h1>' + esc(T.title) + '</h1>' +
      '<table class="mk-plan"><tr><th>Listening</th><td>4 parts · 40 questions · about 20 minutes. The recording plays <b>once</b>. You get 2 minutes at the end to check.</td></tr>' +
      '<tr><th>Reading</th><td>3 passages · 40 questions · 60 minutes</td></tr>' +
      '<tr><th>Writing</th><td>Task 1 (150+ words) and Task 2 (250+ words) · 60 minutes</td></tr>' +
      '<tr><th>Speaking</th><td>With your teacher, about 12 minutes. This page records it.</td></tr></table>' +
      '<h2>Test rules</h2><ul class="mk-rules">' +
      '<li>The test runs in <b>full screen</b>. If you leave full screen or switch tabs, the test is covered and your teacher sees how many times it happened.</li>' +
      '<li>Only <b>Ctrl+C</b>, <b>Ctrl+X</b> and <b>Ctrl+V</b> (copy, cut, paste) work. Search (Ctrl+F), select all and printing are switched off. There is no spellcheck.</li>' +
      '<li>To <b>highlight</b>, select words in a passage or question and choose a colour. Right-click a highlight to clear it.</li>' +
      '<li>Use <b>Review</b> to mark a question you want to come back to. The numbers at the bottom show what you have answered.</li>' +
      '<li>The sections follow each other with no break. Your answers are saved as you go, even if the page reloads.</li></ul>' +
      '<h2>Before you start</h2><p>Put on headphones and check the sound. <button class="mk-btn ghost" type="button" id="mk-sound">▶ Test sound</button> <span id="mk-sound-msg" class="mk-small"></span></p>' +
      '<form id="mk-start" class="mk-form"><label for="mk-name">Your name</label><input id="mk-name" maxlength="40" required autocomplete="given-name" value="' + esc(name) + '">' +
      '<button class="mk-btn big" type="submit">Start the test</button></form>' +
      (fsSupported ? "" : '<p class="mk-warn">This browser cannot go full screen. Please use Chrome or Edge on a computer.</p>') +
      historyHtml() +
      '<p class="mk-small"><a href="../">← Back to Practice Quest</a></p></div></div>';
    document.getElementById("mk-sound").addEventListener("click", soundCheck);
    document.getElementById("mk-start").addEventListener("submit", function (e) {
      e.preventDefault();
      var n = document.getElementById("mk-name").value.replace(/\s+/g, " ").trim().slice(0, 40);
      if (!n) return;
      S.name = n; save();
      var g = game(); if (!g.name) { g.name = n; store(GAME_KEY, g); }
      enterFs().then(function () { startListening(); });
    });
  }
  function historyHtml() {
    var h = (S.history || []).filter(function (x) { return x.workId; });
    if (!h.length || !SCRIPT_URL) return "";
    return '<h2>Your past attempts</h2>' + h.slice().reverse().map(function (x) {
      return '<p>Attempt ' + x.attempt + ' · Listening ' + x.l + '/40 · Reading ' + x.r + '/40 · <a href="?work=' + esc(x.workId) + '">View your work</a></p>';
    }).join("");
  }
  function soundCheck() {
    var a = new Audio(T.listening.parts[0].audio), msg = document.getElementById("mk-sound-msg");
    a.volume = S.ui.vol;
    a.play().then(function () { msg.textContent = "Can you hear the voice? Adjust your volume now."; setTimeout(function () { a.pause(); }, 5000); })
      .catch(function () { msg.textContent = "Couldn't play the sound. Check your speakers or headphones."; });
  }

  /* ================================================================ listening */
  var audio = null, lastSave = 0;
  function stopAudio() { if (audio) { audio.pause(); audio.removeAttribute("src"); audio = null; } }
  function partSeconds(i) { return T.listening.parts[i].seconds || 0; }
  function startListening() {
    S.stage = "listening"; S.times.lStart = now(); S.audio = { part: 0, t: 0 }; S.view.L = 0; save();
    renderListening(true);
  }
  function renderListening(play) {
    applyUi();
    var parts = T.listening.parts;
    frame("Listening",
      '<div class="mk-banner" id="mk-banner"></div><div class="mk-single mk-scroll">' + parts.map(function (p, i) {
        return '<section class="mk-panel" data-part="' + i + '"' + (i === S.view.L ? "" : " hidden") + '><div class="mk-partinfo"><h2>' + esc(p.title) + '</h2><p>Listen and answer questions ' + Q[p.ids[0]].num + '–' + Q[p.ids[p.ids.length - 1]].num + '.</p></div>' +
          '<div class="hl-zone mk-qs">' + p.groups.map(function (g) { return groupHtml("L", g); }).join("") + '</div></section>';
      }).join("") + '</div>',
      navHtml("L", parts, S.view.L));
    wireQuestions("L", parts);
    if (S.stage === "l-check") return startCheckClock();
    if (play) playPart(S.audio.part, S.audio.t);
    else resumeCover();
  }
  function resumeCover() {
    var o = document.createElement("div"); o.className = "mk-cover"; o.id = "mk-resume";
    o.innerHTML = '<div class="mk-dialog"><h2>Continue the Listening test</h2><p>The recording will continue from ' + esc(T.listening.parts[S.audio.part].title) + '.</p><button class="mk-btn" type="button">Continue</button></div>';
    document.body.appendChild(o);
    o.querySelector("button").addEventListener("click", function () { o.remove(); enterFs(); playPart(S.audio.part, S.audio.t); });
  }
  function playPart(i, t) {
    stopAudio();
    var p = T.listening.parts[i];
    audio = new Audio(p.audio);
    audio.volume = S.ui.vol;
    audio.addEventListener("loadedmetadata", function () { if (t) { try { audio.currentTime = t; } catch (e) { /* ignore */ } } });
    audio.addEventListener("timeupdate", function () {
      S.audio = { part: i, t: audio.currentTime };
      if (now() - lastSave > 2000) { lastSave = now(); save(); }
      listeningClock();
    });
    audio.addEventListener("ended", function () { nextPart(i); });
    audio.addEventListener("error", function () { banner("The recording couldn't load. Check your internet connection.", true); });
    banner("▶ " + p.title + " is playing", false);
    if (S.view.L !== i) { showPart("L", i); current = p.ids[0]; refreshNav("L", T.listening.parts); }
    var pr = audio.play();
    if (pr && pr.catch) pr.catch(function () { if (!document.getElementById("mk-resume")) resumeCover(); });
    clearInterval(tick); tick = setInterval(listeningClock, 1000); listeningClock();
  }
  function nextPart(i) {
    if (S.stage !== "listening") return;
    if (i + 1 < T.listening.parts.length) { S.audio = { part: i + 1, t: 0 }; save(); playPart(i + 1, 0); }
    else { stopAudio(); S.stage = "l-check"; S.times.lCheck = now(); save(); startCheckClock(); }
  }
  function banner(text, warn) { var b = document.getElementById("mk-banner"); if (b) { b.textContent = text; b.classList.toggle("warn", !!warn); } }
  function listeningClock() {
    if (S.stage !== "listening") return;
    var left = T.listening.checkMinutes * 60 + (partSeconds(S.audio.part) - (S.audio.t || 0));
    for (var j = S.audio.part + 1; j < T.listening.parts.length; j++) left += partSeconds(j);
    setClock("Listening · about " + Math.max(1, Math.round(left / 60)) + " minutes left");
  }
  function startCheckClock() {
    banner("The recording has finished. You have " + T.listening.checkMinutes + " minutes to check your answers.", false);
    var slot = document.getElementById("mk-finish-slot");
    if (slot) { slot.outerHTML = '<button type="button" class="mk-btn mk-finish" id="mk-finish">Finish section</button>'; }
    document.getElementById("mk-finish").addEventListener("click", function () {
      confirmBox("Finish the Listening test?", "You can't come back to these answers.", "Finish Listening", endListening);
    });
    clearInterval(tick);
    function step() {
      var left = T.listening.checkMinutes * 60 - (now() - S.times.lCheck) / 1000;
      setClock("Listening · checking time " + mmss(left), true);
      if (left <= 0) endListening();
    }
    tick = setInterval(step, 1000); step();
  }
  function endListening() {
    if (S.stage !== "listening" && S.stage !== "l-check") return;
    clearInterval(tick); stopAudio();
    S.stage = "break-r"; S.times.lEnd = now(); S.times.breakR = now(); save();
    renderBreak();
  }

  /* ================================================================ between sections */
  function renderBreak() {
    applyUi(); clearInterval(tick);
    var toReading = S.stage === "break-r";
    var key = toReading ? "breakR" : "breakW";
    frame("", '<div class="mk-page"><div class="mk-card mk-center"><p class="mk-eyebrow">' + (toReading ? "Listening" : "Reading") + ' finished</p>' +
      '<h1>' + (toReading ? "Reading" : "Writing") + ' test</h1>' +
      '<p>Your ' + (toReading ? "Listening" : "Reading") + ' answers are saved. ' +
      (toReading ? "The Reading test has 3 passages and 40 questions. You have 60 minutes." : "The Writing test has 2 tasks. You have 60 minutes. Spend about 20 minutes on Task 1 and 40 minutes on Task 2.") + '</p>' +
      '<p class="mk-small">There is no break, as in the real test. It starts by itself in <b id="mk-auto"></b>.</p>' +
      '<button class="mk-btn big" type="button" id="mk-go">Start the ' + (toReading ? "Reading" : "Writing") + ' test</button></div></div>', "");
    function go() { clearInterval(tick); if (toReading) startReading(); else startWriting(); }
    document.getElementById("mk-go").addEventListener("click", go);
    function step() {
      var left = BREAK_SECONDS - (now() - S.times[key]) / 1000;
      var a = document.getElementById("mk-auto"); if (a) a.textContent = mmss(left);
      setClock("");
      if (left <= 0) go();
    }
    tick = setInterval(step, 1000); step();
  }

  /* ================================================================ reading */
  function startReading() { S.stage = "reading"; S.times.rStart = now(); S.view.R = 0; save(); renderReading(); }
  function passageHtml(p, i) {
    var key = "p" + i;
    var inner = S.hl[key] || ('<h2>' + esc(p.title) + '</h2>' + p.paras.map(function (x) {
      return '<p>' + (x[0] ? '<b class="mk-pl">' + esc(x[0]) + '</b> ' : "") + esc(x[1]) + '</p>';
    }).join(""));
    return '<div class="hl-zone mk-passage" data-hl-key="' + key + '">' + inner + '</div>';
  }
  function renderReading() {
    applyUi();
    var ps = T.reading.passages;
    frame("Reading", ps.map(function (p, i) {
      return '<section class="mk-panel mk-split" data-part="' + i + '"' + (i === S.view.R ? "" : " hidden") + '>' +
        '<div class="mk-banner">' + esc(p.intro) + '</div>' +
        '<div class="mk-cols"><div class="mk-left mk-scroll">' + passageHtml(p, i) + '</div>' +
        '<div class="mk-divider" role="separator" aria-label="Resize" tabindex="-1"></div>' +
        '<div class="mk-right mk-scroll"><div class="hl-zone mk-qs">' + p.groups.map(function (g) { return groupHtml("R", g); }).join("") + '</div></div></div></section>';
    }).join(""), navHtml("R", ps, S.view.R));
    wireQuestions("R", ps);
    wireDivider();
    document.getElementById("mk-finish").addEventListener("click", function () {
      var blank = ORDER.R.filter(function (id) { return !answered(id); }).length;
      confirmBox("Finish the Reading test?", "You still have " + Math.ceil(sectionLeft("rStart", T.reading.minutes) / 60) + " minutes." + (blank ? " <b>" + blank + " question" + (blank > 1 ? "s are" : " is") + " not answered.</b>" : "") + " You can't come back to Reading.", "Finish Reading", endReading);
    });
    sectionClock("rStart", T.reading.minutes, "Reading", endReading);
  }
  function wireDivider() {
    document.querySelectorAll(".mk-divider").forEach(function (d) {
      d.addEventListener("pointerdown", function (e) {
        var cols = d.parentNode, left = d.previousElementSibling, box = cols.getBoundingClientRect();
        d.setPointerCapture(e.pointerId);
        function move(ev) { var pct = Math.max(25, Math.min(75, ((ev.clientX - box.left) / box.width) * 100)); left.style.flexBasis = pct + "%"; }
        function up() { d.removeEventListener("pointermove", move); d.removeEventListener("pointerup", up); }
        d.addEventListener("pointermove", move); d.addEventListener("pointerup", up);
      });
    });
  }
  function sectionLeft(startKey, minutes) { return minutes * 60 - (now() - S.times[startKey]) / 1000; }
  function sectionClock(startKey, minutes, label, onEnd) {
    clearInterval(tick);
    var warned = {};
    function step() {
      var left = sectionLeft(startKey, minutes);
      setClock(label + " · " + (left > 60 ? Math.ceil(left / 60) + " minutes left" : mmss(left) + " left"), left <= 300);
      [10, 5].forEach(function (m) { if (left <= m * 60 && left > m * 60 - 2 && !warned[m]) { warned[m] = 1; toast(m + " minutes left."); } });
      if (left <= 0) onEnd(true);
    }
    tick = setInterval(step, 1000); step();
  }
  function endReading() {
    if (S.stage !== "reading") return;
    clearInterval(tick); S.stage = "break-w"; S.times.rEnd = now(); S.times.breakW = now(); save();
    renderBreak();
  }

  /* ================================================================ writing */
  function startWriting() { S.stage = "writing"; S.times.wStart = now(); S.view.W = 0; save(); renderWriting(); }
  function renderWriting() {
    applyUi();
    var tasks = T.writing.tasks;
    frame("Writing", tasks.map(function (t, i) {
      var key = "w" + i;
      var prompt = S.hl[key] || ('<p class="mk-advice">' + esc(t.advice) + '</p>' + t.prompt.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join("") + '<p class="mk-advice">Write at least ' + t.minWords + ' words.</p>');
      return '<section class="mk-panel mk-split" data-part="' + i + '"' + (i === S.view.W ? "" : " hidden") + '>' +
        '<div class="mk-banner">' + esc(t.title) + '</div>' +
        '<div class="mk-cols"><div class="mk-left mk-scroll"><div class="hl-zone mk-prompt" data-hl-key="' + key + '">' + prompt + '</div>' + (t.chart ? chartSvg(t.chart) : "") + '</div>' +
        '<div class="mk-divider" role="separator" aria-label="Resize" tabindex="-1"></div>' +
        '<div class="mk-right mk-write"><textarea class="mk-essay" data-w="' + i + '" aria-label="' + esc(t.title) + ' answer" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off">' + esc(S.writing[i] || "") + '</textarea>' +
        '<p class="mk-wc">Words: <b data-wc="' + i + '">' + words(S.writing[i]) + '</b></p></div></div></section>';
    }).join(""),
      '<div class="mk-parts">' + tasks.map(function (t, i) {
        return '<div class="mk-part' + (i === S.view.W ? " on" : "") + '"><button type="button" class="mk-pbtn" data-part="' + i + '">' + esc(t.title.replace("Writing ", "")) + '</button><span class="mk-count" data-wcn="' + i + '"></span></div>';
      }).join("") + '</div><div class="mk-navr"><button type="button" class="mk-btn mk-finish" id="mk-finish">Finish section</button></div>');
    function counts() { tasks.forEach(function (t, i) { var n = words(S.writing[i]); var a = document.querySelector('[data-wc="' + i + '"]'); if (a) a.textContent = n; var b = document.querySelector('[data-wcn="' + i + '"]'); if (b) b.textContent = n + " words"; }); }
    counts();
    document.querySelectorAll(".mk-essay").forEach(function (ta) {
      ta.addEventListener("input", function () { S.writing[+ta.dataset.w] = ta.value.slice(0, 20000); save(); counts(); });
    });
    document.querySelector(".mk-nav").addEventListener("click", function (e) {
      var b = e.target.closest("[data-part]"); if (!b) return;
      showPart("W", +b.dataset.part);
      var ta = document.querySelector('.mk-essay[data-w="' + b.dataset.part + '"]'); if (ta) ta.focus();
    });
    wireDivider();
    document.getElementById("mk-finish").addEventListener("click", function () {
      var short = tasks.filter(function (t, i) { return words(S.writing[i]) < t.minWords; }).map(function (t) { return t.title.replace("Writing ", ""); });
      confirmBox("Finish the Writing test?", "You still have " + Math.ceil(sectionLeft("wStart", T.writing.minutes) / 60) + " minutes." + (short.length ? " <b>" + short.join(" and ") + (short.length > 1 ? " are" : " is") + " under the word count.</b>" : "") + " Your answers will be sent to your teacher.", "Finish Writing", endWriting);
    });
    sectionClock("wStart", T.writing.minutes, "Writing", endWriting);
  }
  function endWriting() {
    if (S.stage !== "writing") return;
    clearInterval(tick);
    S.times.wEnd = now();
    var l = raw("L"), r = raw("R");
    S.workId = S.workId || newWorkId();
    S.result = { l: l, r: r, bl: band("L", l), br: band("R", r), w1: words(S.writing[0]), w2: words(S.writing[1]) };
    S.history.push({ workId: S.workId, attempt: S.attempt, l: l, r: r, at: now() });
    S.stage = "speaking"; save();
    exitFs();
    sendAnswers();
    renderSpeaking();
  }

  /* ================================================================ sending */
  function details() {
    var t = S.times, x = S.result;
    function m(a, b) { return a && b ? mmss((b - a) / 1000) : "-"; }
    return "L " + x.l + "/40 (band " + x.bl + ") · R " + x.r + "/40 (band " + x.br + ") · W1 " + x.w1 + " words · W2 " + x.w2 + " words · times L " + m(t.lStart, t.lEnd) +
      " R " + m(t.rStart, t.rEnd) + " W " + m(t.wStart, t.wEnd) + " · left full screen " + S.fsExits + "× · left the tab " + S.away + "× · blocked keys " + S.blocked + "× · attempt " + S.attempt;
  }
  function workItems() {
    var out = [];
    ORDER.L.forEach(function (id) { out.push({ n: Q[id].num, sec: "L", q: "Listening " + Q[id].num + ": " + Q[id].label, given: answered(id) ? shown(id) : "", right: rightText(id), ok: isRight(id) }); });
    ORDER.R.forEach(function (id) { out.push({ n: 40 + Q[id].num, sec: "R", q: "Reading " + Q[id].num + ": " + Q[id].label, given: answered(id) ? shown(id) : "", right: rightText(id), ok: isRight(id) }); });
    T.writing.tasks.forEach(function (t, i) { out.push({ n: 81 + i, sec: "W", q: t.title + " (" + words(S.writing[i]) + " words, " + t.minWords + "+ needed)", given: S.writing[i] || "", right: "—", ok: false }); });
    return out;
  }
  function sendAnswers() {
    if (!SCRIPT_URL || S.sent === "ok") return;
    var t = S.times;
    var body = JSON.stringify({
      name: S.name, pid: pid(), lesson: T.lesson, activity: T.title, type: "Mock test", exam: T.id, workId: S.workId,
      work: workItems(), score: S.result.l + S.result.r, total: 80,
      seconds: Math.round(((t.lEnd - t.lStart) + (t.rEnd - t.rStart) + (t.wEnd - t.wStart)) / 1000), details: details()
    });
    S.sent = "sending"; save();
    fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body })
      .then(function () { S.sent = "ok"; save(); sentNote(); })
      .catch(function () { S.sent = "fail"; save(); sentNote(); });
  }
  function sentNote() {
    var el = document.getElementById("mk-sent"); if (!el) return;
    el.innerHTML = S.sent === "ok" ? "✓ Your Listening, Reading and Writing answers were sent to your teacher." :
      S.sent === "fail" ? 'Your answers could not be sent. <button type="button" class="mk-btn ghost" id="mk-resend">Try again</button>' :
      !SCRIPT_URL ? "Show your results page to your teacher." : "Sending your answers to your teacher…";
    var b = document.getElementById("mk-resend"); if (b) b.addEventListener("click", function () { S.sent = ""; sendAnswers(); sentNote(); });
  }

  /* ================================================================ speaking (teacher-led, recorded) */
  var stream = null, rec = null, chunks = [], recPart = null, meterRaf = null, blobs = {};
  function micOn() {
    if (stream) return Promise.resolve(stream);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return Promise.reject(new Error("nomic"));
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (s) { stream = s; meter(); return s; });
  }
  function meter() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext, ctx = new AC(), an = ctx.createAnalyser();
      ctx.createMediaStreamSource(stream).connect(an); an.fftSize = 512;
      var buf = new Uint8Array(an.fftSize);
      (function loop() {
        an.getByteTimeDomainData(buf);
        var peak = 0; for (var i = 0; i < buf.length; i++) peak = Math.max(peak, Math.abs(buf[i] - 128));
        var bar = document.getElementById("mk-level"); if (bar) bar.style.width = Math.min(100, peak * 1.6) + "%";
        meterRaf = requestAnimationFrame(loop);
      })();
    } catch (e) { /* meter is optional */ }
  }
  function sp() { return T.speaking.parts; }
  function renderSpeaking() {
    clearInterval(tick); applyUi();
    var parts = sp(), done = parts.filter(function (p, i) { return S.speaking[i + 1] && S.speaking[i + 1].status; }).length;
    app.innerHTML = '<div class="mk-page"><div class="mk-card"><p class="mk-eyebrow">Listening, Reading and Writing finished</p><h1>Speaking test</h1>' +
      '<p id="mk-sent" class="mk-small"></p>' +
      '<p>Your teacher will now do the Speaking test with you. Press <b>Start</b> when your teacher starts each part, and <b>End</b> when it finishes. Each part is recorded and sent to your teacher.</p>' +
      '<div class="mk-mic"><button class="mk-btn ghost" type="button" id="mk-mic">🎙 Turn on the microphone</button><div class="mk-meter"><span id="mk-level"></span></div><span class="mk-small" id="mk-mic-msg"></span></div>' +
      '<div class="mk-sparts">' + parts.map(function (p, i) {
        var n = i + 1, st = S.speaking[n] || {};
        return '<div class="mk-spart" data-n="' + n + '"><h3>' + esc(p.title) + ' <span class="mk-small">· ' + esc(p.minutes) + '</span></h3><p>' + esc(p.info) + '</p>' +
          '<div class="mk-sctl">' + spButtons(n, st) + '</div>' + (p.prep ? '<div class="mk-p2" hidden><p class="mk-p2clock" id="mk-p2clock"></p><label for="mk-notes">Your notes (only you see these)</label><textarea id="mk-notes" rows="5" spellcheck="false">' + esc(S.notes || "") + '</textarea></div>' : "") + '</div>';
      }).join("") + '</div>' +
      '<p class="mk-btns"><button class="mk-btn" type="button" id="mk-sdone">' + (done === parts.length ? "See my results" : "Finish the test") + '</button></p></div></div>';
    sentNote();
    document.getElementById("mk-mic").addEventListener("click", function () {
      var m = document.getElementById("mk-mic-msg");
      micOn().then(function () { m.textContent = "Microphone on. Say something: the bar should move."; }).catch(function () { m.textContent = "Couldn't turn on the microphone. Allow it in the browser's address bar, then try again."; });
    });
    var notes = document.getElementById("mk-notes");
    if (notes) notes.addEventListener("input", function () { S.notes = notes.value.slice(0, 2000); save(); });
    app.querySelector(".mk-sparts").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var n = +b.closest(".mk-spart").dataset.n;
      if (b.dataset.a === "start") startPart(n);
      else if (b.dataset.a === "end") endPart(n);
      else if (b.dataset.a === "retry") upload(n);
      else if (b.dataset.a === "redo") confirmBox("Record " + sp()[n - 1].title + " again?", "The new recording will replace the old one.", "Record again", function () { delete S.speaking[n]; save(); renderSpeaking(); });
    });
    document.getElementById("mk-sdone").addEventListener("click", function () {
      if (rec) return toast("End the part you are recording first.");
      var missing = sp().filter(function (p, i) { return !(S.speaking[i + 1] && S.speaking[i + 1].status === "ok"); }).length;
      if (missing && SCRIPT_URL) confirmBox("Finish without all the speaking parts?", missing + " part" + (missing > 1 ? "s were" : " was") + " not recorded or not sent. You can come back to this page later from your results.", "Finish", finishAll);
      else finishAll();
    });
  }
  function spButtons(n, st) {
    if (recPart === n) return '<span class="mk-rec">● Recording <b id="mk-rect">0:00</b></span><button class="mk-btn" type="button" data-a="end">End ' + esc(sp()[n - 1].title) + '</button>';
    if (st.status === "ok") return '<span class="mk-ok">✓ Recorded and sent (' + esc(mmss(st.secs || 0)) + ')</span> <button class="mk-link" type="button" data-a="redo">Record again</button>';
    if (st.status === "uploading") return '<span>Sending the recording…</span>';
    if (st.status === "fail" || st.status === "local") return '<span class="mk-warn">' + (st.status === "fail" ? "Not sent." : "Saved on this computer only.") + '</span>' +
      (blobs[n] && SCRIPT_URL ? ' <button class="mk-btn ghost" type="button" data-a="retry">Try again</button>' : "") +
      (blobs[n] ? ' <a class="mk-btn ghost" download="' + esc(fileName(n)) + '" href="' + URL.createObjectURL(blobs[n]) + '">Download</a>' : "") +
      ' <button class="mk-link" type="button" data-a="redo">Record again</button>';
    return '<button class="mk-btn" type="button" data-a="start"' + (recPart ? " disabled" : "") + '>Start ' + esc(sp()[n - 1].title) + '</button>';
  }
  function paintPart(n) {
    var box = app.querySelector('.mk-spart[data-n="' + n + '"] .mk-sctl');
    if (box) box.innerHTML = spButtons(n, S.speaking[n] || {});
    app.querySelectorAll('[data-a="start"]').forEach(function (b) { b.disabled = !!recPart; });
  }
  function fileName(n) {
    var d = new Date(), stamp = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    var ext = blobs[n] && /mp4/.test(blobs[n].type) ? "m4a" : "webm";
    return T.lesson + " - Speaking " + sp()[n - 1].title + " - " + S.name + " - " + stamp + "." + ext;
  }
  function startPart(n) {
    micOn().then(function (s) {
      var type = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].filter(function (t) { return window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t); })[0];
      rec = new MediaRecorder(s, type ? { mimeType: type, audioBitsPerSecond: 48000 } : undefined);
      chunks = []; recPart = n;
      var started = now();
      rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        blobs[n] = new Blob(chunks, { type: rec.mimeType || type || "audio/webm" });
        S.speaking[n] = { status: SCRIPT_URL && S.workId ? "uploading" : "local", secs: Math.round((now() - started) / 1000) };
        rec = null; recPart = null; save(); paintPart(n);
        clearInterval(tick);
        var p2 = app.querySelector(".mk-p2"); if (p2) p2.hidden = true;
        if (S.speaking[n].status === "uploading") upload(n);
      };
      rec.start(1000);
      paintPart(n);
      var p = sp()[n - 1], p2box = p.prep ? app.querySelector(".mk-p2") : null;
      if (p2box) p2box.hidden = false;
      clearInterval(tick);
      tick = setInterval(function () {
        var secs = (now() - started) / 1000, t = document.getElementById("mk-rect");
        if (t) t.textContent = mmss(secs);
        if (p.prep) {
          var c = document.getElementById("mk-p2clock");
          if (c) c.textContent = secs < p.prep ? "Preparation time: " + mmss(p.prep - secs) + " left. Make notes." :
            secs < p.prep + p.talk ? "Speak now: " + mmss(p.prep + p.talk - secs) + " left." : "Time's up. Your teacher will stop you.";
        }
      }, 500);
    }).catch(function () {
      var m = document.getElementById("mk-mic-msg"); if (m) m.textContent = "Couldn't turn on the microphone. Allow it in the browser's address bar, then try again.";
    });
  }
  function endPart(n) { if (rec && recPart === n) rec.stop(); }
  function upload(n) {
    var blob = blobs[n]; if (!blob || !SCRIPT_URL) return;
    S.speaking[n].status = "uploading"; save(); paintPart(n);
    var fr = new FileReader();
    fr.onload = function () {
      var data = String(fr.result).split(",")[1] || "";
      fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify({ action: "recording", workId: S.workId, part: n, title: sp()[n - 1].title, mime: blob.type, name: fileName(n), student: S.name, lesson: T.lesson, data: data }) })
        .then(function (r) { return r.json(); })
        .then(function (res) { S.speaking[n].status = res.ok ? "ok" : "fail"; if (res.ok) delete blobs[n]; save(); paintPart(n); })
        .catch(function () { S.speaking[n].status = "fail"; save(); paintPart(n); });
    };
    fr.readAsDataURL(blob);
  }
  function finishAll() {
    if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; cancelAnimationFrame(meterRaf); }
    S.stage = "done"; S.times.done = now(); save();
    renderResults();
  }

  /* ================================================================ results */
  function renderResults() {
    clearInterval(tick); applyUi();
    var x = S.result || { l: raw("L"), r: raw("R"), bl: band("L", raw("L")), br: band("R", raw("R")), w1: words(S.writing[0]), w2: words(S.writing[1]) };
    var spoken = sp().filter(function (p, i) { return S.speaking[i + 1] && S.speaking[i + 1].status === "ok"; }).length;
    function review(sec) {
      return ORDER[sec].map(function (id) {
        var ok = isRight(id);
        return '<div class="mk-res ' + (ok ? "ok" : "bad") + '"><b>' + Q[id].num + '.</b> ' + (ok ? "✓" : "✗") + ' ' + esc(Q[id].label) +
          '<div>Your answer: <b>' + (answered(id) ? esc(shown(id)) : "(blank)") + '</b>' + (ok ? "" : ' · Correct: <b>' + esc(rightText(id)) + '</b>') + '</div></div>';
      }).join("");
    }
    app.innerHTML = '<div class="mk-page"><div class="mk-card"><p class="mk-eyebrow">' + esc(T.title) + '</p><h1>Your results</h1><p class="mk-small">' + esc(S.name) + (S.attempt > 1 ? " · attempt " + S.attempt : "") + '</p>' +
      '<div class="mk-scores"><div><span>Listening</span><b>' + x.l + ' / 40</b><em>about band ' + x.bl + '</em></div>' +
      '<div><span>Reading</span><b>' + x.r + ' / 40</b><em>about band ' + x.br + '</em></div>' +
      '<div><span>Writing</span><b>' + x.w1 + ' + ' + x.w2 + '</b><em>words · your teacher marks it</em></div>' +
      '<div><span>Speaking</span><b>' + spoken + ' / ' + sp().length + '</b><em>parts recorded · your teacher marks it</em></div></div>' +
      '<p id="mk-sent" class="mk-small"></p>' +
      '<p class="mk-btns">' + (S.workId && SCRIPT_URL ? '<a class="mk-btn" href="?work=' + esc(S.workId) + '">View your work</a>' : "") +
      (spoken < sp().length ? '<button class="mk-btn ghost" type="button" id="mk-tospeak">Record speaking</button>' : "") +
      '<button class="mk-btn ghost" type="button" id="mk-again">Start a new attempt</button><a class="mk-btn ghost" href="../">Back to Practice Quest</a></p>' +
      '<details><summary>Check your Listening answers</summary>' + review("L") + '</details>' +
      '<details><summary>Check your Reading answers</summary>' + review("R") + '</details>' +
      '<p class="mk-small">Bands are estimates from the usual IELTS conversion tables.</p></div></div>';
    sentNote();
    var ts = document.getElementById("mk-tospeak"); if (ts) ts.addEventListener("click", function () { S.stage = "speaking"; save(); renderSpeaking(); });
    document.getElementById("mk-again").addEventListener("click", function () {
      confirmBox("Start a new attempt?", "This clears your answers on this computer. Your teacher keeps the ones already sent.", "Start again", function () { S = fresh(S); save(); renderStart(); });
    });
  }

  /* ================================================================ go */
  var bar = document.querySelector(".bar"), paper = document.getElementById("exam");
  // The whole test for the View your work and marking pages. Reading numbers are saved as 41–80, essays as 81–82.
  function markPaper(sm) {
    if (sm.lesson !== T.lesson) return null;
    function group(sec, g) {
      var pre = sec.toLowerCase(), add = sec === "R" ? 40 : 0, out = { head: g.head, instr: g.instr, before: "", items: [] }, sub = "";
      function item(n, ui, prompt, more) {
        var q = Q[pre + n], x = { n: add + n, num: n, ui: ui, prompt: prompt, options: q.opts, answer: q.answer, sub: sub };
        if (q.kind === "choice") x.values = q.opts.map(function (o, i) { return LETTERS[i] + " " + o; });
        Object.keys(more || {}).forEach(function (k) { x[k] = more[k]; });
        sub = ""; out.items.push(x);
      }
      if (g.type === "notes") {
        if (g.title) out.box = { rows: [[g.title, ""]] };
        g.lines.forEach(function (line) {
          if (/^## /.test(line)) { sub = line.slice(3); return; }
          item(+line.match(/\{(\d+)\}/)[1], "text", line.replace(/\{\d+\}/, "{gap}"));
        });
      } else if (g.type === "summary") {
        out.before = '<div class="pbox"><div class="pbox-h">' + esc(g.title) + '</div><p>' + esc(g.text).replace(/\{(\d+)\}/g, "<b>($1) ______</b>") + '</p></div>';
        out.box = { title: "Words", rows: g.box };
        Object.keys(g.answers).forEach(function (n) { item(+n, "select", "Gap " + n, { options: g.box.map(function (b) { return b[0] + " " + b[1]; }), values: g.box.map(function (b) { return b[0]; }) }); });
      } else if (g.type === "match") {
        if (g.map) out.before = mapSvg(g.map);
        if (g.options.some(function (o) { return o[1]; })) out.box = { title: g.boxTitle, rows: g.options };
        g.items.forEach(function (it) { item(it.n, "select", it.q, { options: g.options.map(function (o) { return o[0] + (o[1] ? " " + o[1] : ""); }), values: g.options.map(function (o) { return o[0]; }) }); });
      } else g.items.forEach(function (it) { item(it.n, g.type === "mcq" ? "list" : "row", it.q, { letters: g.type === "mcq" }); });
      return out;
    }
    return T.listening.parts.map(function (p, i) {
      return { title: "Listening " + p.title, nav: i ? "" : "Listening", groups: p.groups.map(function (g, j) {
        var x = group("L", g); if (!j) x.before = '<p><audio controls preload="none" src="' + esc(p.audio) + '"></audio></p>' + x.before; return x;
      }) };
    }).concat(T.reading.passages.map(function (p, i) {
      return { title: "Reading Passage " + (i + 1), nav: i ? "" : "Reading", groups: p.groups.map(function (g) { return group("R", g); }),
        left: '<h4>' + esc(p.title) + '</h4>' + p.paras.map(function (x) { return '<p>' + (x[0] ? '<b>' + esc(x[0]) + '</b> ' : "") + esc(x[1]) + '</p>'; }).join("") };
    })).concat(T.writing.tasks.map(function (t, i) {
      return { title: t.title, nav: i ? "" : "Writing", groups: [{ items: [{ n: 81 + i, num: i + 1 }] }],
        left: t.prompt.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join("") + (t.chart ? chartSvg(t.chart) : "") };
    }));
  }
  var routed = window.ExamWork && window.ExamWork.route({ root: paper, timerEl: document.getElementById("timer"), scriptUrl: SCRIPT_URL, paper: markPaper });
  if (routed) { app.hidden = true; }
  else {
    if (bar) bar.hidden = true; if (paper) paper.hidden = true;
    var st = S.stage;
    if (st === "listening" || st === "l-check") renderListening(false);
    else if (st === "break-r" || st === "break-w") renderBreak();
    else if (st === "reading") renderReading();
    else if (st === "writing") renderWriting();
    else if (st === "speaking") renderSpeaking();
    else if (st === "done") renderResults();
    else renderStart();
    if (inTest() && st !== "listening") fsGuard();
  }

  window.MOCK = { questions: Q, order: ORDER, state: function () { return S; }, isRight: isRight, band: band, test: T,
    _end: { listening: endListening, reading: endReading, writing: endWriting, nextPart: nextPart } };
})();
