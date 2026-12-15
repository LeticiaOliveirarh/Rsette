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

/* Movimento: entrada suave e ondas. Desliga quando a pessoa pede menos movimento. */
(function(){
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.documentElement.classList.add('mexe');
  var alvos=document.querySelectorAll('.miolo h1,.miolo h2,.miolo h3,.miolo p,.miolo li,.miolo .botao,.miolo figure,.materia');
  var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visto');ob.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
  Array.prototype.forEach.call(alvos,function(el){
    if(el.closest('.lado,.painel,.rodape'))return;
    var irmaos=el.parentNode?Array.prototype.indexOf.call(el.parentNode.children,el):0;
    el.style.transitionDelay=Math.min(irmaos,4)*70+'ms';
    el.classList.add('surgir');ob.observe(el);
  });
  var ondas=document.querySelectorAll('.painel-marca img,.faixa img,.foto img'),clin=document.querySelector('.pessoas .clinico');
  var pedido=false;
  function mexe(){pedido=false;var h=window.innerHeight;
    Array.prototype.forEach.call(ondas,function(i){var r=i.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var f=(r.top+r.height/2-h/2)/h;i.style.transform='translate3d(0,'+(f*-9).toFixed(2)+'%,0)';});
    if(clin){var r=clin.getBoundingClientRect();if(r.bottom>0&&r.top<h)clin.style.setProperty('--dy',((r.top+r.height/2-h/2)*-0.12).toFixed(1)+'px');}
  }
  window.addEventListener('scroll',function(){if(!pedido){pedido=true;requestAnimationFrame(mexe);}},{passive:true});
  window.addEventListener('resize',mexe);mexe();
})();
