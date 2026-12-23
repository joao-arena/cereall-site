{
const el=i=>document.getElementById(i);
const P={
elevador:['elevador-560','Elevador para manutenção de silos','Lançamento: leva a equipe até o ponto de manutenção do silo.'],
moega:['moega-corte','Captação de pó em moegas','Projeto e instalação para a descarga de caminhões, do ponto de captação ao filtro.'],
interno:['duplo-1180','Filtros de mangas','Retêm o pó vindo de moegas, equipamentos e espaços confinados. Também substituem ciclones metálicos.'],
secador:['silos-1180','Secadores e limpeza de grãos','Equipamentos que captam o pó e ajudam a limpar os grãos.'],
vedacao:['vedacao-560','Vedação de silos e armazéns','Kit de vedação Vedall para silos, armazéns e outras estruturas.'],
pecas:['pecas-560','Peças e canalizações','Reposição, acessórios, dutos, eletrônicos, filtros e ciclones.']};
const Q={
elevador:['Acesso difícil ao alto do silo','Segurança da equipe','Manutenção demorada'],
moega:['Muita poeira na descarga','Pó incomoda a equipe ou vizinhos','Sistema atual não dá conta'],
interno:['Pó acumulado no local','Ciclone antigo','Pouco espaço para instalar'],
secador:['Pó na saída do secador','Grão com muita impureza','Sistema atual não dá conta'],
vedacao:['Entrada de água','Frestas nas chapas','Preparar para a nova safra'],
pecas:['Peça quebrada ou gasta','Manutenção programada','Ampliar o sistema']};
const arte=k=>`<img src="img/${P[k][0]}.webp" alt="">`;
document.querySelectorAll('.g [data-need]').forEach(b=>{if(CONFIG.videos[b.dataset.need])b.textContent='Ver vídeo e conversar'});
document.body.insertAdjacentHTML('beforeend','<dialog id="pd" aria-labelledby="pt"><header><h2 id="pt"></h2><button id="px" class="fx" aria-label="Fechar">×</button></header><div id="pv"></div><div class="c"><p id="pp"></p><h3 id="ph3">Qual problema você quer resolver?</h3><div class="op s" id="po" role="group" aria-labelledby="ph3"></div><label class="lt">Conte com suas palavras (opcional)<textarea id="pm" rows="2"></textarea></label><div class="n"><a class="b" id="pw" target="_blank" rel="noopener"></a><button class="t" id="pq">Responder ao diagnóstico</button></div></div></dialog>');
const pd=el('pd');let atual,sel=[];
function link(){const nome=P[atual][1],o=el('pm').value.trim(),m=['Olá! Vi no site da Cereall: '+nome+'.',sel.length&&'Quero resolver: '+sel.join(', ')+'.',o,!sel.length&&!o&&'Quero saber mais.'].filter(Boolean).join('\n');
el('pw').href=CONFIG.whatsapp?'https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent(m):'mailto:vendas@cereall.com.br?subject='+encodeURIComponent(nome)+'&body='+encodeURIComponent(m)}
function abrir(k){atual=k;const [,nome,texto]=P[k],u=CONFIG.videos[k],yt=u&&u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
el('pt').textContent=nome;el('pp').textContent=texto;
if(!u)el('pv').innerHTML=arte(k);else{const v=document.createElement(yt?'iframe':'video');if(yt){v.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';v.allowFullscreen=true;v.referrerPolicy='strict-origin-when-cross-origin';v.title='Vídeo: '+nome;v.src='https://www.youtube-nocookie.com/embed/'+yt[1]+'?autoplay=1&rel=0&playsinline=1'}else{v.controls=v.autoplay=v.playsInline=true;v.src=u}el('pv').replaceChildren(v)}
el('pw').textContent=CONFIG.whatsapp?'Conversar no WhatsApp':'Conversar por e-mail';
sel=[];el('pm').value='';el('po').replaceChildren(...Q[k].map(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',false);b.onclick=()=>{const on=!sel.includes(t);sel=on?[...sel,t]:sel.filter(x=>x!==t);b.setAttribute('aria-pressed',on);link()};return b}));link();
pd.showModal()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-need]');if(b)abrir(b.dataset.need);if(e.target===pd)pd.close()});
el('pm').oninput=link;el('px').onclick=()=>pd.close();pd.onclose=()=>el('pv').replaceChildren();
el('pq').onclick=()=>{pd.close();window.diagnostico(atual)};
}
