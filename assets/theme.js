/* Anciennes adresses (Netlify, github.io) : renvoi vers le domaine officiel */
(function(){try{var h=location.hostname;if(/\.netlify\.app$/.test(h)||/\.github\.io$/.test(h)){var path=location.pathname.replace(/^\/simulateur(?=\/|$)/,"")||"/";location.replace("https://simudroit.fr"+path+location.search+location.hash);}}catch(e){}})();
(function(){
  var KEY="sd-theme",root=document.documentElement,t=null;
  try{t=localStorage.getItem(KEY)}catch(e){}
  if(t!=="dark"&&t!=="light"){t=(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"}
  root.setAttribute("data-theme",t);
  var btns=[];
  var MOON='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 13.2A8.5 8.5 0 1 1 10.8 3a6.7 6.7 0 0 0 10.2 10.2z"/></svg>',SUN='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>';
  function paint(){
    var dark=root.getAttribute("data-theme")==="dark";
    var lab=dark?"Passer en mode clair":"Passer en mode sombre";
    btns.forEach(function(b){
      b.setAttribute("aria-label",lab);b.setAttribute("aria-pressed",dark?"true":"false");b.title=lab;
      var ic=b.querySelector(".ic"),tx=b.querySelector(".tx");
      if(ic)ic.innerHTML=dark?SUN:MOON;
      if(tx)tx.textContent=dark?"Mode clair":"Mode sombre";
    });
  }
  function toggle(){
    var n=root.getAttribute("data-theme")==="dark"?"light":"dark";
    root.setAttribute("data-theme",n);try{localStorage.setItem(KEY,n)}catch(e){}paint();
  }
  function make(cls){
    var b=document.createElement("button");b.type="button";b.className="sd-theme "+cls;
    b.innerHTML='<span class="ic" aria-hidden="true"></span><span class="tx"></span>';
    b.addEventListener("click",toggle);btns.push(b);return b;
  }
  function init(){
    if(document.getElementById("sd-theme"))return;
    var f=make("sd-theme-float");f.id="sd-theme";document.body.appendChild(f);
    paint();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* Installation en application et lecture hors ligne */
(function () { try { if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("/sw.js"); } catch (e) {} })();

/* Menu mobile : les liens de l'en-tête passent dans un panneau déroulant sous le logo */
(function(){
  function init(){
    var h=document.querySelector("header");if(!h||h.querySelector(".sd-burger"))return;
    var nav=h.querySelector("nav");if(!nav)return;
    if(!nav.id)nav.id="sd-nav";
    var b=document.createElement("button");b.type="button";b.className="sd-burger";b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls",nav.id);
    b.innerHTML='<span class="sd-burger-i" aria-hidden="true"></span><span>Menu</span>';
    nav.parentNode.insertBefore(b,nav);h.classList.add("sd-menu-on");
    /* Panneau enrichi : icône colorée, courte description, accès rapides, bouton d'action */
    var IC={"simulateurs":'<rect x="5" y="2.5" width="14" height="19" rx="3" fill="#cfe3d6"/><rect x="8" y="5.5" width="8" height="4" rx="1.2" fill="#fffdf8"/><circle cx="8.6" cy="13" r="1.15" fill="#1b1f2a" stroke="none"/><circle cx="12" cy="13" r="1.15" fill="#1b1f2a" stroke="none"/><circle cx="15.4" cy="13" r="1.15" fill="#f2c94c"/><circle cx="8.6" cy="17.2" r="1.15" fill="#1b1f2a" stroke="none"/><circle cx="12" cy="17.2" r="1.15" fill="#78dfc1"/><circle cx="15.4" cy="17.2" r="1.15" fill="#c8321e"/>',"assistant":'<path d="M4 4.5h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 16.5h-9.5L5 21v-4.5H4A1.5 1.5 0 0 1 2.5 15V6A1.5 1.5 0 0 1 4 4.5z" fill="#fbe3e0"/><circle cx="8" cy="10.5" r="1.3" fill="#c8321e" stroke="none"/><circle cx="12" cy="10.5" r="1.3" fill="#1b1f2a" stroke="none"/><circle cx="16" cy="10.5" r="1.3" fill="#1f5f4a" stroke="none"/>',"independants":'<path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" fill="none"/><rect x="2.5" y="7" width="19" height="13.5" rx="3" fill="#cfe3d6"/><path d="M2.5 12.5h19" fill="none"/><rect x="9.5" y="10.8" width="5" height="3.6" rx="1.2" fill="#f2c94c"/>',"modeles-de-lettres":'<rect x="2.5" y="5" width="19" height="14.5" rx="2.5" fill="#fffdf8"/><path d="M3.5 6.5 12 13l8.5-6.5" fill="none"/><path d="M2.5 17.5 9 12M21.5 17.5 15 12" fill="none" opacity=".45"/>',"guides":'<path d="M6 3.5h11A1.5 1.5 0 0 1 18.5 5v15.5H7A2.5 2.5 0 0 1 4.5 18V5A1.5 1.5 0 0 1 6 3.5z" fill="#78dfc1"/><path d="M4.5 18A2.5 2.5 0 0 1 7 15.5h11.5v5H7A2.5 2.5 0 0 1 4.5 18z" fill="#fffdf8"/><path d="M14 3.5v6l-2-1.6L10 9.5v-6" fill="#c8321e"/>',"aides":'<path d="M12 20.5S4 15.6 4 9.9A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.9c0 5.7-8 10.6-8 10.6z" fill="#ff795f"/><path d="M7.5 10.2c.4-1.6 1.6-2.6 3.2-2.7" fill="none" stroke="#fffdf8"/>',"fiches-revision":'<rect x="7" y="3" width="13.5" height="15" rx="2.5" fill="#f2c94c"/><rect x="3.5" y="6" width="13.5" height="15" rx="2.5" fill="#fffdf8"/><path d="M6.8 10.5h7M6.8 14h7M6.8 17.5h4.5" fill="none" opacity=".55"/>',"actualites":'<path d="M3.5 20.5h17" fill="none"/><rect x="5" y="12" width="3.6" height="8" rx="1" fill="#cfe3d6"/><rect x="10.2" y="7" width="3.6" height="13" rx="1" fill="#78dfc1"/><rect x="15.4" y="3.5" width="3.6" height="16.5" rx="1" fill="#c8321e"/>',"metiers":'<circle cx="12" cy="7.5" r="3.8" fill="#f2c94c"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0z" fill="#78dfc1"/>',"faq":'<path d="M4 4.5h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 16.5h-9.5L5 21v-4.5H4A1.5 1.5 0 0 1 2.5 15V6A1.5 1.5 0 0 1 4 4.5z" fill="#fffdf8"/><path d="M9.8 9.2a2.3 2.3 0 1 1 3.2 2.1c-.6.35-1 .8-1 1.6" fill="none" stroke="#c8321e"/><circle cx="12" cy="15.8" r="1.15" fill="#c8321e" stroke="none"/>',"epargne":'<path d="M12 9V5.5" fill="none" stroke="#1f5f4a"/><path d="M12 5.5C9.8 5.8 8.6 4.4 8.5 2.5c2 .1 3.3 1.2 3.5 3z" fill="#78dfc1"/><path d="M12 5.5c2.2.3 3.4-1.1 3.5-3-2 .1-3.3 1.2-3.5 3z" fill="#cfe3d6"/><path d="M5.5 9h13l-1.2 10A2 2 0 0 1 15.3 21H8.7a2 2 0 0 1-2-2z" fill="#fffdf8"/><path d="M6.3 14.5h11.4l-.4 4.5A2 2 0 0 1 15.3 21H8.7a2 2 0 0 1-2-2z" fill="#78dfc1" opacity=".75"/><rect x="4" y="7.5" width="16" height="2.6" rx="1.3" fill="#c8321e"/>',"recherche":'<circle cx="10.5" cy="10.5" r="6.5" fill="#cfe3d6"/><path d="M8 8.2a3.4 3.4 0 0 1 2.4-1.7" fill="none" stroke="#fffdf8"/><path d="m15.5 15.5 5 5" fill="none" stroke="#c8321e" stroke-width="3"/>'};
    var DS={"simulateurs":"Salaire, chômage, congés, retraite","assistant":"Décrivez votre cas, on vous guide","independants":"Micro-entreprise, TVA, protection","modeles-de-lettres":"Démission, litige, réclamation","guides":"Pas à pas, sources officielles","aides":"RSA, prime d'activité, APL","fiches-revision":"Réviser le droit en 5 minutes","actualites":"SMIC, plafonds, taux en vigueur","metiers":"Salaires et règles par métier","faq":"Les réponses rapides","epargne":"Livret A, assurance-vie, PER, budget","recherche":"Trouver une page ou un outil"};
    var cur=location.pathname.replace(/\/index\.html$/,"/");
    [].forEach.call(nav.querySelectorAll("a:not(.cta-link)"),function(a){
      if(a.querySelector(".sd-mi"))return;
      var raw=a.getAttribute("href")||"",k=raw.indexOf("#recherche")>-1?"recherche":raw.replace(/^https?:\/\/[^\/]+/,"").replace(/^\/|\/$/g,"").split("/")[0].replace(/^simulateur-.*/,"simulateurs");
      var lab=a.textContent.trim();
      a.innerHTML='<span class="sd-mi" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(IC[k]||IC.guides)+'</svg></span><span class="sd-mt"'+(DS[k]?' data-d="'+DS[k]+'"':'')+'>'+lab+'</span>';
      if(k&&k!=="recherche"&&cur.indexOf("/"+k+"/")===0)a.classList.add("sd-cur");
    });
    var last=nav.querySelector("a.cta-link"),row=document.createElement("div");row.className="sd-chips";
    row.innerHTML='<span class="sd-chips-t">Accès rapides</span><a href="/simulateur-brut-net/">Brut / net</a><a href="/simulateur-chomage/">Chômage</a><a href="/simulateur-conges-payes/">Congés payés</a><a href="/simulateur-smic/">SMIC</a>';
    if(last){nav.insertBefore(row,last)}else{nav.appendChild(row);var c=document.createElement("a");c.className="cta-link sd-cta-add";c.href="/simulateurs/";c.textContent="Trouver mon simulateur";nav.appendChild(c)}
    var scrim=document.createElement("div");scrim.className="sd-scrim";scrim.hidden=true;document.body.appendChild(scrim);
    scrim.addEventListener("click",function(){set(false)});
    function set(open){nav.classList.toggle("sd-open",open);b.setAttribute("aria-expanded",open?"true":"false");b.classList.toggle("on",open);scrim.hidden=!open;document.documentElement.classList.toggle("sd-lock",open);}
    b.addEventListener("click",function(e){e.stopPropagation();set(!nav.classList.contains("sd-open"));});
    nav.addEventListener("click",function(e){if(e.target.closest("a"))set(false);});
    document.addEventListener("click",function(e){if(!h.contains(e.target))set(false);});
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("sd-open")){set(false);b.focus();}});
    if(window.matchMedia)matchMedia("(min-width:1061px)").addEventListener("change",function(m){if(m.matches)set(false);});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* Exclure ses propres visites des statistiques : ouvrir une page avec ?exclure-mes-visites=1 (annuler avec =0). Valable pour le navigateur utilisé. */
(function(){
  try{
    var m=location.search.match(/[?&]exclure-mes-visites=([01])/);
    if(!m)return;
    if(m[1]==="1")localStorage.setItem("plausible_ignore","true");else localStorage.removeItem("plausible_ignore");
  }catch(e){}
})();

/* Étiquette au-dessus du titre principal (selon le type de page) */
(function(){
  try{
    var p=location.pathname.replace(/\/index\.html$/,"/"),k=null;
    if(/^\/simulateur-/.test(p))k="Simulateur gratuit";
    else if(p==="/simulateurs/")k="Tous les simulateurs";
    else if(p==="/guides/")k="Guides pratiques";
    else if(/^\/guides\//.test(p))k="Guide pratique";
    else if(/^\/modeles-de-lettres/.test(p))k="Modèles de lettres";
    else if(/^\/faq/.test(p))k="Questions fréquentes";
    else if(/^\/glossaire/.test(p))k="Glossaire";
    else if(/^\/parcours/.test(p))k="Parcours";
    else if(/^\/exemples-/.test(p))k="Exemples chiffrés";
    else if(/^\/independants/.test(p))k="Indépendants";
    else if(/^\/employeurs-rh/.test(p))k="Employeurs";
    else if(/^\/litiges/.test(p))k="Guides";
    else if(/^\/quiz-droits/.test(p))k="Guides";
    else if(/^\/quiz-droit-du-travail/.test(p))k="Guides";
    else if(/^\/assistant/.test(p))k="Assistant";
    else if(/^\/a-propos/.test(p))k="À propos";
    else if(/^\/contact/.test(p))k="Contact";
    else if(/^\/(mentions-legales|confidentialite)/.test(p))k="Informations légales";
    else if(/^\/integrer/.test(p))k="Intégrer un simulateur";
    else if(/^\/methode-et-sources/.test(p))k="Méthode et sources";
    if(k)document.documentElement.style.setProperty("--sd-eyebrow",'"'+k+'"');
  }catch(e){}
})();

/* Bandeau « base du calcul » sous chaque résultat : règle, source, date de vérification */
(function(){try{
  var VERIF="2026-10-17",VERIF_FR="17 octobre 2026";
  var m=location.pathname.match(/simulateur-([a-z0-9-]+)/);if(!m)return;var slug=m[1];
  var P=window.SD_PARAMS;function eu(x){return x.toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2})+" €"}function pc(x){return (x*100).toLocaleString("fr-FR",{maximumFractionDigits:1})+" %"}
  var B={
   "indemnite-licenciement":["1/4 de mois de salaire de référence par année jusqu’à 10 ans, puis 1/3 au-delà ; salaire de référence = moyenne la plus favorable (12 ou 3 derniers mois) ; ancienneté minimale de 8 mois (articles L1234-9, R1234-2, R1234-4).","Service-Public.fr","https://www.service-public.fr/particuliers/vosdroits/F987"],
   "rupture-conventionnelle":["indemnité au moins égale à l’indemnité légale de licenciement (article L1237-13).","Code du travail numérique","https://code.travail.gouv.fr/"],
   "chomage":[P&&P.are?(pc(P.are.taux1)+" du salaire journalier de référence + "+eu(P.are.partFixe)+", ou "+pc(P.are.taux2)+" de ce salaire si c’est plus élevé, dans la limite de "+pc(P.are.plafondTauxSjr)+" du salaire journalier de référence, minimum "+eu(P.are.minJour)+" par jour (règlement d’assurance chômage)."):"règles du règlement d’assurance chômage (Unédic).","Unédic","https://www.unedic.org/"],
   "conges-payes":["le plus favorable entre le maintien du salaire et le dixième de la rémunération brute de la période de référence (article L3141-24).","Article L3141-24 (Légifrance)","https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049461568/"],
   "heures-supplementaires":["majoration de 25 % pour les 8 premières heures supplémentaires, puis 50 %, sauf accord ou convention plus favorable (article L3121-33).","Code du travail numérique","https://code.travail.gouv.fr/"],
   "prime-precarite":["10 % de la rémunération brute totale versée pendant le contrat, sauf cas d’exclusion (article L1243-8).","Code du travail numérique","https://code.travail.gouv.fr/"],
   "smic":[P&&P.smic?("taux horaire brut de "+eu(P.smic.horaire)+" en vigueur depuis le "+new Date(P.smic.depuis+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})+", multiplié par la durée du travail."):"taux horaire brut du SMIC en vigueur, multiplié par la durée du travail.","Service-Public.gouv.fr, fiche F2300 (Smic)","https://www.service-public.gouv.fr/particuliers/vosdroits/F2300","2026-12-21"," Décret n° 2026-1082 du 25 novembre 2026 : 12,51 € de l’heure depuis le 1er décembre 2026, soit 1 897,35 € brut par mois à 35 heures (montants publiés par vie-publique.fr, consultés le 21 décembre 2026). Mensualisation : taux horaire × durée hebdomadaire × 52 ÷ 12 ; pour une autre durée que 35 heures, c’est la méthode proportionnelle de SimuDroit. Le Smic net est une estimation à partir du rapport net/brut publié par info.gouv.fr."],
   "indemnites-journalieres-maladie":["salariés : 50 % du salaire journalier de base, plafonné à 1,4 SMIC, après 3 jours de carence ; indépendants : règles spécifiques.","ameli.fr","https://www.ameli.fr/entreprise/vos-salaries/arret-de-travail/indemnites-journalieres"],
   "solde-tout-compte":["somme des éléments dus à la fin du contrat (salaire, congés non pris, indemnités éventuelles).","Code du travail numérique","https://code.travail.gouv.fr/fiche-service-public/solde-de-tout-compte"],
   "indemnite-depart-retraite":["départ volontaire : 1/2 mois de salaire de référence à partir de 10 ans d’ancienneté, 1 mois à 15 ans, 1,5 mois à 20 ans, 2 mois à 30 ans ; mise à la retraite par l’employeur : indemnité légale de licenciement (1/4 de mois par année jusqu’à 10 ans, puis 1/3), avec au moins 8 mois d’ancienneté ; salaire de référence = le plus favorable entre la moyenne des 12 derniers mois et celle des 3 derniers mois (articles D1237-1 et suivants, L1237-7 et L1234-9 du Code du travail).","Service-Public.gouv.fr, fiche F13965","https://www.service-public.gouv.fr/particuliers/vosdroits/F13965","2026-11-01"," Fiche mise à jour le 1er janvier 2026. Une convention collective peut prévoir un montant plus favorable. Voir aussi la fiche sur <a href='https://www.service-public.gouv.fr/particuliers/vosdroits/F987' target='_blank' rel='noopener noreferrer'>indemnité légale de licenciement (F987)</a>."],
   "preavis-demission":["la loi ne fixe pas la durée du préavis de démission : elle vient de la convention ou de l’accord collectif, du contrat de travail ou, à défaut, des usages ; le préavis se compte de date à date à partir de la notification.","Service-Public.gouv.fr, fiche F2883","https://www.service-public.gouv.fr/particuliers/vosdroits/F2883","2026-11-01"," Fiche vérifiée le 8 juillet 2026. Pour une durée en mois, le simulateur affiche le dernier jour inclus (notification le 8 juillet, 1 mois : jusqu’au 7 août). Pour une durée en jours ou en semaines, la fiche ne précise pas le décompte : le jour de la notification n’est pas compté. Voir aussi <a href='https://code.travail.gouv.fr/contribution/quelle-est-la-duree-du-preavis-en-cas-de-demission' target='_blank' rel='noopener noreferrer'>le Code du travail numérique</a>."],
   "prorata-salaire":["salaire mensuel brut × jours de présence ÷ jours du mois, en jours calendaires, ouvrables ou ouvrés selon la méthode choisie.","Définition du prorata temporis (Code du travail numérique)","https://code.travail.gouv.fr/glossaire/prorata-temporis",false," Méthode de calcul propre à SimuDroit : aucun texte unique n’impose une méthode, elle dépend de votre contrat ou de votre convention collective. Les jours fériés et les absences ne sont pas pris en compte."],
   "salaire-horaire-mensuel":["salaire mensuel = salaire horaire × durée hebdomadaire × 52 ÷ 12 (151,67 heures par mois à 35 heures) ; annuel = mensuel × 12.","Service-Public.gouv.fr, fiche F1911 (durée du travail)","https://www.service-public.gouv.fr/particuliers/vosdroits/F1911","2026-11-01"," La fiche confirme 35 heures et 151,67 heures par mois ; pour une autre durée, la mensualisation × 52 ÷ 12 est la méthode proportionnelle de SimuDroit. Comparaison au Smic : <a href='https://www.service-public.gouv.fr/particuliers/vosdroits/F2300' target='_blank' rel='noopener noreferrer'>fiche Smic (F2300)</a>."],
   "cpf":["participation obligatoire de 150 € pour un titulaire salarié, plafonds de prise en charge de 1 500 € (certifications du Répertoire spécifique), 1 600 € (bilan de compétences) et 900 € (permis de conduire léger, sous conditions), sans plafond pour le RNCP.","Mon compte formation (site officiel)","https://www.moncompteformation.gouv.fr/espace-public/pourquoi-mes-droits-cpf-sont-ils-plafonnes","2026-11-01"," Participation de 150 € : décret n° 2026-234 du 30 mars 2026, publié au Journal officiel du 1er avril 2026, applicable aux demandes postérieures à son entrée en vigueur, soit à compter du 2 avril 2026 (<a href='https://www.moncompteformation.gouv.fr/espace-public/une-participation-financiere-obligatoire-pour-mobiliser-vos-droits-cpf' target='_blank' rel='noopener noreferrer'>Mon compte formation</a>). Droits acquis : 500 € par an (plafond 5 000 €) ou 800 € (plafond 8 000 €) sans diplôme de niveau 3, proratisés sous un mi-temps (<a href='https://www.moncompteformation.gouv.fr/espace-public/salarie-de-droit-prive' target='_blank' rel='noopener noreferrer'>Mon compte formation</a>). Plafonds confirmés aussi par <a href='https://www.service-public.gouv.fr/particuliers/actualites/A18831' target='_blank' rel='noopener noreferrer'>Service-Public (actualité A18831)</a>. Seul votre compte Mon compte formation fait foi. Les changements annoncés pour les demandes validées à partir du 2 octobre 2026 figurent dans le projet de loi de finances 2027, non adopté : ils ne sont pas appliqués ici."],
   "fin-contrat-fonction-publique":["10 % de la rémunération brute totale pour un contrat de 1 an maximum, renouvellement compris, avec une rémunération moyenne inférieure ou égale à 2 Smic (plafond officiel : 3 794,70 € brut par mois, proratisé pour un temps partiel) ; versée au plus tard un mois après la fin du contrat (décret n° 2020-1296 du 23 octobre 2020, articles L554-3 et L554-4 du code général de la fonction publique).","Service-Public.gouv.fr, fiche F1606","https://www.service-public.gouv.fr/particuliers/vosdroits/F1606","2026-12-01"," Fiche vérifiée le 1er décembre 2026. Le plafond de 3 794,70 € est réduit au prorata de la quotité de travail saisie. Les motifs de recrutement ouvrant droit varient selon la fonction publique : vérifiez avec votre employeur."],
   "impot-revenu":["barème progressif 2026 sur les revenus 2025 (0 % jusqu’à 11 600 €, 11 % jusqu’à 29 579 €, 30 % jusqu’à 84 577 €, 41 % jusqu’à 181 917 €, 45 % au-delà), quotient familial avec plafonnement de l’avantage à 1 807 € par demi-part (4 262 € pour la première demi-part d’un parent isolé), déduction forfaitaire de 10 % entre 509 € et 14 555 € pour les salaires.","Service-Public.gouv.fr, fiche F1419 (barème)","https://www.service-public.gouv.fr/particuliers/vosdroits/F1419","2026-11-01"," Fiche F1419 vérifiée le 15 avril 2026. Déduction de 10 % : <a href='https://www.impots.gouv.fr/particulier/questions/comment-puis-je-beneficier-de-la-deduction-forfaitaire-de-10' target='_blank' rel='noopener noreferrer'>impots.gouv.fr</a>. Décote (897 € ou 1 483 €, 45,25 %, seuils de 1 982 € et 3 277 €) : <a href='https://bofip.impots.gouv.fr/bofip/2495-PGP.html/identifiant=BOI-IR-LIQ-20-20-30-20260407' target='_blank' rel='noopener noreferrer'>BOFiP BOI-IR-LIQ-20-20-30</a>. Estimation avant réductions et crédits d’impôt : votre avis d’impôt fait foi."],
   "salaire-net-apres-impot":["salaire net imposable estimé par la paie SimuDroit, déduction de 10 %, puis barème progressif 2026 sur les revenus 2025 et quotient familial (mêmes paramètres que le simulateur d’impôt sur le revenu).","Service-Public.gouv.fr, fiche F1419 (barème)","https://www.service-public.gouv.fr/particuliers/vosdroits/F1419","2026-11-01"," Le net imposable est une estimation SimuDroit à partir des cotisations usuelles du secteur privé : le montant réel figure sur votre bulletin de paie. Déduction de 10 % : <a href='https://www.impots.gouv.fr/particulier/questions/comment-puis-je-beneficier-de-la-deduction-forfaitaire-de-10' target='_blank' rel='noopener noreferrer'>impots.gouv.fr</a>."],
   "seuils-effectifs-entreprise":["obligations de l’employeur selon l’effectif : CSE à partir de 11 salariés sur 12 mois consécutifs, règlement intérieur à partir de 50, avec des effets sociaux après 5 années consécutives.","Service-Public Entreprendre, F31415 : effectifs de l’entreprise, obligations sociales selon les seuils","https://entreprendre.service-public.gouv.fr/vosdroits/F31415","2026-11-04"," La fiche est une traduction automatique ; la règle de participation pour 11 à 49 salariés y est ambiguë et n’est pas reprise. Votre convention collective peut prévoir davantage."],
   "suivi-arrets-maladie-equipe":["visite de reprise obligatoire après 60 jours d’arrêt pour maladie ou accident non professionnel, 30 jours pour un accident du travail, toujours pour une maladie professionnelle ou un congé de maternité, au plus tard 8 jours après la reprise.","Service-Public, F2871 : visite médicale après un arrêt de travail","https://www.service-public.gouv.fr/particuliers/vosdroits/F2871","2026-11-04"," La fiche F144 cite un seuil de 30 jours pour la maladie, en contradiction avec F2871 : le seuil de 60 jours (fiche la plus récente) est retenu. Le taux d’absentéisme est un repère interne, sans valeur officielle."],
   "planning-roulement-equipe":["limites de durée du travail : 10 heures par jour, 48 heures par semaine, 44 heures en moyenne sur 12 semaines, 11 heures de repos entre deux journées et 35 heures consécutives de repos par semaine.","Service-Public, F1911 : durée du travail d’un salarié du secteur privé à temps plein","https://www.service-public.gouv.fr/particuliers/vosdroits/F1911","2026-11-04"," Le repos quotidien de 11 heures figure sur la fiche F2327. Pauses, congés, travail de nuit, jeunes de moins de 18 ans et conventions collectives ne sont pas modélisés."],
   "suivi-conges-payes-equipe":["congés payés : 2,5 jours ouvrables acquis par mois de travail effectif, 30 jours par an, sur une période de référence du 1er juin au 31 mai en général.","Service-Public, F2258 : congés payés du salarié du secteur privé","https://www.service-public.gouv.fr/particuliers/vosdroits/F2258","2026-11-04"," L’acquisition pendant un arrêt maladie (2 jours par mois, 24 par an) et les règles des temps partiels, CDD et caisses de congés ne sont pas modélisées. Les 25 jours ouvrés correspondent aux 5 semaines de congés à 5 jours par semaine."],
   "calcul-delais-echeances":["délais : le jour de départ n'est pas compté pour un délai en jours; un délai en mois se termine le même quantième; une échéance un samedi, un dimanche ou un férié est reportée au premier jour ouvrable suivant (procédure civile).","Service-Public, F31111 : calcul d'un délai en procédure civile","https://www.service-public.gouv.fr/particuliers/vosdroits/F31111","2026-11-04"," Page en traduction automatique, qui se contredit sur le jour de départ des délais en mois. Les autres matières (travail, impôts, justice administrative) peuvent compter autrement; les allongements outre-mer et à l'étranger ne sont pas modélisés."],
   "duerp-document-unique":["DUERP : obligatoire dès le premier salarié, mis à jour au moins une fois par an à partir de 11 salariés, conservé 40 ans.","Service-Public Entreprendre, F35360 : document unique d'évaluation des risques professionnels","https://entreprendre.service-public.gouv.fr/vosdroits/F35360","2026-11-04"," Fiche en traduction automatique. Le barème fréquence x gravité est une convention de l'outil, la méthode étant libre. Le dépôt dématérialisé n'est pas traité par les sources lues, et les montants des sanctions varient selon les pages officielles."],
   "lettre-litige":["délais de litige : rétractation 14 jours, garantie légale de conformité 2 ans, recours administratif 2 mois, médiateur de la consommation 1 an après la réclamation, restitution du dépôt de garantie 1 ou 2 mois.","Service-Public, F10485 rétractation; F11094 garantie; F2474 recours; F33338 médiation; F31269 dépôt de garantie","https://www.service-public.gouv.fr/particuliers/vosdroits/F10485","2026-11-04"," Les lettres sont des trames du site, non des modèles officiels. Les délais sont calculés sans les jours fériés. Certaines fiches Service-Public sont des traductions automatiques; les cas particuliers (contrats spéciaux, outre-mer) ne sont pas modélisés."],
   "comparer-demission-rupture-licenciement":["indemnité légale : 1/4 de mois par année jusqu'à 10 ans puis 1/3, 8 mois minimum en licenciement, prorata sans minimum en rupture conventionnelle ; net poche, exonération plafonnée à 1 PASS (48 900 €) depuis le 1er janvier 2027, CSG-CRDS seulement au-delà ; différé France Travail : 7 jours + congés payés/SJR (30 j max) + supra-légal/111,8 (150 j max) ; ARE nette mois par mois sur salaire journalier de référence simplifié, dégressivité -30 % dès le 183e jour si SJR > 162,40 €/jour et moins de 55 ans (plancher 92,57 €/jour), durée et cumul indemnité + ARE estimés.","Service-Public F38881 et France Travail, dégressivité des allocations","https://www.service-public.gouv.fr/particuliers/vosdroits/F38881","2027-01-01"," Comparateur en net poche : ARE estimée (salaire stable, emploi continu, métropole, hors CSP et intermittents), convention collective et faute grave non calculées."],
   "cout-rupture-conventionnelle-employeur":["rupture conventionnelle : indemnité au moins égale à l'indemnité légale de licenciement; contribution patronale unique de 30 % sur l'indemnité depuis le 1er septembre 2023.","Service-Public (actualité A16711) et Urssaf : rupture conventionnelle","https://entreprendre.service-public.gouv.fr/actualites/A16711","2026-11-05"," L'article A16711 est signalé comme ancien par Service-Public et la page Urssaf consultée ne donne pas le taux : à confirmer avant usage. Cotisations sur part non exonérée, préavis et congés non calculés."],
   "aide-juridictionnelle":["aide juridictionnelle : plafonds annuels de revenu fiscal de référence par foyer ; aide totale, à 55 % ou à 25 %.","Service-Public F18074 : aide juridictionnelle (mise à jour le 12 juin 2026)","https://www.service-public.gouv.fr/particuliers/vosdroits/F18074","2026-11-05"," Plafonds repris de la fiche ; ils sont revalorisés par circulaire (16 janvier 2026 citée). Patrimoine et autres conditions non calculés ; au-delà de 6 personnes, consulter justice.fr."],
   "prime-de-noel":["prime de Noël : montants du barème versé en décembre 2025 (RSA, ASS, AER) selon le foyer.","Caf, communiqué du 15 décembre 2025 : prime de Noël ; France Travail : aide exceptionnelle de fin d'année","https://caf.fr/professionnels/presse/publications/les-caf-versent-la-prime-de-noel-22-millions-de-familles-compter-du-16-decembre","2026-11-05"," Barème 2025 : aucune annonce officielle 2026 trouvée au 5 novembre 2026. Mayotte non calculée."],
   "interets-composes":["intérêts composés : capital, versement mensuel, rendement, durée ; comparaison avec le Livret A (1,7 % jusqu'au 31 janvier 2027, plafond 22 950 €).","Service-Public F2365 : livret A (mise à jour le 1er août 2026)","https://www.service-public.gouv.fr/particuliers/vosdroits/F2365","2026-11-05"," Livret A estimé mois par mois, capitalisation au 31 décembre (la règle réelle compte par quinzaines). Rendement du placement constant, hors impôts et frais."],
   "budget-mensuel":["budget mensuel : reste à vivre, répartition besoins, envies, épargne comparée au repère 50/30/20 (indicatif).","Calcul indicatif : repère 50/30/20 non officiel","https://www.service-public.gouv.fr/particuliers/vosdroits/F2365","2026-11-05"," Outil de calcul sans paramètre réglementaire : le repère 50/30/20 est une convention courante, pas une règle officielle."],
   "rentabilite-locative":["rentabilité locative : rendement brut et net avant impôt, mensualité du prêt, cash-flow mensuel et loyer d'équilibre.","Service-Public F16123 : prêt immobilier (vérifiée le 5 avril 2024)","https://www.service-public.gouv.fr/particuliers/vosdroits/F16123","2026-11-05"," Formules de rendement et de cash-flow : conventions de calcul, pas des règles officielles. Fiscalité des revenus fonciers non calculée."],
   "capacite-emprunt":["règle du Haut Conseil de stabilité financière pour les crédits immobiliers : taux d’effort de 35 % des revenus au maximum et durée de 25 ans au plus.","économie.gouv.fr, HCSF : mesure relative à l’octroi de crédits immobiliers","https://www.economie.gouv.fr/hcsf/mesures/mesure-relative-loctroi-de-credits-immobiliers","2026-11-03"," La page ne précise pas si l’assurance est comprise dans le taux d’effort : ce simulateur l’inclut par prudence. Les banques peuvent déroger pour une part limitée de leurs prêts."],
   "saisie-sur-salaire":["barème 2026 de la saisie sur rémunérations : fractions de 1/20 à la totalité par tranche de rémunération nette, seuils relevés de 145 € par personne à charge, solde insaisissable de 651,69 €.","Service-Public, saisie sur salaire : barème 2026","https://www.service-public.gouv.fr/particuliers/actualites/A15377","2026-11-03"," Estimation fondée sur la page Service-Public (traduction automatique consultée) ; la date d\u2019entrée en vigueur n\u2019y est pas précisée. Le commissaire de justice fixe le montant réel."],
   "aide-carburant-grands-rouleurs":["critères de l’aide de 100 € pour les travailleurs « grands rouleurs » : revenu fiscal de référence 2024 par part de 22 770 € au plus, 15 km par trajet ou 8 000 km par an, véhicule thermique ou hybride non rechargeable, demande du 27 octobre au 31 décembre 2026.","impots.gouv.fr, FAQ de l’aide carburant pour les travailleurs grands rouleurs","https://www.impots.gouv.fr/sites/default/files/media/1_metier/1_particulier/simulateurs/2026/ict_aide_grands_rouleurs/faq_aide_carburant_travailleurs_grands_rouleurs.pdf","2026-11-03"," Document non daté, qui cite le décret du 15 octobre 2026. Ce test vous oriente ; le simulateur officiel de impots.gouv.fr fait foi."],
   "frais-kilometriques":["barème kilométrique des frais réels de transport applicable aux revenus 2025, selon le type de véhicule, la puissance fiscale et la distance annuelle, avec majoration de 20 % pour un véhicule 100 % électrique.","impots.gouv.fr, aide du simulateur d’impôt (frais réels)","https://simulateur-ir-ifi.impots.gouv.fr/calcul_impot/2026/aides/frais.htm","2026-11-01"," Les coefficients ont été relus un à un sur cette page. Le barème ne vaut que pour les frais réels déduits de l’impôt sur le revenu ; les indemnités versées par un employeur suivent d’autres règles."],
   "comparer-mon-salaire":["rang du salaire net mensuel en équivalent temps plein parmi les centiles de la distribution des salaires du secteur privé en 2025.","Insee","https://www.insee.fr/fr/statistiques/9087193",false," Centiles et médianes publiés par l’Insee, non relus à cette date. Photo statistique, pas un jugement : l’âge, le métier, le diplôme et la région expliquent une grande partie des écarts."],
   "rupture-assistante-maternelle":["préavis de 8 jours calendaires (moins de 3 mois d’accueil), 15 jours (3 à 12 mois) ou 1 mois (1 an et plus) lorsque l’employeur rompt le contrat ; indemnité de rupture de 1/80 du total des salaires bruts à partir de 9 mois d’accueil.","DREETS Auvergne-Rhône-Alpes, fiche de mars 2024","https://auvergne-rhone-alpes.dreets.gouv.fr/sites/auvergne-rhone-alpes.dreets.gouv.fr/IMG/pdf/assistants_maternels-rupture_cdi_par_employeur-ara-18-03-2024.pdf",false," Fiche datée de mars 2024, non relue à cette date : les règles de votre convention collective et de votre contrat s’appliquent en complément."]
  };
  function add(){
    var r=document.querySelector(".result");if(!r||r.querySelector(".sd-basis"))return;
    var b=B[slug],h='';
    if(b)h+='<strong>Règle appliquée :</strong> '+b[0]+' <strong>Source :</strong> <a href="'+b[2]+'" target="_blank" rel="noopener noreferrer">'+b[1]+'</a>.'+(b[4]||'')+' ';
    /* b[3] : date de relecture réelle de la source (ISO) ; false = source non relue récemment, aucune date de vérification n’est affichée */
    if(b&&b.length>3){if(b[3])h+='Règle relue sur la source le <time datetime="'+b[3]+'">'+new Date(b[3]+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}).replace(/^1 /,"1er ")+'</time> · ';}
    else h+='Barèmes vérifiés le <time datetime="'+VERIF+'">'+VERIF_FR+'</time> · ';
    h+='<a href="/methode-et-sources/">Méthode et sources</a>';
    var p=document.createElement("p");p.className="sd-basis";p.innerHTML=h;r.appendChild(p);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();
}catch(e){}})();

/* Export agenda (.ics) de la date de fin affichée par les simulateurs de préavis et de période d'essai */
(function(){function init(){
  var out=document.getElementById("dateFin");if(!out||!(document.getElementById("result")||document.getElementById("resultat")))return;
  var MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
  var box=document.createElement("p");box.className="sd-ics";box.hidden=true;
  var btn=document.createElement("button");btn.type="button";btn.className="sd-ics-btn";btn.textContent="Ajouter l'échéance à mon agenda (.ics)";
  var help=document.createElement("span");help.className="sd-ics-help";help.textContent=" Rappels 7 jours et 1 jour avant. Fichier créé sur votre appareil, rien n'est envoyé.";
  box.appendChild(btn);box.appendChild(help);
  var res=document.getElementById("result")||document.getElementById("resultat");if(!res)return;res.appendChild(box);
  var cur=null;
  function parse(){
    var t=(out.textContent||"").toLowerCase().replace(/\s+/g," "),m=t.match(/(\d{1,2})(?:er)? ([a-zéûà]+) (\d{4})/);
    if(!m)return null;var i=MOIS.indexOf(m[2]);if(i<0)return null;return {y:+m[3],m:i+1,d:+m[1]};
  }
  function upd(){cur=parse();box.hidden=!cur}
  new MutationObserver(upd).observe(out,{childList:true,characterData:true,subtree:true});upd();
  function p2(n){return (n<10?"0":"")+n}
  btn.addEventListener("click",function(){
    if(!cur)return;
    var d=new Date(cur.y,cur.m-1,cur.d),n=new Date(cur.y,cur.m-1,cur.d+1);
    var f=function(x){return x.getFullYear()+p2(x.getMonth()+1)+p2(x.getDate())};
    var h1=(document.querySelector("h1")||{}).textContent||"Échéance";
    var title="Fin : "+h1.replace(/\s+/g," ").trim();
    var now=new Date(),st=now.getUTCFullYear()+p2(now.getUTCMonth()+1)+p2(now.getUTCDate())+"T"+p2(now.getUTCHours())+p2(now.getUTCMinutes())+p2(now.getUTCSeconds())+"Z";
    var L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SimuDroit//FR","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:"+f(d)+"-"+Math.random().toString(36).slice(2)+"@simudroit.fr","DTSTAMP:"+st,"DTSTART;VALUE=DATE:"+f(d),"DTEND;VALUE=DATE:"+f(n),"SUMMARY:"+title,"DESCRIPTION:Date estimée avec SimuDroit (https://simudroit.fr). À vérifier avec votre contrat ou votre convention collective.",
      "BEGIN:VALARM","TRIGGER:-P7D","ACTION:DISPLAY","DESCRIPTION:Dans 7 jours","END:VALARM","BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:Demain","END:VALARM","END:VEVENT","END:VCALENDAR"];
    var blob=new Blob([L.join("\r\n")+"\r\n"],{type:"text/calendar;charset=utf-8"}),a=document.createElement("a");
    a.href=URL.createObjectURL(blob);a.download="echeance-simudroit.ics";document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
  });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init()})();

/* Ligne de parcours : centre l'étape courante sur mobile */
(function(){function c(){var l=document.querySelector(".sd-line .cur"),s=document.querySelector(".sd-line-scroll");if(!l||!s||s.scrollWidth<=s.clientWidth)return;s.scrollLeft=l.offsetLeft-(s.clientWidth-l.offsetWidth)/2}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",c);else c()})();
/* Bandeau de nouveauté : générateur de CV (fermable, mémorisé sur l'appareil) */
(function(){
  try{
    if(location.pathname!=="/"&&location.pathname!=="/index.html")return;
    var K="sd-news-cv-1";try{if(localStorage.getItem(K))return;}catch(e){}
    function go(){
      if(document.getElementById("sd-news"))return;
      var d=document.createElement("div");d.id="sd-news";d.className="sd-news";d.setAttribute("role","region");d.setAttribute("aria-label","Nouveauté");
      d.innerHTML='<a href="/generateur-cv/"><span class="sd-news-thumbs" aria-hidden="true"><img src="/assets/cv-prev-1.webp" alt="" width="26" height="37"><img src="/assets/cv-prev-2.webp" alt="" width="26" height="37"><img src="/assets/cv-prev-3.webp" alt="" width="26" height="37"></span><span class="sd-news-tag">Nouveau</span><span class="sd-news-txt"><strong>Générateur de CV gratuit</strong><span class="sd-news-sub"> : un style unique à chaque CV</span></span><span class="sd-news-go">Créer mon CV</span></a><button type="button" aria-label="Fermer l\'annonce">&times;</button>';
      var h=document.querySelector("header")||document.body.firstChild;
      h.parentNode.insertBefore(d,h);var cs=getComputedStyle(document.body);if(h.parentNode===document.body&&parseFloat(cs.marginTop)>0)d.style.margin="-"+cs.marginTop+" -"+cs.marginRight+" "+cs.marginTop+" -"+cs.marginLeft;
      d.querySelector("button").addEventListener("click",function(){try{localStorage.setItem(K,"1");}catch(e){}d.remove();});
    }
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
  }catch(e){}
})();

/* Mobile : les sections des pages « fiche » (guides, aides, métiers) se replient pour éviter les pages interminables */
(function(){
  function go(){
    if(!window.matchMedia||!window.matchMedia("(max-width:640px)").matches)return;
    var art=document.querySelector("main article");
    if(!art||art.querySelector(".gd-grid,#gd-list,form,input,select,textarea,.card,.cards")||art.hasAttribute("data-nofold"))return;
    if(art.querySelectorAll(":scope>h2").length<3)return;
    var kids=Array.prototype.slice.call(art.children),groups=[],cur=null;
    kids.forEach(function(k){
      if(k.tagName==="H2"){cur={h:k,body:[]};groups.push(cur);}
      else if(cur&&k.tagName!=="SCRIPT"&&k.tagName!=="STYLE"&&!k.matches("nav,.sd-next,.sd-see,section.sd-next,section.sd-see"))cur.body.push(k);
      else if(cur&&(k.matches("nav,.sd-next,.sd-see")))cur=null;
    });
    var hash=location.hash?document.getElementById(location.hash.slice(1)):null,first=true;
    groups.forEach(function(g){
      if(!g.body.length||g.h.closest("details"))return;
      var d=document.createElement("details"),s=document.createElement("summary"),b=document.createElement("div");
      d.className="sd-m-fold";b.className="sd-m-body";
      g.h.parentNode.insertBefore(d,g.h);s.appendChild(g.h);d.appendChild(s);g.body.forEach(function(n){b.appendChild(n);});d.appendChild(b);
      if(first){d.open=true;first=false;}
      if(hash&&(d.contains(hash)))d.open=true;
    });
    window.addEventListener("beforeprint",function(){Array.prototype.forEach.call(document.querySelectorAll("details.sd-m-fold"),function(x){x.open=true;});});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* Mobile : sur les simulateurs, l'outil reste visible et les textes d'explication qui le suivent se replient */
(function(){
  function go(){
    if(!window.matchMedia||!window.matchMedia("(max-width:640px)").matches)return;
    var calc=document.querySelector("main section.calculator");
    if(!calc||calc.hasAttribute("data-nofold"))return;
    var n=calc.nextElementSibling,list=[];
    while(n){if(n.tagName==="SECTION"&&n.classList.contains("info-section")&&!n.classList.contains("sd-fold")&&n.querySelector(":scope>h2"))list.push(n);n=n.nextElementSibling;}
    list.forEach(function(s){
      var h=s.querySelector(":scope>h2"),d=document.createElement("details"),sm=document.createElement("summary"),b=document.createElement("div");
      d.className="sd-m-fold";b.className="sd-m-body";
      s.parentNode.insertBefore(d,s);sm.appendChild(h);d.appendChild(sm);
      while(s.firstChild)b.appendChild(s.firstChild);d.appendChild(b);s.remove();
      if(s.classList.contains("sd-know"))d.open=true;
      var id=s.id;if(id){d.id=id;if(location.hash==="#"+id)d.open=true;}
    });
    window.addEventListener("beforeprint",function(){Array.prototype.forEach.call(document.querySelectorAll("details.sd-m-fold"),function(x){x.open=true;});});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* Mobile : page des aides, chaque rubrique devient un accordéon */
(function(){
  function go(){
    if(!window.matchMedia||!window.matchMedia("(max-width:640px)").matches)return;
    var secs=Array.prototype.slice.call(document.querySelectorAll("article .ad-sec"));
    secs.forEach(function(s,i){
      var h=s.querySelector(":scope>h2");if(!h||s.closest("details"))return;
      var d=document.createElement("details"),sm=document.createElement("summary"),b=document.createElement("div");
      d.className="sd-m-fold";b.className="sd-m-body";d.id=s.id;
      if(s.getAttribute("style"))d.setAttribute("style",s.getAttribute("style"));
      s.parentNode.insertBefore(d,s);sm.appendChild(h);d.appendChild(sm);
      while(s.firstChild)b.appendChild(s.firstChild);d.appendChild(b);s.remove();
      if(i===0||location.hash==="#"+d.id)d.open=true;
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* Mobile : barre « Suite » fixe avec le prochain clic pertinent (apparaît après un peu de lecture, fermable) */
(function(){
  function go(){
    if(!window.matchMedia||!window.matchMedia("(max-width:640px)").matches)return;
    if(location.pathname==="/"||document.getElementById("sd-suite"))return;
    try{if(sessionStorage.getItem("sd-suite-x")==="1")return;}catch(e){}
    var a=document.querySelector("main .sd-next-list li:not(.here) a")||document.querySelector("main .rel-links a")||document.querySelector("main .sd-see-grid a");
    if(!a)return;
    var s=a.querySelector("strong"),label=((s&&s.textContent)||a.textContent||"").replace(/\s+/g," ").trim();
    if(!label||label.length>60)return;
    var bar=document.createElement("div");bar.id="sd-suite";bar.setAttribute("role","complementary");bar.setAttribute("aria-label","Suite de la lecture");bar.hidden=true;
    var l=document.createElement("a");l.href=a.getAttribute("href");l.innerHTML='<small>Suite</small><span></span>';l.querySelector("span").textContent=label;
    var x=document.createElement("button");x.type="button";x.setAttribute("aria-label","Fermer la suggestion");x.textContent="×";
    bar.appendChild(l);bar.appendChild(x);document.body.appendChild(bar);
    x.addEventListener("click",function(){bar.hidden=true;document.body.classList.remove("sd-has-bar");try{sessionStorage.setItem("sd-suite-x","1");}catch(e){}});
    var shown=false;
    function chk(){if(bar.dataset.closed)return;var y=window.scrollY||0,h=document.documentElement.scrollHeight-window.innerHeight;var on=y>400&&y<h-200;
      try{if(sessionStorage.getItem("sd-suite-x")==="1")on=false;}catch(e){}
      if(on!==shown){shown=on;bar.hidden=!on;document.body.classList.toggle("sd-has-bar",on);}}
    window.addEventListener("scroll",chk,{passive:true});chk();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* Tableaux : étiquette de colonne sur chaque cellule (lecture mobile) */
(function(){function go(){try{[].forEach.call(document.querySelectorAll("table.sd-table"),function(t){var h=[].map.call(t.querySelectorAll("thead th"),function(x){return x.textContent.trim()});if(!h.length)return;[].forEach.call(t.querySelectorAll("tbody tr"),function(r){[].forEach.call(r.children,function(c,i){if(i>0&&c.tagName==="TD"&&!c.hasAttribute("data-label")&&h[i])c.setAttribute("data-label",h[i])})})})}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();

/* L'outil d'abord : bloc « À savoir » replié, parcours sous l'outil */
(function(){function go(){try{var c=document.querySelector("main>section.calculator");if(!c)return;document.body.classList.add("sd-tool");
var n=[].filter.call(c.querySelectorAll(":scope>div.intro-note"),function(e){return !e.id&&/^\s*À savoir/.test(e.textContent)})[0];if(n&&!n.closest("details")){var d=document.createElement("details");d.className="sd-savoir";var s=document.createElement("summary");s.textContent="À savoir avant de calculer";d.appendChild(s);n.parentNode.insertBefore(d,n);n.className="";d.appendChild(n)}
var l=document.querySelector("main>nav.sd-line");if(l&&c.nextSibling)c.parentNode.insertBefore(l,c.nextSibling)}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();

/* Mesure de l'orientation (Plausible, sans donnée personnelle) */
(function(){
  function ev(n,p){try{if(window.plausible)window.plausible(n,{props:p||{}});}catch(e){}}
  document.addEventListener("click",function(e){
    var t=e.target.closest&&e.target.closest("label.sd-tab,.sd-panel a,.sd-top a,.sd-start-list a,.sd-more>summary,.sd-goal-all a");
    if(!t)return;
    if(t.matches("label.sd-tab"))ev("Objectif",{objectif:(t.querySelector("strong")||{}).textContent||""});
    else if(t.matches(".sd-panel a,.sd-goal-all a")){var pn=t.closest(".sd-panel");ev("Situation",{objectif:(pn&&pn.getAttribute("aria-label"))||"",cible:(t.getAttribute("href")||"").slice(0,80)});}
    else if(t.matches(".sd-top a"))ev("Raccourci",{cible:(t.getAttribute("href")||"").slice(0,80)});
    else if(t.matches(".sd-start-list a"))ev("Les plus demandés",{page:location.pathname,cible:(t.getAttribute("href")||"").slice(0,80)});
    else if(t.matches(".sd-more>summary")){if(!(t.parentNode&&t.parentNode.open))ev("Catalogue",{page:location.pathname});}
  },true);
  var sent=false;
  document.addEventListener("input",function(e){var q=e.target;if(q&&q.id==="site-q"&&!sent&&q.value.length>2){sent=true;ev("Recherche",{page:location.pathname});}},true);
})();

/* Visiteur qui revient : derniers outils consultés, stockés uniquement dans ce navigateur (aucun envoi). */
(function(){
"use strict";
var K="sd-recents-v1",MAX=4,p=location.pathname;
function rd(){try{var a=JSON.parse(localStorage.getItem(K)||"[]");return Array.isArray(a)?a:[];}catch(e){return[];}}
function wr(a){try{localStorage.setItem(K,JSON.stringify(a));}catch(e){}}
function run(){
if(/^\/(simulateur-[a-z0-9-]+|generateur-[a-z0-9-]+|faire-le-point-reconversion)\/$/.test(p)){
  var h=document.querySelector("h1"),t=h?h.textContent.replace(/\s+/g," ").trim():"";
  if(t&&t.length<90){var a=rd().filter(function(x){return x.u!==p;});a.unshift({u:p,t:t});wr(a.slice(0,MAX));}
}
if(p==="/"||p==="/index.html"){
  var a2=rd(),sec=document.getElementById("objectifs");
  if(a2.length&&sec&&!document.getElementById("sd-recents")){
    var d=document.createElement("section");d.className="sd-recents";d.id="sd-recents";d.setAttribute("aria-labelledby","sd-recents-t");
    var h2=document.createElement("h2");h2.id="sd-recents-t";h2.textContent="Reprendre là où vous en étiez";d.appendChild(h2);
    var ul=document.createElement("ul");
    a2.forEach(function(x){if(typeof x.u!=="string"||x.u.charAt(0)!=="/"||x.u.indexOf("//")===0)return;var li=document.createElement("li"),l=document.createElement("a");l.href=x.u;l.textContent=String(x.t);li.appendChild(l);ul.appendChild(li);});
    var b=document.createElement("button");b.type="button";b.className="sd-recents-x";b.textContent="Effacer cette liste";
    b.addEventListener("click",function(){try{localStorage.removeItem(K);}catch(e){}d.remove();});
    d.appendChild(ul);d.appendChild(b);sec.parentNode.insertBefore(d,sec);
  }
}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();

/* Guides : barre de progression de lecture, temps de lecture et sommaire cliquable */
(function(){
  function run(){
    try{
      if(!/^\/guides\/[^\/]+\/?$/.test(location.pathname)) return;
      var art=document.querySelector("main article"); if(!art||art.getAttribute("data-sd-toc")) return;
      art.setAttribute("data-sd-toc","1");
      var bar=document.createElement("div"); bar.className="sd-progress"; bar.setAttribute("aria-hidden","true");
      var fill=document.createElement("i"); bar.appendChild(fill); document.body.appendChild(bar);
      var tick=false;
      function upd(){tick=false;var r=art.getBoundingClientRect(),h=art.offsetHeight-window.innerHeight*0.6,p=h>0?Math.min(1,Math.max(0,-r.top/h)):0;fill.style.transform="scaleX("+p+")"}
      window.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
      var hs=[].slice.call(art.querySelectorAll("h2")).filter(function(h){return h.id!=="sd-next-t"&&!/^(Guides li|À lire aussi|Voir aussi)/i.test(h.textContent.trim())&&!h.closest(".sd-next,.rel-links,.sd-fold")||(h.closest(".sd-fold")&&false)});
      hs=hs.filter(function(h){return !h.closest(".sd-next")});
      var words=(art.textContent||"").trim().split(/\s+/).length, min=Math.max(1,Math.round(words/220));
      if(hs.length<3) return;
      var first=hs[0]; var nav=document.createElement("nav"); nav.className="sd-toc"; nav.setAttribute("aria-label","Dans cet article");
      var t=document.createElement("div"); t.className="sd-toc-h"; t.innerHTML="<strong>Dans cet article</strong><span>"+min+" min de lecture</span>"; nav.appendChild(t);
      var ul=document.createElement("div"); ul.className="sd-toc-l";
      hs.forEach(function(h,i){
        if(!h.id) h.id="sd-s"+(i+1);
        var a=document.createElement("a"); a.href="#"+h.id; a.textContent=h.textContent.replace(/^\s*\d+\s*/,"").trim(); ul.appendChild(a);
      });
      nav.appendChild(ul); var anc=first.closest("details.sd-m-fold")||first; anc.parentNode.insertBefore(nav,anc);
      ul.addEventListener("click",function(ev){var a=ev.target.closest("a");if(!a)return;var t=document.getElementById(a.getAttribute("href").slice(1)),d=t&&t.closest("details.sd-m-fold");if(d&&!d.open)d.open=true});
      try{ /* sections en cartes */
        var kids=[].slice.call(art.children),cur=null,idx=0;
        kids.forEach(function(k){
          if(k.tagName==="H2"){idx++;cur=document.createElement("section");cur.className="sd-sec sd-sec-"+((idx-1)%4);art.insertBefore(cur,k);cur.appendChild(k);return}
          if(!cur) return;
          if(k.tagName==="SECTION"&&!k.classList.contains("sd-sec")||k.classList.contains("sd-next")){cur=null;return}
          cur.appendChild(k);
        });
      }catch(e){}

      if("IntersectionObserver" in window){
        var links=[].slice.call(ul.children),map={};hs.forEach(function(h,i){map[h.id]=links[i]});
        var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.remove("on")});map[e.target.id].classList.add("on")}})},{rootMargin:"-15% 0px -70% 0px"});
        hs.forEach(function(h){io.observe(h)});
      }
    }catch(e){}
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",run); else run();
})();

/* Modèles de lettres : rappel sur l'envoi en recommandé en ligne (La Poste) */
(function(){
  function go(){try{
    if(!/^\/modele-lettre-[^\/]+\/?$/.test(location.pathname))return;
    var box=document.querySelector(".lt-faq");
    if(!box||document.getElementById("sd-lre"))return;
    var d=document.createElement("section");d.id="sd-lre";d.className="lt-box";
    d.innerHTML='<h2>Envoyer en recommandé sans aller à La Poste</h2>'+
      '<p>La Poste propose la <a href="https://www.laposte.fr/lettre-recommandee" target="_blank" rel="noopener noreferrer">lettre recommandée en ligne</a> : vous l\'envoyez en ligne, sans vous déplacer. Vous pouvez y ajouter un avis de réception numérique, que La Poste présente comme ayant la même valeur juridique qu\'un avis de réception classique ; il reste consultable un an dans votre espace client (<a href="https://aide.laposte.fr/kb/fr/la-lettre-recommandee-en-ligne-535074" target="_blank" rel="noopener noreferrer">page d\'aide de La Poste</a>).</p>'+
      '<p class="note">Les tarifs sont affichés sur le site de La Poste. Pour une démarche officielle, vérifiez que l\'envoi en ligne est accepté : en cas de doute, un recommandé déposé au guichet reste valable.</p>';
    box.parentNode.insertBefore(d,box.nextSibling);
  }catch(e){}}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* Badge UNIKT en pied de page (décision du 2027-01-01) : code fourni par UNIKT, inséré tel quel,
   aligné avec les liens du footer commun à toutes les pages. */
(function(){
  function go(){
    try{
      var f=document.querySelector("footer");if(!f||document.querySelector("[data-unikt-badge]"))return;
      var d=document.createElement("div");d.className="sd-unikt";
      d.innerHTML='<a href="https://unikt.fr/startups/simudroit?utm_source=badge&utm_content=recognition" target="_blank" rel="noopener" data-unikt-badge="verified">\n  <img src="https://unikt.fr/api/public/badge/simudroit.svg?v=3&kind=recognition&theme=light&format=standard" alt="SimuDroit — UNIKT" width="180" height="54" loading="lazy" />\n</a>';
      var host=f.querySelector(".footer-inner")||f.querySelector(".foot-links");
      if(host){host.appendChild(d);return;}
      var ps=f.querySelectorAll(":scope>p");
      if(ps.length>1){f.insertBefore(d,ps[ps.length-1]);}else{f.appendChild(d);}
    }catch(e){}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* Illustrations des en-têtes (2027-01-01, v2) : une vignette maison par grande
   famille (assets/illustrations/), purement décorative (alt vide, aria-hidden),
   visible mobile et desktop (styles .sd-illus dans signature.css).
   Guides anciens : le bandeau coloré est remplacé par le bandeau crème de la
   famille, même emplacement. Autres en-têtes (guides fiche, aides, hubs,
   simulateurs, comparateur, intégrer, CV, lettres) : vignette en haut à droite
   sur desktop, bandeau en bas de l'en-tête sur mobile. */
(function(){
  function famille(slug){
    var regles=[
      ["litiges",/litige|prud|tribunal|contentieux|contestation|harcelement|mise-en-demeure|juridictionnelle|avocat|mediation|conciliation/],
      ["cv",/generateur-cv|\bcv\b|candidature|entretien-embauche|lettre-motivation/],
      ["lettres",/modele-lettre|modeles-de-lettres|lettre-/],
      ["epargne",/epargne|livret|assurance-vie|pea|bourse|placement|surendettement|budget-mensuel|rentabilite-locative|dossier-pret|pret-immobilier|credit/],
      ["logement",/apl|logement|loyer|hebergement|bail|locataire|habitation|expulsion|cheque-energie|visale|quittance/],
      ["impots",/impot|fiscal|taxe|tva|cfe|acre|donation|succession|prelevement|budget-2027|ce-qui-change|independant|auto-entrepreneur|micro|urssaf|cotisation|devis|facture|commerce|creation|statut/],
      ["retraite",/retraite|agirc|arrco|reversion|aspa/],
      ["famille",/maternite|paternite|naissance|enfant|famille|parental|adoption|garde|conge|maladie|accident-du-travail|invalidite|aah|aeeh|ajpa|apa|ars|asf|cmg|rqth|handicap|sante|complementaire/],
      ["chomage",/chomage|france-travail|ass-allocation|rsa|prime-d-activite|bourse-sur-criteres/],
      ["salaire",/salaire|smic|paie|brut|heures-sup|gratification|remuneration|prime|fonctionnaire|point-indice|frais-kilometriques/],
      ["rupture",/licenciement|rupture|demission|preavis|contrat|cdd|periode-essai|solde-de-tout|anciennete|abandon-de-poste|entretien-prealable|teletravail|temps-partiel|formation|reconversion|stage|apprenti|emploi|travail|entreprise|salarie|employeur|embauche|infirmier|artisan|metier|parcours|comparer/]
    ];
    for(var i=0;i<regles.length;i++){if(regles[i][1].test(slug))return regles[i][0];}
    return "aides";
  }
  window.__sdFamille=famille; /* réutilisée par les illustrations v3 ci-dessous */
  function go(){
    try{
      var path=location.pathname;
      if(path==="/"||path==="/simulateurs/")return; /* accueil et liste : illustrations.css */
      var slug=path.replace(/^\/|\/$/g,"");
      var fam;
      if(slug==="guides")fam="cv";
      else if(slug==="aides")fam="aides";
      else if(slug==="integrer")fam="rupture";
      else if(slug==="salaires"||slug==="salaire-brut-net")fam="salaire";
      else fam=famille(slug);
      var bandeau=document.querySelector("img.gd-hero");
      if(bandeau){bandeau.src="/assets/illustrations/"+fam+"-bandeau.svg";bandeau.alt="";bandeau.setAttribute("aria-hidden","true");bandeau.style.filter="none";return;}
      var hero=document.querySelector(".fiche-hero")||document.querySelector("section.hero:not(.hero-simple)");
      if(hero&&!hero.querySelector(".sd-illus")){
        var img=document.createElement("img");
        img.className="sd-illus";img.alt="";img.setAttribute("aria-hidden","true");
        img.width=176;img.height=117;img.decoding="async";
        img.src="/assets/illustrations/"+fam+".svg";
        img.srcset="/assets/illustrations/"+fam+".svg 240w,/assets/illustrations/"+fam+"-bandeau.svg 960w";
        img.sizes="(max-width:760px) 100vw,176px";
        hero.appendChild(img);
      }
    }catch(e){}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* Illustrations v3 (2027-01-01) : le corps des pages aussi, pas seulement les
   en-têtes. Bandeaux décoratifs avant les sections clés (FAQ, sources, étapes,
   délais, calcul…), vignette dans l'encadré « À retenir », vignette graphique
   dans la zone résultat des simulateurs, frise confiance en bas d'accueil,
   loupe sur la 404. Purement décoratif : alt vide, aria-hidden, lazy, tailles
   fixes (styles .sd-band/.sd-note-illus/.sd-result-illus/.sd-frise dans
   signature.css). Plafond : 3 bandeaux par page, espacés, jamais dans le
   formulaire ni collés à l'en-tête illustré. */
(function(){
  var VARIANTES={rupture:"rupture-2",salaire:"salaire-2",famille:"famille-2",
    retraite:"retraite-2",chomage:"chomage-2",impots:"impots-2",aides:"aides-2",
    logement:"maison",epargne:"euro",litiges:"document",cv:"document",lettres:"document"};
  function motifSection(t){
    t=t.toLowerCase();
    if(/questions fréquentes|faq|questions/.test(t))return "question";
    if(/sources|textes de référence|d'où viennent|règles|méthode/.test(t))return "bouclier";
    if(/checklist|étapes|démarche|comment faire|comment demander|comment réagir|procédure|parcours/.test(t))return "parcours";
    if(/délai|date|calendrier|échéance|quand|durée|préavis/.test(t))return "calendrier";
    if(/exemple/.test(t))return "euro";
    if(/calcul|montant|combien|barème|taux/.test(t))return "calculatrice";
    if(/lettre|document|dossier|pièces|justificatif|codes à copier/.test(t))return "document";
    if(/attention|à savoir|risque|vigilance/.test(t))return "horloge";
    if(/pourquoi|confiance|garantie/.test(t))return "bouclier";
    if(/aperçu|résultat|compar/.test(t))return "graphique";
    if(/voir aussi|aller plus loin|ensuite|utiliser le simulateur|autres/.test(t))return "parcours";
    return null;
  }
  function img(cls,src,w,h){
    var i=document.createElement("img");
    i.className=cls;i.alt="";i.setAttribute("aria-hidden","true");
    i.width=w;i.height=h;i.loading="lazy";i.decoding="async";i.src=src;
    return i;
  }
  function go(){
    try{
      var path=location.pathname;
      var slug=path.replace(/^\/|\/$/g,"");
      var fam=(window.__sdFamille||function(){return "aides";})(slug);
      var main=document.querySelector("main")||document.body;
      /* 404 : loupe en bandeau sous l'intro */
      if(/404/.test(path)){
        var intro=main.querySelector(".intro")||main.querySelector("h1");
        if(intro)intro.after(img("sd-band sd-band-404","/assets/illustrations/loupe-bandeau.svg",960,190));
        return;
      }
      /* Accueil : frise confiance/sources avant le pied de page */
      if(path==="/"){
        var foot=document.querySelector("footer");
        if(foot&&!document.querySelector(".sd-frise")){
          var fr=document.createElement("div");
          fr.className="sd-frise";fr.setAttribute("aria-hidden","true");
          ["bouclier","document","calculatrice"].forEach(function(m){
            fr.appendChild(img("sd-v3","/assets/illustrations/"+m+".svg",240,160));
          });
          foot.before(fr);
        }
        return;
      }
      if(path==="/simulateurs/"||path==="/guides/"||path==="/aides/")return; /* listes : cartes déjà illustrées, hauteurs comptées */
      /* Encadré « À retenir » : vignette de la famille, variante si elle existe */
      var notes=main.querySelectorAll("p.note");
      for(var n=0;n<notes.length;n++){
        if(/à retenir/i.test(notes[n].textContent)&&!notes[n].querySelector(".sd-note-illus")){
          var m=VARIANTES[fam]||fam;
          notes[n].prepend(img("sd-note-illus","/assets/illustrations/"+m+".svg",240,160));
          break;
        }
      }
      /* Comparateur avant calcul : frise démission/rupture/licenciement */
      var cmp=main.querySelector("#cmp");
      if(cmp&&!main.querySelector(".sd-cmp-vide")){
        var fr2=document.createElement("div");
        fr2.className="sd-cmp-vide";fr2.setAttribute("aria-hidden","true");
        ["demission","rupture","licenciement"].forEach(function(m){
          fr2.appendChild(img("sd-v3","/assets/illustrations/"+m+".svg",240,160));
        });
        cmp.closest(".result").before(fr2);
      }
      /* Zone résultat des simulateurs : graphique discret, hors comparateur */
      var res=main.querySelector(".calculator .result")||main.querySelector(".result");
      if(res&&!res.querySelector("#cmp")&&!res.querySelector(".sd-result-illus")){
        res.prepend(img("sd-result-illus","/assets/illustrations/graphique.svg",240,160));
      }
      /* Bandeaux de sections clés, 3 maximum, espacés d'au moins 850 px */
      var h2s=main.querySelectorAll("h2"),poses=0,dernierY=-1e9;
      for(var i=0;i<h2s.length&&poses<3;i++){
        var h=h2s[i];
        if(h.closest(".fiche-hero,section.hero,.calculator,footer,nav,.sd-explore"))continue;
        var motif=motifSection(h.textContent||"");
        if(!motif)continue;
        var y=h.getBoundingClientRect().top+window.scrollY;
        if(y<620&&motif!=="question"&&motif!=="bouclier")continue; /* trop près de l'en-tête illustré */
        if(y-dernierY<850)continue;
        var band=img("sd-band sd-band-"+motif,"/assets/illustrations/"+motif+"-bandeau.svg",960,190);
        /* mobile : sections pliées en details>summary (flex) — bandeau avant le pli */
        var pli=h.closest("summary")?h.closest("details"):null;
        (pli||h).before(band);poses++;dernierY=y;
      }
    }catch(e){}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* Shell UX global : recherche partout, navigation épurée, confiance (ux.js) */
(function(){try{var s=document.createElement("script");s.src="/assets/ux.js";s.defer=true;document.head.appendChild(s);}catch(e){}})();

/* Impression/PDF : ouvrir les sections repliées pour que le contenu imprimé
   soit complet, puis les refermer. */
(function(){
  window.addEventListener("beforeprint",function(){
    document.querySelectorAll("details:not([open])").forEach(function(d){d.setAttribute("data-sd-print-open","1");d.open=true;});
  });
  window.addEventListener("afterprint",function(){
    document.querySelectorAll("details[data-sd-print-open]").forEach(function(d){d.open=false;d.removeAttribute("data-sd-print-open");});
  });
})();

/* Clavier mobile ouvert : la barre basse ne doit pas masquer le champ ni le bouton. */
(function(){function on(){document.body.classList.add("sd-kbd")}function off(){document.body.classList.remove("sd-kbd")}
document.addEventListener("focusin",function(e){var t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"))on()});
document.addEventListener("focusout",function(){setTimeout(off,120)});
if(window.visualViewport){var base=window.visualViewport.height;window.visualViewport.addEventListener("resize",function(){var h=window.visualViewport.height;if(h<base-120)on();else{off();base=Math.max(base,h)}})}})();
