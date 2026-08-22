/* ============================================================
   Repasse de origem — Lash Premium
   Guarda o que veio do anuncio e carimba no link do checkout.
   Escrito a mao de proposito: o script pronto das plataformas
   reescreve utm_source e cola o fbclid no utm_content, que muda
   a cada clique — isso destroi o agrupamento por criativo.

   REGRA: este e o UNICO script que carimba o link do checkout.
   Se algum dia entrar outro, remover este. Dois carimbando
   duplicam parametro.

   Vai no <head> da pagina, antes do pixel.
   ============================================================ */
(function () {
  var CAMPOS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];
  var CHAVE = "origem_checkout";
  var DESTINO = 'a[href*="payfast.greenn.com.br"]';

  function daUrl() {
    var p = new URLSearchParams(window.location.search), o = {}, achou = false;
    CAMPOS.forEach(function (k) { var v = p.get(k); if (v) { o[k] = v; achou = true; } });
    return achou ? o : null;
  }

  // guarda o que veio do anuncio, pra sobreviver a navegacao dentro da pagina
  var origem = daUrl();
  try {
    if (origem) localStorage.setItem(CHAVE, JSON.stringify(origem));
    else { var salvo = localStorage.getItem(CHAVE); if (salvo) origem = JSON.parse(salvo); }
  } catch (e) {}

  function carimbar(a) {
    if (!origem || !a) return;
    try {
      var u = new URL(a.href);
      CAMPOS.forEach(function (k) { if (origem[k]) u.searchParams.set(k, origem[k]); });
      a.href = u.toString();
    } catch (e) {}
  }

  function carimbarTodos() {
    var links = document.querySelectorAll(DESTINO);
    for (var i = 0; i < links.length; i++) carimbar(links[i]);
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", carimbarTodos);
  else carimbarTodos();

  // rede de seguranca: a barra fixa so aparece depois de 520px de rolagem
  document.addEventListener("click", function (ev) {
    var el = ev.target;
    while (el && el !== document) {
      if (el.tagName === "A" && el.href && el.href.indexOf("payfast.greenn.com.br") !== -1) {
        carimbar(el); return;
      }
      el = el.parentNode;
    }
  }, true);
})();
