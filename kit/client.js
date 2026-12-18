const $=id=>document.getElementById(id),{slotList}=globalThis.LivoraPlan
let spec,owner,user,online,version,title,current,requestId,selection=0
const safe=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const currency=c=>c?Number(c/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):'Sob consulta'
const statuses={confirmed:'Confirmado',pending:'Aguardando confirmação',completed:'Concluído',cancelled:'Cancelado'}
const labels={quote:'Solicitar orçamento',shop:'Fazer pedido',booking:'Agendar horário'}
const api=async(op,data={})=>{
if(typeof window.previewRequest==='function')return window.previewRequest(op,data)
const r=await fetch('/runtime',{method:'POST',headers:{'Content-Type':'application/json','x-studio':'livora'},body:JSON.stringify({op,...data})})
let x=await r.json();if(!r.ok)throw Error(x.error||'Não foi possível concluir.');return x}
const inform=t=>$('notice').textContent=t
function show(markup){$('content').innerHTML=markup;inform('');if(!$('drawer').open)$('drawer').showModal();$('drawer').scrollTop=0}
async function run(fn){try{await fn()}catch(e){inform(e.message)}}
async function load(){let data=await api('load');({spec,owner,user,online,version}=data)
document.documentElement.style.setProperty('--tone',spec.color||'#956fff');$('logo').textContent=document.title=spec.brand;title=labels[spec.kind]
$('open').textContent=owner?'Gerenciar':title;$('orders').textContent=user?(owner?'Painel':'Meus pedidos'):'Entrar';$('exit').hidden=!user}
function auth(signup,after){
show('<h2>'+(signup?'Criar conta':'Entrar')+'</h2><p>'+safe(spec.brand)+'</p><form id=access><label>Usuário<input name=user required pattern="[a-zA-Z0-9_]{4,28}" autocomplete=username placeholder="4 a 28 caracteres"></label><label>Senha<input name=password type=password required minlength=10 maxlength=72 autocomplete="'+(signup?'new':'current')+'-password" placeholder="Mínimo de 10 caracteres"></label><button class=action>'+(signup?'Cadastrar':'Entrar')+'</button></form><button id=change class=wide>'+(signup?'Já tenho conta':'Criar uma conta')+'</button><small>Guarde sua senha. Não há recuperação automática.</small>')
$('change').onclick=()=>auth(!signup,after)
$('access').onsubmit=async e=>{e.preventDefault();let form=e.target;form.querySelector('button').disabled=true
await run(async()=>{await api(signup?'signup':'login',Object.fromEntries(new FormData(form)));await load();if(owner)await list();else await after()});form.querySelector('button').disabled=false}}
function order(){
if(owner)return list()
if(!user)return auth(true,order)
if(!current)requestId=crypto.randomUUID()
let opts=xs=>xs.map((x,i)=>'<option value="'+i+'">'+safe(x)+'</option>').join('')
show('<h2>'+title+'</h2><form id=buy><label>Escolha uma opção<select name=item>'+opts(spec.items.map(x=>x.name+' · '+currency(x.cents)))+'</select></label>'+
(spec.kind==='shop'?'<label>Quantidade<input name=quantity type=number min=1 max='+spec.max+' value=1 required></label>':'')+
(spec.kind==='booking'?'<label>Profissional<select name=pro>'+opts(spec.team)+'</select></label><label>Data<input name=day type=date required></label><label>Horário<select name=slot required></select></label><small>Segunda a sábado · sessões de uma hora · '+safe(spec.zone)+' · até 90 dias</small>':'')+
'<label>Nome e contato<input name=contact minlength=3 required maxlength=120 placeholder="Nome e telefone ou e-mail"></label><label>Observações<textarea name=note maxlength=650 rows=2></textarea></label><div class=summary id=total></div><small>'+(online?'Pagamento pelo checkout após o pedido.':'Pagamento e condições combinados com o estabelecimento.')+'</small><button class=action>Confirmar solicitação</button></form>')
let f=$('buy'),v=f.elements
if(current)for(let [k,x] of Object.entries(current)){if(v.namedItem(k))v.namedItem(k).value=x}
function total(){$('total').textContent=currency(spec.items[+v.namedItem("item").value].cents*(+v.quantity?.value||1))}
f.oninput=()=>{total();requestId=crypto.randomUUID()};total()
if(v.slot){
let seq=0
async function times(){
let day=v.day.value,n=++seq
v.slot.innerHTML='<option value="">Escolha uma data</option>'
if(!day)return
let busy=await api('slots',{day,pro:+v.pro.value})
if(n!==seq)return
let slots=slotList(spec,day).filter(x=>!busy.includes(x))
v.slot.innerHTML='<option value="">'+(slots.length?'Selecione':'Sem horários disponíveis')+'</option>'+slots.map(x=>'<option value="'+x+'">'+x.slice(-5)+'</option>').join('')}
v.day.onchange=v.pro.onchange=()=>run(times)
if(current?.day)run(times)}
f.onsubmit=async e=>{e.preventDefault();let btn=f.querySelector('button');btn.disabled=true
let data=Object.fromEntries(new FormData(f));current=data
await run(async()=>{await api('order',{...data,item:+data.item,pro:+data.pro||0,quantity:+data.quantity||1,request:requestId,version});current=null;await list();inform('Solicitação registrada. Acompanhe o status nesta tela.')})
btn.disabled=false}}
async function list(){
if(!user)return auth(false,list)
show('<h2>'+(owner?'Gestão de pedidos':'Meus pedidos')+'</h2><p>Carregando…</p>')
let rows=await api('mine')
show('<h2>'+(owner?'Gestão de pedidos':'Meus pedidos')+'</h2><div class=row><button id=reload>Atualizar</button>'+(!owner?'<button class=action id=again>'+title+'</button>':'')+'</div><div id=records></div>')
$('reload').onclick=()=>run(list);if(!owner)$('again').onclick=order
if(!rows.length)$('records').textContent='Nenhum registro ainda.'
for(let r of rows){
let el=document.createElement('article')
el.innerHTML='<small>'+safe(statuses[r.state])+' · '+(r.payment==='paid'?'Pago':'Sem baixa de pagamento')+'</small><p><b>'+safe(r.item)+' × '+r.quantity+' · '+currency(r.amount)+'</b></p><p>'+safe(r.professional)+' '+safe(r.slot?.replace('T',' ').slice(0,16))+'</p><p>'+safe(r.contact)+'</p><p>'+safe(r.note)+'</p><div class=row></div>'
function button(name,fn){let b=document.createElement('button');b.textContent=name;b.onclick=async()=>{b.disabled=true;await run(fn);b.disabled=false};el.lastChild.append(b)}
if(owner){for(let state of ({pending:['confirmed','cancelled'],confirmed:['completed','cancelled']}[r.state]||[])){if(state==='cancelled'&&r.payment==='paid')continue
button({confirmed:'Confirmar',completed:'Concluir',cancelled:'Cancelar'}[state],async()=>{await api('transition',{id:r.id,state});await list()})}}
else if(online&&r.amount&&r.payment!=='paid'&&['pending','confirmed'].includes(r.state))button('Pagar',async()=>{let x=await api('pay',{id:r.id});if(x.simulated){await list();inform('Pagamento simulado. Nenhum valor foi cobrado.')}else if(x.url?.startsWith('https://checkout.stripe.com/'))location.assign(x.url);else throw Error('Confira o checkout.')})
$('records').append(el)}}
$('close').onclick=()=>$('drawer').close()
$('home').onclick=()=>{const f=$('site');if(f.hasAttribute('srcdoc'))f.srcdoc=f.srcdoc;else f.src=f.src}
$('open').onclick=()=>run(order)
$('orders').onclick=()=>run(list)
$('exit').onclick=()=>run(async()=>{await api('logout');current=null;await load();$('drawer').close()})
window.addEventListener('message',e=>{if(e.source===$('site').contentWindow&&e.data?.type==='open-order'&&spec)run(order)})
load().then(()=>{if(location.search.includes('retorno=')&&user)run(list)}).catch(e=>show('<h2>Indisponível</h2><p>'+safe(e.message)+'</p>'))
