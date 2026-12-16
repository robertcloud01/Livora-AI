const $=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)]
function sky(){
let c=$('sky'),w=c.clientWidth,h=c.clientHeight;if(!w)return
let ratio=Math.min(devicePixelRatio,2);c.width=w*ratio;c.height=h*ratio
let g=c.getContext('2d');g.scale(ratio,ratio)
function glow(x,y,r,col){let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,col);l.addColorStop(1,'transparent');g.fillStyle=l;g.fillRect(0,0,w,h)}
glow(w*.5,h*.53,w*.47,'#42265e88')
for(let side of [0,1]){
g.save()
if(side){g.translate(w,0);g.scale(-1,1)}
glow(0,h*.63,h*.45,side?'#6230c797':'#4330b795')
for(let i=0;i<118;i++){
let f=i/118;g.beginPath()
g.moveTo(-10,h*(.36+.42*f+side*.07))
g.bezierCurveTo(w*.12,h*(.61+.18*Math.sin(f*4+side)),w*.16,h*(.83-.48*f),w*.48,h*.72)
g.strokeStyle='rgba('+(side?'197,118,255':'137,126,255')+','+(.045+.23*Math.sin(f*Math.PI)**3)+')';g.lineWidth=.85;g.stroke()}
g.restore()}
for(let i=0;i<190;i++){g.fillStyle='rgba(229,216,255,'+(i%7/14)+')';g.fillRect((i*77.337%101)/101*w,(i*i*1.33%103)/103*h,1.25,1.25)}
let fade=g.createLinearGradient(0,0,0,h);fade.addColorStop(0,'#09090e');fade.addColorStop(.28,'transparent');fade.addColorStop(.67,'transparent');fade.addColorStop(1,'#09090e');g.fillStyle=fade;g.fillRect(0,0,w,h)}
sky();window.addEventListener('resize',sky)
const examples=[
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
let ideas=['Portfólio de arquitetura sustentável em Manaus com projetos residenciais, fotos amplas e botão de orçamento.','Landing page para um aplicativo de gestão agrícola com monitoramento de safra e pedido de demonstração.','Site pessoal para uma treinadora de corrida com agenda, treinos e contato pelo WhatsApp.','Estúdio de nail art em Boa Vista com serviços, fotos e agendamento.'],idx=0
function inspire(i){$('idea').value=ideas[i];$('idea').focus()}
$('inspire').onclick=()=>inspire(idx++%4);all('.chips button').forEach((b,i)=>b.onclick=()=>inspire(i))
function render(filter=0){$('cards').replaceChildren()
examples.forEach(([id,name,cat,title],i)=>{if(filter&&filter!==i+1)return
let card=document.createElement('button');card.className='card'
card.innerHTML='<span class="cover '+id+'"><img src="/'+id+'.webp" alt=""><strong>'+name+'</strong><small>Projetos　　 Sobre　　 ↗</small><i>'+title+'</i></span><span class="line">'+name+'<span>'+cat+'　↗</span></span>'
card.onclick=()=>{example=i;$('demo').querySelector('iframe').src='/exemplo.html?tema='+id;$('demo').showModal()}
$('cards').append(card)})}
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
