/* Leva o endereço antigo do site para o novo, mantendo a página, a busca e a âncora (#secao). */
(function () {
  "use strict";
  var NOVO = "https://glcrr.tarozan.com.br";
  var m = location.pathname.match(/^\/GLCRR(\/.*)?$/i);
  if (m) location.replace(NOVO + (m[1] || "/") + location.search + location.hash);
})();
