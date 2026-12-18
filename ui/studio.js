const tabs=[...document.querySelectorAll('.tabs button')],panels=[...document.querySelectorAll('.panel')]
function tab(n){tabs.forEach((x,i)=>{x.classList.toggle('sel',n===i);panels[i].hidden=n!==i});document.querySelector('aside').scrollTop=0}
tabs.forEach((b,i)=>b.onclick=()=>tab(i))
const defaults={layout:'split',font:'Arial',size:9,space:5,radius:40,pos:50,alt:'',refs:'',niche:'',promptbox:''}
for(let [k,v] of Object.entries(defaults))d[k]??=v
d.order??=[1,2,3,4];d.labels??=['Início','Serviços','Sobre','Processo','Dúvidas','Contato','Rodapé']
function page(editable=false,test=false){
let doc=new DOMParser().parseFromString(basePage(),'text/html'),find=s=>doc.querySelector(s)
let style=doc.createElement('style')
style.textContent=`body{font-family:${d.font},sans-serif;overflow-wrap:anywhere}h1,h2{font-family:${d.style===2&&d.font==='Arial'?'Georgia':d.font},serif}h1{font-size:${d.size}vw}section{padding-block:${d.space}%}.btn{border-radius:${d.radius}px}img{object-position:${d.pos}% center}nav{flex-wrap:wrap}strong{max-width:55%}article p{white-space:pre-line}header{gap:10px}h3{letter-spacing:-.02em}
${d.layout==='center'?'figure{inset:0;width:100%;opacity:.22;mask-image:none}article>div{width:100%;text-align:center}article p{margin-inline:auto}':''}
${d.layout==='poster'?'figure{width:100%;inset:0;mask-image:linear-gradient(90deg,transparent,#000 100%)}article{padding-top:17%}article>div{width:78%}':''}
@media(max-width:620px){h1{font-size:${d.size*1.4}vw}article>div{width:100%}${d.layout!=='split'?'article{padding-block:20%}figure{opacity:.22;height:100%}':''}}
${editable?'[data-key]:hover{outline:2px dashed #976aff;outline-offset:4px;cursor:text}':''}`
doc.head.append(style)
if(d.module&&d.showModule!==false)find('#s6').insertAdjacentHTML('beforebegin',feature(d.module,d.options))
if(pic)find('img').alt=d.alt
let mark=(el,k)=>{if(el&&editable)el.dataset.key=k}
for(let [s,k] of Object.entries({'strong':'brand','small':'tag','h1':'title','article p':'intro','#s3 p':'about','#s4 p':'how','summary':'faq','details p':'answer','#s6 h2':'end'}))mark(find(s),k)
doc.querySelectorAll('.btn').forEach(x=>mark(x,'cta'))
doc.querySelectorAll('h3').forEach((x,i)=>mark(x,keys[3+i]))
for(let i of d.order){let el=find('#s'+(i+1));if(el){let h=el.querySelector('h2');h.textContent=d.labels[i];mark(h,'l'+i);find('#s6').before(el)}}
doc.querySelectorAll('nav a').forEach(a=>a.textContent=d.labels[Number(a.getAttribute('href').slice(2))-1])
finishPage(doc,editable,test);artDirection(doc,editable);signature(doc,editable);return '<!doctype html>'+doc.documentElement.outerHTML}
function field(k){tab(k==='brand'?0:1);let el=$(k==='brand'?'brand':'edit')
if(k!=='brand'){$('edit').open=true;el=k.startsWith('l')&&k!=='link'?$(k):$('fields').querySelectorAll('textarea')[keys.indexOf(k)]}
el.focus();el.select();el.scrollIntoView({block:'center'})}
function wire(){
let doc=frame.contentDocument
doc.onclick=e=>{if(e.target.closest('#experiencia,.pins,.object-view')){toggleTest(true);return}let item=e.target.closest('[data-key]'),a=e.target.closest('a');if(a)e.preventDefault()
if(item){e.preventDefault();document.body.classList.remove('hide');document.querySelector('#expand span').textContent='Expandir';field(item.dataset.key)}
else if(a)doc.getElementById(a.getAttribute('href').slice(1))?.scrollIntoView()}}
$('editnow').onclick=()=>field('title');$('contact').onclick=()=>field('link')
function controls(){$('moving').checked=d.movement!==false;$('sculpt').checked=d.sculpture!==false;$('speedBits').value=d.motionSpeed||5;$('signoff').value=d.signoff||'';$('collection').value=d.look??-1;$('compo').value=d.composition??-1;updateStudio();displayBusiness();
for(let k in defaults)$(k).value=d[k]
$('parts').replaceChildren()
if(d.module){let label=document.createElement('label');label.innerHTML='<input type=checkbox style="width:auto"> Seletor interativo do modelo';label.firstChild.checked=d.showModule!==false;label.firstChild.onchange=e=>{d.showModule=e.target.checked;draw()};$('parts').append(label)
let fields=document.createElement('details');fields.innerHTML='<summary>Editar seletor</summary>'
let values=feature(d.module,d.options,true)
if(Array.isArray(values))values.forEach((v,i)=>{let l=document.createElement('label'),input=document.createElement('input');l.textContent=i===0?'Título':i===1?'Instrução':['Opção','Resultado','Descrição'][(i-2)%3]+' '+(1+Math.floor((i-2)/3));input.value=v;input.oninput=()=>{values[i]=input.value;d.options=values;draw()};l.append(input);fields.append(l)})
$('parts').append(fields)}
$('headings').replaceChildren()
for(let [j,i] of [...d.order,6].entries()){
let row=document.createElement('div');row.className='layer';row.innerHTML='<input type=checkbox aria-label="Mostrar seção"><span></span>'
row.querySelector('span').textContent=d.labels[i];let box=row.firstChild;box.checked=d.on[i];box.onchange=()=>{d.on[i]=box.checked;draw()}
if(i!==6){
for(let dir of [-1,1]){let b=document.createElement('button');b.textContent=dir<0?'↑':'↓';b.disabled=j+dir<0||j+dir>3;b.onclick=()=>{d.customOrder=true;let arr=d.order;[arr[j],arr[j+dir]]=[arr[j+dir],arr[j]];controls();draw()};row.append(b)}
let l=document.createElement('label'),input=document.createElement('input');l.textContent='Título da seção '+(j+1);input.id='l'+i;input.value=d.labels[i];input.oninput=()=>{row.querySelector('span').textContent=d.labels[i]=input.value;draw()};l.append(input);$('headings').append(l)}
$('parts').append(row)}
$('sample').hidden=!pic;if(pic)$('sample').src=pic;galleries()}
for(let [k,v] of Object.entries(defaults))$(k).oninput=()=>{d[k]=typeof v==='number'?Number($(k).value):$(k).value;if(k==='niche')galleries();draw()}
function galleries(){$('galleries').replaceChildren()
for(let host of ['awwwards.com','land-book.com','siteinspire.com','godly.website','onepagelove.com','lapa.ninja']){
let a=document.createElement('a');a.href='https://www.google.com/search?q='+encodeURIComponent('site:'+host+' '+(d.niche||d.tag)+' website design');a.target='_blank';a.rel='noopener';a.textContent=host+' ↗';$('galleries').append(a)}}
let conf={}
fetch(location.pathname==='/admin'?'/config?admin=1':'/config').then(x=>x.json()).then(x=>conf=x).catch(()=>{}).finally(()=>{
$('webstate').textContent=conf.web?'Pesquisa por API disponível. Uso cobrado pela OpenAI.':'Busca manual disponível acima. A pesquisa automática requer OPENAI_API_KEY no servidor.'
$('hfstate').textContent=conf.hf?'Geração por API disponível. Consome saldo.':'Configure HF_API_KEY no servidor ou copie o prompt, gere no Higgsfield e importe abaixo.'})
async function post(path,data){let r=await fetch('/'+path,{method:'POST',headers:{'Content-Type':'application/json','X-Studio':'livora'},body:JSON.stringify(data)});let x=await r.json();if(!r.ok)throw Error(x.error);return x}
$('research').onclick=async()=>{
if(!conf.web)return $('webstate').textContent='Sem chave da OpenAI. Use os links de busca por nicho e registre suas referências abaixo.'
if(!confirm('Enviar briefing, nicho e anotações para pesquisa paga na OpenAI?'))return
$('research').disabled=true;$('webstate').textContent='Pesquisando nas galerias…';$('apply').hidden=true;$('sources').replaceChildren()
try{let {design:x,links}=await post('research',{prompt:[d.niche,d.brief,d.refs].join('\n')})
$('webstate').textContent=x.analysis
links.forEach(url=>{let a=document.createElement('a');a.href=url;a.textContent=url;a.target='_blank';a.rel='noopener';$('sources').append(a)})
$('apply').hidden=false;$('apply').onclick=()=>{if(!confirm('Alterar título, texto de abertura, estilo e prompt da capa?'))return
if(['split','poster','center'].includes(x.layout))d.layout=x.layout
if(/^#[a-f0-9]{6}$/i.test(x.color))d.color=x.color
if([0,1,2].includes(x.style))d.style=x.style
for(let k of ['title','intro'])if(typeof x[k]==='string')d[k]=x[k]
d.promptbox=String(x.image||'').slice(0,2000);d.composition=({split:2,poster:4,center:0})[x.layout]??d.composition;d.refs+='\n'+x.analysis+'\n'+links.join('\n');sync();$('apply').hidden=true}
}catch(e){$('webstate').textContent=e.message}finally{$('research').disabled=false}}
$('compose').onclick=()=>{$('promptbox').value=d.promptbox=('Editorial hero photograph, 16:9, '+d.brief+'. '+d.tag+'. Subject on the right, negative space on left, soft directional lighting, accent '+d.color+', no lettering, no logos, no watermark.').slice(0,2000);draw()}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(d.promptbox);$('hfstate').textContent='Prompt copiado.'}catch{$('promptbox').select();$('hfstate').textContent='Pressione Ctrl+C.'}}
function setPic(file){if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>15000000)throw Error('Use PNG, JPG ou WebP de até 15 MB.')
let reader=new FileReader;reader.onload=()=>{pic=reader.result;controls();draw();$('hfstate').textContent='Capa aplicada. Salve o projeto para manter a imagem.'};reader.readAsDataURL(file)}
$('upload').onchange=e=>{try{if(e.target.files[0])setPic(e.target.files[0])}catch(e){$('hfstate').textContent=e.message}}
$('clearpic').onclick=()=>{pic='';$('upload').value='';controls();draw()}
$('make').onclick=async()=>{
let out=$('hfstate'),job=JSON.parse(studioCache.livoraJob||'null')
if(!conf.hf)return out.textContent='Falta HF_API_KEY. Use o prompt no Higgsfield e importe a imagem.'
if(!job&&!d.promptbox.trim())return out.textContent='Crie um prompt primeiro.'
if(!job&&!confirm('Gerar uma imagem usando saldo do Higgsfield?'))return
$('make').disabled=true
try{if(!job){out.textContent='Enviando…';job=await post('image',{prompt:d.promptbox});studioCache.livoraJob=JSON.stringify(job)}
for(let i=0;i<32;i++){
out.textContent='Acompanhando imagem · '+(i+1);await new Promise(r=>setTimeout(r,Math.min(6000,1500+i*500)))
let x=await post('status',job)
if(['failed','nsfw','canceled','completed'].includes(x.status)){delete studioCache.livoraJob
if(x.status!=='completed'||!x.url?.startsWith('https://'))throw Error('Resultado: '+x.status)
out.textContent='Imagem pronta. ';let a=document.createElement('a');a.href=x.url;a.target='_blank';a.rel='noopener';a.textContent='Abrir imagem ↗';out.append(a)
try{setPic(await (await fetch(x.url,{credentials:'omit'})).blob())}catch{out.append(' Baixe e importe abaixo.')}return}}
out.textContent='Ainda em processamento. Clique novamente para consultar sem reenviar.'
}catch(e){out.textContent=e.message}finally{$('make').disabled=false;$('make').textContent=studioCache.livoraJob?'Consultar imagem':'Gerar capa no Higgsfield'}}
if(studioCache.livoraJob)$('make').textContent='Consultar imagem'
$('backup').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({d,pic})],{type:'application/json'}));a.download='livora-projeto.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
$('restore').onchange=async e=>{try{let f=e.target.files[0];if(!f||f.size>22000000)throw Error()
let {d:x,pic:p}=JSON.parse(await f.text())
if(![...keys,'brief','brand',...Object.keys(defaults)].every(k=>typeof x[k]===typeof d[k])||!/^#[a-f0-9]{6}$/i.test(x.color)||![0,1,2].includes(x.style)||!validFont(x.font)||!Array.isArray(x.order)||[...x.order].sort().join()!=='1,2,3,4'||!x.order.every(Number.isInteger)||!Array.isArray(x.labels)||x.labels.length!==7||!x.labels.every(s=>typeof s==='string')||!Array.isArray(x.on)||!x.on[5]||x.fontData&&!validFile(x.fontData)||p!==''&&!/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(p))throw Error()
if(confirm('Substituir o projeto atual pelo arquivo selecionado?')){studioCache.livora=JSON.stringify(x);d=x;pic=p;sync()}}catch{alert('Arquivo inválido ou grande demais.')}e.target.value=''}
$('audit').onclick=async()=>{
let report=[],markup=page()
$('audit').disabled=true
try{for(let width of [360,390,768,1440]){
let el=document.createElement('iframe');el.style.cssText='position:fixed;left:-5000px;top:0;visibility:hidden;height:800px;width:'+width+'px';let loaded=new Promise(r=>el.onload=r);el.setAttribute('sandbox','allow-same-origin');el.srcdoc=markup;document.body.append(el);await loaded
let doc=el.contentDocument,overflow=doc.documentElement.scrollWidth>width||[...doc.querySelectorAll('h1,h2,h3,p,strong,nav')].some(x=>x.getBoundingClientRect().right>width+1)
report.push((overflow?'⚠ Excesso de largura em ':'✓ Largura de ')+width+' px');el.remove()}
report.push(/^https:\/\/[^\s/]+|^mailto:[^@]+@/.test(d.link)?'✓ Contato preenchido':'⚠ Revise o link de contato',d.title.trim()&&d.brand.trim()&&d.cta.trim()?'✓ Marca, título e botão preenchidos':'⚠ Há conteúdo obrigatório vazio')
let inspect=new DOMParser().parseFromString(markup,'text/html')
let internal=[...inspect.querySelectorAll('a[href^="#"]')]
let okLinks=internal.filter(a=>inspect.getElementById(a.getAttribute('href').slice(1)))
report.push(okLinks.length+' de '+internal.length+' links internos com destino.')
report.push(inspect.querySelector('form#inquiry button[type="submit"]')?'✓ Formulário presente':'⚠ Formulário ausente')
for(let a of inspect.querySelectorAll('a[href]')){let h=a.getAttribute('href');if(h.startsWith('#')&&!inspect.getElementById(h.slice(1)))report.push('⚠ Link sem seção '+h)}
report.push(...checkPage().map(x=>'⚠ '+x),'Links externos precisam de conferência manual. Use Testar para experimentar o formulário.')
if(pic&&!d.alt.trim())report.push('⚠ Descreva a imagem de capa')
$('checklist').textContent=report.join('\n')}finally{$('audit').disabled=false}}
artControls();initBusiness();setupStudio();startStudio()
async function startStudio(){
const admin=location.pathname==='/admin'
let id=new URLSearchParams(location.search).get('id'),owner,previous
const hash=()=>JSON.stringify(d)+pic
const note=document.createElement('div');note.id='cloudstate';note.setAttribute('role','status');document.querySelector('.tabs').after(note)
if(admin){sync();return}
document.body.classList.add('loading')
const request=async(path,data)=>{
let r=await fetch('/'+path,{method:data?'POST':'GET',headers:{'Content-Type':'application/json','X-Studio':'livora'},body:data?JSON.stringify(data):undefined})
let x=await r.json();if(!r.ok)throw Error(x.error||'Falha ao salvar');return x}
try{
owner=(await request('me')).id
if(id){
let row=await request('projects?id='+encodeURIComponent(id))
const v=row.content
if(!v.d||v.d.fontData&&!validFile(v.d.fontData)||typeof v.pic!=='string'||v.pic&&!/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(v.pic)||!/^#[a-f0-9]{6}$/i.test(v.d.color)||!validFont(v.d.font)||!['size','space','pos','radius'].every(k=>Number.isFinite(v.d[k])))throw Error('Projeto inválido.')
d=v.d;pic=v.pic
}else{
let draft=JSON.parse(sessionStorage.getItem('draft')||'{}')
if(draft.brief){
d.lab=Object.hasOwn(labs,draft.theme)?draft.theme:detectLab(draft.brief);d.effect='rise';d.brief=draft.brief;d.brand=draft.brand||'Minha marca';local()
if(!d.lab&&!draft.theme){applyBrief();direct(pickCollection(d.brief))}
if(/^look[0-9]+$/.test(draft.theme))direct(+draft.theme.slice(4),true)
if(d.lab){
let [brand,tag,title,desc,color,font]=labs[d.lab]
Object.assign(d,{brand,tag,title,intro:desc,color,font,about:desc,one:tag,two:'Personalização',three:'Atendimento',cta:'Fale com a equipe',how:'Escolha as opções acima e prepare sua mensagem para nossa equipe.'})}
if(['terra','pace','mira'].includes(draft.theme)){
const theme=d.module=draft.theme
d.tag=draft.tag;d.title=draft.title;d.intro=draft.brief;d.layout='poster';d.style=theme==='mira'?2:0;d.font=theme==='pace'?'Arial':'Georgia';d.color={terra:'#efe5c9',mira:'#c67e96',pace:'#d5ff34'}[theme]
const services={terra:['Casa Pátio','Casa Horizonte','Casa Bosque'],pace:['Terça · 3 km','Quinta · 5 km','Sábado · 10 km'],mira:['Espuma suave','Sérum névoa','Creme nuvem']}[theme]
;[d.one,d.two,d.three]=services;d.about=d.brief;d.alt=draft.tag
let blob=await (await fetch('/'+theme+'.webp')).blob()
pic=await new Promise((resolve,reject)=>{let r=new FileReader;r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob)})
}
}
}
sync();document.body.classList.remove('loading')
previous=id?hash():''
$('cloud').hidden=false
$('newp').textContent='Projetos';$('newp').onclick=()=>location.href='/?painel=1'
document.querySelector('.logo').onclick=()=>location.href='/'
note.textContent=id?'Projeto carregado':'Novo projeto · clique em Salvar para guardar'
$('cloud').onclick=async()=>{
let b=$('cloud');b.disabled=true;b.textContent='Salvando…'
try{
if(!d.brand.trim())throw Error('Escolha um nome de marca.')
if(pic.length+(d.fontData?.length||0)>2750000)throw Error('Use uma capa de até 2 MB ou salve em JSON.')
if((await request('me')).id!==owner)throw Error('Sessão alterada. Salve o arquivo JSON e entre novamente.')
let state=hash(),row=await request('projects',{id,name:d.brand,content:{d,pic}})
id=row.id;history.replaceState(null,'','/editor?id='+id);previous=state;sessionStorage.removeItem('draft');note.textContent='Salvo às '+new Date().toLocaleTimeString('pt-BR');b.textContent='Salvo ✓'
}catch(e){alert(e.message+' Você pode baixar uma cópia em Salvar projeto.');b.textContent='Salvar'}finally{b.disabled=false;setTimeout(()=>b.textContent='Salvar',2500)}}
window.onbeforeunload=e=>{if(previous!==hash()){e.preventDefault();e.returnValue=true}}
window.onpageshow=e=>{if(e.persisted)location.reload()}
}catch(e){document.body.classList.remove('loading');document.body.replaceChildren();let a=document.createElement('a');a.href='/?painel=1';a.textContent='Voltar aos projetos';document.body.append(e.message+' ',a)}}
