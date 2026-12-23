// Partes numeradas sobre cada animação, com texto e passo a passo narrado
window.explica=function({cont,vb,slice,itens,lista,faixa,botao,muda}){
const NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg');s.setAttribute('class','pin');s.setAttribute('viewBox',`0 0 ${vb[0]} ${vb[1]}`);s.setAttribute('preserveAspectRatio',slice?'xMidYMid slice':'xMidYMid meet');s.setAttribute('role','group');s.setAttribute('aria-label','Partes da ilustração');
s.innerHTML=itens.map((e,i)=>`<g data-i="${i}" role="button" tabindex="0" aria-pressed="false" aria-label="${i+1}. ${e[2]}"><circle class="tq"/><circle class="bo"/><text text-anchor="middle" dominant-baseline="central">${i+1}</text></g>`).join('');cont.append(s);
const gs=[...s.children];let at=-1,rel=0;
const mede=()=>{const w=cont.clientWidth,h=cont.clientHeight;if(!w)return;const k=1/(slice?Math.max(w/vb[0],h/vb[1]):Math.min(w/vb[0],h/vb[1]));gs.forEach((g,i)=>{g.setAttribute('transform',`translate(${itens[i][0]} ${itens[i][1]}) scale(${k})`)})};
const ro=new ResizeObserver(mede);ro.observe(cont);mede();
let bs=[];if(lista){lista.innerHTML=itens.map((e,i)=>`<li><button type="button" aria-pressed="false"><b>${i+1}</b><b>${e[2]}</b><span>${e[3]}</span></button></li>`).join('');bs=[...lista.querySelectorAll('button')]}
const vai=i=>{at=i;[gs,bs].forEach(l=>l.forEach((x,j)=>x.setAttribute('aria-pressed',j===i)));if(faixa){faixa.replaceChildren();if(i<0)faixa.textContent='Toque nos números para conhecer cada parte.';else{const b=document.createElement('b');b.textContent=(i+1)+'. '+itens[i][2];faixa.append(b,' '+itens[i][3])}}muda?.(i)};
const para=()=>{clearTimeout(rel);rel=0;if(botao)botao.textContent='Explicar passo a passo'};
const tour=()=>{para();if(botao)botao.textContent='Parar explicação';let i=0;const f=()=>{if(i>=itens.length)return para();vai(i);const t=2200+itens[i][3].length*55;i++;rel=setTimeout(f,t)};f()};
const toca=i=>{para();vai(i)};
gs.forEach((g,i)=>{g.onclick=()=>toca(i);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toca(i)}}});bs.forEach((b,i)=>b.onclick=()=>toca(i));
if(botao)botao.onclick=()=>rel?para():tour();para();vai(-1);
return{vai,tour,para}};
