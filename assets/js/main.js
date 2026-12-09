/* RSETTE: JavaScript mínimo.
   1. Menu do celular.
   2. Botão de copiar o e-mail.
   3. Filtro por veículo na página Em pauta.
   4. Entrada suave dos blocos ao rolar. */
(function () {
  'use strict';
  var raiz = document.documentElement;

  /* 1. Menu do celular */
  var abrir = document.getElementById('abrir-menu');
  var painel = document.getElementById('menu');
  var fechar = document.getElementById('fechar-menu');
  if (abrir && painel && fechar) {
    var anterior = null;
    abrir.setAttribute('role', 'button');
    var alternar = function (aberto) {
      painel.setAttribute('data-aberto', aberto ? 'true' : 'false');
      painel.setAttribute('aria-hidden', aberto ? 'false' : 'true');
      abrir.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      raiz.classList.toggle('travado', aberto);
      if (aberto) {
        anterior = document.activeElement;
        window.setTimeout(function () { fechar.focus(); }, 30);
      } else if (anterior) {
        anterior.focus();
      }
    };
    abrir.addEventListener('click', function (e) { e.preventDefault(); alternar(true); });
    fechar.addEventListener('click', function () { alternar(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && painel.getAttribute('data-aberto') === 'true') { alternar(false); }
    });
    painel.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var itens = painel.querySelectorAll('a, button');
      var primeiro = itens[0];
      var ultimo = itens[itens.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
    });
  }

  /* 2. Copiar o e-mail */
  Array.prototype.forEach.call(document.querySelectorAll('[data-copiar]'), function (b) {
    var original = b.textContent;
    var aviso = document.getElementById(b.getAttribute('aria-describedby'));
    b.addEventListener('click', function () {
      var texto = b.getAttribute('data-copiar');
      var ok = function () {
        b.textContent = 'Copiado';
        if (aviso) aviso.textContent = 'O e-mail foi copiado.';
        window.setTimeout(function () { b.textContent = original; if (aviso) aviso.textContent = ''; }, 2600);
      };
      var falha = function () {
        if (aviso) aviso.textContent = 'Não foi possível copiar. Selecione o endereço e copie.';
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(ok, falha);
      } else { falha(); }
    });
  });

  /* 3. Filtro por veículo (Em pauta). Os veículos são lidos das próprias matérias. */
  var arquivo = document.getElementById('arquivo');
  var filtro = document.getElementById('filtro');
  var seletor = document.getElementById('filtro-veiculo');
  if (arquivo && filtro && seletor) {
    var materias = arquivo.querySelectorAll('.materia');
    var nomes = [];
    Array.prototype.forEach.call(materias, function (m) {
      var v = m.getAttribute('data-veiculo');
      if (v && nomes.indexOf(v) === -1) nomes.push(v);
    });
    nomes.sort(function (a, b) { return a.localeCompare(b, 'pt-BR'); });

    var botoes = [];
    var criarBotao = function (rotulo, valor) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = rotulo;
      b.setAttribute('data-valor', valor);
      b.setAttribute('aria-pressed', valor === '' ? 'true' : 'false');
      b.addEventListener('click', function () { aplicar(valor); });
      filtro.appendChild(b);
      botoes.push(b);
    };
    criarBotao('Todos os veículos', '');
    nomes.forEach(function (n) {
      criarBotao(n, n);
      var o = document.createElement('option');
      o.value = n; o.textContent = n;
      seletor.appendChild(o);
    });
    seletor.addEventListener('change', function () { aplicar(seletor.value); });

    var aplicar = function (valor) {
      Array.prototype.forEach.call(materias, function (m) {
        m.hidden = valor !== '' && m.getAttribute('data-veiculo') !== valor;
      });
      Array.prototype.forEach.call(arquivo.querySelectorAll('.ano'), function (g) {
        g.hidden = g.querySelectorAll('.materia:not([hidden])').length === 0;
      });
      botoes.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-valor') === valor ? 'true' : 'false'); });
      seletor.value = valor;
    };
  }

  /* 4. Entrada suave */
  var alvos = document.querySelectorAll('.surge');
  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduz) {
    raiz.classList.add('anima');
    var obs = new IntersectionObserver(function (itens) {
      itens.forEach(function (i) {
        if (i.isIntersecting) { i.target.classList.add('visivel'); obs.unobserve(i.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(alvos, function (el) { obs.observe(el); });
  }
})();
