/* loader.js — كيتحمّل آخر نسخة من data.js: data.js، data (2).js، data (3).js ... */
(function () {
  "use strict";
  var n = 1, last = null, x, name, ok;
  while (n < 60) {
    name = (n === 1) ? "data.js" : "data (" + n + ").js";
    x = new XMLHttpRequest();
    ok = false;
    try {
      x.open("GET", name + "?v=" + Date.now(), false);
      x.send(null);
      ok = (x.status === 200 && x.responseText);
    } catch (e) { break; }
    if (!ok) break;
    last = x.responseText;
    n += 1;
  }
  if (last) {
    try { (0, eval)(last); } catch (e) { if (window.console) window.console.error("data.js:", e); }
  }
})();
