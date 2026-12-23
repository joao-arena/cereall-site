{
const $=i=>document.getElementById(i),R=Math.random,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const vezes=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const chave=(b,m,txt,fn)=>{$(b).onclick=()=>{const on=$(b).getAttribute('aria-checked')!=='true';$(b).setAttribute('aria-checked',on);$(m).textContent=txt[+on];fn(on)}};
const rodar=(id,f)=>{if(calm)return;let vis=false,t0=0;const io=new IntersectionObserver(e=>vis=e[0].isIntersecting);io.observe($(id));const l=t=>{if(vis&&t-t0>15){f(Math.min(t-t0,50));t0=t}requestAnimationFrame(l)};requestAnimationFrame(l)};

// Captação de pó dentro do galpão
$('sim').insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="met"><stop stop-color="#eef2f3"/><stop offset=".45" stop-color="#c3cdd1"/><stop offset="1" stop-color="#87959b"/></linearGradient><linearGradient id="par" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6d7971"/><stop offset="1" stop-color="#99a49c"/></linearGradient><linearGradient id="luz" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff6d8" stop-opacity=".5"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient></defs>
<path fill="url(#par)" d="M0 0h800v440H0z"/><path stroke="#66726a" stroke-width="2" opacity=".5" d="${vezes(33,i=>`M${i*25} 0v430`)}"/>
<path fill="#7d8980" d="M50 196h232v234H50z"/><path stroke="#6a766d" stroke-width="3" d="${vezes(15,i=>`M50 ${212+i*15}h232`)}"/><path fill="none" stroke="#4a554d" stroke-width="10" d="M45 434V190h242v244"/>
<path fill="#39433c" d="M0 0h800v84L400 26 0 84z"/><path fill="none" stroke="#28302b" stroke-width="9" d="M0 128h800M0 84L400 26l400 58"/><path fill="none" stroke="#28302b" stroke-width="5" d="M0 128l80-54 60 54 80-72 70 72 110-100 110 100 70-72 80 72 60-54 80 54"/>
<path fill="#4a554d" d="M0 84h20v346H0zM780 84h20v346h-20zM590 128h14v302h-14z"/>
<path fill="url(#luz)" d="M318 150h44l110 280H208z"/><path stroke="#28302b" stroke-width="3" d="M340 128v12"/><path fill="#28302b" d="M326 138h28l12 14h-52z"/><path fill="#fff3c4" d="M318 152h44v5h-44z"/>
<path fill="#8b9089" d="M0 430h800v16H0z"/><path fill="#65594c" d="M0 446h800v154H0z"/><path fill="#554a3f" d="M0 520q200-20 420 4t380-10v86H0z"/>
<path fill="#57615a" d="M326 430h178l-54 134h-70z"/><path fill="#2e3630" d="M340 430h150l-48 122h-54z"/><path fill="#d39c3c" d="M362 486q52-34 106 0l-26 66h-54z"/><path fill="#e8bd62" d="M362 486q52-34 106 0l-3 8q-50-26-100 0z"/>
<path fill="#39433d" d="M70 384h262v16H70z"/><g transform="rotate(26 330 385)"><path fill="#2c4a63" d="M118 300h212v85H118z"/><path fill="#3a5f7e" d="M118 300h212v14H118z"/><path stroke="#1f3548" stroke-width="4" d="M160 314v71M204 314v71M248 314v71M292 314v71"/><path fill="#d39c3c" d="M126 300q90-22 204 0z"/></g><path stroke="#c9d1d3" stroke-width="9" d="M196 388l14-54"/>
<path fill="#f0f2f1" d="M38 396V326q0-14 14-14h50q12 0 12 14v70z"/><path fill="#cbd4d0" d="M96 312h6q12 0 12 14v70H96z"/><path fill="#35586b" d="M44 326h44v30H42z"/>
<g fill="#1d2320"><circle cx="80" cy="408" r="24"/><circle cx="238" cy="408" r="24"/><circle cx="292" cy="408" r="24"/></g><g fill="#b8c2c0"><circle cx="80" cy="408" r="10"/><circle cx="238" cy="408" r="10"/><circle cx="292" cy="408" r="10"/></g>
<path fill="#dba645" d="M331 384q34 8 48 102h48q-20-96-66-122z"/><path fill="#edc674" d="M345 374q40 20 56 112h12q-18-92-58-116z"/>
<path fill="none" stroke="#5c696e" stroke-width="30" d="M530 400h34V170h100"/><path fill="none" stroke="#d3dcde" stroke-width="18" d="M530 396h30V167h104"/>
<path fill="#1b4d22" d="M490 342l52 34v54h-52z"/><path fill="#0c2410" d="M490 356l10 8v62h-10z"/><path fill="#2f7a3a" d="M490 342l52 34v7l-52-33z"/>
<path stroke="#46534c" stroke-width="8" d="M654 320v110M748 320v110M654 410l94-60"/><path fill="url(#met)" d="M640 142h122v178H640z"/><path stroke="#87959b" stroke-width="3" d="M670 150v170M701 150v170M732 150v170"/><path fill="url(#met)" d="M640 320h122l-46 56h-30z"/>
<path fill="#d92b2b" d="M672 188h64l-6 14h-64z"/><path fill="#f47129" d="M665 208h64l-6 14h-64z"/><path fill="#1b4d22" d="M658 228h64l-6 14h-64z"/>
<path fill="#e4e2d9" d="M674 376h54l8 54h-70z"/><path fill="#c4c0b1" d="M712 376h16l8 54h-20z"/></svg>`);
const c=$('cv').getContext('2d'),way=[[500,396],[562,396],[562,168],[655,168]];let on=false,P=[],nev=.3;
function passo(){nev=on?Math.max(0,nev-.004):Math.min(.44,nev+.001);
if(P.length<520)for(let i=0;i<3;i++)P.push({x:350+R()*130,y:432,vx:(R()-.5)*2.4,vy:-.8-R()*2.1,r:5+R()*8,l:0,w:0});
P=P.filter(p=>{p.l++;if(on||p.w){const [x,y]=way[p.w],dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy)||1,v=p.w?6:Math.min(8,1.8+300/d);p.x+=dx/d*Math.min(v,d);p.y+=dy/d*Math.min(v,d);p.r=Math.max(p.w?3.5:4,p.r*.97);return !(d<9&&++p.w>=way.length)&&p.l<1100}
p.x+=p.vx;p.y+=p.vy;p.vy*=.993;p.vx+=(R()-.5)*.07;p.r+=.14;if(p.y<150)p.vy=Math.abs(p.vy)*.25;if(p.x<30||p.x>770)p.vx*=-1;return p.l<340})}
function pinta(){c.clearRect(0,0,800,600);c.globalAlpha=nev;c.fillStyle='#b8945f';c.fillRect(0,0,800,430);for(const p of P){c.globalAlpha=p.w?.8:Math.min(.24,p.l*.02)*(on?1:1-p.l/340);c.fillStyle=p.w?'#9a6a2a':'#c9a067';c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}c.globalAlpha=1}
const aquece=()=>{for(let i=0;i<260;i++)passo();pinta()};aquece();
chave('sw','msg',['Desligada: sem saída, a poeira se acumula dentro do galpão. Ligue para ver a diferença.','Ligada: o pó é puxado ao lado da moega e segue pelo duto até o filtro. O ar do galpão limpa.'],v=>{on=v;if(calm){P=[];aquece()}});
rodar('sim',()=>{passo();pinta()});

// Elevador para manutenção de silos
const tec='<path stroke="#22313c" stroke-width="9" d="M-6 0v-28M6 0v-28"/><path fill="#1b4d22" d="M-13-62h26v36h-26z"/><path fill="#f47129" d="M-13-50h26v6h-26z"/><path stroke="#1b4d22" stroke-width="7" stroke-linecap="round" d="M11-58l11 14M-11-58l-7 18"/><circle cy="-71" r="9" fill="#c98f68"/><path fill="#fff" d="M-12-72q0-13 12-13t12 13z"/>';
$('sim2').innerHTML=`<svg viewBox="0 0 800 600" aria-hidden="true">
<defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fa9b8"/><stop offset="1" stop-color="#dbe4e6"/></linearGradient><linearGradient id="silo"><stop stop-color="#e6ecee"/><stop offset=".4" stop-color="#c2ccd0"/><stop offset="1" stop-color="#83929a"/></linearGradient></defs>
<path fill="url(#ceu)" d="M0 0h800v540H0z"/><g opacity=".45" fill="#9fb0b8"><path d="M30 300h130v230H30zM22 302l64-46h18l64 46zM690 330h110v200H690zM682 332l60-42h58v42z"/></g>
<path fill="#7f8a82" d="M0 526h800v74H0z"/><path fill="#a5aca6" d="M0 526h800v12H0z"/>
<path fill="url(#silo)" d="M290 190h320v336H290z"/><path stroke="#93a1a8" stroke-width="2" d="${vezes(20,i=>`M290 ${206+i*16}h320`)}"/><path stroke="#84939a" stroke-width="3" d="M370 190v336M450 190v336M530 190v336"/>
<path fill="#cdd6d9" d="M276 192L430 92h40l154 100z"/><path fill="#a3b0b6" d="M462 92h8l154 100H500z"/><path fill="#76858c" d="M426 76h48v18h-48z"/>
<path fill="none" stroke="#46534c" stroke-width="4" d="M206 192h84M206 160h84M208 160v32M236 160v32M264 160v32M288 160v32M610 192h74M610 160h74M612 160v32M682 160v32"/><path fill="#46534c" d="M206 190h84v7h-84zM610 190h74v7h-74z"/>
<path stroke="#46534c" stroke-width="4" d="M632 192v334M658 192v334${vezes(21,i=>`M632 ${206+i*16}h26`)}"/>
<path stroke="#33433a" stroke-width="7" d="M140 118v408M204 118v408M136 120h72"/><path stroke="#5d6f64" stroke-width="3" d="${vezes(10,i=>`M140 ${126+i*40}l64 40M204 ${126+i*40}l-64 40`)}"/><path stroke="#33433a" stroke-width="5" d="M204 260h86M204 400h86"/>
<g id="cab"><path fill="#14301b" opacity=".25" d="M144-92h56V0h-56z"/><g id="tc" transform="translate(166 -5)">${tec}</g><path fill="#d92b2b" d="M180-19h18v14h-18z"/><path fill="none" stroke="#f47129" stroke-width="6" d="M144-95h56V-3h-56zM144-40h56"/><path fill="#f47129" d="M140-8h64V0h-64z"/></g>
<g id="esc">${tec}<path fill="#d92b2b" d="M-26-40h14v14h-14z"/></g>
<g font-family="Archivo,Arial,sans-serif" font-weight="700" font-size="36" text-anchor="middle" fill="#fff"><g id="relE"><path fill="#14301b" d="M112 44h120v54H112z"/><text id="r1" x="172" y="84"></text></g><g id="relS"><path fill="#14301b" d="M628 84h120v54H628z"/><text id="r2" x="688" y="124"></text></g></g></svg>`;
// modo: quem está subindo e sendo cronometrado
let modo='escada',t=0,chegou=false;
const S=CONFIG.subida,maior=Math.max(S.escada,S.elevador),DUR=12000;
const hora=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),falado=s=>[Math.floor(s/60)&&Math.floor(s/60)+' min',s%60&&s%60+' s'].filter(Boolean).join(' e ');
const placar=s=>{[['elevador','r1','te','be'],['escada','r2','ts','bs']].forEach(([k,r,n,b])=>{const v=modo==='ambos'||modo===k?Math.min(s,S[k]):S[k];$(b).closest('.tl').classList.toggle('off',modo!=='ambos'&&modo!==k);$(r).textContent=$(n).textContent=hora(v);$(b).style.width=v/maior*100+'%'})};
const fim=()=>{chegou=true;$('tr').textContent=modo!=='ambos'?`${modo==='elevador'?'Pelo elevador':'Pela escada'}: ${falado(S[modo])} até o alto.`:S.escada===S.elevador?'Os dois chegam juntos.':`${S.escada>S.elevador?'O elevador':'A escada'} chega ${falado(Math.abs(S.escada-S.elevador))} antes.`;if(modo==='ambos')$('tb').textContent='Comparar de novo'};
$('tn').textContent=`${S.exemplo?'Tempos de exemplo':'Tempos medidos'}, em um silo de ${S.altura} m. O tempo muda com a altura, o equipamento e quem sobe.`;
function cena(){const alvo=modo==='ambos'?maior:S[modo];let s=t/DUR*maior;if(modo!=='ambos'&&!calm&&s>alvo+maior*.3)s=t=0;s=Math.min(alvo,s);
const e=modo!=='escada',d=modo!=='elevador';$('cab').setAttribute('transform',`translate(0 ${526-(e?Math.min(1,s/S.elevador)*334:0)})`);$('tc').style.display=e?'':'none';$('esc').style.display=d?'':'none';$('esc').setAttribute('transform',`translate(${645+(s<S.escada?Math.sin(t/260)*2:0)} ${526-Math.min(1,s/S.escada)*334})`);
$('relE').style.display=e?'':'none';$('relS').style.display=d?'':'none';placar(s);if(s>=alvo&&!chegou)fim()}
const parte=m=>{modo=m;chegou=false;t=calm?DUR:0;$('tr').textContent='';$('tb').textContent=m==='ambos'?'Começar de novo':'Comparar os dois juntos';cena()};
parte('escada');
chave('sw2','msg2',['Desligado: o técnico sobe pela escada, carregando as ferramentas. Ligue para contar o tempo do elevador.','Ligado: técnico e ferramentas sobem juntos. Desligue para contar o tempo da escada.'],v=>parte(v?'elevador':'escada'));
$('tb').onclick=()=>{$('sw2').setAttribute('aria-checked',true);$('msg2').textContent='Comparando: os dois saem do chão ao mesmo tempo.';parte('ambos')};
rodar('sim2',d=>{t+=d;cena()});
}
