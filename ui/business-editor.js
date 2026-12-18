const {planApp,verifyPlan}=globalThis.LivoraPlan
let templateFiles,hasConfig=false
const kindName={booking:'Agenda e equipe',shop:'Loja por pedido',quote:'Orçamentos'}
function initBusiness(){
let box=document.createElement('div')
box.innerHTML=`<style>
#biz{padding:14px;border:1px solid #ded9f4;background:#f9f8ff;border-radius:15px;margin:16px 0}
#biz label{margin:12px 0 5px}#biz input,#biz select{padding:9px;font-size:13px}
#biz .row input{width:46%;flex:1}#biz .row{margin:7px 0}#biz .price{max-width:84px}
#biz button{margin-top:10px;padding:10px}#biz small{display:block;margin:7px 0}
#bizStatus{white-space:pre-line;font-size:13px;color:#5834ad;line-height:1.5;overflow-wrap:anywhere}
#biz input[type=checkbox]{width:auto}#biz summary{font-size:13px}
#biz .purple{color:#6438d5;background:white}#appTester{width:100%;height:100%;border-radius:0;margin:0}
#kitDialog{width:100vw;max-width:none;height:100dvh;max-height:none;margin:0;padding:0;border:0;background:white}
#kitDialog[open]{display:grid;grid-template-rows:auto 1fr}
#kitHead{background:#171323;color:white;padding:10px 18px;font-size:13px;display:flex;flex-wrap:wrap;align-items:center;gap:10px}
#kitHead button{padding:8px 12px;color:white;background:#33284e;border:1px solid #ffffff36}#kitHead span{flex:1;min-width:160px}
</style><details id=freeApp open><summary>Aplicativo com banco de dados</summary>
<small>O ZIP inclui servidor Node, SQLite, área do cliente, painel de gestão e configuração de domínio.</small>
<label>Fluxo<select id=kind><option value=booking>Agenda e equipe</option><option value=shop>Loja por pedido</option><option value=quote>Orçamentos</option></select></label>
<label>Itens e preços em reais</label><div id=bizItems></div><small>Deixe em branco o nome para remover o item. Zero indica preço sob consulta.</small>
<div id=bizAgenda><label>Profissionais separados por vírgulas<input id=staff></label>
<div class=row><label>Abre às<input type=number id=opening min=0 max=23></label><label>Fecha às<input type=number id=closing min=1 max=24></label></div>
<label>Fuso<select id=zone><option>America/Sao_Paulo</option><option>America/Manaus</option><option>America/Rio_Branco</option><option>America/Noronha</option></select></label>
<small>Segunda a sábado, sessões de uma hora, até 90 dias.</small></div>
<label id=bizShop>Limite por pedido<input type=number id=qty max=100 min=1></label>
<label><input id=online type=checkbox> Stripe no servidor independente</label><small id=stripeHelp>Sem cobrança online. O atendimento combina o pagamento.</small>
<button id=rules class="wide purple">Interpretar regras do pedido</button>
<button id=repair class="wide purple">Verificar e corrigir</button>
<button id=tryApp class="wide primary">Testar aplicativo</button><button id=packApp class=wide>Baixar aplicativo .zip</button><div id=bizStatus role=status></div></details>`
box.id='biz'
const shortcut=document.createElement('button')
shortcut.textContent='Configurar aplicativo ↓'
shortcut.className='wide'
shortcut.onclick=()=>{ $('freeApp').open=true;box.scrollIntoView({block:'start'});$('kind').focus() }
$('generate').after(shortcut)
$('status').after(box)
const dialog=document.createElement('dialog');dialog.id='kitDialog';dialog.innerHTML='<div id=kitHead><span>Teste · use dados fictícios · sem cobranças</span><button id=asClient>Cliente</button><button id=asAdmin>Gestão</button><button id=kitClose>Voltar ao editor</button></div><iframe title="Aplicativo em teste" id=appTester sandbox="allow-forms allow-scripts allow-popups allow-downloads"></iframe>'
document.body.append(dialog);$('kitClose').onclick=()=>dialog.close()
dialog.onclose=()=>{$('appTester').srcdoc=''}
for(let i=0;i<3;i++)$('bizItems').insertAdjacentHTML('beforeend','<div class=row><input maxlength=80 id="product'+i+'" aria-label="Item '+(i+1)+'" placeholder="Item '+(i+1)+'"><input type=number class=price aria-label="Preço '+(i+1)+'" min=0 step=0.01 id="cost'+i+'"></div>')
box.oninput=e=>{if(e.target.matches('input,select')){d.business=readBusiness();visibility();$('bizStatus').textContent='';draw()}}
$('rules').onclick=interpret
$('repair').onclick=repairApp
$('tryApp').onclick=()=>buildApp(true)
$('packApp').onclick=()=>buildApp(false)
for(const [id,role] of [['asClient','user'],['asAdmin','admin']])$(id).onclick=()=>$('appTester').contentWindow.postMessage({demoRole:role},'*')
hasConfig=true}
function visibility(){
$('bizAgenda').hidden=$('kind').value!=='booking';$('bizShop').hidden=$('kind').value!=='shop'
$('stripeHelp').textContent=$('online').checked?'Simulação no teste. O servidor exige chaves e webhook da Stripe.':'Sem cobrança online. O atendimento combina o pagamento.'}
function readBusiness(){
return {kind:$('kind').value,brand:d.brand,color:d.color,items:[0,1,2].map(i=>({name:$('product'+i).value.trim(),cents:Math.round(Number($('cost'+i).value)*100)})).filter(x=>x.name),team:$('staff').value.split(',').map(x=>x.trim()).filter(Boolean),open:+$('opening').value,close:+$('closing').value,zone:$('zone').value,max:$('kind').value==='shop'?+$('qty').value:1,online:$('online').checked}}
function displayBusiness(){
if(!hasConfig)return
const s=d.business||planApp(d.brief,d.brand)
$('kind').value=s.kind;$('staff').value=(s.team||[]).join(', ');$('opening').value=s.open;$('closing').value=s.close;$('zone').value=s.zone;$('qty').value=s.kind==='shop'?s.max:10;$('online').checked=!!s.online
for(let i=0;i<3;i++){$('product'+i).value=s.items?.[i]?.name||'';$('cost'+i).value=(s.items?.[i]?.cents||0)/100}
visibility()}
function setPlan(s){
d.business=s
if(s.brand&&(!d.brand||d.brand==='Minha marca'||d.brand==='Forma Audio'))d.brand=s.brand
if(s.items?.length){for(let i=0;i<3;i++)d[['one','two','three'][i]]=s.items[i]?.name||d[['one','two','three'][i]]}
if(s.kind!=='quote'){
const agenda=s.kind==='booking'
if(d.title==='Minha marca')d.title=d.brand
d.about=d.brand+' • '+s.items.map(i=>i.name).join(' · ')
d.how=agenda?'Escolha o serviço, o profissional e um horário disponível. Acompanhe a confirmação na sua conta.':'Escolha o produto e a quantidade. Informe seu contato e acompanhe a confirmação na sua conta.'
d.faq=agenda?'Como acompanho meu horário?':'Onde vejo meu pedido?'
d.answer='Entre na sua conta e abra Meus pedidos para conferir o status.'
d.end=agenda?'Escolha seu horário':'Faça seu pedido'
}
d.cta={shop:'Fazer pedido',booking:'Agendar horário',quote:'Solicitar orçamento'}[s.kind]}
async function interpret(){
let status=$('bizStatus'),spec=planApp(d.brief,d.brand),engine='Regras locais'
$('rules').disabled=true;status.textContent='Interpretando…'
try{
if(window.LanguageModel&&await LanguageModel.availability({expectedOutputs:[{type:'text',languages:['pt']}]})==='available'){
let session=await LanguageModel.create({expectedOutputs:[{type:'text',languages:['pt']}]})
try{
let result=await session.prompt('Extraia do briefing um JSON no esquema '+JSON.stringify(spec)+'. kind é booking para agenda, shop para loja ou quote para orçamento. cents em centavos inteiros. Não invente preços. Não altere zone. Somente JSON. Briefing: '+d.brief)
let x=JSON.parse(result.slice(result.indexOf('{'),result.lastIndexOf('}')+1));x.online=false;x.zone=spec.zone
if(!verifyPlan(x)){spec=x;engine='IA do navegador'}
}finally{session.destroy()}}}catch{}finally{$('rules').disabled=false}
setPlan(spec);d.plannedBrief=d.brief;sync();status.textContent=engine+' · '+kindName[spec.kind]+'. Confira os preços e horários antes de publicar.'}
function repairApp(){
const fixes=[]
let s=readBusiness()
if(!s.team.length||new Set(s.team.map(x=>x.toLowerCase())).size!==s.team.length){s.team=s.team.filter((x,i,a)=>a.findIndex(y=>y.toLowerCase()===x.toLowerCase())===i);if(!s.team.length)s.team=['Equipe principal'];fixes.push('Equipe normalizada')}
if(s.close<=s.open||!Number.isInteger(s.open)||!Number.isInteger(s.close)||s.open<0||s.close>24){s.open=9;s.close=18;fixes.push('Horários redefinidos para 9h–18h')}
if(!Number.isInteger(s.max)||s.max>100||s.max<1){s.max=1;fixes.push('Quantidade limitada a uma unidade')}
if(!d.on[5]){d.on[5]=true;fixes.push('Contato reativado')}
for(const k of ['title','intro','cta','end'])if(!d[k]?.trim()){d[k]=({title:d.brand,intro:d.brief,cta:'Iniciar atendimento',end:'Atendimento'})[k];fixes.push('Texto reposto em '+k)}
d.business=s;sync()
$('bizStatus').textContent=[...fixes,verifyPlan(s)||'Configuração válida. Confira o fluxo em Testar aplicativo.'].join('\n')}
function previewEngine(spec){
let owner=false,user='cliente_teste',rows=[],counter=0
window.previewRequest=async(op,b)=>{
if(op==='load')return {spec,owner,user,online:spec.online,version:1}
if(op==='logout'){owner=false;user=null;return {}}
if(op==='login'||op==='signup'){owner=false;user='cliente_teste';return {}}
if(op==='mine')return rows
if(op==='slots')return rows.filter(x=>x.state!=='cancelled'&&x.professional===spec.team[b.pro]).map(x=>x.slot)
if(op==='order'){
let o=globalThis.LivoraPlan.orderFrom(spec,b)
if(o.slot&&rows.some(x=>x.slot===o.slot&&x.professional===o.professional&&x.state!=='cancelled'))throw Error('Horário ocupado.')
rows.unshift({...o,id:String(++counter),state:'pending',payment:'open'});return {id:String(counter)}}
let row=rows.find(x=>x.id===b.id)
if(op==='transition'&&owner){row.state=b.state;return {}}
if(op==='pay'&&spec.online){row.payment='paid';row.state='confirmed';return {simulated:true}}
throw Error('Operação indisponível.')}
window.addEventListener('message',async e=>{if(e.source!==parent||!['admin','user'].includes(e.data?.demoRole))return
owner=e.data.demoRole==='admin';user=owner?'admin':'cliente_teste'
await window.changeRole()})}
async function kitData(){
if(!templateFiles){let r=await fetch('/assets/kit.json');if(!r.ok)throw Error('Arquivos indisponíveis.');templateFiles=await r.json()}
if(d.lab==='lum'&&!lampSource){let r=await fetch('/assets/lamp.js');if(!r.ok)throw Error('Capa 3D indisponível.');lampSource=await r.text()}
let doc=new DOMParser().parseFromString(page(),'text/html')
doc.getElementById('inquiry')?.remove()
for(const sc of [...doc.scripts])if(sc.textContent.includes('function contactRuntime('))sc.remove()
let title=doc.getElementById('s6'),b=doc.createElement('button')
if(!title)throw Error('Reative a seção de contato.')
b.textContent=d.cta||'Iniciar atendimento';b.className='btn';b.style.cursor='pointer';title.append(b)
let script=doc.createElement('script')
script.textContent="document.querySelectorAll('a[href=\"#s6\"],#s6 button').forEach(b=>b.onclick=e=>{e.preventDefault();parent.postMessage({type:'open-order'},'*')})"
doc.body.append(script)
return {...templateFiles,'site.html':'<!doctype html>'+doc.documentElement.outerHTML}}
async function buildApp(preview){
let s=readBusiness(),el=$('bizStatus');d.business=s
if(verifyPlan(s)){el.textContent=verifyPlan(s);return}
try{
el.textContent='Montando o aplicativo…'
let files=await kitData()
if(preview){
let safeJSON=JSON.stringify(s).replaceAll('<','\\u003c')
let h=files['index.html'].replace('<link rel=stylesheet href="/client.css">',()=>'<style>'+files['client.css']+'</style>').replace('src="/site.html"',()=> 'srcdoc="'+esc(files['site.html'])+'"').replace('<script src="/business.js"></script><script src="/client.js"></script>',()=>'<script>'+files['business.js']+'\n;('+previewEngine.toString()+')('+safeJSON+')</script><script>'+files['client.js']+'\nwindow.changeRole=async()=>{await load();await list()}</script>')
$('appTester').srcdoc=h;$('kitDialog').showModal();el.textContent='Sessão de teste iniciada. Os dados serão descartados ao fechar.'}
else{
let {pack}=await import('/assets/zip.js')
files['site.html']=await portable(files['site.html']);files['config.json']=JSON.stringify(s,null,2)
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pack(files)],{type:'application/zip'}));a.download='Livora-app.zip';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);el.textContent='ZIP gerado com servidor, banco, cliente e instruções de publicação.'}}
catch(e){el.textContent=e.message}}
function applyBrief(){
if(d.business&&d.plannedBrief===d.brief)return setPlan(d.business)
const s=planApp(d.brief,d.brand)
if(s.kind==='quote'&&!s.items.some(i=>i.cents))s.items=[d.one,d.two,d.three].filter(Boolean).map(name=>({name,cents:0}))
setPlan(s)
d.plannedBrief=d.brief
}
