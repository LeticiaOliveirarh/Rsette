/* RSETTE, prévia: menu do celular, copiar o e-mail e filtro por veículo. */
(function(){
  var b=document.getElementById('abrir-menu'),p=document.getElementById('menu');
  if(b&&p){b.addEventListener('click',function(){var a=p.classList.toggle('aberto');b.setAttribute('aria-expanded',a?'true':'false');b.textContent=a?'Fechar':'Menu';});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&p.classList.contains('aberto')){b.click();b.focus();}});}
  Array.prototype.forEach.call(document.querySelectorAll('[data-copiar]'),function(c){
    var o=c.textContent,av=document.getElementById(c.getAttribute('aria-describedby'));
    c.addEventListener('click',function(){
      var ok=function(){c.textContent='Copiado';if(av)av.textContent='O e-mail foi copiado.';setTimeout(function(){c.textContent=o;if(av)av.textContent='';},2600);};
      var falha=function(){if(av)av.textContent='Não foi possível copiar. Selecione o endereço e copie.';};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(c.getAttribute('data-copiar')).then(ok,falha);}else{falha();}
    });
  });
  var s=document.getElementById('filtro-veiculo'),arq=document.getElementById('arquivo');
  if(s&&arq){
    var ms=arq.querySelectorAll('.materia'),n=[];
    Array.prototype.forEach.call(ms,function(m){var v=m.getAttribute('data-veiculo');if(v&&n.indexOf(v)<0)n.push(v);});
    n.sort(function(a,b){return a.localeCompare(b,'pt-BR');});
    n.forEach(function(v){var o=document.createElement('option');o.value=v;o.textContent=v;s.appendChild(o);});
    s.addEventListener('change',function(){
      Array.prototype.forEach.call(ms,function(m){m.hidden=!!s.value&&m.getAttribute('data-veiculo')!==s.value;});
      Array.prototype.forEach.call(arq.querySelectorAll('.ano'),function(a){a.hidden=!a.querySelector('.materia:not([hidden])');});
    });
  }
})();
