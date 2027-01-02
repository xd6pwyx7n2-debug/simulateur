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

  function norm(t){return String(t||"").toLowerCase().replace(/œ/g,"oe").replace(/æ/g,"ae").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g," ").replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();}
  function stem(w){
    if(w.length>4&&/aux$/.test(w))return w.slice(0,-3)+"al";
    if(w.length>3&&/[sx]$/.test(w)&&!/ss$/.test(w))return w.slice(0,-1);
    return w;
  }
  function words(t){return norm(t).split(" ").filter(Boolean).map(stem);}
  function loadIndex(cb){
    if(idx)return cb(); if(idxLoading){var iv=setInterval(function(){if(idx){clearInterval(iv);cb();}},50);return;} idxLoading=true;
    fetch("/assets/search-index.json").then(function(r){return r.json();}).then(function(j){
      idx=j.map(function(x){
        var tw=words(x[0]), kw=words((x[4]||"")+" "+x[3]+" "+x[2].replace(/[\/-]/g," ")), dw=words(x[1]);
        return {t:x[0],d:x[1],u:x[2],k:x[3],nt:norm(x[0]),tw:tw,kw:kw,dw:dw,
                tset:tw.join(" "),kset:kw.join(" "),dset:dw.join(" ")};
      });
      cb();
    }).catch(function(){idxLoading=false;});
  }
  var STOP=" le la les un une des de du d l a au aux en et ou pour par sur sous avec sans mon ma mes ton ta tes son sa ses notre nos votre vos je j me m moi vais veux voudrais souhaite souhaiterais vas peux puis dois combien comment quand quel quelle quels quelles est ce c ca que qu quoi apres avant si y il elle on nous vous ils pas ne n se s t sont etre avoir faire fait cas suite pendant lors ai as ont suis quel est ";
  var ABBR={are:["allocation","chomage"],ij:["indemnite","journaliere","maladie"],rtt:["conge","reduction","temps","travail"],rsa:["rsa","revenu","solidarite","active"],apl:["aide","logement"],aah:["aah","allocation","adulte","handicape"],cpf:["cpf","formation"],csp:["csp","securisation","professionnelle"],ati:["ati","allocation","travailleur","independant"],tjm:["tjm","taux","journalier","freelance"],ht:["hors","taxe"],ttc:["toute","taxe","comprise"],pass:["plafond","securite","sociale"],sjr:["salaire","journalier","reference"],pas:["prelevement","source"],cp:["conge","paye"],cdi:["cdi","contrat"],cdd:["cdd","contrat"],smic:["smic","salaire","minimum"],per:["per","epargne","retraite"],pea:["pea","epargne","action"],cesu:["cesu","emploi","domicile"],caf:["caf","aide"],urssaf:["urssaf","cotisation"],tva:["tva","taxe"],cfe:["cfe","cotisation","fonciere"],acre:["acre","exoneration"],ijss:["indemnite","journaliere"]};
  var TYPO={chommage:"chomage",chomaje:"chomage",licensiment:"licenciement",licensement:"licenciement",demision:"demission",demisison:"demission",conges:"conge",payer:"paye",retrete:"retraite",salair:"salaire",impo:"impot",impots:"impot",alocation:"allocation",indemniter:"indemnite",preavis:"preavis",materniter:"maternite",paterniter:"paternite",ancieneter:"anciennete",rupture:"rupture",conventionel:"conventionnelle",conventionelle:"conventionnelle",aout:"aout",ete:"ete",vacanse:"vacance",vacanses:"vacance"};
  var SYN={
    salaire:["salaire","paie","remuneration","net","brut"],paie:["paie","salaire","bulletin"],gagner:["salaire","net"],gagne:["salaire","net"],paye:["salaire","paie","conge"],
    rupture:["rupture","conventionnelle","demission","licenciement"],quitter:["demission","rupture"],quitte:["demission","rupture","quitter"],entreprise:["entreprise","employeur","travail"],partir:["demission","rupture","retraite"],virer:["licenciement"],vire:["licenciement"],licencier:["licenciement"],licencie:["licenciement"],demissionner:["demission","preavis"],demissionne:["demission","preavis"],
    chomage:["chomage","allocation","are","france","travail"],chomeur:["chomage","allocation"],toucher:["indemnite","allocation","montant"],percevoir:["indemnite","allocation","montant"],recevoir:["indemnite","allocation"],
    conge:["conge","vacance"],vacance:["vacance","conge","scolaire"],ete:["ete","conge","vacance","aout","juillet"],aout:["aout","conge","vacance","ete"],juillet:["juillet","conge","vacance","ete"],
    impot:["impot","declaration","fiscal"],declaration:["declaration","impot","revenu"],impots:["impot","declaration"],fiscal:["impot","declaration"],taxe:["taxe","impot"],
    retraite:["retraite","pension","depart"],pension:["pension","retraite","reversion","invalidite"],
    aide:["aide","allocation","prime"],prime:["prime","activite","noel"],allocation:["allocation","aide"],montant:["montant","calcul"],
    maladie:["maladie","arret","indemnite"],malade:["maladie","arret"],arret:["arret","maladie"],maternite:["maternite","naissance","conge"],enceinte:["maternite","naissance"],bebe:["naissance","maternite","paternite"],enfant:["enfant","naissance","maternite","paternite","garde"],
    micro:["micro","entrepreneur","auto","independant"],entrepreneur:["entrepreneur","micro","independant"],auto:["auto","micro","entrepreneur"],independant:["independant","micro","freelance"],freelance:["freelance","tjm","independant"],charge:["charge","cotisation"],cotisation:["cotisation","charge","urssaf"],
    logement:["logement","loyer","apl","location"],loyer:["loyer","logement","location","quittance"],louer:["loyer","logement"],maison:["immobilier","logement","pret"],appartement:["immobilier","logement","pret"],pret:["pret","credit","immobilier","emprunt"],credit:["credit","pret","emprunt"],acheter:["immobilier","pret","achat"],
    lettre:["lettre","modele"],modele:["modele","lettre"],courrier:["lettre","modele"],document:["document","modele","generateur"],cv:["cv","curriculum"],
    argent:["epargne","budget","salaire"],placer:["epargne","placement"],epargne:["epargne","livret","placement"],
    comparer:["comparer","comparateur","difference"],difference:["difference","comparer"],
    mai:["mai","declaration","impot","printemps"],printemps:["declaration","impot"],
    travail:["travail","emploi","salarie"],emploi:["emploi","travail"],salarie:["salarie","travail"]
  };
  function edit1(a,b){
    if(Math.abs(a.length-b.length)>1)return false;
    var i=0,j=0,d=0;
    while(i<a.length&&j<b.length){
      if(a[i]===b[j]){i++;j++;}
      else{d++;if(d>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++;}}
    }
    return d+(a.length-i)+(b.length-j)<=1;
  }
  function matchWord(w,set,arr){
    if(set.indexOf(" "+w+" ")>=0||set.indexOf(w+" ")===0||set.slice(-w.length-1)===" "+w||set===w)return 1;
    if(w.length>=3){
      for(var i=0;i<arr.length;i++)if(arr[i].length>w.length&&arr[i].indexOf(w)===0)return 0.75;
    }
    if(w.length>=5){
      for(var j=0;j<arr.length;j++)if(arr[j].length>=5&&edit1(w,arr[j]))return 0.55;
    }
    return 0;
  }
  function sc1(p,w){
    var sc=0,m;
    m=matchWord(w," "+p.tset+" ",p.tw); if(m)sc=Math.max(sc,10*m);
    m=matchWord(w," "+p.kset+" ",p.kw); if(m)sc=Math.max(sc,8*m);
    m=matchWord(w," "+p.dset+" ",p.dw); if(m)sc=Math.max(sc,3.5*m);
    return sc;
  }
  function expand(w){
    var out=[w],seen={};seen[w]=1;
    (ABBR[w]||[]).concat(SYN[w]||[]).forEach(function(x){x=stem(x);if(!seen[x]){seen[x]=1;out.push(x);}});
    return out;
  }
  function search(q){
    if(!idx)return[];
    var raw=norm(q), all=raw.split(" ").filter(Boolean);
    var toks=all.filter(function(w){return STOP.indexOf(" "+w+" ")<0;});
    if(!toks.length)toks=all; if(!toks.length)return[];
    toks=toks.map(function(w){return stem(TYPO[w]||w);});
    var need=toks.length<=3?toks.length:Math.ceil(toks.length*0.6);
    var lettre=/\blettre\b|\bmodele\b|\bcourrier\b/.test(raw);
    var guide=/\bguide\b/.test(raw);
    var calcul=/\bcalcul|\bsimulateur\b|\bcombien\b|\bmontant\b|\bestimer\b/.test(raw);
    var comparer=/\bcompar/.test(raw);
    var netBrut=/net\s+en\s+brut|net\s*->\s*brut/.test(raw), brutNet=/brut\s+en\s+net|brut\s*->\s*net/.test(raw);
    var out=[];
    idx.forEach(function(p){
      var s=0,hit=0;
      for(var i=0;i<toks.length;i++){
        var ex=expand(toks[i]),best=0;
        for(var j=0;j<ex.length;j++){
          var v=sc1(p,ex[j])*(j===0?1:0.82);
          if(v>best)best=v;
        }
        if(best>=2.5){s+=best;hit++;}
      }
      if(hit<need)return;
      if(hit===toks.length)s+=5;
      s+=hit*2;
      var nq=toks.join(" ");
      if(p.tset.indexOf(nq)>=0)s+=8; else if(toks.length>1&&p.kset.indexOf(nq)>=0)s+=5;
      if(p.k==="Simulateur"||p.k==="Outil")s+=3.5;
      if(lettre){if(p.k==="Lettre")s+=16;else s-=10;}
      if(guide){if(p.k==="Guide")s+=10;}
      if(calcul){if(p.k==="Simulateur")s+=6;else if(p.k==="Guide")s-=2;}
      if(comparer&&/compar/.test(p.u))s+=12;
      if(netBrut){if(p.u==="/simulateur-net-brut/")s+=24;if(p.u==="/simulateur-brut-net/")s-=16;}
      if(brutNet){if(p.u==="/simulateur-brut-net/")s+=24;if(p.u==="/simulateur-net-brut/")s-=16;}
      if(/employeur/.test(p.u)&&!/employeur|cout|patronal|embauch|mes salaries/.test(raw))s-=14;
      /* désambiguïsations ciblées */
      if(/prime/.test(raw)&&/activite/.test(raw)&&/prime-d-activite/.test(p.u))s+=22;
      if(/prime/.test(raw)&&/noel/.test(raw)&&/prime-de-noel/.test(p.u))s+=22;
      if(/\brsa\b/.test(raw)&&/\/aides\/rsa-/.test(p.u))s+=22;
      if(/declaration/.test(raw)&&/declaration-de-revenus/.test(p.u))s+=18;
      if(/impot/.test(raw)&&p.u==="/simulateur-impot-revenu/")s+=10;
      if(/(conge|vacance)/.test(raw)&&/(ete|aout|juillet)/.test(raw)){
        if(p.u==="/simulateur-conges-payes/")s+=18;
        if(/vacances-scolaires/.test(p.u))s+=12;
        if(p.u==="/simulateur-anciennete/")s-=24;
      }
      if(/micro/.test(raw)&&p.u==="/simulateur-micro-entrepreneur/")s+=16;
    if(/conge/.test(raw)&&/paye/.test(raw)&&p.u==="/simulateur-conges-payes/")s+=16;
    if(/suivi/.test(p.u)&&!/suivi|equipe|employeur/.test(raw))s-=14;
      if(/demission/.test(raw)&&lettre&&/modele-lettre-demission\//.test(p.u))s+=20;
    if(/arret/.test(raw)&&/maladie/.test(raw)&&p.u==="/simulateur-indemnites-journalieres-maladie/")s+=20;
    if(/infirmier/.test(p.u)&&!/infirmier|idel|liberal/.test(raw))s-=12;
    if(/rupture conventionnelle/.test(raw)&&p.u==="/simulateur-rupture-conventionnelle/"&&!/compar|cout|employeur/.test(raw))s+=26;
    if(/comparer/.test(p.u)&&!/compar/.test(raw))s-=12;
    if(/demission/.test(raw)&&p.u==="/guides/demission-et-chomage-droits/")s+=9;
    if(/demission/.test(raw)&&p.u==="/simulateur-preavis-demission/")s+=10;
      if(s>=6)out.push([s,p]);
    });
    out.sort(function(a,b){return b[0]-a[0]||a[1].t.length-b[1].t.length;});
    return out.slice(0,8).map(function(x){return x[1];});
  }
  window.SDSearch = { load: loadIndex, search: function (q) { return search(q).map(function (p) { return p.u; }); }, searchFull: search };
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
      n.innerHTML = "Aucun résultat pour cette recherche. Essayez un mot plus simple, ou partez de : " +
        [["Congés payés", "/simulateur-conges-payes/"], ["Impôt sur le revenu", "/simulateur-impot-revenu/"],
         ["Licenciement", "/simulateur-indemnite-licenciement/"], ["Retraite", "/simulateur-age-depart-retraite/"],
         ["Salaire brut en net", "/simulateur-brut-net/"]].map(function (x) {
          return '<a href="' + x[1] + '">' + x[0] + "</a>";
        }).join(" · ");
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
      '<input id="ux-q" type="search" role="combobox" aria-expanded="true" aria-controls="ux-q-list" aria-autocomplete="list" placeholder="Rechercher un outil ou un guide" enterkeyhint="search">' +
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
