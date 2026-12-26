// Menu, caminho do pó, sinais, obras e barra do celular
{
const el=i=>document.getElementById(i),QA=s=>[...document.querySelectorAll(s)];
const menu=v=>{el('nav').classList.toggle('on',v);el('mn').setAttribute('aria-expanded',v);el('mi').setAttribute('d',v?'M4 4l16 16M20 4L4 20':'M2 5h20M2 12h20M2 19h20')};
el('mn').onclick=()=>menu(!el('nav').classList.contains('on'));el('nav').onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&el('nav').classList.contains('on')){menu(false);el('mn').focus()}});addEventListener('click',e=>{if(!e.target.closest('.topo'))menu(false)});

// Pontos na foto, em % da esquerda e do topo
const E=[[89,52,'Duto de captação','Traz o ar com pó dos pontos onde a poeira nasce.'],[76,68.5,'Ventilador','Cria a sucção que move o ar por todo o sistema.'],[47,25,'Filtro de mangas','O ar atravessa as mangas de tecido e o pó fica retido.'],[48.5,52,'Funil de descarga','O pó se solta das mangas, cai no funil e sai por baixo.'],[32,42,'Escada e plataforma','Dão acesso ao filtro para inspeção e manutenção.']];
el('ph').insertAdjacentHTML('beforeend',E.map((e,i)=>`<button data-e="${i}" style="left:${e[0]}%;top:${e[1]}%" aria-label="${e[2]}">${i+1}</button>`).join(''));
el('fl').innerHTML=E.map((e,i)=>`<li><button data-e="${i}"><b>${i+1}</b><b>${e[2]}</b><span>${e[3]}</span></button></li>`).join('');
const etapa=i=>QA('[data-e]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e===i));QA('[data-e]').forEach(b=>b.onclick=()=>etapa(b.dataset.e));etapa('0');

const G=[['Uma nuvem de poeira sobe a cada descarga','moega'],['Vizinhos ou equipe reclamam da poeira na moega','moega'],['O pó volta ao chão e às vigas logo depois da limpeza','interno'],['O ciclone antigo não segura o pó fino','interno'],['Sai pó pelo secador ou pela máquina de limpeza','secador'],['Entra água ou umidade no silo ou no armazém','vedacao'],['Subir ao alto do silo é difícil e demorado','elevador'],['Mangas, dutos ou peças estão gastos','pecas']];
el('sg').insertAdjacentHTML('beforeend',G.map((g,i)=>`<label><input type="checkbox" id="g${i}"><span>${g[0]}</span></label>`).join(''));
const marc=()=>G.filter((g,i)=>el('g'+i).checked);
el('sg').onchange=()=>{const n=marc().length;el('sb').disabled=!n;el('sc').textContent=n?n+(n>1?' sinais marcados.':' sinal marcado.'):'Nenhum sinal marcado.'};
el('sb').onclick=()=>{const m=marc(),n={};m.forEach(g=>n[g[1]]=(n[g[1]]||0)+1);window.diagnostico(Object.keys(n).sort((a,b)=>n[b]-n[a])[0],m.map(g=>g[0]))};

const O=[['obra',1180,1320,'Filtros de mangas em unidade armazenadora, janeiro de 2025'],['filtro',1180,1460,'Filtro de mangas para captação de pó, dezembro de 2025'],['moega',1180,563,'Captação de pó em moega para descarga de caminhões'],['duplo',1180,1464,'Dois filtros de mangas lado a lado, outubro de 2023'],['silos',1180,870,'Captação e limpeza na carga de caminhões, fevereiro de 2025']];
el('car').innerHTML=O.map(([n,w,h,t],i)=>`<figure><button data-o="${i}" aria-label="Ampliar foto: ${t}"><img src="img/${n}-1180.webp" srcset="img/${n}-560.webp 560w, img/${n}-1180.webp 1180w" sizes="(max-width:600px) 340px, 700px" width="${w}" height="${h}" alt="${t}" loading="lazy"></button><figcaption>${t}</figcaption></figure>`).join('');
document.body.insertAdjacentHTML('beforeend','<dialog id="ld" aria-label="Foto ampliada"><div><button class="fx" id="lx" aria-label="Fechar">×</button></div><img id="li" alt=""><p id="lt"></p></dialog>');
let at=0;const foto=i=>{at=(i+O.length)%O.length;const o=O[at];el('li').src=`img/${o[0]}-1180.webp`;el('li').alt=o[3];el('lt').textContent=o[3]};
QA('[data-o]').forEach(b=>b.onclick=()=>{foto(+b.dataset.o);el('ld').showModal()});el('lx').onclick=()=>el('ld').close();el('ld').onkeydown=e=>{if(e.key==='ArrowRight')foto(at+1);if(e.key==='ArrowLeft')foto(at-1)};
const mv=d=>el('car').scrollBy({left:d*el('car').clientWidth*.6,behavior:'smooth'});el('ov').onclick=()=>mv(-1);el('ox').onclick=()=>mv(1);

// Barra do celular: aparece depois da abertura e some no diagnóstico e no contato
if(CONFIG.whatsapp)el('fxw').href='https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent('Olá! Vi o site da Cereall e quero falar com a equipe.');else el('fxw').hidden=true;
const vis=new Set(),io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));el('fix').classList.toggle('off',vis.size>0)});['inicio','diagnostico','contato'].forEach(i=>io.observe(el(i)));

// Últimos serviços feitos: a seção e o item do menu só aparecem quando existe algum publicado
Dados.publicados().then(l=>{if(!l.length)return;el('fcg').innerHTML=l.slice(0,3).map(Caso.cartao).join('');el('feitos').hidden=false;el('nob').href='servicos.html';el('nob').textContent='Serviços feitos'}).catch(()=>{});
// Vindo da página de um serviço, o diagnóstico já abre no tipo certo
const q=new URLSearchParams(location.search).get('servico');if(q&&q!=='outro'&&Object.hasOwn(TIPOS,q))window.diagnostico(q);
}
