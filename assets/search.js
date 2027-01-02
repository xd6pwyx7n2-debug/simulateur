/* SimuDroit : recherche de l'accueil.
   Le moteur (mot entier, synonymes, fautes, intentions) est partagé avec la
   recherche globale : il vit dans assets/ux.js (window.SDSearch), chargé sur
   toutes les pages via theme.js. Aucune donnée envoyée, index local. */
(function(){
"use strict";
var inp=document.getElementById("site-q"); if(!inp)return;
var list=document.getElementById("site-q-list"), live=document.getElementById("site-q-live"), act=-1, res=[];
function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function whenReady(cb){
  if(window.SDSearch)return cb();
  var n=0,iv=setInterval(function(){if(window.SDSearch||++n>60){clearInterval(iv);if(window.SDSearch)cb();}},50);
}
var SUGGEST=[["Congés payés","/simulateur-conges-payes/"],["Impôt sur le revenu","/simulateur-impot-revenu/"],["Licenciement","/simulateur-indemnite-licenciement/"],["Retraite","/simulateur-age-depart-retraite/"],["Salaire brut en net","/simulateur-brut-net/"]];
function show(){
  var q=inp.value.trim(); act=-1; list.innerHTML="";
  if(q.length<2){close();return;}
  whenReady(function(){
    window.SDSearch.load(function(){
      if(inp.value.trim()!==q)return;
      res=window.SDSearch.searchFull(q);
      if(!res.length){
        list.innerHTML='<li class="sq-none" role="presentation">Aucun résultat pour « '+esc(q)+' ». Essayez un mot plus simple, ou partez de : '+
          SUGGEST.map(function(x){return '<a href="'+x[1]+'">'+x[0]+'</a>';}).join(" · ")+'</li>';
        open();live.textContent="Aucun résultat, suggestions affichées";return;
      }
      res.forEach(function(p,i){var li=document.createElement("li");li.id="sq-"+i;li.setAttribute("role","option");li.innerHTML='<a href="'+p.u+'" tabindex="-1"><span class="sq-k">'+esc(p.k)+'</span><span class="sq-t">'+esc(p.t)+'</span></a>';list.appendChild(li);});
      open();live.textContent=res.length+" résultat"+(res.length>1?"s":"")+" disponibles";
    });
  });
}
function open(){list.hidden=false;inp.setAttribute("aria-expanded","true");}
function close(){list.hidden=true;inp.setAttribute("aria-expanded","false");inp.removeAttribute("aria-activedescendant");}
function mark(i){
  var o=list.querySelectorAll('[role="option"]');for(var j=0;j<o.length;j++)o[j].classList.toggle("on",j===i);
  act=i;if(i>=0&&o[i]){inp.setAttribute("aria-activedescendant",o[i].id);o[i].scrollIntoView({block:"nearest"});}else inp.removeAttribute("aria-activedescendant");
}
inp.addEventListener("input",show);
inp.addEventListener("focus",function(){if(inp.value.trim().length>=2)show();});
inp.addEventListener("keydown",function(e){
  if(e.key==="ArrowDown"){e.preventDefault();if(list.hidden)show();if(res.length)mark((act+1)%res.length);}
  else if(e.key==="ArrowUp"){e.preventDefault();if(res.length)mark(act<=0?res.length-1:act-1);}
  else if(e.key==="Enter"){e.preventDefault();var p=res[act>=0?act:0];if(p)location.href=p.u;}
  else if(e.key==="Escape"){close();}
});
document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest(".site-search"))close();});
document.getElementById("site-q-form").addEventListener("submit",function(e){e.preventDefault();var p=res[act>=0?act:0];if(p)location.href=p.u;});
if(location.hash==="#recherche"){setTimeout(function(){inp.scrollIntoView({block:"center"});inp.focus();},50);}
window.addEventListener("hashchange",function(){if(location.hash==="#recherche")inp.focus();});
})();
