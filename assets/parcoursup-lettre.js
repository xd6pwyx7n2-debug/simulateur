(function(){
"use strict";
var ids=["pf-formation","pf-etab","pf-projet","pf-parcours","pf-pourquoi","pf-methode","pf-plafond"];
function v(id){var e=document.getElementById(id);return e?e.value.trim():"";}
function phrase(s){s=s.trim();if(!s)return "";return /[.!?…]$/.test(s)?s:s+".";}
function compose(){
 var formation=v("pf-formation"),etab=v("pf-etab"),parts=[];
 var intro="";
 if(formation){intro="Je souhaite intégrer "+formation+(etab?" au sein de "+etab:"")+".";}
 if(v("pf-projet"))intro+=(intro?" ":"")+phrase(v("pf-projet"));
 if(intro)parts.push(intro);
 if(v("pf-parcours"))parts.push(phrase(v("pf-parcours")));
 if(v("pf-pourquoi"))parts.push(phrase(v("pf-pourquoi")));
 if(v("pf-methode"))parts.push(phrase(v("pf-methode")));
 return parts.join("\n\n");
}
function maj(){
 var t=compose(),out=document.getElementById("pf-texte"),count=document.getElementById("pf-count");
 out.textContent=t||"Votre texte apparaîtra ici, bloc par bloc, pendant que vous remplissez les champs.";
 var plafond=parseInt(v("pf-plafond"),10);if(!plafond||plafond<1)plafond=1500;
 var n=t.length,reste=plafond-n;
 count.textContent=n+" caractère"+(n>1?"s":"")+" sur un plafond de "+plafond+" : "+(reste>=0?"il vous reste "+reste+" caractère"+(reste>1?"s":"")+".":"vous dépassez de "+(-reste)+" caractère"+((-reste)>1?"s":"")+", raccourcissez le texte.");
 count.className="pf-count"+(reste<0?" over":"");
 var mots=t?t.split(/\s+/).filter(Boolean).length:0;
 document.getElementById("pf-mots").textContent=mots+" mot"+(mots>1?"s":"")+" environ. Repère officiel le plus récent retrouvé : 1 500 caractères maximum, soit environ 200 à 250 mots, à vérifier dans votre dossier pour chaque formation.";
}
ids.forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener("input",maj);});
var EX={"pf-formation":"la licence de droit","pf-etab":"l'université de votre ville (exemple fictif)","pf-projet":"Mon projet est de travailler dans les métiers du droit, au contact des dossiers et des personnes, et cette licence est la première étape de ce parcours.","pf-parcours":"En terminale, mes spécialités histoire-géographie, géopolitique et sciences politiques et humanités, littérature et philosophie m'ont appris à construire une argumentation et à analyser des textes longs. Un stage d'observation dans un cabinet d'avocats et mon engagement dans le journal du lycée ont confirmé mon goût pour la recherche documentaire et l'écriture précise.","pf-pourquoi":"Votre licence m'attire pour ses enseignements d'introduction au droit public et privé dès la première année et pour le tutorat proposé aux nouveaux étudiants, que j'ai repérés sur la fiche de la formation.","pf-methode":"Je travaille de façon régulière, je prépare mes cours chaque semaine et je sais demander de l'aide quand un point bloque. Je suis prêt à fournir le travail personnel qu'exigent les études de droit.","pf-plafond":"1500"};
document.getElementById("pf-exemple").addEventListener("click",function(){ids.forEach(function(id){document.getElementById(id).value=EX[id]||"";});maj();document.getElementById("pf-live").textContent="Exemple fictif chargé : remplacez chaque phrase par votre parcours réel.";});
document.getElementById("pf-vider").addEventListener("click",function(){ids.forEach(function(id){document.getElementById(id).value=id==="pf-plafond"?"1500":"";});maj();document.getElementById("pf-live").textContent="Tous les champs ont été effacés.";});
document.getElementById("pf-copier").addEventListener("click",function(){var t=compose(),b=this;
 function ok(){b.textContent="Copié";setTimeout(function(){b.textContent="Copier le texte";},2000);}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){});}
 else{var r=document.createRange();r.selectNodeContents(document.getElementById("pf-texte"));var s=window.getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand("copy");ok();}catch(e){}}});
document.getElementById("pf-imprimer").addEventListener("click",function(){window.print();});
maj();
})();
