/* SimuDroit : affiliation encadrée, inactive tant qu'aucune offre n'est configurée.
 *
 * Règles validées le 1er janvier 2027, à ne pas contourner :
 * - encadré toujours étiqueté « Publicité — lien affilié » ;
 * - uniquement des pages employeur / RH et indépendant, jamais les pages
 *   salarié sensibles (rupture, licenciement, chômage, aides) ;
 * - aucun lien affilié réel tant que le compte d'affiliation et le statut
 *   d'encaissement ne sont pas confirmés ;
 * - consentement préalable (CNIL, article 82 de la loi Informatique et
 *   Libertés) : les traceurs d'affiliation ne sont pas exemptés, donc aucun
 *   lien suivi n'est affiché, aucun cookie n'est déposé et aucun script
 *   tiers n'est chargé avant un choix explicite. Le refus est aussi simple
 *   que l'acceptation et donne accès au lien direct sans suivi quand il est
 *   renseigné. Le choix est mémorisé 6 mois dans le navigateur
 *   (clé « sd-affiliation-consent ») et retirable à tout moment.
 *
 * Pour activer une offre, une fois le compte et le statut confirmés :
 * 1. mettre à jour les mentions légales (section Transparence) et la
 *    politique de confidentialité avec le nom du partenaire ;
 * 2. ajouter une entrée ci-dessous, par exemple :
 *    "hub-independants": {
 *      titre: "Nom du service",
 *      texte: "Description factuelle, sans promesse de résultat.",
 *      cta: "Découvrir le service",
 *      urlSuivie: "lien traqué fourni par la plateforme d'affiliation",
 *      urlDirecte: "adresse du service sans paramètre de suivi"
 *    }
 * Les emplacements sont les éléments [data-sd-pub] des pages concernées.
 */
window.SD_AFFILIATION = {};

(function () {
  "use strict";
  var CLE = "sd-affiliation-consent";
  var DUREE_MS = 6 * 30 * 24 * 60 * 60 * 1000; // 6 mois, recommandation CNIL

  function lireChoix() {
    try {
      var brut = localStorage.getItem(CLE);
      if (!brut) return null;
      var choix = JSON.parse(brut);
      if (!choix || (choix.choix !== "accepte" && choix.choix !== "refuse")) return null;
      if (!choix.date || Date.now() - choix.date > DUREE_MS) return null;
      return choix.choix;
    } catch (e) { return null; }
  }
  function enregistrerChoix(choix) {
    try {
      if (choix) localStorage.setItem(CLE, JSON.stringify({ choix: choix, date: Date.now() }));
      else localStorage.removeItem(CLE);
    } catch (e) {}
  }
  function el(tag, classe, texte) {
    var n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texte) n.textContent = texte;
    return n;
  }
  function bouton(texte, classe, action) {
    var b = el("button", classe, texte);
    b.type = "button";
    b.addEventListener("click", action);
    return b;
  }
  function lien(texte, href, suivi) {
    var a = el("a", "sd-pub-btn", texte);
    a.href = href;
    a.target = "_blank";
    a.rel = suivi ? "sponsored nofollow noopener" : "sponsored nofollow noopener";
    return a;
  }
  function modifierChoix(zone) {
    var p = el("p", "sd-pub-choix");
    p.appendChild(bouton("Modifier mon choix sur les liens affiliés", "", function () {
      enregistrerChoix(null);
      toutRendre();
    }));
    zone.appendChild(p);
  }

  function rendreEmplacement(zone) {
    var offre = (window.SD_AFFILIATION || {})[zone.getAttribute("data-sd-pub")];
    zone.textContent = "";
    if (!offre || !offre.urlSuivie) { zone.hidden = true; return; }
    zone.hidden = false;
    var boite = el("aside", "sd-pub");
    boite.setAttribute("aria-label", "Publicité, lien affilié");
    boite.appendChild(el("p", "sd-pub-label", "Publicité — lien affilié"));
    if (offre.titre) boite.appendChild(el("h3", "", offre.titre));
    if (offre.texte) boite.appendChild(el("p", "", offre.texte));
    var choix = lireChoix();
    var actions = el("div", "sd-pub-actions");
    if (choix === "accepte") {
      actions.appendChild(lien(offre.cta || "Voir l'offre du partenaire", offre.urlSuivie, true));
      boite.appendChild(actions);
      boite.appendChild(el("p", "sd-pub-note",
        "Si vous souscrivez via ce lien, SimuDroit peut percevoir une commission, sans surcoût pour vous. Le partenaire peut déposer un cookie pour attribuer cette commission."));
      modifierChoix(boite);
    } else if (choix === "refuse") {
      if (offre.urlDirecte) actions.appendChild(lien(offre.cta || "Voir le site du partenaire", offre.urlDirecte, false));
      if (actions.childNodes.length) boite.appendChild(actions);
      boite.appendChild(el("p", "sd-pub-note",
        offre.urlDirecte
          ? "Vous avez refusé le suivi d'affiliation : ce lien direct ne dépose pas de cookie d'affiliation et ne rémunère pas SimuDroit."
          : "Vous avez refusé le suivi d'affiliation : aucun lien suivi ne vous est proposé."));
      modifierChoix(boite);
    } else {
      boite.appendChild(el("p", "sd-pub-note",
        "Ce lien partenaire peut rémunérer SimuDroit par une commission, sans surcoût pour vous, grâce à un cookie déposé chez le partenaire. Rien n'est déposé avant votre choix."));
      actions.appendChild(bouton("Accepter le suivi d'affiliation", "sd-pub-btn", function () {
        enregistrerChoix("accepte"); toutRendre();
      }));
      actions.appendChild(bouton("Refuser", "sd-pub-btn sd-pub-btn-refus", function () {
        enregistrerChoix("refuse"); toutRendre();
      }));
      boite.appendChild(actions);
      var p = el("p", "sd-pub-choix");
      var a = el("a", "", "En savoir plus sur la publicité et les cookies");
      a.href = "/confidentialite/#publicite-affiliation";
      p.appendChild(a);
      boite.appendChild(p);
    }
    zone.appendChild(boite);
  }

  function rendreControles(zone) {
    zone.textContent = "";
    var boite = el("div", "sd-consent");
    var choix = lireChoix();
    boite.appendChild(el("p", "",
      choix === "accepte" ? "Votre choix actuel : vous acceptez le suivi d'affiliation (mémorisé 6 mois)."
      : choix === "refuse" ? "Votre choix actuel : vous refusez le suivi d'affiliation (mémorisé 6 mois)."
      : "Vous n'avez pas encore fait de choix. Aucun lien affilié n'est actif à ce jour ; votre choix s'appliquera si des encadrés publicitaires sont activés."));
    var actions = el("div", "sd-pub-actions");
    actions.appendChild(bouton("Accepter le suivi d'affiliation", "sd-pub-btn", function () {
      enregistrerChoix("accepte"); toutRendre();
    }));
    actions.appendChild(bouton("Refuser", "sd-pub-btn sd-pub-btn-refus", function () {
      enregistrerChoix("refuse"); toutRendre();
    }));
    if (choix) actions.appendChild(bouton("Effacer mon choix", "sd-pub-btn sd-pub-btn-refus", function () {
      enregistrerChoix(null); toutRendre();
    }));
    boite.appendChild(actions);
    zone.appendChild(boite);
  }

  function toutRendre() {
    var i, zones = document.querySelectorAll("[data-sd-pub]");
    for (i = 0; i < zones.length; i++) rendreEmplacement(zones[i]);
    zones = document.querySelectorAll("[data-sd-consent]");
    for (i = 0; i < zones.length; i++) rendreControles(zones[i]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", toutRendre);
  else toutRendre();
})();
