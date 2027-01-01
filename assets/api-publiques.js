/* SimuDroit : services publics en ligne (jours fériés, communes, adresses, carburants).
   Sans clé. Hors jours fériés, rien n'est envoyé sans un clic. */
(function () {
  "use strict";
  function el(tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; }
  function json(url) {
    var c = window.AbortController ? new AbortController() : null;
    var t = c && setTimeout(function () { c.abort(); }, 8000);
    return fetch(url, c ? { signal: c.signal } : {}).then(function (r) {
      clearTimeout(t); if (!r.ok) throw new Error(r.status); return r.json();
    });
  }
  var PANNE = "Le service public ne répond pas pour le moment. Réessayez plus tard.";
  function fr(iso) { var p = iso.split("-"); return new Date(+p[0], p[1] - 1, +p[2]).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(/ 1 /, " 1er "); }
  function onEnter(input, fn) { input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); fn(); } }); }

  /* Jours fériés : prochain jour et calendrier d'une année au choix */
  function feries(box) {
    var API = "https://calendrier.api.gouv.fr/jours-feries/metropole/";
    var now = new Date(), y = now.getFullYear();
    var today = y + "-" + ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
    var next = box.querySelector("[data-next]"), sel = box.querySelector("select"), list = box.querySelector("ul");
    Promise.all([json(API + y + ".json"), json(API + (y + 1) + ".json")]).then(function (r) {
      var all = Object.assign({}, r[0], r[1]);
      var d = Object.keys(all).sort().filter(function (k) { return k >= today; })[0];
      if (!d) return;
      next.textContent = (d === today ? "Aujourd'hui est férié : " : "Prochain jour férié : ") + all[d] + ", " + fr(d) + ".";
      for (var a = y; a <= y + 4; a++) sel.add(new Option(a, a));
      box.hidden = false;
    }).catch(function () {});
    sel.addEventListener("change", function () {
      var an = sel.value; list.textContent = "";
      if (!an) return;
      json(API + encodeURIComponent(an) + ".json").then(function (r) {
        if (sel.value !== an) return;
        list.textContent = "";
        Object.keys(r).sort().forEach(function (k) { list.appendChild(el("li", r[k] + " : " + fr(k))); });
      }).catch(function () { list.appendChild(el("li", PANNE)); });
    });
  }

  /* Communes : population et codes postaux */
  function communes(box) {
    var input = box.querySelector("input"), btn = box.querySelector("button"), out = box.querySelector("[data-out]");
    function go() {
      var q = input.value.trim(); out.textContent = "";
      if (q.length < 2) { out.textContent = "Saisissez un nom de commune ou un code postal."; return; }
      var key = /^\d{5}$/.test(q) ? "codePostal=" : "boost=population&limit=5&nom=";
      out.textContent = "Recherche en cours";
      json("https://geo.api.gouv.fr/communes?fields=nom,codeDepartement,codesPostaux,population&" + key + encodeURIComponent(q)).then(function (r) {
        out.textContent = "";
        if (!r.length) { out.textContent = "Aucune commune trouvée."; return; }
        var ul = el("ul");
        r.slice(0, 8).forEach(function (c) {
          var pop = typeof c.population === "number" ? c.population.toLocaleString("fr-FR") + " habitants" : "population non renseignée";
          ul.appendChild(el("li", c.nom + " (" + c.codeDepartement + ") : " + pop + ", code postal " + (c.codesPostaux || []).slice(0, 3).join(", ")));
        });
        out.appendChild(ul);
      }).catch(function () { out.textContent = PANNE; });
    }
    btn.addEventListener("click", go); onEnter(input, go);
  }

  /* Adresse du bien : propositions officielles, à la demande */
  function adresse(box) {
    var input = document.getElementById(box.getAttribute("data-for")), btn = box.querySelector("button"), out = box.querySelector("[data-out]");
    btn.addEventListener("click", function () {
      var q = input.value.trim(); out.textContent = "";
      if (q.length < 3) { out.textContent = "Saisissez d'abord au moins 3 caractères."; return; }
      out.textContent = "Recherche en cours";
      json("https://data.geopf.fr/geocodage/search?limit=5&q=" + encodeURIComponent(q)).then(function (r) {
        out.textContent = "";
        if (!r.features || !r.features.length) { out.textContent = "Aucune adresse trouvée. Vous pouvez garder votre saisie."; return; }
        r.features.forEach(function (f) {
          var p = f.properties || {};
          var label = p.type === "municipality" && p.postcode ? p.label + " (" + p.postcode + ")" : p.label;
          var b = el("button", label, "cv-btn"); b.type = "button";
          b.addEventListener("click", function () {
            input.value = label; input.dispatchEvent(new Event("input", { bubbles: true })); out.textContent = "Adresse reportée."; input.focus();
          });
          out.appendChild(b);
        });
      }).catch(function () { out.textContent = PANNE; });
    });
  }

  /* Carburant : prix moyen du département et coût mensuel */
  function carburant(box) {
    var f = function (n) { return box.querySelector("[data-c=" + n + "]"); };
    var out = box.querySelector("[data-out]"), btn = box.querySelector("[data-go]");
    function num(n) { return parseFloat(f(n).value.replace(",", ".")) || 0; }
    function go() {
      var dep = f("dep").value.trim(), fuel = f("fuel").value, km = num("km"), conso = num("conso");
      out.textContent = "";
      if (!/^(\d{2}|97\d)$/.test(dep) || !(km > 0) || !(conso > 0)) { out.textContent = "Indiquez le département (ex. 87, ou 20 pour la Corse), les kilomètres et la consommation."; return; }
      out.textContent = "Recherche en cours";
      var champ = fuel + "_prix";
      json("https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/prix-des-carburants-en-france-flux-instantane-v2/records?select=" +
        encodeURIComponent("avg(" + champ + ") as prix, count(*) as n") + "&where=" +
        encodeURIComponent("startswith(cp, \"" + dep + "\") and " + champ + " is not null")).then(function (r) {
        var d = r.results && r.results[0]; out.textContent = "";
        if (!d || !(d.prix > 0.4 && d.prix < 4)) { out.textContent = "Pas de prix disponible pour ce département et ce carburant."; return; }
        var cout = Math.round(km * conso / 100 * d.prix);
        out.appendChild(el("p", "Environ " + cout + " € par mois, au prix moyen de " + d.prix.toFixed(3).replace(".", ",") + " € le litre (" + d.n + " stations, consulté le " + new Date().toLocaleDateString("fr-FR") + ")."));
        var b = el("button", "Reporter dans Transports (remplace le montant)", "cv-btn"); b.type = "button";
        b.addEventListener("click", function () {
          var t = document.getElementById("tra"); t.value = cout; t.dispatchEvent(new Event("input", { bubbles: true }));
          b.textContent = "Montant reporté. Relancez le calcul."; b.disabled = true;
        });
        out.appendChild(b);
      }).catch(function () { out.textContent = PANNE; });
    }
    btn.addEventListener("click", go);
    ["dep", "km", "conso"].forEach(function (n) { onEnter(f(n), go); });
  }

  var MODULES = { feries: feries, communes: communes, adresse: adresse, carburant: carburant };
  Array.prototype.forEach.call(document.querySelectorAll("[data-sd-api]"), function (box) {
    var m = MODULES[box.getAttribute("data-sd-api")]; if (m) m(box);
  });
})();
