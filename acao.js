// Secador, vedação e peças: animações com interruptor e partes explicadas
{
const el=i=>document.getElementById(i),R=Math.random,calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const vezes=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const roda=(id,f)=>{for(let i=0;i<200;i++)f(false);f(true);if(calmo)return;let vis=false,t0=0;const io=new IntersectionObserver(e=>vis=e[0].isIntersecting);io.observe(el(id));const l=t=>{if(vis&&t-t0>15){t0=t;f(true)}requestAnimationFrame(l)};requestAnimationFrame(l)};
const seguir=(p,way,v)=>{const [x,y]=way[p.w],dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy)||1;p.x+=dx/d*Math.min(v,d);p.y+=dy/d*Math.min(v,d);if(d<v+1)p.w++;return p.w<way.length};
const bola=(c,p,cor,a=1)=>{c.globalAlpha=a;c.fillStyle=cor;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();c.globalAlpha=1};
const fundo=`<path fill="#cfdde1" d="M0 0h800v600H0z"/><path fill="#b9cbd1" d="M0 380q200-50 420-20t380-20v190H0z"/><path fill="#7f8a82" d="M0 526h800v74H0z"/><path fill="#a5aca6" d="M0 526h800v12H0z"/>`;
const marca=(x,y)=>`<g transform="translate(${x} ${y})"><path fill="#d92b2b" d="M14 0h64l-6 14H8z"/><path fill="#f47129" d="M7 20h64l-6 14H1z"/><path fill="#1b4d22" d="M0 40h64l-6 14H-6z"/></g>`;
const filtro=(x,y)=>`<path stroke="#46534c" stroke-width="8" d="M${x+10} ${y+200}v146M${x+110} ${y+200}v146"/><path fill="#c3cdd1" d="M${x} ${y}h120v210H${x}z"/><path fill="#87959b" d="M${x+92} ${y}h28v210h-28z"/><path fill="#a9b6bb" d="M${x} ${y+210}h120l-44 58H${x+44}z"/><path fill="#e4e2d9" d="M${x+34} ${y+268}h52l8 78h-68z"/>${marca(x+22,y+40)}`;
const svg=(id,d)=>el(id).insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 800 600" aria-hidden="true">${d}</svg>`);
const chave=(id,m,txt,fn)=>{el(id).onclick=()=>{const on=el(id).getAttribute('aria-checked')!=='true';el(id).setAttribute('aria-checked',on);el(m).textContent=txt[+on];fn(on)}};

// Secador
{svg('sec',fundo+`<path stroke="#66747b" stroke-width="26" d="M150 60v340"/><path stroke="#8d9ba1" stroke-width="16" d="M150 60v340"/><path fill="none" stroke="#66747b" stroke-width="20" d="M150 66h130l34 40"/>
<path fill="#5c4a3c" d="M40 410h140v116H40z"/><path fill="#42352b" d="M30 398h160v14H30z"/><path fill="#1d1714" d="M66 446h64v54H66z"/><path id="fogo" fill="#f47129" d="M74 500q-4-26 14-42 2 14 10 18 2-16 14-24 14 26 8 48z"/><path fill="#8d6a4f" d="M180 440h70v44h-70z"/>
<path fill="#a9b6bb" d="M250 120h140v372H250z"/><path fill="#dfe6e8" d="M250 120h140v14H250z"/><path fill="#39454b" d="M266 150h108v320H266z"/><path fill="#8d9ba1" d="M264 100h112l14 20H250zM280 492h80l-24 34h-32z"/>
<path fill="#66747b" d="${vezes(10,i=>`M${i%2?320:276} ${172+i*29}h44l-6 9h-32z`)}"/>
<path fill="#8d9ba1" d="M390 200h50v190h-50z"/><path fill="#5c696e" d="M430 214h12v160h-12z"/>
<g id="secd"><path fill="none" stroke="#5c696e" stroke-width="32" d="M440 294h90V170h100"/><path fill="none" stroke="#d3dcde" stroke-width="20" d="M440 294h90V170h100"/>${filtro(620,140)}</g>`);
const c=el('secc').getContext('2d'),way=[[448,294],[530,294],[530,170],[640,170]];let on=false,G=[],Q=[],D=[],k=0;
const f=pinta=>{k++;if(k%2&&G.length<130)G.push({x:290+R()*60,y:152,r:3.4});G=G.filter(p=>{p.y+=1.5;p.x+=Math.sin(p.y/29*Math.PI+p.r)*.7;return p.y<520});
if(k%5==0)Q.push({x:180,y:452+R()*20,ty:180+R()*280,r:4});Q=Q.filter(p=>{if(p.x<256)p.x+=2;else{p.y+=(p.ty-p.y)*.06;p.x+=1.3}return p.x<392});
if(k%2)D.push({x:396,y:220+R()*150,vx:1+R()*1.6,vy:-.2-R()*.6,r:3+R()*4,l:0,w:0});D=D.filter(p=>{p.l++;if(on||p.w){p.r=Math.max(3,p.r*.98);return seguir(p,way,p.w?4.5:3)}p.x+=p.vx;p.y+=p.vy;p.r+=.11;p.vx*=.996;return p.l<330});
if(!pinta)return;el('fogo').setAttribute('transform',`translate(0 ${500*(-.12*Math.abs(Math.sin(k/9)))}) scale(1 ${1+.12*Math.abs(Math.sin(k/9))})`);
c.clearRect(0,0,800,600);G.forEach(p=>bola(c,p,'#e3b04b'));Q.forEach(p=>bola(c,p,'#f0703a',.75));D.forEach(p=>bola(c,p,p.w?'#9a6a2a':'#b98f56',p.w?.9:Math.min(.4,p.l*.03)*(on?1:1-p.l/330)))};
const op=()=>el('secd').setAttribute('opacity',on?1:.22);op();roda('sec',f);
const x=explica({cont:el('sec'),vb:[800,600],lista:el('secl'),faixa:el('secf'),botao:el('secb'),itens:[[315,72,'Entrada do grão','O grão úmido chega por cima e desce pela torre.'],[98,372,'Fornalha','Aquece o ar que vai secar o grão.'],[320,300,'Torre de secagem','O ar quente cruza a coluna de grãos e leva a umidade embora.'],[436,240,'Saída de ar','Junto com a umidade saem cascas leves e pó. É aqui que a poeira escapa.'],[680,300,'Captação e filtro','O duto recebe esse ar, e o filtro retém o pó antes que ele se espalhe pelo pátio.'],[320,500,'Saída do grão seco','O grão sai por baixo e segue para a limpeza ou para o silo.']]});
chave('secs','secm',['Sem captação: a casca e o pó saem com o ar e se espalham pelo pátio.','Com captação: o duto puxa o ar da saída, e o pó fica no filtro.'],v=>{on=v;op();if(calmo){D=[];for(let i=0;i<200;i++)f(false);f(true)}x.para();x.vai(v?4:3)})}

// Vedação
{svg('ved',`<path fill="#8193a0" d="M0 0h800v600H0z"/><g fill="#6f818e"><path d="M40 60q30-40 80-20 40-36 90 0 60-10 60 30H30q-10-6 10-10zM520 50q30-36 80-16 40-36 90 0 60-10 60 30H510q-10-8 10-14z"/></g><path fill="#5f6b63" d="M0 526h800v74H0z"/><path fill="#7d8880" d="M0 526h800v12H0z"/>
<path fill="#a9b6bb" d="M230 220h340v306H230z"/><path fill="#39454b" d="M248 220h304v306H248z"/><path fill="#d9a441" d="M248 372L400 300l152 72v154H248z"/><path fill="#e8bd62" d="M248 372L400 300l152 72v12L400 314 248 384z"/>
<path fill="#c3cdd1" d="M212 222L374 112h52l162 110z"/><path fill="#a3b0b6" d="M418 112h8l162 110H500z"/><path fill="#76858c" d="M368 96h64v18h-64z"/><path stroke="#87959b" stroke-width="3" d="M318 150l-30 72M400 114v108M482 150l30 72"/>
<path fill="#93a1a8" d="M230 220h18v306h-18zM552 220h18v306h-18z"/><path stroke="#5c696e" stroke-width="4" d="M228 296h22M228 372h22M228 448h22M550 296h22M550 372h22M550 448h22"/>
<g id="molh" fill="#6b4a1e"><ellipse cx="308" cy="352" rx="46" ry="26"/><ellipse cx="492" cy="352" rx="46" ry="26"/><ellipse cx="262" cy="506" rx="40" ry="20"/><ellipse cx="538" cy="506" rx="40" ry="20"/></g>
<g id="selo" fill="none" stroke="#f47129" stroke-width="8" stroke-linecap="round"><path d="M318 150l-30 72M482 150l30 72M400 116v106M214 224h374M368 114h64"/><path d="M230 286v20M230 362v20M230 438v20M570 286v20M570 362v20M570 438v20M224 524h30M546 524h30"/></g>`);
const c=el('vedc').getContext('2d');let on=false,C=[],I=[],m=.3,k=0;
const topo=x=>x<212||x>588?526:x<374?222-(x-212)*110/162:x>426?112+(x-426)*110/162:98;
const f=pinta=>{k++;for(let i=0;i<3;i++)C.push({x:R()*840-20,y:-10,w:0});C=C.filter(p=>{if(p.w){p.x+=p.x<400?-2.6:2.6;p.y=topo(p.x)-3;return p.x>212&&p.x<588}p.x-=.5;p.y+=9;const t=topo(p.x);if(p.y>=t){if(t<300&&R()<.5){p.w=1;return true}return false}return true});
if(!on&&k%9==0){const q=[[298,200],[502,200],[252,300],[548,376]][R()*4|0];I.push({x:q[0]+R()*8,y:q[1],v:1,r:4})}I=I.filter(p=>{p.v+=.12;p.y+=p.v;return p.y<(p.x>270&&p.x<530?350:506)});
m=on?Math.max(0,m-.004):Math.min(.85,m+.0015);if(!pinta)return;el('molh').setAttribute('opacity',m);c.clearRect(0,0,800,600);c.strokeStyle='#dcebf2';c.lineWidth=2.4;c.globalAlpha=.7;c.beginPath();C.forEach(p=>{if(!p.w){c.moveTo(p.x,p.y);c.lineTo(p.x+1.4,p.y-17)}});c.stroke();c.globalAlpha=1;C.forEach(p=>p.w&&bola(c,{...p,r:3},'#dcebf2',.8));I.forEach(p=>bola(c,p,'#4aa3d8'))};
const op=()=>el('selo').setAttribute('opacity',+on);op();roda('ved',f);
const x=explica({cont:el('ved'),vb:[800,600],lista:el('vedl'),faixa:el('vedf'),botao:el('vedb'),itens:[[318,172,'Emendas do telhado','A chuva escorre por aqui. Qualquer fresta entre as chapas vira goteira sobre o grão.'],[580,214,'Encontro do telhado com a parede','O vento empurra a água para dentro deste vão.'],[232,372,'Emendas e parafusos da parede','Furos e parafusos frouxos deixam a umidade passar.'],[562,512,'Base do silo','A água que se junta no piso entra por baixo e molha o fundo.'],[400,420,'Grão guardado','Grão molhado pode mofar, fermentar e grudar na parede. A vedação existe para proteger este ponto.']]});
chave('veds','vedm',['Sem vedação: a água entra pelas frestas e molha o grão.','Com vedação: as emendas em laranja estão fechadas, e a água escorre por fora.'],v=>{on=v;op();if(calmo){I=[];m=v?0:.7;f(true)}x.para();x.vai(v?4:0)})}

// Peças do sistema
{const g=(i,d)=>`<g data-p="${i}">${d}</g>`;
svg('pec',`<path fill="#e3e9e6" d="M0 0h800v600H0z"/><path fill="#aeb8b1" d="M0 526h800v74H0z"/>`+
g(1,`<path fill="none" stroke="#5c696e" stroke-width="34" stroke-linejoin="round" d="M100 400V130h130M306 110V70h114v96M540 190h70v230"/><path fill="none" stroke="#d3dcde" stroke-width="22" stroke-linejoin="round" d="M100 400V130h130M306 110V70h114v96M540 190h70v230"/><path stroke="#5c696e" stroke-width="4" d="M82 330h36M82 230h36M592 270h36M592 350h36"/>`)+
g(0,`<path fill="#1b4d22" d="M82 396h36l42 90H40z"/><path fill="#0c2410" d="M40 486h120v14H40z"/>`)+
g(2,`<path stroke="#46534c" stroke-width="7" d="M246 250v276M324 250v276"/><path fill="#8d9ba1" d="M228 110h114v120l-42 150h-30l-42-150z"/><path fill="#c3cdd1" d="M228 110h40v120l12 150h-10l-42-150z"/><path fill="#b98a45" d="M262 380h46v44h-46z"/>`)+
g(3,`<path stroke="#46534c" stroke-width="8" d="M414 380v146M530 380v146"/><path fill="#8d9ba1" d="M400 160h144v230H400z"/><path fill="#39454b" d="M412 172h120v206H412z"/><path fill="#5d7d8c" d="M412 172h120v34H412z"/><path fill="#eef1ec" d="${vezes(4,i=>`M${421+i*28} 206h18v118q-9 14-18 0z`)}"/><path fill="#a9b6bb" d="M400 390h144l-50 60h-44z"/><path fill="#f4f2ea" d="M444 450h56l8 74h-72z"/>`)+
g(4,`<path fill="#5c696e" d="M560 516h112v12H560z"/><path fill="#8d9ba1" d="M610 400h58V250h40v220q-4 56-60 56a56 56 0 0 1-56-56q0-44 40-54z"/><circle cx="648" cy="470" r="42" fill="#39454b"/><g id="pas">${vezes(6,i=>`<path fill="#d3dcde" transform="rotate(${i*60} 648 470)" d="M644 470q-6-22 6-37l9 5q-9 14-7 32z"/>`)}<circle cx="648" cy="470" r="9" fill="#f47129"/></g>`)+
g(5,`<path fill="none" stroke="#46534c" stroke-width="4" d="M752 260v240h-60"/><path fill="#f3f5f3" stroke="#46534c" stroke-width="4" d="M716 130h72v130h-72z"/><path fill="#14301b" d="M726 144h52v30h-52z"/><circle id="lu" cx="736" cy="200" r="8" fill="#2f7a3a"/><circle cx="766" cy="200" r="8" fill="#d92b2b"/><path stroke="#46534c" stroke-width="4" d="M728 228h48M728 242h48"/>`));
const c=el('pecc').getContext('2d'),W1=[[100,480],[100,130],[250,130],[306,200],[306,70],[420,70],[420,180]],W2=[[540,190],[610,190],[610,440],[688,470],[688,240]];let on=true,A=[],k=0,rot=0,sel=-1;
const f=pinta=>{k++;if(on){if(k%4==0)A.push({x:60+R()*80,y:494,w:0,r:4.5,a:0,g:R()<.45});if(k%9==0)A.push({x:532,y:190,w:0,r:4,a:1});rot+=7}else rot*=.999;
if(on)A=A.filter(p=>{if(p.g&&p.w>2&&!p.a){p.y+=3;return p.y<400}return seguir(p,p.a?W2:W1,3.2)});
if(!pinta)return;el('pas').setAttribute('transform',`rotate(${rot} 648 470)`);el('lu').setAttribute('fill',on?'#35c04a':'#4d5a51');c.clearRect(0,0,800,600);if(on)A.forEach(p=>bola(c,p,p.a?'#4a9cc0':'#a06a22',sel<0?.95:.45))};roda('pec',f);
const x=explica({cont:el('pec'),vb:[800,600],lista:el('pecl'),faixa:el('pecf'),botao:el('pecb'),muda:i=>{sel=i;document.querySelectorAll('#pec [data-p]').forEach(q=>q.setAttribute('opacity',i<0||+q.dataset.p===i?1:.25));if(calmo&&c)f(true)},itens:[[100,450,'Captador','Puxa o pó no ponto em que ele nasce. Hora de ver: a poeira escapa pelos lados.'],[100,230,'Dutos e curvas','Levam o ar com pó. Hora de ver: furo, amassado ou emenda solta, que derrubam a sucção.'],[285,230,'Ciclone','Gira o ar para separar o pó mais grosso. Hora de ver: chapa gasta ou pó fino escapando.'],[472,270,'Filtro e mangas','O tecido segura o pó fino. Hora de ver: pó na saída de ar, manga furada ou sucção fraca.'],[648,470,'Ventilador','Cria a sucção de todo o sistema. Hora de ver: ruído, vibração ou motor quente.'],[752,166,'Painel eletrônico','Liga o ventilador e comanda a limpeza das mangas. Hora de ver: a limpeza não dispara ou o sistema desarma.']]});
chave('pecs','pecm',['Desligado: sem o ventilador, o ar para e nada é captado.','Ligado: o pó, em marrom, segue até o filtro. O ar limpo, em azul, sai pelo ventilador.'],v=>{on=v;A=[];if(calmo){for(let i=0;i<200;i++)f(false)}f(true)})}

// Abas
const abas=['sec','ved','pec'],aba=(n,foco)=>{abas.forEach(k=>{const b=el('t-'+k),v=k===n;b.setAttribute('aria-selected',v);b.tabIndex=v?0:-1;el('a-'+k).hidden=!v;if(v&&foco)b.focus()})};
abas.forEach((k,i)=>{el('t-'+k).onclick=()=>aba(k);el('t-'+k).onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();aba(abas[(i+d+3)%3],true)}}});aba('sec');
document.querySelectorAll('[data-aba]').forEach(a=>a.addEventListener('click',()=>aba(a.dataset.aba)));

// Moega e elevador, nas cenas da abertura e do lançamento
const m=explica({cont:el('sim'),vb:[800,600],slice:true,faixa:el('simf'),botao:el('simb'),itens:[[415,520,'Moega','O caminhão descarrega aqui. A queda do grão levanta a poeira.'],[516,392,'Captador','Fica ao lado da moega e puxa a poeira antes que ela se espalhe.'],[564,262,'Duto','Leva o ar com pó até o filtro. O caminho é desenhado para o espaço que existe.'],[701,290,'Filtro de mangas','Segura o pó no tecido das mangas e devolve o ar limpo.'],[701,400,'Recolhimento','O pó retido cai pelo funil e é recolhido embaixo, em um saco.']]});
el('sw').addEventListener('click',()=>{if(el('sw').getAttribute('aria-checked')==='true')m.tour();else{m.para();m.vai(-1)}});
explica({cont:el('sim2'),vb:[800,600],faixa:el('sim2f'),botao:el('sim2b'),itens:[[645,420,'Subida pela escada','O técnico sobe com as mãos nos degraus. Ferramenta e peça vão junto ou exigem outra viagem.'],[172,330,'Subida pelo elevador','Técnico e ferramentas sobem na mesma viagem, sem esforço de escalada.'],[450,150,'Alto do silo','Telhado, tampa e passarela ficam aqui. É aonde a equipe precisa chegar para inspecionar e consertar.']]});
}
