// Filtro de mangas visto por dentro: a camada de pó cresce e o jato de ar a derruba
{
const el=i=>document.getElementById(i),R=Math.random,calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=el('fc'),c=cv.getContext('2d'),M=[0,1,2,3,4].map(i=>330+i*92),T=190,B=490,L=23;
let carga=.42,saco=.2,ar=[],cai=[],jato=0,ult='',modo=0,suj=0;
const est=()=>{const p=Math.round(carga*100);el('mt').setAttribute('aria-valuenow',p);el('mt').firstElementChild.style.width=p+'%';
const m=modo===2?'Uma manga furada deixa o pó passar para o lado limpo. Pó na saída de ar é sinal de troca.':modo===1&&carga>=.85?'Sem limpeza, a camada fecha o tecido. A sucção cai, e a poeira volta a se espalhar na moega.':jato>0?'O jato de ar solta o pó, que desce pelo funil até o saco.':p>=85?'Mangas carregadas: o ar passa com dificuldade. Hora de limpar.':p>=45?'A camada de pó está crescendo do lado de fora do tecido.':'Mangas limpas: o ar passa com facilidade.';if(m!==ult)el('mm').textContent=ult=m};
function passo(){
if(jato>0){jato-=.012;const q=Math.min(carga,.016);carga-=q;if(q>0)for(let i=0;i<9;i++){const m=M[R()*5|0];cai.push({x:m+(R()<.5?-1:1)*(L+4+R()*6),y:T+30+R()*(B-T-30),v:1+R()*2,r:2+R()*3})}}
else{carga=Math.min(1,carga+(modo===1?.0045:.0007));if(carga>=1&&modo!==1)jato=1}
const f=1-carga*(modo===1?.86:.62);if(ar.length<240&&R()<.95*f)for(let k=0;k<2;k++)ar.push({x:60,y:545+R()*44,m:M[R()*5|0],a:T+50+R()*(B-T-70),q:false,f:0,r:2+R()*2.4,s:R()<.5?-1:1});
ar=ar.filter(p=>{const v=3.6*f+.7;if(p.f===0){p.x+=v;if(p.x>255+R()*40)p.f=1}
else if(p.f===1){const ax=p.m+p.s*46,ay=p.a;const dx=ax-p.x,dy=ay-p.y,d=Math.hypot(dx,dy)||1;p.x+=dx/d*Math.min(v,d);p.y+=dy/d*Math.min(v,d);if(d<6)p.f=2}
else if(p.f===2){p.x+=(p.m-p.x)*.12;if(Math.abs(p.x-p.m)<9){p.f=3;p.r=2.2;p.q=modo===2&&p.m===M[2]}}
else if(p.f===3){p.y-=v;if(p.y<130)p.f=4}
else{p.x+=v*1.3;p.y+=(112-p.y)*.06}return p.x<960});
cai=cai.filter(p=>{p.v=Math.min(6,p.v+.09);p.y+=p.v;if(p.y>B+30){const t=(p.y-B-30)/150;p.x+=(515-p.x)*Math.min(.12,.02+t*.08)}if(p.y>755-saco*80){saco=Math.min(1,saco+.0006);return false}return true});if(saco>=1&&!cai.length)saco=.15}
const pol=(cor,...p)=>{c.fillStyle=cor;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill()};
const cx=(cor,x,y,w,h)=>{c.fillStyle=cor;c.fillRect(x,y,w,h)};
const txt=(t,x,y,a='left')=>{c.font=`600 ${Math.min(38,Math.max(25,13500/(cv.clientWidth||600)))}px Archivo,Arial,sans-serif`;c.textAlign=a;c.fillStyle='#fff';c.fillText(t,x,y)};
function pinta(){c.clearRect(0,0,1000,840);
cx('#7e8d93',50,530,220,78);cx('#46525a',50,540,230,58);cx('#7e8d93',760,80,200,66);cx('#5d7d8c',750,90,210,46);
cx('#8d9ba1',262,52,506,560);cx('#5d7d8c',276,66,478,112);cx('#39454b',276,190,478,408);
pol('#8d9ba1',[262,612],[768,612],[568,712],[462,712]);pol('#39454b',[280,598],[750,598],[556,700],[474,700]);cx('#39454b',276,560,478,40);cx('#39454b',262,540,20,58);cx('#5d7d8c',750,90,20,46);
cx('#c9d3d6',276,178,478,14);
cx('#c9d3d6',290,92,440,12);
c.strokeStyle='#66747b';c.lineWidth=12;c.beginPath();c.moveTo(290,612);c.lineTo(290,826);c.moveTo(740,612);c.lineTo(740,826);c.stroke();cx('#0c2011',240,824,560,8);
const tre=jato>0?Math.sin(jato*90)*3:0;
M.forEach(m=>{const e=carga*15;c.fillStyle='#b98a45';c.beginPath();c.roundRect(m-L-e,T+10,2*(L+e),B-T-8+e,[4,4,L,L]);c.fill();
c.fillStyle='#eef1ec';c.beginPath();c.roundRect(m-L-tre,T-2,2*(L+tre),B-T,[0,0,L,L]);c.fill();c.fillStyle='#cfd9da';c.beginPath();c.roundRect(m-L+8,T-14,2*L-16,B-T+4,[0,0,14,14]);c.fill();
cx('#66747b',m-5,104,10,18);if(jato>.55){c.globalAlpha=(jato-.55)*2;pol('#fff',[m-5,122],[m+5,122],[m+17,300],[m-17,300]);c.globalAlpha=1}});
if(modo===2){c.fillStyle='#5a2a1a';c.beginPath();c.ellipse(M[2]+8,350,13,22,.3,0,7);c.fill();c.strokeStyle='#f47129';c.lineWidth=4;c.stroke()}
for(const p of ar){c.fillStyle=p.f<2||p.q?'#c99b55':'#dff1f7';c.globalAlpha=p.f<2?.9:.75;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}c.globalAlpha=1;
c.fillStyle='#c99b55';for(const p of cai){c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}
c.fillStyle='#d9ddd6';c.beginPath();c.roundRect(448,706,134,116,[4,4,20,20]);c.fill();const h=saco*88;c.fillStyle='#b98a45';c.beginPath();c.roundRect(456,814-h,118,h,[6,6,14,14]);c.fill();cx('#66747b',444,702,142,10);
txt('Ar com pó',50,512);txt('Ar limpo',960,62,'right');est()}
const situ=v=>{modo=v;document.querySelectorAll('.mo button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===v));if(calmo){carga=v===1?1:.3;ar=[];for(let i=0;i<300;i++)passo();pinta()}};
document.querySelectorAll('.mo button').forEach(b=>b.onclick=()=>{ex.para();situ(+b.dataset.m);if(b.dataset.m==='2')ex.vai(3);if(b.dataset.m==='1')ex.vai(4)});
el('limpa').onclick=()=>{if(modo===1)situ(0);if(calmo){carga=0;saco=Math.min(1,saco+.2);ult='';pinta();return}if(jato<=0)jato=1};
const ex=explica({cont:el('fr'),vb:[1000,840],lista:el('fil'),faixa:el('fif'),botao:el('fib'),itens:[[120,569,'Entrada','O ar com pó chega pelo duto, puxado pelo ventilador.'],[422,270,'Mangas','São tubos de tecido. O ar atravessa, e o pó fica do lado de fora.'],[330,140,'Câmara limpa','Fica separada das mangas por uma chapa. Só o ar filtrado chega aqui.'],[880,112,'Saída de ar','O ar sai limpo. Se aparecer pó aqui, há manga furada ou mal encaixada.'],[690,98,'Jato de ar','Um sopro rápido entra por cima, sacode o tecido e solta a camada de pó.'],[514,650,'Funil','Junta o pó que cai das mangas e leva até a saída de baixo.'],[640,772,'Saco de pó','Recebe o pó. Precisa ser trocado antes de encher até o funil.']]});
for(let i=0;i<420;i++)passo();carga=.55;pinta();document.fonts?.ready.then(pinta);
if(!calmo){let vis=false,t0=0;const io=new IntersectionObserver(e=>vis=e[0].isIntersecting);io.observe(cv);const l=t=>{if(vis&&t-t0>15){t0=t;passo();pinta()}requestAnimationFrame(l)};requestAnimationFrame(l)}
}
