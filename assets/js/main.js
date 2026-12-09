/* Rsette: JavaScript mínimo. Menu no celular e botão de copiar o e-mail. */
(function () {
  'use strict';

  var botao = document.getElementById('menu-botao');
  var nav = document.getElementById('menu');
  if (botao && nav) {
    botao.setAttribute('aria-expanded', 'false');
    var alternar = function (abrir) {
      nav.classList.toggle('aberto', abrir);
      botao.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      botao.textContent = abrir ? 'Fechar' : 'Menu';
    };
    botao.addEventListener('click', function () {
      alternar(!nav.classList.contains('aberto'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('aberto')) { alternar(false); botao.focus(); }
    });
  }

  var botoes = document.querySelectorAll('[data-copiar]');
  Array.prototype.forEach.call(botoes, function (b) {
    b.addEventListener('click', function () {
      var texto = b.getAttribute('data-copiar');
      var aviso = b.nextElementSibling;
      var original = b.getAttribute('data-rotulo') || b.textContent;
      b.setAttribute('data-rotulo', original);
      var ok = function () {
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
