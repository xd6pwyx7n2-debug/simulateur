#!/usr/bin/env python3
"""Génère assets/search-index.json (moteur de recherche de l'accueil) à partir de toutes les pages du site.
Usage : python3 .github/scripts/searchindex.py [--check]"""
import glob, html, json, os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
# mots que les visiteurs tapent et qui ne figurent pas forcément dans le titre
SYN = {
    "jeunes": "jeunes lyceen etudiant parcoursup alternance apprentissage stage premier emploi premier cv bourse logement rentree",
    "generateur-projet-formation-motive-parcoursup": "parcoursup projet de formation motive lettre de motivation parcoursup 1500 caracteres voeu formation exemple generateur",
    "guides/parcoursup-2027-calendrier-dates-cles-et-ce-qui-peut-changer": "parcoursup 2027 calendrier dates voeux 18 janvier 11 mars 1er avril reformes lettre motivation apprentissage phase complementaire",
    "generateur-cv": "cv curriculum vitae generateur cv gratuit alternance stage ecole parcoursup premier emploi sans experience pdf word",
    "modele-lettre-demande-apprentissage": "lettre candidature apprentissage alternance apprenti entreprise cfa diplome lettre motivation alternance",
    "modele-lettre-demande-de-stage": "lettre demande stage stagiaire convention gratification periode duree candidature stage",
    "modele-lettre-candidature-ecole-formation": "lettre motivation ecole formation candidature ecole hors parcoursup admission",

    "faire-le-point-reconversion": "reconversion professionnelle bilan de competences orientation changer de metier projet professionnel cep pistes plan d action",
    "ouvrir-un-salon-de-coiffure-demarches-etape-par-etape": "coiffeur coiffure salon ouvrir un salon de coiffure cap bp qualification affichage prix",
    "ouvrir-un-food-truck-demarches-etape-par-etape": "food truck camion restauration ambulante commerçant ambulant ouvrir un food truck hygiene",
    "ouvrir-un-bar-cafe-licence-permis-exploitation-demarches": "bar cafe licence 3 licence 4 permis exploitation debit de boissons terrasse ouvrir un bar",
    "ouvrir-une-epicerie-demarches-etape-par-etape": "epicerie epicerie fine commerce alimentaire superette ouvrir une epicerie ddpp declaration sanitaire",
    "simulateur-seuils-effectifs-entreprise": "seuils effectifs entreprise 11 salaries 20 50 cse comite social economique reglement interieur duerp obligations employeur tpe pme bdese index egalite",
    "simulateur-suivi-arrets-maladie-equipe": "suivi arrets maladie equipe visite de reprise prereprise absenteisme jours absence employeur salaries 60 jours 30 jours accident du travail medecin du travail",
    "simulateur-planning-roulement-equipe": "planning roulement equipe horaires employes heures repos 11 heures 35 heures rotation shifts organisation equipe employeur nombre employes",
    "simulateur-suivi-conges-payes-equipe": "suivi conges payes equipe jours acquis soldes salaries periode de reference 1er juin 31 mai jours ouvrables ouvres employeur compteur conges",
    "simulateur-calcul-delais-echeances": "calcul delai date echeance ajouter jours mois date limite jours francs ouvrables ouvres calendaires jour ferie report prorogation",
    "simulateur-duerp-document-unique": "duerp document unique evaluation risques professionnels generateur modele employeur prevention tableau",
    "simulateur-lettre-litige": "lettre litige reclamation mise en demeure retractation resiliation garantie recours depot de garantie voisinage mediateur banque modele courrier",
    "simulateur-comparer-demission-rupture-licenciement": "comparer demission rupture conventionnelle licenciement difference indemnite chomage preavis quitter cdi",
    "simulateur-cout-rupture-conventionnelle-employeur": "cout rupture conventionnelle employeur contribution patronale 30 indemnite ctp 719 forfait social calcul entreprise",
    "simulateur-aide-juridictionnelle": "aide juridictionnelle plafonds ressources avocat gratuit eligibilite totale partielle bureau aide juridictionnelle",
    "simulateur-prime-de-noel": "prime de noel caf montant 2026 rsa ass aer versement decembre 152,45",
    "simulateur-interets-composes": "interets composes calculatrice epargne dca livret a versement mensuel rendement placement",
    "simulateur-budget-mensuel": "budget mensuel reste a vivre 50 30 20 depenses epargne fiche budget pdf imprimer tableau 12 mois",
    "simulateur-rentabilite-locative": "rentabilite locative investissement immobilier rendement brut net cash flow loyer equilibre mensualite pret",
    "simulateur-capacite-emprunt": "capacite d emprunt taux d endettement credit immobilier mensualite 35 hcsf pret simulateur combien emprunter duree 25 ans assurance",
    "simulateur-saisie-sur-salaire": "saisie sur salaire saisie des remunerations bareme 2026 quotite saisissable reste a vivre solde insaisissable 651,69 pension alimentaire dette commissaire de justice huissier simulateur",
    "simulateur-aide-carburant-grands-rouleurs": "aide carburant grands rouleurs prime carburant 2026 simulateur 100 euros eligibilite travailleurs 22770 revenu fiscal de reference formulaire 31 decembre",
    "simulateur-frais-kilometriques": "frais kilometriques bareme kilometrique indemnites kilometriques frais reels deduction voiture moto electrique trajet domicile travail impot",
    "journee-de-solidarite-2027-date-regles-remuneration": "journee de solidarite 2027 lundi de pentecote 7 heures non remuneree temps partiel jour ferie travaille",
    "guides/convention-de-stage-regles-duree-gratification-droits-du-stagiaire": "convention de stage duree maximale 6 mois gratification obligatoire droits du stagiaire tuteur delai de carence",
    "guides/contrat-d-apprentissage-conditions-demarches-droits-de-l-apprenti": "contrat d apprentissage alternance apprenti age 16 29 ans duree rupture 45 jours opco cfa conges",
    "guides/rapport-de-stage-comment-le-rediger-etape-par-etape": "rapport de stage plan redaction comment faire un rapport de stage introduction conclusion annexes sommaire",
    "generateur-page-de-garde-rapport-de-stage": "page de garde rapport de stage logo entreprise generateur pdf word modele page de garde memoire",
    "guides/devenir-chauffeur-routier-permis-c-ce-fimo-fco-formations": "chauffeur routier conducteur routier poids lourd permis c permis ce fimo fco formation transport marchandises camion",
    "guides/prime-d-activite-2026-conditions-calcul-montant-demande": "prime d activite 2026 caf montant forfait 638 conditions calcul bonification demande trimestrielle",
    "guides/apl-aide-au-logement-2026-conditions-loyers-plafonds-demande": "apl aide personnalisee au logement caf loyer plafond zone conditions demande logement conventionne gel budget 2027",
    "guides/budget-2027-ce-qui-est-propose-et-ce-qui-est-vote": "budget 2027 projet de loi de finances plf retraites abattement 10 pour cent apl heures supplementaires indemnites journalieres vote assemblee 49",
    "documents-a-generer": "documents a generer generateur gratuit cv devis facture quittance attestation contrat page de garde pdf word",
    "generateur-contrat-emploi-a-domicile": "contrat de travail emploi a domicile femme de menage aide a domicile cesu cdi cdd periode d'essai modele gratuit pdf word",
    "guides/point-d-indice-fonction-publique-calcul-traitement-indiciaire": "point d indice fonction publique 2026 valeur 4,92 indice majore traitement indiciaire brut calcul fonctionnaire salaire indice 366",
    "guides/charges-infirmier-liberal-cotisations-rattrapage-combien-mettre-de-cote": "infirmier liberal idel charges cotisations urssaf carpimko rattrapage regularisation mettre de cote 50 pourcent provision impot installation debut activite",
    "guides/s-installer-infirmier-liberal-etapes-statuts-demarches": "installer infirmier liberal idel demarches ordre infirmiers cpam rpps cps assurance rcp declaration activite 24 mois 3200 heures zone sur dotee statut remplacant",
    "guides/baremes-2027-plafonds-montants-officiels": "baremes 2027 montants officiels smic plafond securite sociale rsa prime activite impot livret a chiffres cles reference",
    "guides/plafond-securite-sociale-2027-montants-ce-qui-change": "plafond securite sociale 2027 pass pmss 48900 4075 mensuel annuel boss",
    "guides/smic-2027-revalorisation-1er-janvier-ce-que-lon-sait": "smic 2027 revalorisation 1er janvier augmentation smic horaire mensuel",
    "guides/ce-qui-change-au-1er-janvier-2027-les-chiffres": "ce qui change 1er janvier 2027 plafond smic budget cpf nouveautes",
    "guides/conge-paternite-2026-duree-jours-demarches-tous-secteurs": "conge paternite 2026 25 jours 32 jours naissance demarches prevenir employeur fractionner fonctionnaire independant protection licenciement",
    "guides/naissance-bebe-demarches-aides-conges-dans-l-ordre": "naissance bebe demarches declaration de naissance 5 jours mairie caf paje prime naissance cmg preparE conge parental impots vitale mutuelle",
    "guides/sortir-du-surendettement-plan-d-action-positif": "surendettement sortir du surendettement banque de france commission dossier plan effacement dettes retablissement personnel ficp 7 ans dettes aide",
    "guides/embaucher-premier-salarie-saisonnier-interimaire-apprenti-demarches": "embaucher premier salarie saisonnier interimaire apprenti dpae contrat employeur demarches embauche aide apprentissage",
    "guides/cumul-emploi-retraite-2027-nouvelles-regles-seuil-7000-euros-pension-reduite": "cumul emploi retraite 2027 nouvelles regles seuil 7000 euros pension reduite age legal 67 ans decret",
    "guides/treve-hivernale-2026-2027-expulsion-coupures-energie-eau-ce-qui-est-interdit": "treve hivernale 2026 2027 expulsion locataire coupure gaz electricite eau impaye loyer 31 mars",
    "guides/ce-qui-change-au-1er-janvier-2027-vote-ou-en-projet-budget-smic-impot-retraite": "ce qui change 1er janvier 2027 budget 2027 smic impot revenu retraite pass indemnites rupture prime activite plf plfss",
    "guides/black-friday-achats-en-ligne-droit-de-retractation-14-jours-garantie-2-ans": "black friday achat en ligne droit de retractation 14 jours remboursement retour garantie legale conformite 2 ans vendeur colis",
    "guides/litige-se-defendre-sans-tribunal-etapes-reclamation-mediation-conciliation": "litige se defendre sans tribunal etapes reclamation mediation conciliation gratuit recours amiable",
    "guides/mediateur-de-la-consommation-saisir-gratuitement-delai-1-an-90-jours": "mediateur consommation saisir gratuit litige reclamation ecrite delai 1 an 90 jours professionnel",
    "guides/conciliateur-de-justice-gratuit-comment-le-saisir-litiges-du-quotidien": "conciliateur justice gratuit saisir litige voisinage voisin proprietaire locataire accord constat homologation",
    "guides/contester-une-decision-administrative-recours-gracieux-defenseur-des-droits": "contester decision administrative recours gracieux hierarchique rapo defenseur des droits caf delai 2 mois silence rejet",
    "guides/mise-en-demeure-lettre-de-reclamation-comment-ecrire-modele": "mise en demeure lettre reclamation modele recommande accuse reception delai ecrire courrier litige",
    "guides/resilier-un-abonnement-box-salle-de-sport-assurance-droits-etapes": "resilier abonnement box forfait salle de sport tacite reconduction en ligne trois clics engagement frais rio 3179",
    "guides/bruit-de-voisinage-nuisances-etapes-amiable-conciliateur-amende": "bruit voisinage tapage nocturne nuisance voisin amende 450 conciliateur recommande preuves commissaire justice",
    "guides/litige-avec-sa-banque-reclamation-mediateur-bancaire-delais": "litige banque reclamation mediateur bancaire delai 2 mois 15 jours 90 jours gratuit paiement",
    "guides/travaux-mal-faits-artisan-garanties-parfait-achevement-decennale-mise-en-demeure": "travaux mal faits artisan malfacons garantie parfait achevement biennale decennale mise en demeure recommande devis depasse",
    "guides/changer-ou-resilier-sa-mutuelle-sante-apres-un-an-echeance-avis-d-echeance": "mutuelle sante resilier changer echeance annuelle apres un an avis d echeance 15 jours complementaire sante",
    "guides/declaration-de-revenus-qui-doit-declarer-en-ligne-obligatoire-majoration-corriger": "declaration revenus impots qui doit declarer en ligne obligatoire majoration 0,2 60 euros corriger justificatifs campagne avril mai juin 2027 cases 1aj declaration automatique",
    "guides/solde-de-conges-payes-a-la-sortie-indemnite-compensatrice-quand-elle-est-due-calcul": "solde conges payes sortie indemnite compensatrice fin de contrat demission licenciement cdd interim dixieme maintien de salaire solde de tout compte",
    "guides/entretien-professionnel-tous-les-4-ans-etat-des-lieux-8-ans-ce-qui-change-2026": "entretien professionnel parcours professionnel tous les 4 ans etat des lieux 8 ans cpf abondement employeur salarie loi 2025",
    "guides/calendrier-echeances-particuliers-decembre-2026-taxe-habitation-prelevement-mensualisation": "echeances decembre 2026 taxe habitation prelevement mensualisation acompte impots calendrier fiscal",
    "guides/trouver-un-avocat-consultation-gratuite-honoraires-aide-juridictionnelle": "avocat trouver consultation gratuite honoraires convention aide juridictionnelle point-justice barreau plafonds",
    "guides/jours-feries-2027-dates-ponts-regles-salaries-1er-mai": "jours feries 2027 ponts calendrier 1er mai ascension pentecote 11 novembre noel solidarite",
    "guides/livret-a-ldds-lep-taux-aout-2026-plafonds-interets-prochaine-revision": "livret a taux ldds lep plafond interets quinzaine revision fevrier 2027 epargne reglementee",
    "guides/pyramide-de-l-epargne-livret-a-assurance-vie-per-bourse-crypto-par-ou-commencer": "pyramide epargne livret a assurance vie per pea bourse crypto cryptomonnaie bitcoin placement par ou commencer",
    "guides/assurance-vie-fonctionnement-fiscalite-transmission-frais-ce-qu-il-faut-savoir": "assurance vie fonds euros unites de compte rachat fiscalite 8 ans abattement 4600 clause beneficiaire transmission frais",
    "guides/per-plan-epargne-retraite-deduction-impots-deblocage-sortie-capital-rente": "per plan epargne retraite deduction impot plafond deblocage anticipe sortie capital rente retraite versements",
    "guides/pea-plan-d-epargne-en-actions-plafond-fiscalite-retrait-avant-5-ans": "pea plan epargne actions plafond 150000 pea pme fiscalite 5 ans retrait cloture bourse",
    "guides/cryptomonnaies-impots-risques-prestataires-agrees-mica-declarer-2026": "crypto cryptomonnaie bitcoin impots plus value 305 euros declaration 2086 mica prestataire agree amf flat tax 31,4",
    "guides/pret-immobilier-constituer-son-dossier-banque-apport-endettement-reste-a-vivre": "pret immobilier dossier banque courtier apport taux endettement 35 reste a vivre pieces offre 10 jours assurance emprunteur taeg",
    "guides/credit-a-la-consommation-retractation-14-jours-remboursement-anticipe-credit-renouvelable": "credit consommation retractation 14 jours remboursement anticipe credit renouvelable revolving taeg pret personnel taux usure",
    "guides/pension-alimentaire-impayee-aripa-intermediation-allocation-soutien-familial": "pension alimentaire impayee aripa intermediation financiere caf msa allocation soutien familial asf recouvrement enfant parent",
    "guides/salaire-impaye-ou-en-retard-que-faire-prescription-3-ans-prud-hommes": "salaire impaye retard paiement prescription 3 ans prud hommes mise en demeure rappel de salaire employeur ne paie pas",
    "guides/inaptitude-medicale-au-travail-reclassement-licenciement-indemnites": "inaptitude medecin du travail reclassement licenciement pour inaptitude indemnite salaire apres un mois accident du travail maladie professionnelle",
    "guides/depot-de-garantie-restitution-delai-retenues-que-faire-si-non-rendu": "depot de garantie caution restitution delai retenue locataire propriétaire non rendu penalite 10 pour cent etat des lieux",
    "guides/preavis-locataire-duree-motifs-1-mois-lettre-type-conge-logement": "preavis locataire logement vide meuble un mois trois mois zone tendue lettre conge bail quitter appartement modele",
    "guides/carte-grise-voiture-d-occasion-et-changement-d-adresse-delais-demarches": "carte grise voiture occasion changement adresse ants delai un mois cession code certificat immatriculation amende 135",
    "guides/cmg-complement-mode-de-garde-assistante-maternelle-conditions-demande": "cmg complement mode de garde assistante maternelle caf pajemploi aide garde enfant nounou 2026",
    "guides/cheque-energie-2026-montants-conditions-demander-avant-le-31-decembre": "cheque energie 2026 montant 48 277 euros conditions demande 31 decembre electricite gaz fioul facture aide",
    "guides/vacances-scolaires-2026-2027-dates-zones-a-b-c": "vacances scolaires 2026 2027 dates zone a b c noel hiver printemps ete calendrier scolaire rentree 7 mai 2027 pont ascension",
    "guides/bourse-sur-criteres-sociaux-2026-2027-echelons-montants-conditions": "bourse sur criteres sociaux 2026 2027 echelons montants crous dossier social etudiant dse etudiant boursier conditions age 28 ans 10 mois",
    "guides/taxe-fonciere-2026-dates-exonerations-contester-mensualisation": "taxe fonciere 2026 date limite paiement mensualisation 15 decembre exoneration 75 ans aah aspa reduction 100 euros plafond revenu fiscal de reference contester reclamation",
    "guides/bien-gerer-son-budget-methode-des-enveloppes-pas-a-pas": "bien gerer son budget methode des enveloppes faire un budget depenses fixes variables epargne de precaution reste a vivre mes questions d argent",
    "guides/concours-fonction-publique-types-conditions-inscription-calendrier": "concours fonction publique externe interne troisieme concours cnal talents inscription calendrier limite age diplome equivalence liste complementaire pacte sans concours",
    "guides/comment-devenir-fonctionnaire-concours-conditions-categories": "comment devenir fonctionnaire concours externe interne troisieme concours categorie a b c sans concours pacte titularisation fonction publique etat territoriale hospitaliere",
    "guides/comment-devenir-assistante-maternelle-agrement-formation-demarches": "comment devenir assistante maternelle assistant maternel agrement pmi formation 120 heures departement 3 mois enfants accueillis mam monenfant",
    "guides/prime-de-noel-2026-montants-date-de-versement-qui-y-a-droit": "prime de noel 2026 montant date versement rsa ass aer caf france travail 152,45 16 decembre allocataires",
    "guides/comment-devenir-auto-entrepreneur-micro-entrepreneur-etapes": "comment devenir auto entrepreneur micro entrepreneur creer micro entreprise etapes declaration acre versement liberatoire plafond 83 600 203 100 immatriculation guichet",
    "guides/parcoursup-2027-calendrier-dates-cles-et-ce-qui-peut-changer": "parcoursup 2027 calendrier dates voeux 17 decembre 18 janvier 11 mars 1er avril 1er juin phase complementaire inscription etudes superieur bachelier terminale",
    "guides/metiers-sans-diplome-au-dessus-du-smic-acces-et-salaires": "metiers sans diplome bien remuneres salaire au dessus du smic conducteur routier bus metro train agent de securite cariste taxi onisep formation courte",
    "mon-plan-de-sortie-surendettement": "plan de sortie surendettement parcours accompagne agenda rappels releve de compte analyse depenses budget csv",
    "guides/frais-kilometriques-bareme-2026-deduire-trajet-domicile-travail": "frais kilometriques bareme kilometrique 2026 deduire trajet domicile travail frais reels 10 pourcent 40 km voiture electrique impot",
    "guides/cesu-embaucher-aide-a-domicile-menage-demarches-contrat-credit-impot": "cesu embaucher femme de menage aide a domicile particulier employeur declaration urssaf credit d'impot 50 pourcent salaire contrat",
    "generateur-dossier-pret-immobilier": "dossier pret immobilier generateur banquier courtier apport taux endettement reste a vivre pieces a fournir pdf gratuit residence principale investissement locatif rendement",
    "generateur-attestation-d-hebergement": "attestation hebergement generateur modele attestation sur l'honneur heberge hebergeant pdf word gratuit",
    "guides/attestation-d-hebergement-comment-la-rediger-pieces-a-fournir": "attestation hebergement pieces a fournir justificatif de domicile heberge chez un tiers carte identite passeport",
    "generateur-quittance-de-loyer": "quittance de loyer generateur modele quittance proprietaire locataire pdf word gratuit",
    "guides/quittance-de-loyer-obligation-mentions-paiement-partiel": "quittance de loyer obligation gratuite mentions loyer charges paiement partiel recu bailleur locataire",
    "generateur-facture": "facture modele facture generateur de facture creer une facture pdf word auto entrepreneur micro entrepreneur mentions",
    "guides/facture-mentions-obligatoires-penalites-franchise-tva": "facture mentions obligatoires penalites de retard indemnite 40 euros franchise tva 293 b facturation electronique 2026 2027",
    "generateur-devis": "devis modele devis facture artisan micro entrepreneur creer un devis pdf word",
    "guides/faire-un-devis-mentions-obligatoires-selon-le-metier": "devis modele devis mentions obligatoires artisan batiment acompte arrhes facture",
    "guides/creer-un-business-plan-etapes-financement-seuil-rentabilite": "business plan previsionnel plan de financement seuil de rentabilite creer entreprise banque pret",
    "guides/creer-un-profil-linkedin-professionnel-etape-par-etape": "linkedin compte profil reseau professionnel recherche emploi inscription",
    "guides/ouvrir-une-boulangerie-demarches-etape-par-etape": "boulangerie boulanger pain patisserie ouvrir commerce alimentaire",
    "guides/ouvrir-un-salon-de-tatouage-demarches-etape-par-etape": "tatouage tatoueur salon piercing ars hygiene ouvrir",
    "nouveautes": "nouveautes actualites quoi de neuf rss",
    "guides/acre-cfe-creation-entreprise-demande-exoneration": "acre cfe creer entreprise micro exoneration cotisations impot",
    "guides/frais-de-notaire-achat-immobilier-composition-calcul": "notaire achat immobilier frais emoluments droits de mutation acheter maison appartement",
    "ouvrir-un-commerce": "creer boutique magasin restaurant commerce ouverture demarches creation entreprise",
    "guides/ouvrir-un-restaurant-demarches-etape-par-etape": "restaurant licence permis exploitation hygiene debit boissons ouverture",
    "guides/ouvrir-une-boutique-demarches-etape-par-etape": "boutique magasin commerce local ouverture",
    "guides/bail-commercial-points-a-verifier-avant-de-signer": "bail commercial 3 6 9 loyer local depot garantie derogatoire",
 "generateur-cv": "cv curriculum vitae candidature emploi créer faire mon cv modèle cv",
 "modeles-de-lettres": "lettre courrier modèle type démission rupture réclamation",
 "modele-lettre-motivation-domaine": "lettre de motivation candidature",
 "simulateur-brut-net": "salaire net brut combien je gagne fiche de paie",
 "simulateur-net-brut": "salaire brut net demander augmentation",
 "simulateur-chomage": "are france travail pôle emploi allocation chômage combien toucher chomage apres licenciement",
 "simulateur-indemnites-journalieres-maladie": "arret maladie indemnites journalieres ij securite sociale combien toucher arret de travail",
 "simulateur-indemnite-licenciement": "licencié indemnité licenciement combien toucher licenciement indemnite legale",
 "simulateur-rupture-conventionnelle": "rupco rupture conventionnelle indemnité",
 "simulateur-preavis-demission": "démission préavis combien de temps",
 "simulateur-conges-payes": "congés payés cp vacances jours été août juillet fractionnement indemnité congés été 2027 poser ses congés",
 "simulateur-smic": "smic salaire minimum",
 "simulateur-point-indice": "fonctionnaire traitement indice majoré fonction publique",
 "simulateur-anciennete": "date entrée ancienneté durée dans l'entreprise",
 "simulateur-cpf": "formation compte personnel de formation droits cpf",
 "simulateur-age-depart-retraite": "retraite âge départ taux plein",
 "simulateur-micro-entrepreneur": "auto-entrepreneur micro entreprise cotisations urssaf charges micro entrepreneur taux cotisations",
 "simulateur-arret-maladie-infirmier-liberal": "idel infirmier libéral arrêt maladie carpimko",
 "aides": "aides prime caf apl rsa prime d'activité droits sociaux",
 "metiers/aesh-accompagnant-eleves-handicap": "aesh accompagnant enfants handicap éducation nationale fonctionnaire",
 "simulateur-impot-revenu": "impot revenu a payer declaration mai juin bareme 2027 quotient familial decote combien impots",
 "aides/rsa-revenu-de-solidarite-active": "rsa montant revenu solidarite active caf conditions ressources aide",
 "aides/prime-d-activite": "prime activite montant caf conditions calcul aide salaire",
 "modele-lettre-demission": "lettre demission modele preavis courrier quitter emploi",
}
def typ(path):
    if path.startswith("simulateur-") or path == "simulateurs": return "Simulateur"
    if path.startswith("guides/") and path != "guides": return "Guide"
    if path.startswith("modele-lettre") or path == "modeles-de-lettres": return "Lettre"
    if path == "generateur-cv" or path.startswith("generateur-"): return "Outil"
    if path.startswith("aides/"): return "Aide"
    if path.startswith("metiers/"): return "Métier"
    if path.startswith("fiches-revision/"): return "Fiche"
    if path.startswith("salaire") or path.startswith("exemples-"): return "Chiffres"
    return "Page"
def build():
    out = []
    for f in sorted(glob.glob(os.path.join(ROOT, "**/index.html"), recursive=True)):
        rel = os.path.relpath(f, ROOT)
        if rel.startswith(("tests/", "assets/", "node_modules/")) or rel == "index.html": continue
        s = open(f, encoding="utf-8").read()
        if re.search(r'name="robots" content="[^"]*noindex', s): continue
        t = re.search(r"<title>([^<]*)</title>", s) or re.search(r'<meta property="og:title" content="([^"]*)"', s)
        d = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', s)
        if not t: continue
        title = re.sub(r"\s*\|\s*SimuDroit\s*$", "", html.unescape(t.group(1)))
        path = os.path.dirname(rel)
        desc = html.unescape(d.group(1)) if d else ""
        out.append([title, desc, "/" + path + "/", typ(path), SYN.get(path, "")])
    return out
def main():
    data = json.dumps(build(), ensure_ascii=False, separators=(",", ":"))
    p = os.path.join(ROOT, "assets", "search-index.json")
    cur = open(p, encoding="utf-8").read() if os.path.exists(p) else ""
    if "--check" in sys.argv:
        print("à jour" if cur == data else "obsolète"); sys.exit(0 if cur == data else 1)
    open(p, "w", encoding="utf-8").write(data); print(len(json.loads(data)), "pages indexées")
main()
