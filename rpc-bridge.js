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
})();
