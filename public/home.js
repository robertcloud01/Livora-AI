const $=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)]
const examples=[...collections.map(([brand,tag,title,brief],i)=>["look"+i,brand,tag,title,brief]),...Object.entries(labs).map(([id,v])=>[id,...v.slice(0,4)]),
['terra','Terra®','Arquitetura','Espaços que<br>respiram.','Arquitetura residencial integrada à natureza. Projetos de casas com concreto, luz natural e grandes vãos.'],
['mira','mira','Beleza','Pele leve,<br>ritual simples.','Uma linha de cosméticos minimalista para quem procura uma rotina simples de cuidados com a pele.'],
['pace','PACE / 01','Esporte','CORRA NO<br>SEU RITMO.','Clube de corrida urbana com treinos em grupo e percursos de 3 a 10 quilômetros.']]
let session=null,mode='login',pending=null,example
const params=new URLSearchParams(location.search)
async function api(path,body){
const r=await fetch('/'+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','x-studio':'livora'},body:body?JSON.stringify(body):undefined})
const data=await r.json();if(!r.ok)throw Error(data.error||'Tente novamente.');return data}
function auth(m){mode=m;let signup=m==='signup';$('authTitle').textContent=signup?'Crie sua conta':'Entre na Livora';$('authMsg').textContent=pending?'Seu briefing está pronto para abrir no editor.':'Acesse seus projetos em qualquer computador.';$('send').textContent=signup?'Criar conta':'Entrar';$('error').textContent='';$('password').autocomplete=signup?'new-password':'current-password';$('switcher').textContent=signup?'Já tenho uma conta':'Criar uma conta gratuita';$('auth').showModal()}
function launch(spec){if(!session){pending=spec;auth('signup');return}
sessionStorage.setItem('draft',JSON.stringify(spec));location.href='/editor'}
$('auth').onclose=()=>{pending=null;$('password').value=''}
$('credentials').onsubmit=async e=>{e.preventDefault();$('send').disabled=true
try{session=await api(mode,{user:$('username').value,password:$('password').value});if(pending)launch(pending);else location.href='/?painel=1'}
catch(e){$('error').textContent=e.message}finally{$('send').disabled=false}}
$('switcher').onclick=()=>auth(mode==='signup'?'login':'signup')
all('[data-auth]').forEach(b=>b.onclick=()=>auth(b.dataset.auth))
all('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
$('privacy').onclick=()=>$('policy').showModal()
$('logout').onclick=async()=>{await api('logout',{});sessionStorage.clear();location.replace('/')}
$('briefing').onsubmit=e=>{e.preventDefault();if($('idea').value.trim())launch({brief:$('idea').value.trim()})}
$('free').onclick=()=>session?location.assign('/?painel=1'):auth('signup')
let ideas=['Salão chamado Aurora. Boa Vista, das 9h às 18h. Profissionais: Ana e Bia. Serviços: Manicure R$ 45, Pedicure R$ 55, Alongamento R$ 120.','Uma luminária 3D com troca de cor, controle de iluminação e rotação.','Um sequenciador de música com 16 passos e exportação MIDI.','Um simulador de safra com custos, receita e exportação CSV.','Portfólio de arquitetura sustentável em Manaus com projetos residenciais, fotos amplas e botão de orçamento.'],idx=0
function inspire(i){$('idea').value=ideas[i];$('idea').focus()}
$('inspire').onclick=()=>inspire(idx++%ideas.length);all('.chips button').forEach((b,i)=>b.onclick=()=>inspire(i))
function render(filter=0){$('cards').replaceChildren()
examples.forEach(([id,name,cat,title],i)=>{const category=[2,4,2,5,5,3,2,1,4,5,1,3,1,1,1,3,4,4][i]
if(filter&&category!==filter)return
let card=document.createElement('button');card.className='card'
card.innerHTML='<span class="cover '+id+'"><img src="/'+id+'.webp" alt=""><strong>'+name+'</strong><small>Projetos　　 Sobre　　 ↗</small><i>'+title+'</i></span><span class="line">'+name+'<span>'+cat+'　↗</span></span>'
if(i<12){
card.classList.add('folio')
card.innerHTML='<span class="artboard art'+i+'"><img loading="lazy" alt="" src="/look'+i+'.webp"><b>'+name+'</b><span>0'+(i+1)+' / '+cat+'</span></span><span class="line">'+collections[i][8]+'<span>Abrir ↗</span></span>'
}else if(labs[id]){
card.innerHTML='<span class="cover labcover '+id+'"><iframe title="'+name+'" loading="lazy" tabindex="-1" inert sandbox="allow-scripts" data-lab="'+id+'"></iframe><span class="see">Testar projeto →</span></span><span class="line">'+name+'<span>'+cat+'　→</span></span>'
}
card.onclick=()=>{example=i;let f=$('demo').querySelector('iframe');$('demo').showModal();if(labs[id])showLab(f,id,false);else {f.removeAttribute('srcdoc');f.src=i<12?'/assets/'+id+'.html':'/exemplo.html?tema='+id}}
$('cards').append(card)})}
$('demo').onclose=()=>{let f=$('demo').querySelector('iframe');f.dataset.pending='';f.removeAttribute('srcdoc');f.src='about:blank'}
render()
all('.filters button').forEach((b,i)=>b.onclick=()=>{all('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');render(i)})
$('choose').onclick=()=>{let [theme,brand,tag,title,brief]=examples[example];$('demo').close();launch({theme,brand,tag,title:title.replace('<br>','|'),brief})}
async function list(){
$('dashboard').hidden=false;$('home').hidden=true;$('projects').replaceChildren()
const rows=await api('projects')
$('welcome').textContent='Olá, '+session.user+'. '+(rows.length?'Abra um projeto para continuar.':'Você ainda não tem sites salvos. Crie o primeiro usando o botão acima.')
for(let row of rows){let el=document.createElement('article');el.innerHTML='<b></b><h3></h3><div class=line><a class=primary>Abrir ↗</a><button>Excluir</button></div>';el.querySelector('b').textContent=new Date(row.updated_at).toLocaleString('pt-BR');el.querySelector('h3').textContent=row.name;el.querySelector('a').href='/editor?id='+row.id;el.querySelector('button').onclick=async()=>{if(confirm('Excluir definitivamente “'+row.name+'”?')){try{await api('projects',{id:row.id,remove:true});await list()}catch(e){alert(e.message)}}};$('projects').append(el)}}
api('me').then(async user=>{session=user;$('member').hidden=false;$('guest').hidden=true;if(params.has('painel'))await list()}).catch(e=>{if(session)$('welcome').textContent=e.message;else if(params.has('painel')||params.has('entrar'))auth('login')})
window.onpageshow=e=>{if(e.persisted)location.reload()}
const coverResize=new ResizeObserver(entries=>{for(let {target,contentRect} of entries)target.style.setProperty('--scale',contentRect.width/1080)})
let cachedLamp
async function showLab(f,id,mini){
f.dataset.pending=id
let asset=''
if(id==='lum'){
try{cachedLamp??=fetch('/assets/lamp.js').then(r=>{if(!r.ok)throw Error();return r.text()});asset=await cachedLamp}
catch{cachedLamp=null;asset="document.querySelector('.hint').textContent='Falha ao carregar 3D. Reabra a prévia.';document.querySelectorAll('button').forEach(b=>b.disabled=true)"}
}
if(!f.isConnected||f.dataset.pending!==id)return
let base='<meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><style>body{margin:0;background:#161719}.lab{min-height:100vh!important;display:flex;flex-direction:column;justify-content:center}'+(mini?'body{overflow:hidden}.lab{width:100%;height:100vh;padding:5%;justify-content:flex-start}.lab .top{margin-bottom:2%}.lab .big{font-size:6vw}.lab .matrix{padding:1vw 0}.lab .model{height:48vw}.lab .hint,.lab .tools:last-child{display:none}.stats,.calc{margin:12px 0}.track{margin:.8vw 0}.lum .big{font-size:10vw}':'')+'</style>'
f.srcdoc='<!doctype html>'+base+'<body data-bridge>'+labMarkup(id,labs[id][2],labs[id][0],asset)
}
window.addEventListener('message',e=>receiveFile(e,$('demo').querySelector('iframe')))
function observeCards(){coverResize.disconnect();all('.labcover').forEach(x=>{coverResize.observe(x);let f=x.querySelector('iframe');showLab(f,f.dataset.lab,true)})}
new MutationObserver(observeCards).observe($('cards'),{childList:true});observeCards()
$('openNoise').onclick=()=>{example=7;let f=$('demo').querySelector('iframe');f.removeAttribute('srcdoc');f.src='/assets/look7.html';$('demo').showModal()}
