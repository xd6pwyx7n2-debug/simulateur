/* Calcul détaillé des cotisations salariales 2027 (salarié cadre ou non cadre, régime général, mensuel).
   Taux inchangés vs 2026 : Service-Public fiche F2302 vérifiée le 01/01/2027 (vieillesse, CSG, CRDS, Apec)
   et paramètres Agirc-Arrco 2027. Plafond mensuel de la Sécurité sociale 2027 : 4 075 € (PASS 48 900 €).
   Cadre : seule différence salariale = cotisation Apec 0,024 % dans la limite de 4 plafonds.
   Hors mutuelle/prévoyance salariale et hors CSG-CRDS sur les parts patronales (mutuelle, prévoyance cadre). */
(function(){
  var PSS=(window.SD_PARAMS&&window.SD_PARAMS.pmss)||4075;
  function r2(x){return Math.round((x+1e-9)*100)/100}
  function lignes(brut,cadre){
    var t1=Math.min(brut,PSS),t2=Math.max(Math.min(brut-PSS,7*PSS),0);
    var ass=brut<=4*PSS?brut*0.9825:4*PSS*0.9825+(brut-4*PSS);
    var L=[["Vieillesse plafonnée","6,9 %",0.069*t1,true],["Vieillesse déplafonnée","0,4 %",0.004*brut,true],
      ["Retraite complémentaire Agirc-Arrco, tranche 1","3,15 %",0.0315*t1,true],["Contribution d'équilibre général (CEG), tranche 1","0,86 %",0.0086*t1,true]];
    if(t2>0){L.push(["Retraite complémentaire Agirc-Arrco, tranche 2","8,64 %",0.0864*t2,true]);L.push(["Contribution d'équilibre général (CEG), tranche 2","1,08 %",0.0108*t2,true])}
    if(brut>PSS)L.push(["Contribution d'équilibre technique (CET)","0,14 %",0.0014*(t1+t2),true]);
    if(cadre)L.push(["Cotisation Apec (cadres)","0,024 %",0.00024*Math.min(brut,4*PSS),true]);
    L.push(["CSG déductible","6,8 % de 98,25 %",0.068*ass,true],["CSG non déductible","2,4 % de 98,25 %",0.024*ass,false],["CRDS","0,5 % de 98,25 %",0.005*ass,false]);
    var out=L.map(function(l){return {nom:l[0],taux:l[1],montant:r2(l[2]),deductible:l[3]}});
    var tot=r2(out.reduce(function(s,l){return s+l.montant},0)),ded=r2(out.filter(function(l){return l.deductible}).reduce(function(s,l){return s+l.montant},0));
    return {lignes:out,total:tot,netAvantImpot:r2(brut-tot),netImposable:r2(brut-ded)};
  }
  window.SD_PAIE={lignes:lignes,r2:r2,PSS:PSS};
})();
