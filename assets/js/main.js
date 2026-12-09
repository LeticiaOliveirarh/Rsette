/* Rsette: JavaScript mínimo. Gaveta do menu no celular e botão de copiar o e-mail. */
(function () {
  'use strict';
  var botao = document.getElementById('menu-botao');
  var gaveta = document.getElementById('menu');
  var fechar = document.getElementById('menu-fechar');
  var veu = document.getElementById('veu');
  if (botao && gaveta) {
    botao.setAttribute('aria-expanded', 'false');
    var alternar = function (abrir) {
      gaveta.classList.toggle('aberto', abrir);
      if (veu) veu.classList.toggle('aberto', abrir);
      botao.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      document.documentElement.classList.toggle('travado', abrir);
      if (abrir && fechar) { window.setTimeout(function () { fechar.focus(); }, 60); }
      if (!abrir) { botao.focus(); }
    };
    botao.addEventListener('click', function () { alternar(true); });
    if (fechar) fechar.addEventListener('click', function () { alternar(false); });
    if (veu) veu.addEventListener('click', function () { alternar(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && gaveta.classList.contains('aberto')) { alternar(false); }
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
      var falha = function () { if (aviso) aviso.textContent = 'Não foi possível copiar. Selecione o endereço e copie manualmente.'; };
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(texto).then(ok, falha); } else { falha(); }
    });
  });

  // Entrada suave dos blocos ao rolar. Sem suporte ou com movimento reduzido, tudo aparece de uma vez.
  var alvos = document.querySelectorAll('.areas > li, .passos li, .linhas > li, .dados > div, .pauta > li, .pauta2 > li, .pauta-destaque, .tempo li, .publico, .sec h2, .item, .curso, .arte, .fecha .texto');
  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduz) {
    var obs = new IntersectionObserver(function (itens) {
      itens.forEach(function (i) { if (i.isIntersecting) { i.target.classList.add('vis'); obs.unobserve(i.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(alvos, function (el, n) { el.classList.add('rev'); obs.observe(el); });
  }
})();
