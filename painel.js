// Painel da equipe: cadastrar, editar, publicar e apagar serviços feitos
{
const el=i=>document.getElementById(i),h=Caso.h,CAMPOS=['titulo','tipo','cidade','cliente','antes','feito','resultado'],MB=1048576;
let L=[],s=null,mudou=false,enviando=0,novos=[],fora=[];
el('tt').hidden=!Dados.teste;
const tela=t=>{for(const x of['login','ger','ed'])el(x).hidden=x!==t;el('sair').hidden=t==='login'||Dados.teste;scrollTo({top:0,behavior:'instant'})};
const diz=(t,ruim)=>{el('st').textContent=t;el('st').classList.toggle('err',!!ruim)};
const falha=e=>{if(e.status===401){diz('Sua entrada venceu. Abra o painel em outra aba, entre de novo e volte aqui para salvar.',true);return}diz(e.status===403?'Este usuário não tem permissão para fazer isso.':e.status===413?'O arquivo passa do tamanho permitido.':!navigator.onLine?'Sem internet. Nada foi perdido: tente de novo quando a conexão voltar.':'Não deu certo. '+e.message,true)};
const pergunta=(t,sim)=>new Promise(ok=>{el('cft').textContent=t;el('cs').textContent=sim;const d=el('cf');let r=false;el('cs').onclick=()=>{r=true;d.close()};el('cn').onclick=()=>d.close();d.onclose=()=>ok(r);d.showModal()});

// Lista
const lista=async()=>{tela('ger');el('vz').textContent='Carregando.';el('ls1').replaceChildren();try{L=await Dados.todos()}catch(e){if(e.status===401)return tela('login');el('vz').textContent='Não foi possível carregar. Verifique a internet e abra o painel de novo.';return}
el('vz').textContent=L.length?'':'Nenhum serviço cadastrado ainda. Comece por "Cadastrar serviço".';
el('ls1').innerHTML=L.map((x,i)=>`<li><button type="button" data-i="${i}">${Caso.capa(x)?`<img src="${h(Caso.capa(x))}" alt="">`:'<i></i>'}<b>${h(x.titulo||'Sem título')}</b><span>${h([TIPOS[x.tipo],x.cidade,Caso.quando(x.feito_em)].filter(Boolean).join(', '))}</span><em class="${x.publicado?'on':''}">${x.publicado?'No site':'Rascunho'}</em></button></li>`).join('');
el('ls1').querySelectorAll('button').forEach(b=>b.onclick=()=>edita(L[b.dataset.i]))};
el('novo').onclick=()=>edita();

// Edição
el('tipo').innerHTML=Object.entries(TIPOS).map(([k,t])=>`<option value="${k}">${t}</option>`).join('');
el('mes').innerHTML='<option value="">Não informar</option>'+'Janeiro Fevereiro Março Abril Maio Junho Julho Agosto Setembro Outubro Novembro Dezembro'.split(' ').map((m,i)=>`<option value="${String(i+1).padStart(2,'0')}">${m}</option>`).join('');
el('ano').innerHTML='<option value="">Não informar</option>'+Array.from({length:new Date().getFullYear()-1996},(_,i)=>new Date().getFullYear()-i).map(a=>`<option>${a}</option>`).join('');
const uuid=()=>crypto.randomUUID?.()||'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(+c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>+c/4).toString(16));
const vaiAba=Caso.abre(el('eabas'),i=>{if(i===3&&s){junta();Caso.mostra(el('pre'),{...s,cliente_publico:s.mostrar_cliente?s.cliente:''},'h2')}});
const edita=x=>{s=x?structuredClone(x):{id:uuid(),titulo:'',tipo:'moega',cliente:'',mostrar_cliente:false,cidade:'',feito_em:null,antes:'',feito:'',resultado:'',fotos:[],videos:[],publicado:false};novos=[];fora=[];mudou=false;
CAMPOS.forEach(k=>el(k).value=s[k]||'');el('mostrar_cliente').checked=s.mostrar_cliente;el('mes').value=s.feito_em?.slice(5,7)||'';el('ano').value=s.feito_em?.slice(0,4)||'';
el('et').textContent=x?'Editar serviço':'Novo serviço';el('apaga').hidden=!x;botoes();diz('');midias();tela('ed');vaiAba(0);el('et').focus({preventScroll:true})};
const botoes=()=>{el('rasc').textContent=s.publicado?'Tirar do site':'Salvar rascunho';el('publ').textContent=s.publicado?'Salvar alterações':'Publicar no site'};
const junta=()=>{CAMPOS.forEach(k=>s[k]=el(k).value.trim());s.mostrar_cliente=el('mostrar_cliente').checked;s.feito_em=el('ano').value?`${el('ano').value}-${el('mes').value||'01'}-01`:null};
const suja=()=>{mudou=true;diz('Há mudanças que ainda não foram salvas.')};
el('ed').addEventListener('input',e=>{if(!['yt','ff','fv'].includes(e.target.id))suja()});el('ed').onsubmit=e=>e.preventDefault();
addEventListener('beforeunload',e=>{if(mudou||enviando)e.preventDefault()});
const salvar=async pub=>{if(enviando)return diz('Espere os arquivos terminarem de enviar.',true);junta();
if(!s.titulo){vaiAba(0);el('titulo').focus();return diz('Escreva o título do serviço.',true)}
if(el('mes').value&&!el('ano').value){vaiAba(0);el('ano').focus();return diz('Escolha também o ano.',true)}
if(pub&&!s.feito){vaiAba(0);el('feito').focus();return diz('Explique o que foi feito antes de publicar.',true)}
if(pub&&!s.fotos.length&&!s.videos.length){vaiAba(1);return diz('Coloque pelo menos uma foto ou um vídeo antes de publicar.',true)}
const era=s.publicado;s.publicado=pub;trava(true);diz('Salvando.');try{await Dados.salvar(s);mudou=false;novos=[];const r=fora;fora=[];Dados.remover(r).catch(()=>{});el('apaga').hidden=false;el('et').textContent='Editar serviço';diz(pub?era?'Alterações salvas. O site já mostra a versão nova.':'Pronto, o serviço está no site.':era?'O serviço saiu do site e ficou como rascunho.':'Rascunho salvo. Ele ainda não aparece no site.')}catch(e){s.publicado=era;falha(e)}trava(false);botoes()};
const trava=v=>['rasc','publ','apaga','volta'].forEach(i=>el(i).disabled=v);
el('rasc').onclick=()=>salvar(false);el('publ').onclick=()=>salvar(true);
el('volta').onclick=async()=>{if(enviando)return diz('Espere os arquivos terminarem de enviar.',true);if(mudou&&!await pergunta('Sair sem salvar? As mudanças feitas agora serão perdidas.','Sair sem salvar'))return;mudou=false;if(novos.length)Dados.remover(novos).catch(()=>{});lista()};
const arqs=x=>[...x.fotos,...x.videos].flatMap(m=>[m.p,m.m]).filter(p=>p&&!p.startsWith('img/'));
el('apaga').onclick=async()=>{if(enviando)return diz('Espere os arquivos terminarem de enviar.',true);if(!await pergunta(`Apagar "${s.titulo||'este serviço'}" com todas as fotos e vídeos? Não dá para desfazer.`,'Apagar'))return;trava(true);try{const a=[...new Set([...arqs(s),...novos,...fora])];await Dados.apagar(s.id);await Dados.remover(a).catch(()=>{});mudou=false;lista()}catch(e){falha(e)}trava(false)};

// Fotos e vídeos
const midias=()=>{for(const [id,k] of[['lf','fotos'],['lv','videos']]){el(id).innerHTML=s[k].map((m,i)=>`<li data-i="${i}">${m.yt?`<img src="https://i.ytimg.com/vi/${h(m.yt)}/hqdefault.jpg" alt="">`:m.m?`<img src="${h(Dados.url(m.m))}" alt="">`:'<i></i>'}<div><label>Legenda<input data-c="l" maxlength="200" value="${h(m.l)}"></label>${k==='fotos'?`<label>Momento<select data-c="f">${[['','Não informar'],['antes','Antes'],['durante','Durante'],['depois','Depois']].map(o=>`<option value="${o[0]}"${o[0]===(m.f||'')?' selected':''}>${o[1]}</option>`).join('')}</select></label>`:''}<p>${k==='fotos'&&!i?'<strong>Capa</strong>':''}<button type="button" class="t" data-a="-1"${i?'':' disabled'}>Subir</button><button type="button" class="t" data-a="1"${i<s[k].length-1?'':' disabled'}>Descer</button><button type="button" class="t" data-a="x">Tirar</button></p></div></li>`).join('')}
el('et1').textContent=s.fotos.length?`Fotos (${s.fotos.length})`:'Fotos';el('et2').textContent=s.videos.length?`Vídeos (${s.videos.length})`:'Vídeos'};
for(const [id,k] of[['lf','fotos'],['lv','videos']]){el(id).addEventListener('input',e=>{const i=e.target.closest('li')?.dataset.i;if(i)s[k][i][e.target.dataset.c]=e.target.value});
el(id).onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const i=+b.closest('li').dataset.i,l=s[k];if(b.dataset.a==='x'){const [m]=l.splice(i,1);fora.push(...[m.p,m.m].filter(p=>p&&!p.startsWith('img/')))}else{const j=i+ +b.dataset.a;[l[i],l[j]]=[l[j],l[i]]}suja();midias()}}
const lona=(src,w,hh,max,q)=>new Promise((ok,no)=>{const k=Math.min(1,max/Math.max(w,hh)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(hh*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(src,0,0,c.width,c.height);c.toBlob(b=>b?.type==='image/webp'?ok(b):c.toBlob(j=>j?ok(j):no(new Error('imagem')),'image/jpeg',q),'image/webp',q)});
const manda=async(b,ext,anda)=>{const p=`${s.id}/${uuid()}.${ext||(b.type==='image/webp'?'webp':'jpg')}`;await Dados.enviar(p,b,anda);novos.push(p);return p};
const carrega=f=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('formato'));i.src=URL.createObjectURL(f)});
const quadro=f=>new Promise((ok,no)=>{const v=document.createElement('video');const t=setTimeout(()=>no(new Error('formato')),15000);v.muted=true;v.playsInline=true;v.preload='auto';v.onloadeddata=()=>{if(!v.videoWidth)return v.onerror();v.currentTime=Math.min(1,(v.duration||2)/2)};v.onseeked=()=>{clearTimeout(t);ok(v)};v.onerror=()=>{clearTimeout(t);no(new Error('formato'))};v.src=URL.createObjectURL(f)});
const lote=async(fs,faz)=>{const dono=s,ruins=[];enviando++;let i=0;for(const f of fs){i++;const pre=`Enviando ${i} de ${fs.length}`;diz(pre+'.');try{await faz(f,p=>diz(`${pre}: ${Math.round(p*100)}%.`));if(s===dono){mudou=true;midias()}}catch(e){if([401,403].includes(e.status)){enviando--;return falha(e)}ruins.push(`${f.name}: ${e.message==='formato'?'este formato não abre no navegador.':e.message==='grande'?'passa de 50 MB. Use o link do YouTube.':'não foi enviado, tente de novo.'}`)}}enviando--;diz(ruins.length?ruins.join(' '):'Arquivos enviados. Falta salvar o serviço.',ruins.length>0)};
const fotos=fs=>lote(fs,async(f,a)=>{const i=await carrega(f),w=i.naturalWidth,hh=i.naturalHeight,g=await lona(i,w,hh,1600,.82),m=await lona(i,w,hh,640,.78);URL.revokeObjectURL(i.src);const p=await manda(g,'',a);s.fotos.push({p,m:await manda(m),l:'',f:''})});
const videos=fs=>lote(fs,async(f,a)=>{if(f.size>50*MB)throw new Error('grande');const v=await quadro(f),m=await lona(v,v.videoWidth,v.videoHeight,960,.8);URL.revokeObjectURL(v.src);const p=await manda(f,{'video/webm':'webm','video/quicktime':'mov'}[f.type]||'mp4',a);s.videos.push({p,m:await manda(m),l:''})});
for(const [i,z,faz,tp] of[['ff','uf',fotos,'image/'],['fv','uv',videos,'video/']]){const pega=l=>{const f=[...l].filter(x=>x.type.startsWith(tp));if(!f.length)return l.length&&diz('Este arquivo não serve aqui.',true);if(enviando)return diz('Espere o envio atual terminar.',true);faz(f)};el(i).onchange=()=>{pega(el(i).files);el(i).value=''};el(z).ondragover=e=>{e.preventDefault();el(z).classList.add('on')};el(z).ondragleave=()=>el(z).classList.remove('on');el(z).ondrop=e=>{e.preventDefault();el(z).classList.remove('on');pega(e.dataTransfer.files)}}
el('yb').onclick=()=>{const m=el('yt').value.trim().match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})(?![\w-])/);if(!m)return diz('Este link não parece ser de um vídeo do YouTube.',true);s.videos.push({yt:m[1],l:''});el('yt').value='';suja();midias()};
el('yt').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();el('yb').click()}};

// Entrada
el('login').onsubmit=async e=>{e.preventDefault();el('lb').disabled=true;el('lr').textContent='';try{await Dados.entrar(el('le').value.trim(),el('ls').value);el('ls').value='';lista()}catch(x){el('lr').textContent=x.status===400?'E-mail ou senha não conferem.':x.status===403?'Este usuário não faz parte da equipe do painel.':x.status===429?'Muitas tentativas. Espere alguns minutos.':'Não foi possível entrar. Verifique a internet e tente de novo.'}el('lb').disabled=false};
el('sair').onclick=async()=>{if((mudou||enviando)&&!await pergunta('Sair sem salvar? As mudanças feitas agora serão perdidas.','Sair sem salvar'))return;mudou=false;await Dados.sair();tela('login')};
Dados.logado()?lista():tela('login');
}
