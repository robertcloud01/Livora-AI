let testing=false,lampSource=''
const builtin=['Arial','Georgia','Verdana','Courier New']
const validFont=f=>builtin.includes(f)||webFonts.includes(f)||f==='Fonte local'
const validFile=f=>typeof f==='string'&&f.length<1850000&&/^data:font\/woff2?;base64,[a-zA-Z0-9+/]+=*$/.test(f)
const families=[...new Set([...builtin,'DM Sans','Manrope','Playfair Display','Space Grotesk','Bodoni Moda','Outfit',...webFonts])]
function contactOK(v){
if(typeof v!=='string'||/[\s<>"\\]/.test(v))return false
if(/^mailto:[^@?]+@[^@?]+\.[^@?]+$/i.test(v))return true
try{let url=new URL(v);return url.protocol==='https:'&&!url.username&&!url.password&&url.hostname.includes('.')&&!/(^|\.)example\.(com|org|net)$/.test(url.hostname)&&(!/^(www\.)?wa\.me$/.test(url.hostname)||/^\/[1-9]\d{7,14}\/?$/.test(url.pathname))}
catch{return false}}
function updateStudio(){
for(let key of ['font','bodyFace']){
const el=$(key)
el.value=d[key]||d.font
el.style.fontFamily='"'+el.value+'",sans-serif'}
$('effect').value=d.effect||'none';$('labType').value=d.lab||''
$('destination').value=d.link||''
$('fontInfo').textContent=d.fontData?'Fonte própria carregada. Selecione Fonte local para aplicar.':webFonts.length.toLocaleString('pt-BR')+' famílias do Google Fonts • requer internet'
$('mode').textContent=testing?'← Editar':'▷ Testar'
$('focusbar').textContent=testing?'Interaja com a página':'Clique no texto para editar'}
function setupStudio(){
$('typeChoices').innerHTML=families.map(x=>'<option value="'+x+'"></option>').join('')
for(let key of ['font','bodyFace']){
let el=$(key)
el.oninput=null;el.onfocus=()=>el.select()
el.onchange=()=>{let v=families.find(x=>x.toLowerCase()===el.value.trim().toLowerCase())||(d.fontData&&el.value==='Fonte local'?'Fonte local':null)
if(!v){el.value=d[key]||d.font;$('fontInfo').textContent='Escolha uma família do catálogo ou importe um arquivo.';return}
d[key]=v;updateStudio();draw()}}
$('uploadFace').onchange=async e=>{
let file=e.target.files[0];if(!file)return
try{let ext=file.name.toLowerCase().match(/\.woff2?$/)?.[0].slice(1);if(!ext||file.size>1300000)throw Error()
let bytes=await file.arrayBuffer(),face=await new FontFace('Fonte local',bytes).load();document.fonts.add(face)
let reader=new FileReader;reader.onload=()=>{d.fontData='data:font/'+ext+';base64,'+reader.result.split(',')[1];d.font='Fonte local';$('typeChoices').append(new Option('Fonte local','Fonte local'));updateStudio();draw()};reader.readAsDataURL(file)}
catch{$('fontInfo').textContent='Arquivo inválido. Use WOFF ou WOFF2 de até 1,3 MB.'}}
$('effect').onchange=e=>{d.effect=e.target.value;draw()}
$('labType').onchange=e=>{d.lab=e.target.value;draw()}
$('destination').oninput=e=>{d.link=e.target.value.trim();$('fields').querySelectorAll('textarea')[7].value=d.link;draw()}
$('mode').onclick=()=>toggleTest(!testing)
$('returnEdit').onclick=()=>toggleTest(false)
$('destBtn').onclick=()=>{toggleTest(false);tab(0);$('destination').focus()}
$('mobile').addEventListener('click',()=>testWidth(true));$('desktop').addEventListener('click',()=>testWidth(false))
window.addEventListener('message',e=>{
if(testing)receiveFile(e,$('live'));if(!testing||e.source!==$('live').contentWindow||e.data?.type!=='livora-action')return
$('testText').textContent=String(e.data.text).slice(0,180)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&testing)toggleTest(false)})}
function testWidth(m){$('live').style.width=m?'min(390px,100%)':'100%'}
async function toggleTest(value){
if(value&&d.lab==='lum'&&!lampSource){
try{$('mode').disabled=true;$('mode').textContent='3D…';let r=await fetch('/assets/lamp.js');if(!r.ok)throw Error();lampSource=await r.text()}
catch{alert('Falha ao carregar a peça 3D. Verifique sua conexão.');$('mode').textContent='Testar';return}
finally{$('mode').disabled=false}}

testing=value;document.body.classList.toggle('testing',value)
frame.hidden=value;$('live').hidden=!value;$('testBar').hidden=!value
$('live').srcdoc=value?page(false,true):''
testWidth($('mobile').classList.contains('active'))
$('testText').textContent=contactOK(d.link)?'Teste ativo • Links externos abrem em outra aba.':'Teste ativo • Contato sem destino. O formulário permite simular o pedido.'
updateStudio()
if(value)document.querySelector('section').scrollIntoView({block:'start'})}
function applyVisual(doc){
let title=validFont(d.font)?d.font:'Arial',copy=validFont(d.bodyFace)?d.bodyFace:title
let online=[...new Set([title,copy])].filter(f=>webFonts.includes(f))
if(online.length){let l=doc.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+online.map(f=>'family='+encodeURIComponent(f)).join('&')+'&display=swap';doc.head.append(l)}
let css=doc.createElement('style')
css.textContent=(validFile(d.fontData)?'@font-face{font-family:"Fonte local";src:url('+d.fontData+');font-display:swap}':'')+
'body,.btn,small,.lab{font-family:"'+copy+'",sans-serif!important}h1,h2,h3,.lab .big{font-family:"'+title+'",serif!important}html{scroll-behavior:smooth}a:focus-visible,button:focus-visible{outline:3px solid currentColor;outline-offset:5px}.btn{transition:transform .2s}.btn:hover{transform:translateY(-3px)}'+
'@media(prefers-reduced-motion:no-preference){'+({
rise:'@keyframes rise{from{opacity:0;transform:translateY(38px)}}article>div>*{animation:rise .75s both}article p{animation-delay:.16s}article a{animation-delay:.28s}',
mask:'@keyframes mask{from{clip-path:inset(100% 0 0)}}h1,h2,figure{animation:mask .92s cubic-bezier(.2,.7,.15,1) both}',
zoom:'@keyframes breathe{from{transform:scale(1)}to{transform:scale(1.15)}}figure img,figure svg{animation:breathe 12s infinite alternate ease-in-out}',
glow:'@keyframes glow{50%{filter:drop-shadow(0 0 28px var(--a))}}em,figure svg{animation:glow 3s ease-in-out infinite}',
scroll:'@supports(animation-timeline:view()){@keyframes reveal{from{opacity:.01;transform:translateY(70px)}}section,.module{animation:reveal linear both;animation-timeline:view();animation-range:entry 0% entry 65%}}'
}[d.effect]||'')+'}'
doc.head.append(css)}
function contactRuntime(){
const form=document.querySelector('#inquiry'),test=document.body.hasAttribute('data-testing')
let notify=text=>{if(test)parent.postMessage({type:'livora-action',text},'*')}
document.addEventListener('click',e=>{
const a=e.target.closest('a');if(!a)return
const href=a.getAttribute('href')
if(href.startsWith('#')){const target=document.getElementById(href.slice(1));if(target){e.preventDefault();target.scrollIntoView();notify('Navegação • '+a.textContent.trim())}}
else notify('Destino externo • '+href)})
form.onsubmit=e=>{
e.preventDefault()
const data=new FormData(form),text=data.get('nome')+' • '+data.get('interesse')+' — '+data.get('mensagem'),output=form.querySelector('output'),link=form.querySelector('a')
let dest=form.getAttribute('data-url')
output.textContent=(test?'Simulação local. Nada foi enviado. ':'Resumo pronto. ')+text
if(!dest){link.hidden=true;notify('Pedido simulado. Configure seu link de contato para exportar.');return}
let u=new URL(dest)
if(u.protocol==='mailto:'){u.searchParams.set('body',text);link.textContent='Abrir e-mail'}
else if(u.hostname==='wa.me'){u.searchParams.set('text',text);link.textContent='Abrir WhatsApp'}
else{link.textContent='Continuar no site externo';output.textContent+=' • Copie o resumo para o site de destino.'}
link.href=u.href;link.hidden=false;notify('Pedido preparado. O próximo clique abre o contato externo.')}
form.oninput=()=>{form.querySelector('output').textContent='';form.querySelector('a').hidden=true}}
function finishPage(doc,editable,test){
applyVisual(doc)
const dest=contactOK(d.link)?d.link:''
let target=doc.getElementById('s6')
target.querySelector('.btn')?.remove()
let btn=doc.querySelector('article a')
btn.href='#s6'
let form=doc.createElement('form');form.id='inquiry';form.dataset.url=dest
form.innerHTML='<style>#inquiry{display:grid;max-width:620px;gap:14px}#inquiry :is(input,select,textarea){font:inherit;border:1px solid #8889;background:transparent;color:inherit;border-radius:10px;padding:14px;width:100%;margin-top:6px}#inquiry option{background:white;color:black}#inquiry button{border:0;cursor:pointer;justify-self:start}#inquiry output{line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}#inquiry [hidden]{display:none}</style><label>Seu nome<input required name="nome" maxlength=90 autocomplete=name pattern=".*\\S.*"></label><label>Interesse<select name="interesse"></select></label><label>Mensagem<textarea name="mensagem" required maxlength=700 rows=3></textarea></label><button type="submit" class="btn">Preparar mensagem →</button><output role="status"></output><a class="btn" target="_blank" rel="noopener noreferrer" hidden>Continuar</a>'
for(let value of [d.one,d.two,d.three,'Outro assunto'].filter(Boolean))form.querySelector('select').append(new Option(value,value))
if(editable){form.inert=true;form.setAttribute('title','Use Testar para interagir')}
target.append(form)
if(test){doc.body.setAttribute('data-testing','');doc.body.setAttribute('data-bridge','')}
if(!editable){let script=doc.createElement('script');script.textContent='('+contactRuntime.toString()+')()';doc.body.append(script)}
if(Object.hasOwn(labs,d.lab)){
const block=doc.createElement('div');block.id='experiencia'
if(editable){block.innerHTML='<div style="padding:18px 7%;background:#7154ff;color:white;cursor:pointer">▷ Testar • '+labs[d.lab][2]+'</div>'}
else block.innerHTML=labMarkup(d.lab,d.title,d.brand,lampSource)
doc.querySelector('main').before(block)
}}
async function exportSite(){
const errors=checkPage()
if(errors.length){if(testing)toggleTest(false);tab(3);$('checklist').textContent=errors.join('\n');$('checklist').scrollIntoView({block:'nearest'});return}
try{
if(d.lab==='lum'&&!lampSource){const r=await fetch('/assets/lamp.js');if(!r.ok)throw Error();lampSource=await r.text()}
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([await portable(page())],{type:'text/html;charset=utf-8'}));a.download='index.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}catch{alert('Não foi possível montar a página. Confira a conexão e tente novamente.')}}
function checkPage(){
let issues=[]
if(!d.on?.[5])issues.push('A seção de contato deve estar ativa.')
if(!contactOK(d.link))issues.push('Configure um e-mail (mailto:), WhatsApp ou endereço HTTPS válido em Editar contato.')
for(let k of ['brand','title','cta','end','intro',...(d.on[1]?['one','two','three']:[]),...(d.on[2]?['about']:[]),...(d.on[3]?['how']:[]),...(d.on[4]?['faq','answer']:[])])if(!d[k]?.trim())issues.push('Preencha '+(names[keys.indexOf(k)]||'Marca'))
if([d.font,d.bodyFace].includes('Fonte local')&&!validFile(d.fontData))issues.push('Reimporte a fonte local.')
return issues}
