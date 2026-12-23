{
const WHATSAPP=CONFIG.whatsapp;
const $=i=>document.getElementById(i),QA=s=>[...document.querySelectorAll(s)];
const hoje=['O que existe hoje?',['Nada','Ciclone','Filtro de mangas','Não sei']],prazo=['Para quando?',['O quanto antes','Antes da próxima safra','Só pesquisando']];
const N={
moega:['Pó na moega',[['Como o caminhão descarrega?',['Tombador','Caçamba basculante','Graneleiro','Mais de um tipo']],['Quantas moegas?',['1','2','3 ou mais']],hoje,prazo],'O ponto de partida é um sistema de captação na moega, com dutos até um filtro de mangas. O tamanho depende das medidas da moega.'],
secador:['Pó no secador ou na limpeza',[['Onde o pó aparece?',['Secador','Máquina de limpeza','Os dois']],hoje,prazo],'O ponto de partida é captar o pó na saída do equipamento e levar até um filtro de mangas.'],
interno:['Pó em túneis, poços e elevadores',[['Onde o pó se acumula?',['Túnel','Poço','Elevador de grãos','Mais de um lugar']],hoje,prazo],'O ponto de partida é um sistema com vários pontos de captação ligados ao mesmo filtro.'],
vedacao:['Vedação de silos e armazéns',[['O que precisa vedar?',['Silo','Armazém','Outro']],['Qual é o problema?',['Entrada de água','Preparação para nova safra','Os dois']],prazo],'O ponto de partida é o kit de vedação Vedall. A quantidade depende da área e do estado das chapas.'],
elevador:['Elevador para manutenção de silos',[['Quantos silos?',['1 a 3','4 a 8','Mais de 8']],['Que altura, mais ou menos?',['Até 15 m','15 a 25 m','Mais de 25 m','Não sei']],prazo],'O elevador é um lançamento da Cereall. A equipe envia a apresentação técnica e confirma se ele atende aos seus silos.'],
pecas:['Peças e reposição',[['Que tipo de peça?',['Mangas e filtros','Dutos e conexões','Eletrônicos','Outro']],prazo],'Descreva a peça no campo de observações. Se puder, informe medidas e equipamento.']};
// Fotos e medidas que ajudam a equipe em cada caso
const J={moega:['Foto geral da moega, com o caminhão','Largura e comprimento da moega','Foto do espaço livre para o filtro'],secador:['Foto do secador ou da máquina de limpeza','Foto do ponto por onde o pó sai','Marca e modelo do equipamento'],interno:['Fotos dos pontos com mais pó','Medidas do túnel, poço ou elevador','Foto do que já está instalado'],vedacao:['Foto das chapas ou frestas','Altura e diâmetro do silo, ou medidas do armazém','Foto do telhado, se puder ser feita do chão'],elevador:['Foto geral dos silos','Altura e diâmetro de cada um','Foto da escada atual'],pecas:['Foto da peça e da etiqueta','Medidas da peça','Quantidade']};
let S={s:0,need:'',a:{},v:{}};const F=['nome','empresa','fone','email','cidade','obs'];
const bt=(t,on)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',on);return b};
function qs(){const h=$('qs');h.textContent='';$('qe').textContent='';if(!S.need)return;N[S.need][1].forEach(([q,o])=>{const f=document.createElement('fieldset'),l=document.createElement('legend'),d=document.createElement('div');l.textContent=q;d.className='op s';o.forEach(t=>{const b=bt(t,S.a[q]===t);b.onclick=()=>{S.a[q]=t;$('qe').textContent='';[...d.children].forEach(c=>c.setAttribute('aria-pressed',c===b))};d.append(b)});f.append(l,d);h.append(f)})}
function pedido(){const v=S.v;return['Pedido de orçamento: '+N[S.need][0],'',...N[S.need][1].map(([q])=>q+' '+(S.a[q]||'não informado')),'','Nome: '+v.nome,v.empresa&&'Empresa: '+v.empresa,v.fone&&'Telefone: '+v.fone,v.email&&'E-mail: '+v.email,v.cidade&&'Cidade: '+v.cidade,v.obs&&'Observações: '+v.obs].filter((x,i)=>x||i<N[S.need][1].length+3&&x==='').join('\n')}
function show(foco){QA('[data-s]').forEach(e=>e.hidden=+e.dataset.s!==S.s);QA('.bar i').forEach((e,i)=>e.classList.toggle('on',i<=S.s));[...$('needs').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===S.need));qs();
if(S.need)$('rec').textContent=N[S.need][2];
if(S.s===3){$('aj').replaceChildren(...J[S.need].map(x=>{const l=document.createElement('li');l.textContent=x;return l}));const t=pedido();$('txt').textContent=t;$('mail').href='mailto:vendas@cereall.com.br?subject='+encodeURIComponent('Orçamento: '+N[S.need][0])+'&body='+encodeURIComponent(t);if(WHATSAPP){$('wa').hidden=false;$('wa').href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(t)}}
if(foco){$('box').scrollIntoView({block:'start'});if(S.s===3)$('done').focus({preventScroll:true})}}
const pick=k=>{if(S.need!==k)S.a={};S.need=k;S.s=1;show(true)};
Object.keys(N).forEach(k=>{const b=bt(N[k][0],false);b.dataset.k=k;b.onclick=()=>pick(k);$('needs').append(b)});
$('to2').onclick=()=>{const i=N[S.need][1].findIndex(([q])=>!S.a[q]);if(i<0){S.s=2;return show(true)}$('qe').textContent='Falta responder: '+N[S.need][1][i][0];$('qs').children[i].querySelector('button').focus()};QA('[data-back]').forEach(b=>b.onclick=()=>{S.s--;show(true)});
F.forEach(i=>$(i).oninput=()=>S.v[i]=$(i).value.trim());
$('fone').onblur=()=>{const d=$('fone').value.replace(/\D/g,'').replace(/^55(?=\d{10,11}$)/,'');if(/^\d{10,11}$/.test(d))S.v.fone=$('fone').value=d.replace(/^(\d\d)(\d{4,5})(\d{4})$/,'($1) $2-$3')};
$('fm').onsubmit=e=>{e.preventDefault();F.forEach(i=>S.v[i]=$(i).value.trim());const v=S.v,mok=/^\S+@\S+\.\S+$/.test(v.email),dig=v.fone.replace(/\D/g,'').length;let m='',f;
if(!v.nome)[m,f]=['Informe seu nome.','nome'];else if(!v.fone&&!v.email)[m,f]=['Informe um telefone ou um e-mail para a resposta.','fone'];else if(v.fone&&dig<10)[m,f]=['O telefone precisa ter DDD e número.','fone'];else if(v.email&&!mok)[m,f]=['Confira o e-mail: ele deve ser como nome@empresa.com.br.','email'];else if(!$('ok').checked)[m,f]=['Marque a autorização para continuar.','ok'];
$('err').textContent=m;if(m)return $(f).focus();S.s=3;show(true)};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(pedido());$('copy').textContent='Pedido copiado'}catch{const r=document.createRange();r.selectNodeContents($('txt'));getSelection().removeAllRanges();getSelection().addRange(r);$('copy').textContent='Texto selecionado, copie agora'}setTimeout(()=>$('copy').textContent='Copiar pedido',2500)};

if(WHATSAPP){$('fw').hidden=false;$('fwa').href='https://wa.me/'+WHATSAPP;$('fwa').textContent=WHATSAPP.replace(/^55(\d\d)(\d{4,5})(\d{4})$/,'($1) $2-$3')}
window.diagnostico=(k,sinais)=>{if(sinais){const o=$('obs').value.split('\n').filter(l=>!l.startsWith('Sinais: ')).join('\n').trim();S.v.obs=$('obs').value=['Sinais: '+sinais.join('; ')+'.',o].filter(Boolean).join('\n')}pick(k)};
show();
}
