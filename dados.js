// Leitura e gravação dos serviços feitos. Sem banco configurado, guarda tudo no próprio navegador (modo de teste).
const TIPOS={moega:'Captação de pó em moega',interno:'Filtro de mangas',secador:'Secador e limpeza de grãos',vedacao:'Vedação de silos e armazéns',pecas:'Peças e manutenção',elevador:'Elevador para silos',outro:'Outro serviço'};
const Dados=(()=>{
const {url:U,chave:K}=CONFIG.servicos,teste=!U,COL='id,titulo,tipo,cliente_publico,cidade,feito_em,antes,feito,resultado,fotos,videos';
if(teste){
// Modo de teste
let mem=null;const urls={};
const db=new Promise(ok=>{try{const r=indexedDB.open('cereall-teste',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch{ok(null)}}).then(d=>{if(!d)mem=new Map();return d});
const op=async(m,...a)=>{const d=await db;if(!d)return m==='put'?mem.set(a[1],a[0]):m==='delete'?mem.delete(a[0]):m==='getAllKeys'?[...mem.keys()]:mem.get(a[0]);return new Promise((ok,no)=>{const r=d.transaction('kv','readwrite').objectStore('kv')[m](...a);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})};
const semente={id:'00000000-0000-4000-8000-000000000001',titulo:'Exemplo: como um serviço aparece no site',tipo:'moega',cliente:'',mostrar_cliente:false,cidade:'',feito_em:null,antes:'Aqui você conta qual era o problema do cliente antes do serviço.',feito:'Aqui você explica o que a Cereall fez: o que foi projetado, instalado ou trocado.\n\nPode escrever em mais de um parágrafo.',resultado:'Aqui você conta como ficou depois do serviço.',fotos:[{p:'img/moega-1180.webp',m:'img/moega-560.webp',l:'Cada foto pode ter uma legenda',f:''},{p:'img/filtro-1180.webp',m:'img/filtro-560.webp',l:'Dá para marcar se a foto é de antes, durante ou depois',f:''}],videos:[],publicado:true};
const todos=async()=>{let k=await op('getAllKeys');if(!k.includes('inicio')){await op('put',semente,'s:'+semente.id);await op('put',1,'inicio');k=await op('getAllKeys')}
const l=[];for(const x of k){if(x.startsWith('s:'))l.push(await op('get',x));else if(x.startsWith('f:')&&!urls[x.slice(2)])urls[x.slice(2)]=URL.createObjectURL(await op('get',x))}return l.sort((a,b)=>(b.feito_em||'').localeCompare(a.feito_em||''))};
return{teste,todos,publicados:async()=>(await todos()).filter(s=>s.publicado).map(s=>({...s,cliente_publico:s.mostrar_cliente?s.cliente:null})),entrar:async()=>{},sair(){},logado:()=>true,salvar:s=>op('put',s,'s:'+s.id),apagar:id=>op('delete','s:'+id),
enviar:async(p,b)=>{await op('put',b,'f:'+p);urls[p]=URL.createObjectURL(b)},remover:async l=>{for(const p of l)await op('delete','f:'+p)},url:p=>p.startsWith('img/')?p:urls[p]||''}}
// Banco
const G='cereall-sessao';let se=null;const le=()=>{try{se=JSON.parse(localStorage.getItem(G))}catch{}};le();
const guarda=s=>{se=s;try{s?localStorage.setItem(G,JSON.stringify(s)):localStorage.removeItem(G)}catch{}};
const erro=async r=>{const e=new Error(`Erro ${r.status}: `+(await r.text()).slice(0,200));e.status=r.status;return e};
const token=async(tipo,corpo)=>{const r=await fetch(`${U}/auth/v1/token?grant_type=${tipo}`,{method:'POST',headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify(corpo)});if(!r.ok)throw await erro(r);const j=await r.json();guarda({a:j.access_token,r:j.refresh_token,x:Date.now()+j.expires_in*1000})};
let renova=null;
const cab=async()=>{le();if(!se)throw Object.assign(new Error('Entre de novo'),{status:401});if(se.x-Date.now()<60000){renova??=token('refresh_token',{refresh_token:se.r}).finally(()=>renova=null);try{await renova}catch(e){if(e.status<500)guarda(null),e.status=401;throw e}}return{apikey:K,Authorization:'Bearer '+se.a}};
const api=async(cam,o={})=>{const r=await fetch(U+cam,{...o,headers:{...await cab(),...(o.body?{'Content-Type':'application/json'}:{}),...o.headers}});if(!r.ok)throw await erro(r);return r};
const ord='&order=feito_em.desc.nullslast,criado_em.desc';
return{teste,logado:()=>!!se,entrar:async(email,password)=>{await token('password',{email,password});const r=await(await api('/rest/v1/equipe?select=user_id')).json();if(!r.length){guarda(null);throw Object.assign(new Error('Sem permissão'),{status:403})}},sair:async()=>{try{await api('/auth/v1/logout?scope=local',{method:'POST'})}catch{}guarda(null)},
publicados:async()=>{const r=await fetch(`${U}/rest/v1/servicos?select=${COL}&publicado=is.true${ord}`,{headers:{apikey:K}});if(!r.ok)throw await erro(r);return r.json()},
todos:async()=>(await api('/rest/v1/servicos?select=*'+ord)).json(),
salvar:({id,titulo,tipo,cliente,mostrar_cliente,cidade,feito_em,antes,feito,resultado,fotos,videos,publicado})=>api('/rest/v1/servicos?on_conflict=id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({id,titulo,tipo,cliente,mostrar_cliente,cidade,feito_em,antes,feito,resultado,fotos,videos,publicado})}),
apagar:id=>api('/rest/v1/servicos?id=eq.'+id,{method:'DELETE'}),
enviar:async(p,b,anda)=>{const h=await cab();await new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('POST',`${U}/storage/v1/object/servicos/${p}`);for(const k in h)x.setRequestHeader(k,h[k]);x.setRequestHeader('Content-Type',b.type);x.setRequestHeader('Cache-Control','max-age=31536000');x.upload.onprogress=e=>anda?.(e.loaded/e.total);x.onload=()=>x.status<300?ok():no(Object.assign(new Error('Envio recusado: '+x.responseText.slice(0,200)),{status:x.status}));x.onerror=()=>no(new Error('A conexão caiu durante o envio'));x.send(b)})},
remover:async l=>{if(l.length)await api('/storage/v1/object/servicos',{method:'DELETE',body:JSON.stringify({prefixes:l})})},
url:p=>`${U}/storage/v1/object/public/servicos/${p}`}})();
