/* Hub aides : recherche multi-mots insensible aux accents + filtre par
   situation. Le hash sert aux filtres (#parent…) et aux ancres de
   catégories (#famille…) sans se marcher dessus. */
(function () {
  "use strict";
  var q = document.getElementById("ad-q");
  if (!q) return;
  var cards = [].slice.call(document.querySelectorAll(".ad-card")),
      secs = [].slice.call(document.querySelectorAll(".ad-sec")),
      chips = [].slice.call(document.querySelectorAll(".ad-chips button")),
      cnt = document.getElementById("ad-count"),
      em = document.getElementById("ad-empty"),
      sel = "";
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD")
      .replace(/[̀-ͯ]/g, "").replace(/[’']/g, " ");
  }
  cards.forEach(function (c) { c.dataset.search = norm(c.textContent); });
  function run() {
    var toks = norm(q.value.trim()).split(/\s+/).filter(Boolean), n = 0;
    cards.forEach(function (c) {
      var ok = (!sel || c.dataset.t.split(" ").indexOf(sel) > -1) &&
               toks.every(function (t) { return c.dataset.search.indexOf(t) > -1; });
      c.hidden = !ok;
      if (ok) n++;
    });
    secs.forEach(function (s) { s.hidden = !s.querySelector(".ad-card:not([hidden])"); });
    if (cnt) cnt.textContent = n + " aide" + (n > 1 ? "s" : "") +
      " affichée" + (n > 1 ? "s" : "") + " sur " + cards.length;
    if (em) em.hidden = n > 0;
  }
  function select(b, push) {
    sel = b ? b.dataset.s : "";
    chips.forEach(function (x) {
      x.setAttribute("aria-pressed", x === b ? "true" : "false");
    });
    run();
    if (push) {
      try { history.replaceState(null, "", sel ? "#" + sel : location.pathname); } catch (e) {}
    }
  }
  chips.forEach(function (b) {
    b.addEventListener("click", function () { select(b, true); });
  });
  q.addEventListener("input", run);
  var h = (location.hash || "").slice(1),
      match = chips.filter(function (x) { return x.dataset.s === h; })[0];
  if (match) select(match, false); else run();
})();
