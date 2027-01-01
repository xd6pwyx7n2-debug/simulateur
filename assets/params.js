/* SimuDroit — paramètres de calcul 2027 (source unique).
 *
 * À modifier ICI uniquement lors de chaque revalorisation officielle,
 * puis lancer les tests : python tests/run.py
 *
 * Chaque bloc indique la date d'effet et la source officielle.
 * Après modification : mettre à jour aussi methode-et-sources/ si besoin
 * et le champ « verifie » ci-dessous.
 */
window.SD_PARAMS = {
  verifie: "2026-10-17",
  activitePartielle: {          // Service-Public (entreprendre.service-public.gouv.fr R15061, vérifiée le 1er déc. 2026)
    taux: 0.60, plancherHoraire: 9.90, plafondHoraire: 33.78
  },
  donation: {                   // Service-Public F14203 (vérifiée 13 mai 2026) et impots.gouv.fr « Calcul et paiement des droits »
    handicap: 159325,
    donFamilial: { montant: 31865, liens: ["enfant", "petit", "arriere", "neveu"] },
    liens: {
      enfant: { abattement: 100000, bareme: "directe" }, petit: { abattement: 31865, bareme: "directe" },
      arriere: { abattement: 5310, bareme: "directe" }, conjoint: { abattement: 80724, bareme: "conjoint" },
      parent: { abattement: 100000, bareme: "directe" }, frere: { abattement: 15932, bareme: "frere" },
      neveu: { abattement: 7967, bareme: "neveu" }, parent4: { abattement: 0, bareme: "p55" }, autre: { abattement: 0, bareme: "p60" }
    },
    baremes: {
      directe: [[8072, 0.05], [12109, 0.10], [15932, 0.15], [552324, 0.20], [902838, 0.30], [1805677, 0.40], [1e15, 0.45]],
      conjoint: [[8072, 0.05], [15932, 0.10], [31865, 0.15], [552324, 0.20], [902838, 0.30], [1805677, 0.40], [1e15, 0.45]],
      frere: [[24430, 0.35], [1e15, 0.45]], neveu: [[1e15, 0.55]], p55: [[1e15, 0.55]], p60: [[1e15, 0.60]]
    }
  },
  agirc: {                      // Service-Public F15396 (vérifiée 1er nov. 2026) ; La finance pour tous (19/10/2026) : +1,4 % au 1er nov. 2026
    plafondT1: 48900, plafondT2: 391200,
    cs1: 0.0315, ce1: 0.0472, cs2: 0.0864, ce2: 0.1295,
    tauxPts1: 0.062, tauxPts2: 0.17,
    valeurAchat: 20.1877,       // salaire de référence 2026
    valeurService: 1.4587       // valeur du point depuis le 1er novembre 2026
  },
  smic: {                       // décret n° 2026-1082 du 25 novembre 2026, en vigueur depuis le 1er décembre 2026 (+1,6 %)
    depuis: "2026-12-01",
    horaire: 12.51,             // vie-publique.fr (communiqué du 17/12/2026)
    brutMensuel35h: 1897.35,    // 12,51 x 151,67 h
    netMensuel35h: 1501.94      // info.gouv.fr « Ce qui change en décembre 2026 »
  },
  fonctionPublique: {          // point d'indice inchangé depuis le 1er juillet 2023 (CDG 33, juin 2026)
    depuis: "2023-07-01",
    pointAnnuel: 59.0734,       // valeur annuelle du point ; mensuel = IM x 59,0734 / 12
    imPlancher: 366,            // minimum de traitement (depuis le 1er janvier 2024)
    plafondFinContrat: 3794.70  // plafond mensuel brut de l'indemnité de fin de contrat des contractuels (Service-Public F1606, vérifiée le 1er décembre 2026) ; proratisé selon la quotité de travail
  },
  pmss: 4075,                   // plafond mensuel de la Sécurité sociale 2027 (arrêté du 18 novembre 2026, JO du 28 novembre) ; PASS 48 900 €
  ijMaladie: {                  // ameli.fr / Service-Public : salaire plafonne a 1,4 SMIC, SMIC du dernier jour du mois precedent l'arret
    depuis: "2027-01-01",       // arrets debutant a partir du 1er janvier 2027 (SMIC 12,51 EUR depuis le 1er decembre 2026, decret n. 2026-1082)
    plafondSalaire: 2656.29,    // 1,4 x 1 897,35 EUR
    maxJour: 43.67,             // 2 656,29 x 3 / 91,25 x 50 %
    carenceJours: 3
  },
  ijIndependant: {              // ameli.fr (artisan/commerçant, micro-entrepreneur), au 1er janvier 2026
    depuis: "2026-01-01",
    pass: 48900,                // plafond du revenu pris en compte (1 PASS)
    maxJour: 66.99,             // 48 900 / 730
    seuilRaam: 4582,            // 10 % du PASS moyen : en dessous, indemnité nulle (arrêts débutant en 2026)
    carenceJours: 3,
    affiliationMois: 12,
    abattement: { vente: 0.71, prestations: 0.50, bnc: 0.34 }
  },
  microEntrepreneur: {         // economie.gouv.fr (pages du 06/03/2026 et du 01/04/2026), taux à compter du 1er janvier 2026
    depuis: "2026-01-01",
    taux: { vente: 0.123, prestations: 0.212, bnc: 0.256, cipav: 0.232 },   // cotisations sociales sur le chiffre d'affaires
    vl:   { vente: 0.01,  prestations: 0.017, bnc: 0.022, cipav: 0.022 }    // versement libératoire de l'impôt sur le revenu
  },
  congeIndependant: {          // ameli.fr, maternité et paternité des indépendants, au 1er janvier 2026
    depuis: "2026-01-01",
    ijForfaitJour: 66.99,       // 1/730 du PASS
    facteurBasRevenu: 0.10,     // IJ réduite à 10 % si revenu annuel moyen < seuil
    seuilRaam: 4582,
    affiliationMois: 6,
    allocationRepos: 4075,      // allocation forfaitaire de repos maternel
    allocationReposBas: 407.50,
    abattement: { vente: 0.71, prestations: 0.50, bnc: 0.34 }
  },
  congeSupplementaireNaissance: {  // ameli.fr, en vigueur au 1er juillet 2026 (salariés)
    depuis: "2026-07-01",
    mois1: { taux: 0.70, maxJour: 74.09 },
    mois2: { taux: 0.60, maxJour: 63.50 }
  },
  ati: {                        // Allocation des travailleurs indépendants — francetravail.fr et unedic.org (page Unédic du 13/10/2026)
    maxJour: 26.30, minJour: 19.73, jours: 182,
    revenuMinAnnuel: 10000, moisActiviteMin: 24, moisCessationMax: 12
  },
  ijMaternite: {                // ameli.fr
    taux: 0.79,
    maxJour: 105.84
  },
  accidentTravail: {            // ameli.fr ; bascule au 1er novembre 2026
    bascule: "2026-11-01",
    apres: { sj: 108.62, i1: 65.17, i2: 86.90 },
    avant: { sj: 400.82, i1: 240.49, i2: 320.66 }
  },
  are: {                        // Service-Public F38881 (fin de contrat depuis le 1er avril 2025) et France Travail, vérifiés le 1er janvier 2027
    depuis: "2027-01-01",
    plafondSalaireMensuel: 16300, // 4 PASS 2027 (4 x 4 075) ; = plafondSjr x 365 / 12 ; l'ancienne valeur 15 700 € date de 2025
    plafondSjr: 535.89,            // 16 300 x 12 / 365
    partFixe: 13.18,               // valeur au 1er juillet 2025, inchangée au 1er juillet 2026
    taux1: 0.404,
    taux2: 0.57,                   // plancher : l'ARE brute vaut au moins 57 % du SJR
    minJour: 32.13,                // Unédic, inchangé au 1er juillet 2026 (pas de revalorisation)
    plafondTauxSjr: 0.70,          // plafond depuis le 1er avril 2025 (70 % du SJR, contre 75 % avant)
    joursParMois: 30,              // mensualisation : 30 jours indemnisables par mois depuis le 1er avril 2025
    retraiteTauxSjr: 0.03,         // participation retraites complémentaires : 3 % du SJR, sans descendre sous minJour
    csg: 0.092,                    // CSG depuis le 1er janvier 2027 (6,2 % avant), taux plein hors exonération/taux réduit selon RFR
    crds: 0.005,
    abattementCsg: 0.0175,         // assiette CSG/CRDS : 98,25 % de l'allocation après retenue retraite
    smicJour: 62.55,               // Smic journalier : la CSG/CRDS ne peut pas faire descendre le net en dessous (F38881)
    coefConjoncture: 0.75,         // durée réduite de 25 % tant que le chômage reste sous 9 % sans hausse de 0,8 point (F38881)
    dureeMinJours: 182,
    dureeMaxJours: { avant55: 548, age55a56: 685, age57plus: 822 },
    dureeMaxRuptureJours: { avant55: 456, age55plus: 624 }, // rupture conventionnelle individuelle, fin de contrat depuis le 1er septembre 2026 (15 / 20,5 mois, métropole ; Service-Public A18945)
    degressif: { seuilSjr: 162.40, plancherJour: 92.57, coef: 0.70, ageMax: 55, apresJours: 182 }, // -30 % dès le 183e jour si SJR > 162,40 €/jour (4 939,67 €/mois) et moins de 55 ans à la fin du contrat ; hors CSP et intermittents (France Travail, valeurs au 1er juillet 2025)
    differeSupraDiviseur: 111.8,
    differeSupraMaxJours: 150
  }
};
