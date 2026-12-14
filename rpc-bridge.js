(function(){
 'use strict';var script=document.currentScript,game=script.dataset.game,apiOrigin=script.dataset.apiOrigin||'https://jogos-do-taka.rafaeltakahashi.chatgpt.site';var siteRoot=new URL('./',script.src);
 function chain(success,failure,user){return new Proxy({}, {get:function(_,method){
  if(method==='withSuccessHandler')return function(fn){return chain(fn,failure,user);};
  if(method==='withFailureHandler')return function(fn){return chain(success,fn,user);};
  if(method==='withUserObject')return function(value){return chain(success,failure,value);};
  if(method==='then')return undefined;
  return function(){var args=Array.prototype.slice.call(arguments);
   var immediate=method==='getAssetMap'?window.TAKA_ASSETS:(method==='getAppUrl'||method==='disciplinasAppUrl'||method==='getWebAppUrl')?new URL('jogos/'+game+'/',siteRoot).href:undefined;
   var task=immediate!==undefined?Promise.resolve(immediate):fetch(apiOrigin+'/api/game/'+game+'/'+method,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({args:args})}).then(async function(r){var data=await r.json();if(!r.ok||data.error)throw Error(data.error||'Não foi possível completar a operação.');return data.result;});
   task.then(function(data){if(success)success(data,user);}).catch(function(e){if(failure)failure(e,user);else console.error(e);});
  };
 }});}
 window.google=window.google||{};google.script={run:chain(null,null,null),host:{close:function(){},setHeight:function(){},setWidth:function(){}}};

 if (game === 'torta-na-cara') {
  document.addEventListener('DOMContentLoaded', function () {
   const turn = document.getElementById('answer-turn');
   const player = document.getElementById('answer-player');
   if (!turn || !player) return;

   turn.querySelector('span').textContent = 'É a vez de responder';
   const notice = document.createElement('div');
   notice.id = 'torta-turn-notice';
   notice.hidden = true;
   notice.setAttribute('aria-hidden', 'true');

   const label = document.createElement('span');
   label.textContent = 'É a vez de responder';
   const name = document.createElement('strong');
   notice.append(label, name);
   document.body.append(notice);

   const style = document.createElement('style');
   style.textContent = `
    #torta-turn-notice:not([hidden]) {
     display: grid;
     gap: .35rem;
     position: fixed;
     z-index: 10000;
     top: 24dvh;
     left: 50%;
     transform: translateX(-50%);
     width: min(88vw, 38rem);
     box-sizing: border-box;
     padding: clamp(.8rem, 3vw, 1.6rem);
     border: 4px solid #f8b52d;
     border-radius: 1rem;
     box-shadow: 0 8px 32px #182b4866;
     background: #fff1a8;
     color: #182b48;
     text-align: center;
     pointer-events: none;
    }
    #torta-turn-notice span { font-size: clamp(1rem, 3vw, 1.4rem); font-weight: 800; }
    #torta-turn-notice strong { font-size: clamp(1.8rem, 7vw, 3.6rem); line-height: 1.1; overflow-wrap: anywhere; }
   `;
   document.head.append(style);

   let dismiss;
   new MutationObserver(function () {
    clearTimeout(dismiss);
    notice.hidden = turn.hidden;
    if (turn.hidden) return;
    name.textContent = player.textContent;
    dismiss = setTimeout(function () { notice.hidden = true; }, 1400);
   }).observe(turn, { attributes: true, attributeFilter: ['hidden'] });
  }, { once: true });
 }
})();

/* Pauta do Dia reads topics from the shared Jogos do Taka bank. */
(function(){
  'use strict';
  var entry=document.currentScript;
  if(entry.dataset.game!=='luta-com-professor')return;
  var catalog='https://jogos-do-taka.rafaeltakahashi.chatgpt.site';
  if(location.pathname.endsWith('/manager.html')||new URL(location.href).searchParams.get('page')==='gerenciador'){
    location.replace(catalog+'/banco/');
    return;
  }
  function connectBank(){
    var bank=document.createElement('script');
    bank.src=catalog+'/banco-compartilhado.js?v=1';
    bank.dataset.bankOrigin=catalog;
    bank.onload=function(){
      var choice=document.createElement('script');
      choice.src=catalog+'/pauta-banco.js?v=1';
      document.head.append(choice);
    };
    document.head.append(bank);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',connectBank,{once:true});
  else connectBank();
})();
