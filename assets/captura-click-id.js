/*! Captura de gclid, fbclid e UTM (escrito pra funil-zeos, sem dependencia)
 *  1) Le da URL: gclid, gbraid, wbraid, fbclid e as 5 UTMs padrao da casa.
 *  2) Guarda no localStorage por 90 dias (o Google guarda o gclid 90 dias).
 *     Visita nova com parametro substitui a anterior (ultimo clique pago).
 *  3) Preenche campo oculto com o MESMO nome (input name="gclid", "utm_source"...)
 *     em todo formulario, inclusive o que aparece depois (popup).
 *  4) Repassa os parametros pros links que levam ao Typly, que preenche a
 *     variavel de mesmo nome sozinho.
 *  Nao le nem guarda dado do visitante. Respeita consentimento: se o site tem
 *  banner que nega por padrao, so carregar este arquivo depois do aceite. */
(function () {
  if (window.__fzCapturaClickId) return;
  window.__fzCapturaClickId = true;

  var CHAVE = 'fz_click_ids';
  var VALIDADE_MS = 90 * 24 * 60 * 60 * 1000;
  var NOMES = ['gclid', 'gbraid', 'wbraid', 'fbclid',
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  // Dominios que recebem os parametros nos links. Acrescentar o do cliente se precisar.
  var DESTINOS = ['typebot.typly.com.br'];

  function lerGuardado() {
    try {
      var cru = window.localStorage.getItem(CHAVE);
      if (!cru) return {};
      var obj = JSON.parse(cru);
      if (!obj || !obj.em || (new Date().getTime() - obj.em) > VALIDADE_MS) return {};
      return obj.v || {};
    } catch (e) { return {}; }
  }

  function guardar(valores) {
    try {
      window.localStorage.setItem(CHAVE, JSON.stringify({ em: new Date().getTime(), v: valores }));
    } catch (e) { /* modo anonimo sem storage: segue so com a URL */ }
  }

  function daUrl() {
    var achados = {};
    var tem = false;
    try {
      var qs = new URLSearchParams(window.location.search);
      NOMES.forEach(function (n) {
        var v = qs.get(n);
        if (v) { achados[n] = v.slice(0, 500); tem = true; }
      });
    } catch (e) { /* navegador antigo */ }
    return tem ? achados : null;
  }

  var novos = daUrl();
  var valores = novos || lerGuardado();
  if (novos) guardar(novos);

  function preencher(raiz) {
    if (!raiz || !raiz.querySelectorAll) return;
    NOMES.forEach(function (n) {
      if (!valores[n]) return;
      var campos = raiz.querySelectorAll('input[name="' + n + '"], input[data-fz="' + n + '"]');
      for (var i = 0; i < campos.length; i++) {
        // Nao sobrescreve o que o proprio formulario ja preencheu.
        if (!campos[i].value) campos[i].value = valores[n];
      }
    });
  }

  function repassarLinks(raiz) {
    if (!raiz || !raiz.querySelectorAll) return;
    var links = raiz.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      try {
        var url = new URL(links[i].href, window.location.href);
        if (DESTINOS.indexOf(url.hostname) === -1) continue;
        var mudou = false;
        NOMES.forEach(function (n) {
          if (valores[n] && !url.searchParams.get(n)) { url.searchParams.set(n, valores[n]); mudou = true; }
        });
        if (mudou) links[i].href = url.toString();
      } catch (e) { /* link estranho, deixa como esta */ }
    }
  }

  function rodar(raiz) { preencher(raiz); repassarLinks(raiz); }

  if (!Object.keys(valores).length) return;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { rodar(document); });
  } else {
    rodar(document);
  }

  // Formulario que nasce depois (popup do Elementor, por exemplo).
  if (window.MutationObserver) {
    new MutationObserver(function (lista) {
      for (var i = 0; i < lista.length; i++) {
        var add = lista[i].addedNodes;
        for (var j = 0; j < add.length; j++) {
          if (add[j].nodeType === 1) rodar(add[j]);
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  // Ultima chance: no envio, preenche o que faltou.
  document.addEventListener('submit', function (ev) { preencher(ev.target); }, true);
})();
