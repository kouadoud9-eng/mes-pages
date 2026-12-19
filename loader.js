/* loader.js — كيتحمّل آخر نسخة من data.js: data.js، data (2).js، data (3).js ... */
(function () {
  "use strict";
  var REPO = "https://api.github.com/repos/kouadoud9-eng/mes-pages/contents/?ref=main";

  function num(name) {
    var m = /^data(?: \((\d+)\))?\.js$/.exec(name || "");
    if (!m) { return 0; }
    return m[1] ? parseInt(m[1], 10) : 1;
  }

  function boot() {
    window.__siteReady = true;
    if (typeof window.__boot === "function") {
      try { window.__boot(); } catch (e) { if (window.console) { window.console.error(e); } }
    }
  }

  function load(name, done) {
    var s = document.createElement("script");
    s.src = name + "?v=" + Date.now();
    s.onload = function () { done(true); };
    s.onerror = function () { done(false); };
    document.head.appendChild(s);
  }

  function run(name) {
    if (!name) { boot(); return; }
    load(name, function (ok) {
      if (ok) { boot(); return; }
      if (name === "data.js") { boot(); return; }
      load("data.js", function () { boot(); });
    });
  }

  function pick(list) {
    var best = null, bn = 0, i, k;
    for (i = 0; i < list.length; i++) {
      k = num(list[i] && list[i].name);
      if (k > bn) { bn = k; best = list[i].name; }
    }
    run(best || "data.js");
  }

  if (window.fetch) {
    fetch(REPO, { cache: "no-store" }).then(function (r) {
      if (!r.ok) { throw new Error("api " + r.status); }
      return r.json();
    }).then(function (list) {
      if (!list || !list.length) { throw new Error("empty"); }
      pick(list);
    }).catch(function () { run("data.js"); });
  } else {
    run("data.js");
  }
})();
