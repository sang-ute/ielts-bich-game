/* Teacher sign-in with Google, for the dashboard and the marking pages.
 * The page only gets a Google ID token; the class script checks that token with Google and answers
 * only when it belongs to the teacher's account (the email lives in the sheet's Settings tab, not here).
 * Needs googleClientId in config.js. */
(function () {
  "use strict";

  var CFG = window.QUEST_CONFIG || {};
  var STORE = "ielts-teacher-idtoken";
  var GSI = "https://accounts.google.com/gsi/client";
  var gsiLoading = null;

  function payload(t) {
    try { return JSON.parse(decodeURIComponent(escape(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))))); } catch (e) { return null; }
  }
  function token() {
    var t; try { t = sessionStorage.getItem(STORE) || ""; } catch (e) { return ""; }
    var p = t && payload(t);
    return p && p.exp * 1000 > Date.now() + 60000 ? t : "";
  }
  function clear() { try { sessionStorage.removeItem(STORE); } catch (e) { /* ignore */ } }
  function loadGsi() {
    if (window.google && window.google.accounts && window.google.accounts.id) return Promise.resolve();
    if (gsiLoading) return gsiLoading;
    gsiLoading = new Promise(function (ok, bad) {
      var s = document.createElement("script");
      s.src = GSI; s.async = true; s.onload = ok; s.onerror = function () { gsiLoading = null; bad(new Error("gsi")); };
      document.head.appendChild(s);
    });
    return gsiLoading;
  }

  window.TeacherAuth = {
    configured: function () { return !!CFG.googleClientId; },
    token: token,
    email: function () { var p = token() && payload(token()); return p ? p.email : ""; },
    // Draws the "Sign in with Google" button into el; calls onDone() after a successful sign-in.
    signIn: function (el, onDone) {
      if (!CFG.googleClientId) { el.innerHTML = '<p class="warn">Teacher sign-in isn\'t set up yet (googleClientId in config.js).</p>'; return; }
      el.innerHTML = '<p>Loading Google sign-in…</p>';
      loadGsi().then(function () {
        var id = window.google.accounts.id;
        id.initialize({
          client_id: CFG.googleClientId,
          auto_select: true,
          callback: function (r) { try { sessionStorage.setItem(STORE, r.credential); } catch (e) { /* ignore */ } onDone(); }
        });
        el.innerHTML = "";
        // Google's button frame is a light page: give its box the same scheme so the browser doesn't paint
        // a white square behind it on our dark theme, and use Google's dark button there.
        var dark = /dark/.test(getComputedStyle(document.documentElement).colorScheme || "");
        el.style.colorScheme = "light";
        el.style.display = "inline-block";
        id.renderButton(el, { theme: dark ? "filled_black" : "outline", size: "large", text: "signin_with", shape: "pill" });
        id.prompt();
      }).catch(function () { el.innerHTML = '<p class="warn">Couldn\'t load Google sign-in. Check your connection and reload.</p>'; });
    },
    signOut: function () {
      clear();
      if (window.google && window.google.accounts && window.google.accounts.id) window.google.accounts.id.disableAutoSelect();
    },
    // POST a teacher request with the token. Resolves to the script's JSON; clears the token when it was refused.
    post: function (scriptUrl, body) {
      body.token = token();
      return fetch(scriptUrl, { method: "POST", body: JSON.stringify(body) }).then(function (r) { return r.json(); }).then(function (res) {
        if (!res.ok && (res.error === "sign_in" || res.error === "not_teacher")) clear();
        return res;
      });
    },
    message: function (error) {
      return error === "not_teacher" ? "That Google account isn't the teacher's. Sign in with the teacher account."
        : error === "not_configured" ? "The class script doesn't know the teacher's account yet (Settings tab, cells B2 and B3)."
        : "Please sign in again.";
    }
  };
})();
