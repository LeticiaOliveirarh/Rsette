/* Rsette: JavaScript mínimo. Sem dependências.
   1) Sumário em tela cheia  2) marcador que some ao rolar para baixo  3) copiar e-mail */
(function () {
  'use strict';

  var marcador = document.getElementById('abrir-sumario');
  var sumario = document.getElementById('sumario');
  var fechar = document.getElementById('fechar-sumario');
  if (marcador && sumario && fechar) {
    var raiz = document.documentElement;
    var focoAnterior = null;

    marcador.setAttribute('aria-controls', 'sumario');
    marcador.setAttribute('aria-expanded', 'false');
    sumario.setAttribute('role', 'dialog');
    sumario.setAttribute('aria-modal', 'true');
    sumario.setAttribute('aria-label', 'Sumário');
    sumario.setAttribute('aria-hidden', 'true');
    sumario.setAttribute('inert', '');

    var focaveis = function () {
      return Array.prototype.slice.call(
        sumario.querySelectorAll('a[href], button:not([disabled])')
      ).filter(function (el) { return el.offsetParent !== null; });
    };

    var abrir = function () {
      focoAnterior = document.activeElement;
      sumario.removeAttribute('inert');
      sumario.setAttribute('aria-hidden', 'false');
      sumario.classList.add('aberto');
      marcador.setAttribute('aria-expanded', 'true');
      raiz.classList.add('travado');
      window.setTimeout(function () { fechar.focus(); }, 50);
    };

    var fecharSumario = function () {
      sumario.classList.remove('aberto');
      sumario.setAttribute('aria-hidden', 'true');
      sumario.setAttribute('inert', '');
      marcador.setAttribute('aria-expanded', 'false');
      raiz.classList.remove('travado');
      marcador.classList.remove('oculto');
      (focoAnterior || marcador).focus();
    };

    marcador.addEventListener('click', function (e) { e.preventDefault(); abrir(); });
    fechar.addEventListener('click', fecharSumario);

    sumario.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); fecharSumario(); return; }
      if (e.key !== 'Tab') return;
      var lista = focaveis();
      if (!lista.length) return;
      var primeiro = lista[0], ultimo = lista[lista.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
    });

    // Marcador some ao rolar para baixo e volta ao rolar para cima.
    var ultimoY = window.pageYOffset, esperando = false;
    window.addEventListener('scroll', function () {
      if (esperando) return;
      esperando = true;
      window.requestAnimationFrame(function () {
        var y = window.pageYOffset;
        if (y > 160 && y > ultimoY + 6) marcador.classList.add('oculto');
        else if (y < ultimoY - 6 || y <= 160) marcador.classList.remove('oculto');
        ultimoY = y;
        esperando = false;
      });
    }, { passive: true });
  }

  // Copiar e-mail
  var botoes = document.querySelectorAll('[data-copiar]');
  Array.prototype.forEach.call(botoes, function (b) {
    b.addEventListener('click', function () {
      var texto = b.getAttribute('data-copiar');
      var aviso = b.nextElementSibling;
      var ok = function () {
        var original = b.getAttribute('data-rotulo') || b.textContent;
        b.setAttribute('data-rotulo', original);
        b.textContent = 'E-mail copiado';
        if (aviso) aviso.textContent = 'E-mail copiado para a área de transferência.';
        window.setTimeout(function () { b.textContent = original; if (aviso) aviso.textContent = ''; }, 2400);
      };
      var falha = function () {
        if (aviso) aviso.textContent = 'Não foi possível copiar. Selecione o endereço e copie manualmente.';
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(ok, falha);
      } else { falha(); }
    });
  });
})();
