/* "Build your hometown": a practice game from the Hometown lesson slides.
 * Seven mini-games; each one builds a place in the town picture.
 * Just for fun: stars are kept in this browser only, and nothing is sent anywhere. */
(function () {
  "use strict";

  var KEY = "ielts-hometown-v1";

  /* ---------- Content (from the slides) ---------- */
  var OPPOSITES = [
    ["bustling", "peaceful", "very busy ↔ calm and quiet"],
    ["crowded", "spacious", "too many people ↔ lots of space"],
    ["modern", "historic", "new buildings ↔ old and important"],
    ["lively", "sleepy", "lots to do ↔ nothing happens"],
    ["polluted", "green", "dirty air ↔ parks and trees"],
    ["noisy", "quiet", "lots of sound ↔ little sound"]
  ];
  var SPEED = [
    ["trung tâm thành phố", "city centre", ["suburb", "countryside", "neighbourhood"]],
    ["ngoại ô", "suburb", ["city centre", "riverside", "local market"]],
    ["vùng quê", "countryside", ["suburb", "neighbourhood", "riverside"]],
    ["chợ địa phương", "local market", ["street food", "city centre", "neighbourhood"]],
    ["ven sông", "riverside", ["countryside", "suburb", "local market"]],
    ["khu phố", "neighbourhood", ["city centre", "suburb", "countryside"]],
    ["rất nhộn nhịp, đông đúc", "bustling", ["peaceful", "sleepy", "spacious"]],
    ["yên bình", "peaceful", ["bustling", "lively", "crowded"]],
    ["cổ kính, có giá trị lịch sử", "historic", ["modern", "high-rise", "lively"]],
    ["cao tầng", "high-rise", ["historic", "spacious", "green"]],
    ["ô nhiễm", "polluted", ["green", "peaceful", "spacious"]],
    ["too many people", "crowded", ["spacious", "sleepy", "historic"]],
    ["lots to do", "lively", ["sleepy", "peaceful", "green"]],
    ["parks and trees", "green", ["polluted", "crowded", "modern"]],
    ["new buildings", "modern", ["historic", "sleepy", "peaceful"]],
    ["nothing happens", "sleepy", ["lively", "bustling", "crowded"]]
  ];
  var COLLOC = [
    ["heavy", "traffic", "There's heavy traffic every morning."],
    ["street", "food", "You can find cheap street food everywhere."],
    ["high-rise", "buildings", "Many high-rise buildings have appeared."],
    ["a bustling", "city", "Ho Chi Minh City is a bustling city."],
    ["a peaceful", "village", "My grandparents live in a peaceful village."],
    ["a historic", "old town", "Hoi An has a historic old town."]
  ];
  var CHANGE = [
    ["My town ___ a small fishing village.", ["used to be", "used to being", "is used to"], 0, "used to + verb for the past, not now."],
    ["Since 2015, the city ___ much bigger.", ["became", "has become", "becomes"], 1, "“Since 2015” needs the present perfect: has become."],
    ["Life here is ___ than before.", ["more busy", "busier", "more busier"], 1, "Short adjective + er: busy → busier. Never “more busier”."],
    ["The air is ___ clean as it used to be.", ["not as", "not so much", "less"], 0, "not as … as: not as clean as it used to be."],
    ["There ___ many more cafés now.", ["is", "are", "were"], 1, "Many cafés (plural) + now → there are."],
    ["My street is ___ than it was ten years ago.", ["more crowded", "crowdeder", "most crowded"], 0, "Long adjective → more + adjective: more crowded."],
    ["The traffic is ___ than before.", ["more bad", "worse", "badder"], 1, "Irregular: bad → worse."],
    ["There ___ be a cinema here, but it closed.", ["use to", "used to", "was used to"], 1, "Spell it used to: “There used to be a cinema.”"],
    ["My hometown ___ a lot in recent years.", ["has changed", "changed since", "is change"], 0, "“In recent years” is a change up to now → has changed."],
    ["It's ___ busier than it used to be.", ["much", "very", "more"], 0, "Make a comparative stronger with much / a lot / a bit: much busier."]
  ];
  var BUILD = [
    "My street used to be quiet , but now it's much noisier .",
    "There used to be few shops , but now there are many more .",
    "The river isn't as clean as it used to be .",
    "It has become much busier because of tourism .",
    "Hoi An has a historic old town ."
  ];
  var FIX = [
    // [sentence, the wrong word, the fix, why]
    ["Life here is more busier than before.", "more", "delete it", "Never “more busier”: busy → busier."],
    ["My town use to be very quiet.", "use", "used", "used to: My town used to be very quiet."],
    ["Since 2015 the city became much bigger.", "became", "has become", "Since + a time up to now → present perfect: has become."],
    ["There is many more cafés now.", "is", "are", "Many cafés is plural → there are."],
    ["The air is not as clean than before.", "than", "as", "not as … as: not as clean as before."],
    ["We have big traffic every morning.", "big", "heavy", "The collocation is heavy traffic, not big traffic."],
    ["It's more crowded that it used to be.", "that", "than", "Comparatives use than: more crowded than."],
    ["Ho Chi Minh City is a bustled city.", "bustled", "bustling", "The adjective is bustling: a bustling city."]
  ];
  var PART1 = ["Where is your hometown?", "What's it like there?", "What do you like most about it?", "What's your favourite place there?", "Has it changed much in recent years?", "Would you like to live there in the future?"];
  var CUE = { title: "Describe a place in your hometown that you like.", say: ["where it is", "what it looks like", "what you do there", "and explain why you like it"],
    phrases: ["It's located in…", "It's a peaceful spot near…", "I usually go there to…", "It used to be…, but now…", "What I love most is…"] };
  var PART3 = ["Is life better in a city or in the countryside?", "How have towns in Vietnam changed in the last 20 years?", "Should young people stay in their hometown?"];

  var GAMES = [
    { id: "memory", place: "Park", title: "Opposites memory", sub: "Flip cards and find the opposite pairs.", run: memoryGame },
    { id: "speed", place: "Local market", title: "Speed round", sub: "60 seconds. Pick the English word. Keep your streak!", run: speedGame },
    { id: "colloc", place: "Street food cart", title: "Words that go together", sub: "Connect the words that make a collocation.", run: collocGame },
    { id: "change", place: "High-rise", title: "Then and now", sub: "Choose the right form to talk about change.", run: changeGame },
    { id: "build", place: "Riverside bridge", title: "Sentence builder", sub: "Tap the tiles to build the sentence.", run: buildGame },
    { id: "fix", place: "Old town gate", title: "Spot the mistake", sub: "Tap the wrong word in each sentence.", run: fixGame },
    { id: "speak", place: "Café", title: "Speaking corner", sub: "Part 1, 2 and 3 with timers. Speak out loud!", run: speakGame }
  ];

  /* ---------- Saved stars (this browser only) ---------- */
  var S;
  try { S = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { S = null; }
  if (!S || typeof S !== "object") S = {};
  S.stars = S.stars || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } }
  function award(id, n) { if (n > (S.stars[id] || 0)) { S.stars[id] = n; save(); } }
  function totalStars() { return GAMES.reduce(function (t, g) { return t + (S.stars[g.id] || 0); }, 0); }

  /* ---------- Helpers ---------- */
  var app = document.getElementById("app");
  var timers = [], cleanups = [];
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function every(fn, ms) { var t = setInterval(fn, ms); timers.push(t); return t; }
  function clearTimers() { timers.forEach(function (t) { clearTimeout(t); clearInterval(t); }); timers = []; }
  // Run when leaving a screen (key listeners and the like).
  function leave() { clearTimers(); cleanups.forEach(function (f) { f(); }); cleanups = []; }
  function h(tag, props) {
    var el = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === "class") el.className = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else if (k === "html") el.innerHTML = v;
      else el.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { add(el, k); }); return; }
    el.appendChild(typeof kid === "object" ? kid : document.createTextNode(String(kid)));
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function starsText(n) { return "★★★".slice(0, n) + "☆☆☆".slice(0, 3 - n); }
  function mmss(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }

  function screen(game, body) {
    leave();
    app.replaceChildren(
      h("div", { class: "ht-top" },
        h("button", { class: "back", type: "button", onclick: function () { go(""); } }, "← My town"),
        h("span", { class: "pill xp" }, "★ " + totalStars() + " / " + GAMES.length * 3)),
      h("h1", { class: "ht-title" }, game.title),
      h("p", { class: "lede" }, game.sub),
      body);
    window.scrollTo(0, 0);
  }

  function finishCard(game, stars, line) {
    award(game.id, stars);
    var idx = GAMES.indexOf(game), next = GAMES[idx + 1];
    return h("div", { class: "card ht-done" },
      h("p", { class: "ht-stars", "aria-label": stars + " of 3 stars" }, starsText(stars)),
      h("p", { class: "hand" }, stars ? "You built the " + game.place.toLowerCase() + "!" : "So close! Try again to build the " + game.place.toLowerCase() + "."),
      line ? h("p", null, line) : null,
      h("div", { class: "ht-row" },
        h("button", { class: "btn", type: "button", onclick: function () { go(game.id); } }, "Play again"),
        h("button", { class: "btn", type: "button", onclick: function () { go(""); } }, "See my town"),
        next ? h("button", { class: "btn primary", type: "button", onclick: function () { go(next.id); } }, "Next: " + next.title) : null));
  }

  /* ---------- The town picture ---------- */
  function townSvg() {
    function built(id) { return (S.stars[id] || 0) > 0 ? "built" : "ghost"; }
    var parts = {
      memory: '<g class="b-park"><rect x="30" y="170" width="90" height="10" rx="4" class="f-mint"/><rect x="52" y="130" width="7" height="42" class="f-trunk"/><circle cx="55" cy="118" r="24" class="f-mint"/><rect x="92" y="140" width="6" height="32" class="f-trunk"/><circle cx="95" cy="130" r="18" class="f-mint"/></g>',
      speed: '<g class="b-market"><rect x="132" y="120" width="86" height="60" class="f-wall"/><path d="M126 120 L224 120 L216 96 L134 96 Z" class="f-coral"/><path d="M150 96 L146 120 M170 96 L170 120 M190 96 L194 120" class="s-white"/><rect x="160" y="146" width="30" height="34" class="f-door"/></g>',
      colloc: '<g class="b-food"><rect x="238" y="140" width="62" height="32" rx="6" class="f-sun"/><circle cx="252" cy="176" r="7" class="f-door"/><circle cx="288" cy="176" r="7" class="f-door"/><rect x="267" y="98" width="4" height="42" class="f-trunk"/><path d="M236 104 Q269 70 302 104 Z" class="f-coral"/></g>',
      change: '<g class="b-tower"><rect x="318" y="30" width="62" height="150" class="f-sky"/><g class="f-window"><rect x="328" y="44" width="12" height="12"/><rect x="358" y="44" width="12" height="12"/><rect x="328" y="70" width="12" height="12"/><rect x="358" y="70" width="12" height="12"/><rect x="328" y="96" width="12" height="12"/><rect x="358" y="96" width="12" height="12"/><rect x="328" y="122" width="12" height="12"/><rect x="358" y="122" width="12" height="12"/></g><rect x="341" y="152" width="16" height="28" class="f-door"/></g>',
      build: '<g class="b-bridge"><rect x="396" y="168" width="110" height="12" class="f-water"/><path d="M396 150 Q451 110 506 150" class="s-brand"/><rect x="396" y="148" width="110" height="6" class="f-brand"/><rect x="410" y="148" width="5" height="22" class="f-brand"/><rect x="487" y="148" width="5" height="22" class="f-brand"/></g>',
      fix: '<g class="b-gate"><rect x="528" y="110" width="10" height="70" class="f-coral"/><rect x="584" y="110" width="10" height="70" class="f-coral"/><path d="M516 108 L606 108 L596 92 L526 92 Z" class="f-gold"/><path d="M522 90 L600 90 L590 76 L532 76 Z" class="f-gold"/><rect x="538" y="118" width="46" height="8" class="f-coral"/></g>',
      speak: '<g class="b-cafe"><rect x="622" y="118" width="70" height="62" class="f-grape"/><path d="M614 120 L657 88 L700 120 Z" class="f-gold"/><rect x="648" y="148" width="18" height="32" class="f-door"/><circle cx="638" cy="136" r="8" class="f-window"/><path d="M675 128 h10 v10 a5 5 0 0 1 -10 0 z" class="f-window"/></g>'
    };
    var labels = { memory: [75, "Park"], speed: [175, "Market"], colloc: [269, "Food cart"], change: [349, "High-rise"], build: [451, "Bridge"], fix: [561, "Old town"], speak: [657, "Café"] };
    var svg = '<svg viewBox="0 0 720 210" role="img" aria-label="Your town: ' + GAMES.filter(function (g) { return S.stars[g.id]; }).length + ' of ' + GAMES.length + ' places built">' +
      '<rect x="0" y="180" width="720" height="30" class="f-ground"/>';
    GAMES.forEach(function (g) {
      svg += '<g class="' + built(g.id) + '">' + parts[g.id] + '</g>' +
        '<text x="' + labels[g.id][0] + '" y="200" text-anchor="middle" class="t-label">' + labels[g.id][1] + '</text>';
    });
    return svg + '</svg>';
  }

  /* ---------- Home ---------- */
  function home() {
    leave();
    var stars = totalStars(), builtN = GAMES.filter(function (g) { return S.stars[g.id]; }).length;
    var done = builtN === GAMES.length;
    app.replaceChildren(
      h("div", { class: "ht-top" },
        h("a", { class: "back", href: "../" }, "← Practice Quest"),
        h("span", { class: "pill xp" }, "★ " + stars + " / " + GAMES.length * 3)),
      h("section", { class: "hero" },
        h("p", { class: "eyebrow" }, "Hometown lesson · just for fun"),
        h("h1", null, "Build your hometown"),
        h("p", { class: "lede" }, "Win a mini-game to build a place in your town. Get 3 stars on each one for a perfect town. Nothing here is marked or sent to your teacher, so relax and play!")),
      h("div", { class: "card ht-town", html: townSvg() }),
      h("p", { class: "ht-progress" }, done ? "🎉 Your town is complete! Homework: write 80 words on how your hometown has changed." : builtN + " of " + GAMES.length + " places built"),
      h("div", { class: "ht-games" }, GAMES.map(function (g, i) {
        var n = S.stars[g.id] || 0;
        return h("button", { class: "ht-game" + (n ? " has" : ""), type: "button", onclick: function () { go(g.id); } },
          h("span", { class: "ht-num" }, String(i + 1)),
          h("span", { class: "ht-gt" }, g.title),
          h("span", { class: "ht-gs" }, g.sub),
          h("span", { class: "ht-gp" }, "Builds: " + g.place + " · ", h("b", { "aria-label": n + " of 3 stars" }, starsText(n))));
      })),
      stars ? h("p", { class: "ht-reset" }, h("button", { class: "linkish", type: "button", onclick: function () {
        if (confirm("Start your town again? Your stars will be cleared.")) { S.stars = {}; save(); home(); }
      } }, "Start my town again")) : null);
    window.scrollTo(0, 0);
  }

  /* ---------- 1. Opposites memory ---------- */
  function memoryGame(g) {
    var cards = shuffle(OPPOSITES.reduce(function (a, p, i) { return a.concat([{ w: p[0], pair: i }, { w: p[1], pair: i }]); }, []));
    var open = [], matched = 0, moves = 0, lock = false;
    var info = h("p", { class: "ht-info" }, "Moves: 0 · Pairs: 0 / " + OPPOSITES.length);
    var said = h("p", { class: "ht-said", "aria-live": "polite" }, "Find the opposite of each word.");
    var grid = h("div", { class: "ht-memory" });
    cards.forEach(function (c) {
      c.el = h("button", { class: "mem", type: "button", "aria-label": "Hidden card", onclick: function () { flip(c); } }, h("span", null, "?"));
      grid.appendChild(c.el);
    });
    function show(c, on) { c.el.classList.toggle("up", on); c.el.firstChild.textContent = on ? c.w : "?"; c.el.setAttribute("aria-label", on ? c.w : "Hidden card"); }
    function flip(c) {
      if (lock || c.done || open.indexOf(c) !== -1) return;
      show(c, true); open.push(c);
      if (open.length < 2) return;
      moves++;
      var a = open[0], b = open[1];
      if (a.pair === b.pair) {
        a.done = b.done = true; a.el.classList.add("match"); b.el.classList.add("match"); matched++; open = [];
        said.textContent = "✓ " + OPPOSITES[a.pair][0] + " ↔ " + OPPOSITES[a.pair][1] + ": " + OPPOSITES[a.pair][2];
        if (matched === OPPOSITES.length) later(end, 700);
      } else {
        lock = true; said.textContent = a.w + " and " + b.w + " aren't opposites.";
        later(function () { show(a, false); show(b, false); open = []; lock = false; }, 900);
      }
      info.textContent = "Moves: " + moves + " · Pairs: " + matched + " / " + OPPOSITES.length;
    }
    function end() {
      var stars = moves <= 10 ? 3 : moves <= 14 ? 2 : 1;
      body.replaceChildren(finishCard(g, stars, "You found all " + OPPOSITES.length + " pairs in " + moves + " moves. (3 stars: 10 moves or fewer.)"));
    }
    var body = h("div", null, info, grid, said);
    screen(g, body);
  }

  /* ---------- 2. Speed round ---------- */
  function speedGame(g) {
    var qs = shuffle(SPEED), i = 0, right = 0, streak = 0, best = 0, points = 0, left = 60, busy = false;
    var clock = h("span", { class: "pill" }, "⏱ 1:00"), score = h("span", { class: "pill" }, "Points 0"), str = h("span", { class: "pill" }, "Streak 0");
    var prompt = h("p", { class: "q-text ht-big" }), opts = h("div", { class: "options" }), fb = h("p", { class: "ht-said", "aria-live": "polite" });
    var startBtn = h("button", { class: "btn primary", type: "button", onclick: begin }, "Start the clock");
    var body = h("div", null, h("div", { class: "ht-row" }, clock, score, str), h("div", { class: "card" }, prompt, opts, fb));
    prompt.textContent = "Ready? Each right answer scores points. Get a streak for bonus points!";
    opts.appendChild(startBtn);
    function begin() {
      every(function () { left--; clock.textContent = "⏱ " + mmss(left); clock.classList.toggle("ht-low", left <= 10); if (left <= 0) end(); }, 1000);
      ask();
    }
    function ask() {
      if (i >= qs.length) { qs = shuffle(SPEED); i = 0; }
      var q = qs[i++], choices = shuffle([q[1]].concat(q[2]));
      prompt.textContent = q[0]; busy = false;
      opts.replaceChildren.apply(opts, choices.map(function (c, k) {
        return h("button", { class: "option", type: "button", onclick: function (e) { pick(e.currentTarget, c === q[1], q[1]); } },
          h("span", { class: "key", "aria-hidden": "true" }, String(k + 1)), h("span", null, c));
      }));
    }
    function pick(btn, ok, ans) {
      if (busy || left <= 0) return; busy = true;
      if (ok) { right++; streak++; best = Math.max(best, streak); points += 10 + (streak >= 3 ? 5 : 0); btn.classList.add("correct"); fb.textContent = streak >= 3 ? "🔥 Streak bonus! +15" : "✓ +10"; }
      else { streak = 0; btn.classList.add("wrong"); fb.textContent = "✗ It's “" + ans + "”."; }
      score.textContent = "Points " + points; str.textContent = "Streak " + streak;
      later(ask, ok ? 350 : 1100);
    }
    function onKey(e) { var k = "1234".indexOf(e.key); var b = opts.querySelectorAll(".option")[k]; if (k >= 0 && b) b.click(); }
    document.addEventListener("keydown", onKey);
    function end() {
      clearTimers(); document.removeEventListener("keydown", onKey);
      var stars = right >= 10 ? 3 : right >= 6 ? 2 : right >= 1 ? 1 : 0;
      body.replaceChildren(finishCard(g, stars, right + " right · " + points + " points · best streak " + best + ". (3 stars: 10 right in 60 seconds.)"));
    }
    screen(g, body);
    cleanups.push(function () { document.removeEventListener("keydown", onKey); });
  }

  /* ---------- 3. Collocations ---------- */
  function collocGame(g) {
    var lefts = shuffle(COLLOC), rights = shuffle(COLLOC), sel = null, done = 0, mistakes = 0;
    var said = h("p", { class: "ht-said", "aria-live": "polite" }, "Tap a word on the left, then its partner on the right.");
    var colL = h("div", { class: "ht-col" }), colR = h("div", { class: "ht-col" });
    lefts.forEach(function (p) {
      var b = h("button", { class: "chip", type: "button", onclick: function () {
        if (b.disabled) return;
        if (sel) sel.el.classList.remove("on");
        sel = { p: p, el: b }; b.classList.add("on");
      } }, p[0]);
      colL.appendChild(b);
    });
    rights.forEach(function (p) {
      var b = h("button", { class: "chip", type: "button", onclick: function () {
        if (b.disabled) return;
        if (!sel) { said.textContent = "First tap a word on the left."; return; }
        if (sel.p === p) {
          sel.el.disabled = b.disabled = true; sel.el.classList.remove("on"); sel.el.classList.add("match"); b.classList.add("match");
          done++; said.textContent = "✓ " + p[0] + " " + p[1] + ": “" + p[2] + "”"; sel = null;
          if (done === COLLOC.length) later(end, 1200);
        } else {
          mistakes++; b.classList.add("shake"); later(function () { b.classList.remove("shake"); }, 400);
          said.textContent = "“" + sel.p[0] + " " + p[1] + "” doesn't sound natural. Try another.";
        }
      } }, p[1]);
      colR.appendChild(b);
    });
    function end() {
      var stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      body.replaceChildren(finishCard(g, stars, "All " + COLLOC.length + " collocations with " + mistakes + " mistake" + (mistakes === 1 ? "" : "s") + ". Remember: heavy traffic, not big traffic!"));
    }
    var body = h("div", null, h("div", { class: "card ht-pairs" }, colL, colR), said);
    screen(g, body);
  }

  /* ---------- 4. Then and now ---------- */
  function changeGame(g) {
    var qs = shuffle(CHANGE), i = 0, right = 0;
    var body = h("div");
    function ask() {
      var q = qs[i], busy = false;
      var fb = h("div", { class: "feedback", hidden: true, role: "status" });
      var next = h("button", { class: "btn primary", type: "button", hidden: true, onclick: function () { i++; if (i < qs.length) ask(); else end(); } }, i === qs.length - 1 ? "See my result" : "Next →");
      var opts = shuffle(q[1].map(function (o, k) { return [o, k]; })).map(function (o) {
        return h("button", { class: "option", type: "button", onclick: function (e) {
          if (busy) return; busy = true;
          var ok = o[1] === q[2]; if (ok) right++;
          e.currentTarget.classList.add(ok ? "correct" : "wrong");
          opts.forEach(function (b) { b.disabled = true; if (b.textContent === q[1][q[2]]) b.classList.add("correct"); });
          fb.hidden = false; fb.className = "feedback " + (ok ? "good" : "bad");
          fb.replaceChildren(h("strong", null, ok ? "Correct. " : "Not quite. "), q[3]);
          next.hidden = false; next.focus();
        } }, o[0]);
      });
      body.replaceChildren(h("p", { class: "ht-info" }, "Question " + (i + 1) + " of " + qs.length + " · " + right + " right"),
        h("div", { class: "card" }, h("p", { class: "q-text" }, q[0].replace("___", "_____")), h("div", { class: "options" }, opts), fb, h("div", { class: "next-row" }, next)));
    }
    function end() {
      var stars = right >= 9 ? 3 : right >= 7 ? 2 : right >= 4 ? 1 : 0;
      body.replaceChildren(finishCard(g, stars, right + " / " + qs.length + " right. used to + verb (past) · has become (up to now) · busier / more crowded / not as … as."));
    }
    screen(g, body); ask();
  }

  /* ---------- 5. Sentence builder ---------- */
  function buildGame(g) {
    var qs = shuffle(BUILD), i = 0, firstTry = 0;
    var body = h("div");
    function ask() {
      var words = qs[i].split(" "), tiles = shuffle(words.map(function (w, k) { return { w: w, k: k }; })), placed = [], tries = 0;
      var line = h("div", { class: "ht-line", "aria-live": "polite" }), bank = h("div", { class: "ht-bank" });
      var fb = h("p", { class: "ht-said" });
      function paint() {
        line.replaceChildren.apply(line, placed.length ? placed.map(function (t) {
          return h("button", { class: "chip on", type: "button", onclick: function () { placed.splice(placed.indexOf(t), 1); paint(); } }, t.w);
        }) : [h("span", { class: "ht-hint" }, "Tap the words below in order…")]);
        bank.replaceChildren.apply(bank, tiles.filter(function (t) { return placed.indexOf(t) === -1; }).map(function (t) {
          return h("button", { class: "chip", type: "button", onclick: function () { placed.push(t); paint(); if (placed.length === words.length) check(); } }, t.w);
        }));
      }
      function check() {
        tries++;
        var made = placed.map(function (t) { return t.w; }).join(" ");
        if (made === qs[i]) {
          if (tries === 1) firstTry++;
          fb.textContent = "✓ " + qs[i].replace(/ ([,.])/g, "$1");
          line.classList.add("ok");
          later(function () { i++; if (i < qs.length) ask(); else end(); }, 1300);
        } else {
          fb.textContent = "Not quite. Tap a word in your sentence to take it back.";
          line.classList.add("shake"); later(function () { line.classList.remove("shake"); }, 400);
        }
      }
      body.replaceChildren(h("p", { class: "ht-info" }, "Sentence " + (i + 1) + " of " + qs.length), h("div", { class: "card" }, line, bank, fb));
      paint();
    }
    function end() {
      var stars = firstTry >= 5 ? 3 : firstTry >= 3 ? 2 : 1;
      body.replaceChildren(finishCard(g, stars, firstTry + " of " + qs.length + " right first time. These sentences show change: used to, has become, not as … as."));
    }
    screen(g, body); ask();
  }

  /* ---------- 6. Spot the mistake ---------- */
  function fixGame(g) {
    var qs = shuffle(FIX), i = 0, right = 0;
    var body = h("div");
    function ask() {
      var q = qs[i], words = q[0].replace(/\.$/, "").split(" "), wrong = words.indexOf(q[1]), busy = false;
      var fb = h("div", { class: "feedback", hidden: true, role: "status" });
      var next = h("button", { class: "btn primary", type: "button", hidden: true, onclick: function () { i++; if (i < qs.length) ask(); else end(); } }, i === qs.length - 1 ? "See my result" : "Next →");
      var btns = words.map(function (w, k) {
        return h("button", { class: "chip word", type: "button", onclick: function (e) {
          if (busy) return; busy = true;
          var ok = k === wrong; if (ok) right++;
          e.currentTarget.classList.add(ok ? "match" : "bad");
          btns[wrong].classList.add("match");
          fb.hidden = false; fb.className = "feedback " + (ok ? "good" : "bad");
          fb.replaceChildren(h("strong", null, (ok ? "Yes! " : "Not that one. ") + "“" + q[1] + "” → " + q[2] + ". "), q[3]);
          next.hidden = false; next.focus();
        } }, w);
      });
      body.replaceChildren(h("p", { class: "ht-info" }, "Sentence " + (i + 1) + " of " + qs.length + " · " + right + " right"),
        h("div", { class: "card" }, h("p", { class: "ht-hint" }, "Each sentence has one wrong word. Tap it."), h("div", { class: "ht-bank" }, btns), fb, h("div", { class: "next-row" }, next)));
    }
    function end() {
      var stars = right >= 7 ? 3 : right >= 5 ? 2 : right >= 2 ? 1 : 0;
      body.replaceChildren(finishCard(g, stars, right + " / " + qs.length + " mistakes found."));
    }
    screen(g, body); ask();
  }

  /* ---------- 7. Speaking corner ---------- */
  function speakGame(g) {
    var done = { p1: 0, p2: false, p3: 0 };
    var body = h("div");
    function earned() { return (done.p1 >= 3 ? 1 : 0) + (done.p2 ? 1 : 0) + (done.p3 >= 1 ? 1 : 0); }
    function menu() {
      clearTimers();
      award(g.id, earned());
      body.replaceChildren(
        h("p", { class: "ht-info" }, "One star each: answer 3 Part 1 questions · give a Part 2 talk · answer a Part 3 question. Say your answers out loud. Nothing is recorded."),
        h("div", { class: "ht-games" },
          speakCard("Part 1 · Quick questions", "A random question and 30 seconds. Answer → Reason → Example.", "Answered: " + done.p1 + " / 3", part1),
          speakCard("Part 2 · The long turn", "1 minute to plan, then talk for up to 2 minutes.", done.p2 ? "Done ✓" : "Not yet", part2),
          speakCard("Part 3 · Bigger questions", "Give your opinion with OREO.", "Answered: " + done.p3, part3)),
        h("p", { class: "ht-progress" }, "Stars so far: " + starsText(earned())),
        h("div", { class: "ht-row" }, h("button", { class: "btn", type: "button", onclick: function () { go(""); } }, "See my town")));
    }
    function speakCard(t, s, st, fn) {
      return h("button", { class: "ht-game", type: "button", onclick: fn }, h("span", { class: "ht-gt" }, t), h("span", { class: "ht-gs" }, s), h("span", { class: "ht-gp" }, st));
    }
    function countdown(el, secs, onEnd) {
      var end = Date.now() + secs * 1000;
      function step() { var l = (end - Date.now()) / 1000; el.textContent = mmss(l); el.classList.toggle("ht-low", l <= 10); if (l <= 0) { clearTimers(); onEnd(); } }
      step(); every(step, 250);
    }
    function part1() {
      clearTimers();
      var q = PART1[Math.floor(Math.random() * PART1.length)], clock = h("span", { class: "ht-clock" }, "0:30");
      body.replaceChildren(h("div", { class: "card ht-speak" },
        h("p", { class: "eyebrow" }, "Part 1"), h("p", { class: "q-text" }, q),
        h("p", { class: "ht-hint" }, "A · Answer   R · Reason   E · Example. 2–3 sentences."), clock,
        h("div", { class: "ht-row" },
          h("button", { class: "btn primary", type: "button", onclick: function () { done.p1++; menu(); } }, "I answered it"),
          h("button", { class: "btn", type: "button", onclick: part1 }, "Another question"),
          h("button", { class: "btn", type: "button", onclick: menu }, "Back"))));
      countdown(clock, 30, function () { clock.textContent = "Time!"; });
    }
    function part2() {
      clearTimers();
      var clock = h("span", { class: "ht-clock" }, "1:00"), stage = h("p", { class: "eyebrow" }, "Part 2 · Plan (1 minute)");
      var checks = CUE.phrases.map(function (p) { return h("label", { class: "ht-check" }, h("input", { type: "checkbox" }), " ", p); });
      var go2 = h("button", { class: "btn primary", type: "button", onclick: talk }, "Start talking now");
      body.replaceChildren(h("div", { class: "card ht-speak" }, stage,
        h("p", { class: "q-text" }, CUE.title), h("p", null, "You should say:"), h("ul", null, CUE.say.map(function (s) { return h("li", null, s); })),
        clock, h("p", { class: "ht-hint" }, "Tick the phrases you use:"), h("div", { class: "ht-checks" }, checks),
        h("div", { class: "ht-row" }, go2, h("button", { class: "btn", type: "button", onclick: menu }, "Back"))));
      countdown(clock, 60, talk);
      function talk() {
        clearTimers(); stage.textContent = "Part 2 · Talk (up to 2 minutes)"; go2.textContent = "I finished my talk";
        go2.onclick = null; go2.replaceWith(go2 = h("button", { class: "btn primary", type: "button", onclick: function () { done.p2 = true; menu(); } }, "I finished my talk"));
        countdown(clock, 120, function () { clock.textContent = "Time! Finish your sentence."; });
      }
    }
    function part3() {
      clearTimers();
      var q = PART3[done.p3 % PART3.length], clock = h("span", { class: "ht-clock" }, "0:45");
      body.replaceChildren(h("div", { class: "card ht-speak" },
        h("p", { class: "eyebrow" }, "Part 3"), h("p", { class: "q-text" }, q),
        h("p", { class: "ht-hint" }, "O · Opinion   R · Reason   E · Example   O · Other side / Opinion again"), clock,
        h("details", null, h("summary", null, "See the model from the slides"),
          h("p", null, "“I'd say city life is more convenient, because everything is close. For example, hospitals and schools are better. Whereas in the countryside, life is more peaceful. So it depends on your age.”")),
        h("div", { class: "ht-row" },
          h("button", { class: "btn primary", type: "button", onclick: function () { done.p3++; menu(); } }, "I answered it"),
          h("button", { class: "btn", type: "button", onclick: menu }, "Back"))));
      countdown(clock, 45, function () { clock.textContent = "Time!"; });
    }
    screen(g, body); menu();
  }

  /* ---------- Routing ---------- */
  function go(id) { if (location.hash === "#" + id || (!id && !location.hash)) route(); else location.hash = id; }
  function route() {
    var id = location.hash.slice(1), g = GAMES.filter(function (x) { return x.id === id; })[0];
    if (g) g.run(g); else home();
  }
  window.addEventListener("hashchange", route);
  route();

  window.HOMETOWN = { games: GAMES, data: { OPPOSITES: OPPOSITES, SPEED: SPEED, COLLOC: COLLOC, CHANGE: CHANGE, BUILD: BUILD, FIX: FIX } };
})();
