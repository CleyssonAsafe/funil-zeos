/*! Clique no WhatsApp e no telefone (MIT)
 *  Adaptado do phone-click.js da skill conversion-tracking (Corey Haines, MIT,
 *  ver LICENSE-MIT-coreyhaines31 nesta pasta). Acrescentado o WhatsApp.
 *  Empurra no dataLayer: clique_whatsapp ou clique_telefone.
 *  Clique e INTENCAO, nao lead: na Meta vira Contact, no Google conversao
 *  SECUNDARIA. Nunca Lead, nunca Primaria. */
(function () {
  if (window.__fzCliqueWaTel) return;
  window.__fzCliqueWaTel = true;
  window.dataLayer = window.dataLayer || [];

  // Ignora o mesmo destino clicado de novo dentro desta janela. Toque duplo
  // no celular e comum e contaria duas vezes.
  var JANELA_MS = 2000;
  var ultimoDestino = null;
  var ultimoEm = 0;

  var SELETOR = [
    'a[href^="tel:" i]',
    'a[href^="whatsapp:" i]',
    'a[href*="wa.me/" i]',
    'a[href*="api.whatsapp.com/" i]',
    'a[href*="web.whatsapp.com/" i]',
    'a[href*="chat.whatsapp.com/" i]'
  ].join(',');

  function soDigitos(texto) {
    return String(texto || '').replace(/[^0-9]/g, '');
  }

  function classificar(href) {
    var h = String(href || '');
    var baixo = h.toLowerCase();
    if (baixo.indexOf('tel:') === 0) {
      var cru = h.replace(/^tel:/i, '');
      try { cru = decodeURIComponent(cru); } catch (e) { /* fica como esta */ }
      var mais = cru.trim().charAt(0) === '+' ? '+' : '';
      return { tipo: 'telefone', destino: mais + soDigitos(cru) };
    }
    // WhatsApp: numero do NEGOCIO (wa.me/55..., ?phone=55...) ou link de grupo.
    var numero = '';
    var m = baixo.match(/wa\.me\/(\+?[0-9]+)/);
    if (m) numero = soDigitos(m[1]);
    if (!numero) {
      var p = baixo.match(/[?&]phone=([^&#]+)/);
      if (p) numero = soDigitos(decodeURIComponent(p[1]));
    }
    if (!numero && baixo.indexOf('chat.whatsapp.com/') !== -1) numero = 'grupo';
    return { tipo: 'whatsapp', destino: numero || 'sem_numero' };
  }

  function aoClicar(evento) {
    try {
      // So clique esquerdo, sem tecla que abre em outra aba.
      if (evento.button !== undefined && evento.button !== 0) return;
      if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;

      var alvo = evento.target;
      if (!alvo || !alvo.closest) return;

      // closest() porque o clique costuma cair no icone ou no span DENTRO do link.
      var link = alvo.closest(SELETOR);
      if (!link) return;

      var info = classificar(link.getAttribute('href'));
      if (!info.destino) return;

      var agora = new Date().getTime();
      var chave = info.tipo + ':' + info.destino;
      if (chave === ultimoDestino && (agora - ultimoEm) < JANELA_MS) return;
      ultimoDestino = chave;
      ultimoEm = agora;

      // Sem dado do visitante. O numero e o do negocio, que esta no link.
      // NAO mandar o texto pre-preenchido da mensagem (?text=), pode ter dado.
      window.dataLayer.push({
        event: info.tipo === 'telefone' ? 'clique_telefone' : 'clique_whatsapp',
        destino_contato: info.destino,
        texto_link: (link.textContent || '').trim().slice(0, 100),
        pagina: window.location.pathname
      });
    } catch (e) {
      // Nunca quebrar o clique da propria pagina.
    }
  }

  // Fase de borbulha: quem cancela o clique de proposito ganha primeiro.
  document.addEventListener('click', aoClicar, false);
})();
