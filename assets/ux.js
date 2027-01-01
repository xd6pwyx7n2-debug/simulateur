/* SimuDroit — shell UX global (2027-01-01).
   Recherche instantanée disponible sur toutes les pages (bouton d'en-tête,
   raccourci Ctrl/Cmd+K ou « / »), navigation épurée sur desktop (5 entrées
   principales + « Plus »), bandeau de confiance sous l'en-tête, bouton de
   thème rangé dans l'en-tête, étapes du parcours simulateur, footer complété.
   Aucune donnée envoyée : l'index de recherche est un fichier local du site,
   chargé à la première ouverture. Aucune URL existante modifiée. */
(function () {
  "use strict";
  var path = location.pathname.replace(/\/index\.html$/, "/");
  var header = document.querySelector("header");
  var nav = header ? header.querySelector("nav") : null;

  /* ---------- Recherche globale ---------- */
  var POPULAIRES = [
    ["Salaire brut en net", "/simulateur-brut-net/", "Simulateur"],
    ["Allocation chômage", "/simulateur-chomage/", "Simulateur"],
    ["Indemnité de licenciement", "/simulateur-indemnite-licenciement/", "Simulateur"],
    ["Rupture conventionnelle", "/simulateur-rupture-conventionnelle/", "Simulateur"],
    ["Congés payés", "/simulateur-conges-payes/", "Simulateur"],
    ["Préavis de démission", "/simulateur-preavis-demission/", "Simulateur"],
    ["Solde de tout compte", "/simulateur-solde-tout-compte/", "Simulateur"],
    ["SMIC", "/simulateur-smic/", "Simulateur"]
  ];
  var idx = null, idxLoading = false, overlay = null, input = null,
      list = null, live = null, results = [], active = -1, lastFocus = null;

  function norm(t) {
    return String(t || "").toLowerCase().normalize("NFD")
      .replace(/[̀-ͯ]/g, "").replace(/[’']/g, " ")
      .replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function loadIndex(cb) {
    if (idx) return cb();
    if (idxLoading) return;
    idxLoading = true;
    fetch("/assets/search-index.json").then(function (r) { return r.json(); })
      .then(function (j) {
        idx = j.map(function (x) {
          return { t: x[0], d: x[1], u: x[2], k: x[3],
                   nt: norm(x[0]), nd: norm(x[1]),
                   nk: norm(x[4] + " " + x[3] + " " + x[2].replace(/[\/-]/g, " ")) };
        });
        cb();
      }).catch(function () { idxLoading = false; });
  }
  var STOP = " le la les un une des de du d l a au aux en et ou pour par sur avec sans mon ma mes je me moi combien comment quand quel quelle est ce que qui quoi apres avant si il elle on nous vous ils pas ne se sont etre avoir faire ";
  var SYN = { demissionner: ["demission", "preavis"], licencier: ["licenciement"],
    licencie: ["licenciement"], toucher: ["indemnite", "allocation"],
    quitter: ["demission", "rupture"], virer: ["licenciement"],
    chomeur: ["chomage"], bebe: ["maternite", "naissance"],
    enceinte: ["maternite"], malade: ["maladie", "arret"], lettre: ["modele"] };
  function search(q) {
    var all = norm(q).split(" ").filter(Boolean);
    var toks = all.filter(function (w) { return STOP.indexOf(" " + w + " ") < 0; });
    if (!toks.length) toks = all;
    if (!toks.length || !idx) return [];
    var need = toks.length < 3 ? toks.length : Math.ceil(toks.length * 0.5);
    function sc1(p, w) {
      var sc = 0;
      if (p.nt.indexOf(w) === 0 || p.nt.indexOf(" " + w) >= 0) sc = Math.max(sc, 10);
      else if (p.nt.indexOf(w) >= 0) sc = Math.max(sc, 7);
      if (p.nk.indexOf(" " + w) >= 0 || p.nk.indexOf(w) === 0) sc = Math.max(sc, 8);
      else if (p.nk.indexOf(w) >= 0) sc = Math.max(sc, 5);
      if (p.nd.indexOf(w) >= 0) sc = Math.max(sc, 3);
      return sc;
    }
    var out = [];
    idx.forEach(function (p) {
      var s = 0, hit = 0;
      toks.forEach(function (w) {
        var sc = sc1(p, w);
        (SYN[w] || []).forEach(function (sy) { sc = Math.max(sc, sc1(p, sy) * 0.8); });
        if (sc) { s += sc; hit++; }
      });
      if (hit < need || !s) return;
      if (hit === toks.length) s += 4;
      if (p.nt.indexOf(norm(q)) >= 0) s += 6;
      if (/employeur/.test(p.u) && !/employeur|cout|patronal/.test(norm(q))) s -= 14;
      if (p.k === "Simulateur" || p.k === "Outil") s += 4;
      out.push([s, p]);
    });
    out.sort(function (a, b) { return b[0] - a[0] || a[1].t.length - b[1].t.length; });
    return out.slice(0, 8).map(function (x) { return x[1]; });
  }
  function render(items, titre) {
    active = -1; results = items; list.innerHTML = "";
    if (titre) {
      var h = document.createElement("li");
      h.className = "ux-sq-h"; h.setAttribute("role", "presentation");
      h.textContent = titre; list.appendChild(h);
    }
    if (!items.length) {
      var n = document.createElement("li");
      n.className = "ux-sq-none"; n.setAttribute("role", "presentation");
      n.textContent = "Aucun résultat. Essayez un mot plus simple : licenciement, congés, CV, retraite…";
      list.appendChild(n);
      live.textContent = "Aucun résultat";
      return;
    }
    items.forEach(function (p, i) {
      var li = document.createElement("li");
      li.id = "ux-sq-" + i; li.setAttribute("role", "option");
      li.setAttribute("aria-selected", "false");
      li.innerHTML = '<a href="' + p.u + '" tabindex="-1"><span class="ux-sq-k">' +
        esc(p.k) + '</span><span class="ux-sq-t">' + esc(p.t) + "</span></a>";
      list.appendChild(li);
    });
    live.textContent = items.length + " résultat" + (items.length > 1 ? "s" : "") + " disponibles";
  }
  function showPopular() {
    render(POPULAIRES.map(function (p) { return { t: p[0], u: p[1], k: p[2] }; }),
           "Les plus demandés");
  }
  function onInput() {
    var q = input.value.trim();
    if (q.length < 2) { showPopular(); return; }
    loadIndex(function () { if (input.value.trim() === q) render(search(q)); });
  }
  function mark(i) {
    var opts = list.querySelectorAll('[role="option"]');
    opts.forEach(function (o, j) {
      o.classList.toggle("on", j === i);
      o.setAttribute("aria-selected", j === i ? "true" : "false");
    });
    active = i;
    if (i >= 0 && opts[i]) {
      input.setAttribute("aria-activedescendant", opts[i].id);
      opts[i].scrollIntoView({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
  }
  function buildOverlay() {
    overlay = document.createElement("div");
    overlay.className = "ux-search-overlay"; overlay.hidden = true;
    overlay.innerHTML =
      '<div class="ux-search-box" role="dialog" aria-modal="true" aria-label="Rechercher sur SimuDroit">' +
      '<form class="ux-search-form" autocomplete="off" role="search">' +
      '<span class="ux-sq-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg></span>' +
      '<label class="ux-sr" for="ux-q">Rechercher un simulateur, un guide ou une lettre</label>' +
      '<input id="ux-q" type="search" role="combobox" aria-expanded="true" aria-controls="ux-q-list" aria-autocomplete="list" placeholder="Rechercher : licenciement, congés, CV, retraite…" enterkeyhint="search">' +
      '<button type="button" class="ux-search-x" aria-label="Fermer la recherche">Échap</button>' +
      "</form>" +
      '<ul id="ux-q-list" role="listbox" aria-label="Résultats de recherche"></ul>' +
      '<p class="ux-search-foot">Recherche instantanée sur tout le site · aucune donnée envoyée</p>' +
      '<p id="ux-q-live" class="ux-sr" role="status" aria-live="polite"></p></div>';
    document.body.appendChild(overlay);
    input = overlay.querySelector("#ux-q");
    list = overlay.querySelector("#ux-q-list");
    live = overlay.querySelector("#ux-q-live");
    input.addEventListener("input", onInput);
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); if (results.length) mark((active + 1) % results.length); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (results.length) mark(active <= 0 ? results.length - 1 : active - 1); }
      else if (e.key === "Enter") { e.preventDefault(); var p = results[active >= 0 ? active : 0]; if (p) location.href = p.u; }
      else if (e.key === "Escape") { e.preventDefault(); closeSearch(); }
    });
    overlay.querySelector(".ux-search-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var p = results[active >= 0 ? active : 0]; if (p) location.href = p.u;
    });
    overlay.querySelector(".ux-search-x").addEventListener("click", closeSearch);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeSearch(); });
  }
  function openSearch() {
    if (!overlay) buildOverlay();
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.documentElement.classList.add("ux-lock");
    if (!input.value.trim()) showPopular();
    loadIndex(function () { if (input.value.trim().length >= 2) onInput(); });
    input.focus(); input.select();
  }
  function closeSearch() {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    document.documentElement.classList.remove("ux-lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault(); overlay && !overlay.hidden ? closeSearch() : openSearch();
    } else if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) &&
               !document.activeElement.isContentEditable) {
      e.preventDefault(); openSearch();
    }
  });

  /* Bouton recherche dans l'en-tête + interception du lien « Rechercher » */
  if (header && nav) {
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "ux-search-btn";
    btn.setAttribute("aria-label", "Rechercher sur SimuDroit (Ctrl+K)");
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg><span class="ux-search-btn-t">Rechercher</span><kbd aria-hidden="true">Ctrl K</kbd>';
    btn.addEventListener("click", openSearch);
    btn.addEventListener("mouseenter", function () { loadIndex(function () {}); }, { once: true });
    nav.parentNode.insertBefore(btn, nav.nextSibling);
    nav.querySelectorAll('a[href$="#recherche"], a[href="/#recherche"]').forEach(function (a) {
      a.classList.add("ux-nav-search");
      a.addEventListener("click", function (e) { e.preventDefault(); openSearch(); });
    });
  }

  /* ---------- Navigation épurée (desktop) : 5 entrées + « Plus » ---------- */
  var PRIMARY = ["simulateurs", "guides", "aides", "modeles-de-lettres", "epargne"];
  var moreWrap = null, moved = [];
  function keyOf(a) {
    var raw = a.getAttribute("href") || "";
    if (raw.indexOf("#recherche") > -1) return "recherche";
    return raw.replace(/^https?:\/\/[^\/]+/, "").replace(/^\/|\/$/g, "").split("/")[0];
  }
  function groupNav() {
    if (!nav || moreWrap) return;
    var links = [].slice.call(nav.querySelectorAll(":scope > a:not(.cta-link)"));
    var secondary = links.filter(function (a) {
      var k = keyOf(a);
      return PRIMARY.indexOf(k) < 0 && k !== "recherche";
    });
    if (secondary.length < 2) return;
    moreWrap = document.createElement("div");
    moreWrap.className = "ux-more";
    moreWrap.innerHTML = '<button type="button" class="ux-more-btn" aria-expanded="false" aria-haspopup="true">Plus <span aria-hidden="true">▾</span></button><div class="ux-more-panel" hidden></div>';
    var panel = moreWrap.querySelector(".ux-more-panel");
    var anchor = nav.querySelector(".sd-chips") || nav.querySelector("a.cta-link");
    nav.insertBefore(moreWrap, anchor || null);
    secondary.forEach(function (a) { moved.push(a); panel.appendChild(a); });
    var mb = moreWrap.querySelector(".ux-more-btn");
    function set(open) {
      panel.hidden = !open;
      mb.setAttribute("aria-expanded", open ? "true" : "false");
      moreWrap.classList.toggle("open", open);
    }
    mb.addEventListener("click", function (e) { e.stopPropagation(); set(panel.hidden); });
    document.addEventListener("click", function (e) {
      if (!moreWrap.contains(e.target)) set(false);
    });
    moreWrap.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { set(false); mb.focus(); }
    });
  }
  function ungroupNav() {
    if (!nav || !moreWrap) return;
    var anchor = nav.querySelector(".sd-chips") || nav.querySelector("a.cta-link");
    moved.forEach(function (a) { nav.insertBefore(a, anchor || null); });
    moved = []; moreWrap.remove(); moreWrap = null;
  }
  if (window.matchMedia) {
    var mq = matchMedia("(min-width: 1061px)");
    var applyMq = function () { mq.matches ? groupNav() : ungroupNav(); };
    mq.addEventListener("change", applyMq); applyMq();
  }

  /* ---------- Bouton de thème rangé dans l'en-tête ---------- */
  function placeTheme(tries) {
    var t = document.getElementById("sd-theme");
    if (!t || !header) { if (tries > 0) setTimeout(function () { placeTheme(tries - 1); }, 300); return; }
    t.classList.remove("sd-theme-float"); t.classList.add("ux-theme");
    if (window.matchMedia && matchMedia("(max-width: 1060px)").matches && nav) {
      t.classList.add("ux-theme-menu");
      nav.appendChild(t);
    } else {
      t.classList.remove("ux-theme-menu");
      var sb = header.querySelector(".ux-search-btn");
      if (sb && sb.nextSibling) sb.parentNode.insertBefore(t, sb.nextSibling);
      else if (sb) sb.parentNode.appendChild(t);
    }
  }
  placeTheme(10);
  if (window.matchMedia) matchMedia("(max-width: 1060px)").addEventListener("change", function () { placeTheme(0); });

  /* ---------- Bandeau de confiance sous l'en-tête (hors accueil) ---------- */
  if (header && path !== "/") {
    var bar = document.createElement("div");
    bar.className = "ux-trust";
    bar.innerHTML = '<div class="ux-trust-in">' +
      '<span><b aria-hidden="true">✓</b> Sources officielles citées</span>' +
      '<span><b aria-hidden="true">✓</b> Aucune donnée collectée</span>' +
      '<span><b aria-hidden="true">✓</b> Calcul dans votre navigateur</span>' +
      '<span class="ux-trust-opt"><b aria-hidden="true">✓</b> Gratuit, sans compte</span>' +
      '<a href="/methode-et-sources/">Notre méthode →</a></div>';
    header.parentNode.insertBefore(bar, header.nextSibling);
  }

  /* ---------- Parcours simulateur : étapes + résultat mis en valeur ---------- */
  var calc = document.querySelector("main section.calculator");
  if (calc && /^\/simulateur-/.test(path)) {
    var steps = document.createElement("ol");
    steps.className = "ux-steps";
    steps.setAttribute("aria-label", "Étapes du simulateur");
    steps.innerHTML =
      '<li class="on"><span>1</span> Vos informations</li>' +
      '<li><span>2</span> Votre résultat</li>' +
      '<li><span>3</span> Détail et sources</li>';
    calc.parentNode.insertBefore(steps, calc);
    var result = calc.querySelector(".result, #result");
    if (result && window.MutationObserver) {
      var seen = result.textContent.replace(/\s+/g, " ").trim();
      new MutationObserver(function () {
        var now = result.textContent.replace(/\s+/g, " ").trim();
        if (now && now !== seen && /\d/.test(now)) {
          seen = now;
          steps.children[0].classList.remove("on");
          steps.children[0].classList.add("done");
          steps.children[1].classList.add("on");
          result.classList.remove("ux-result-pop");
          void result.offsetWidth;
          result.classList.add("ux-result-pop");
        }
      }).observe(result, { childList: true, subtree: true, characterData: true });
    }
  }

  /* ---------- Footer : rappel confiance + haut de page ---------- */
  var footer = document.querySelector("footer");
  if (footer) {
    var inner = footer.querySelector(".footer-inner") || footer;
    if (!footer.querySelector(".ux-foot-trust")) {
      var ft = document.createElement("p");
      ft.className = "ux-foot-trust";
      ft.innerHTML = "Sources officielles (service-public.fr, Code du travail, France Travail, CAF, Urssaf) · " +
        "aucune donnée collectée, calculs dans votre navigateur · " +
        '<a href="/methode-et-sources/">Méthode et sources</a>';
      inner.appendChild(ft);
    }
    var year = document.getElementById("year");
    var y = String(new Date().getFullYear());
    if (year) year.textContent = y;
    /* Pied de page statique « © 2026 » sur les pages sans #year */
    var walker = document.createTreeWalker(footer, NodeFilter.SHOW_TEXT), node;
    while ((node = walker.nextNode())) {
      if (/©\s*20\d\d/.test(node.nodeValue)) {
        node.nodeValue = node.nodeValue.replace(/©(\s*)20\d\d/, "©$1" + y);
      }
    }
  }
})();
