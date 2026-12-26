// Página pública dos serviços feitos: lista com filtro e um endereço (#s=...) para cada serviço
{
const el=i=>document.getElementById(i);let S=[],filtro='',lugar=0;
const lista=()=>{const v=S.filter(s=>!filtro||s.tipo===filtro);el('cg').innerHTML=v.map(Caso.cartao).join('');el('fil').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===filtro))};
const rota=foco=>{const id=location.hash.match(/^#s=([\w-]+)$/)?.[1],s=id&&S.find(x=>x.id===id);if(id&&!s){el('av').textContent='Este serviço não está mais no site. Veja os outros.';el('av').hidden=false}
if(s&&!el('lista').hidden)lugar=scrollY;el('lista').hidden=!!s;el('caso').hidden=!s;document.title=(s?s.titulo:'Serviços feitos')+' | Cereall';
if(s){Caso.mostra(el('cc'),s);el('qr').href='index.html?servico='+(s.tipo==='outro'?'':s.tipo)+'#diagnostico';el('cp').textContent='Copiar link deste serviço';scrollTo({top:0,behavior:'instant'});if(foco)el('cc').querySelector('.ct').focus({preventScroll:true})}else{el('cc').replaceChildren();if(foco)scrollTo({top:lugar,behavior:'instant'})}};
el('cp').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);el('cp').textContent='Link copiado'}catch{prompt('Copie o link:',location.href)}};
Dados.publicados().then(l=>{S=l;const t=Object.keys(TIPOS).filter(k=>S.some(s=>s.tipo===k));el('av').hidden=S.length>0;if(!S.length)el('av').textContent='Os primeiros serviços estão sendo preparados. Enquanto isso, veja as fotos de obras na página inicial.';
if(t.length>1){el('fil').hidden=false;el('fil').innerHTML=[['','Todos'],...t.map(k=>[k,TIPOS[k]])].map(x=>`<button type="button" data-t="${x[0]}">${x[1]}</button>`).join('');el('fil').onclick=e=>{const b=e.target.closest('button');if(b){filtro=b.dataset.t;lista()}}}
lista();rota();addEventListener('hashchange',()=>rota(true))}).catch(()=>{el('av').textContent='Não foi possível carregar os serviços agora. Tente de novo em alguns minutos ou ligue para (55) 3375-1616.'});
}
