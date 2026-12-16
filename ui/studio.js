const tabs=[...document.querySelectorAll('.tabs button')],panels=[...document.querySelectorAll('.panel')]
function tab(n){tabs.forEach((x,i)=>{x.classList.toggle('sel',n===i);panels[i].hidden=n!==i});document.querySelector('aside').scrollTop=0}
tabs.forEach((b,i)=>b.onclick=()=>tab(i))
const defaults={layout:'split',font:'Arial',size:9,space:5,radius:40,pos:50,alt:'',refs:'',niche:'',promptbox:''}
for(let [k,v] of Object.entries(defaults))d[k]??=v
d.order??=[1,2,3,4];d.labels??=['Início','Serviços','Sobre','Processo','Dúvidas','Contato','Rodapé']
function page(editable=false){
let doc=new DOMParser().parseFromString(basePage(),'text/html'),find=s=>doc.querySelector(s)
let style=doc.createElement('style')
style.textContent=`body{font-family:${d.font},sans-serif;overflow-wrap:anywhere}h1,h2{font-family:${d.style===2&&d.font==='Arial'?'Georgia':d.font},serif}h1{font-size:${d.size}vw}section{padding-block:${d.space}%}.btn{border-radius:${d.radius}px}img{object-position:${d.pos}% center}nav{flex-wrap:wrap}strong{max-width:55%}article p{white-space:pre-line}header{gap:10px}h3{letter-spacing:-.02em}
${d.layout==='center'?'figure{inset:0;width:100%;opacity:.22;mask-image:none}article>div{width:100%;text-align:center}article p{margin-inline:auto}':''}
${d.layout==='poster'?'figure{width:100%;inset:0;mask-image:linear-gradient(90deg,transparent,#000 100%)}article{padding-top:17%}article>div{width:78%}':''}
@media(max-width:620px){h1{font-size:${d.size*1.4}vw}article>div{width:100%}${d.layout!=='split'?'article{padding-block:20%}figure{opacity:.22;height:100%}':''}}
${editable?'[data-key]:hover{outline:2px dashed #976aff;outline-offset:4px;cursor:text}':''}`
doc.head.append(style)
if(pic)find('img').alt=d.alt
let mark=(el,k)=>{if(el&&editable)el.dataset.key=k}
for(let [s,k] of Object.entries({'strong':'brand','small':'tag','h1':'title','article p':'intro','#s3 p':'about','#s4 p':'how','summary':'faq','details p':'answer','#s6 h2':'end'}))mark(find(s),k)
doc.querySelectorAll('.btn').forEach(x=>mark(x,'cta'))
doc.querySelectorAll('h3').forEach((x,i)=>mark(x,keys[3+i]))
for(let i of d.order){let el=find('#s'+(i+1));if(el){let h=el.querySelector('h2');h.textContent=d.labels[i];mark(h,'l'+i);find('#s6').before(el)}}
doc.querySelectorAll('nav a').forEach(a=>a.textContent=d.labels[Number(a.getAttribute('href').slice(2))-1])
return '<!doctype html>'+doc.documentElement.outerHTML}
function field(k){tab(k==='brand'?0:1);let el=$(k==='brand'?'brand':'edit')
if(k!=='brand'){$('edit').open=true;el=k.startsWith('l')&&k!=='link'?$(k):$('fields').querySelectorAll('textarea')[keys.indexOf(k)]}
el.focus();el.select();el.scrollIntoView({block:'center'})}
function wire(){
let doc=frame.contentDocument
doc.onclick=e=>{let item=e.target.closest('[data-key]'),a=e.target.closest('a');if(a)e.preventDefault()
if(item){e.preventDefault();document.body.classList.remove('hide');document.querySelector('#expand span').textContent='Expandir';field(item.dataset.key)}
else if(a)doc.getElementById(a.getAttribute('href').slice(1))?.scrollIntoView()}}
$('editnow').onclick=()=>field('title');$('contact').onclick=()=>field('link')
function controls(){
for(let k in defaults)$(k).value=d[k]
$('parts').replaceChildren();$('headings').replaceChildren()
for(let [j,i] of [...d.order,6].entries()){
let row=document.createElement('div');row.className='layer';row.innerHTML='<input type=checkbox aria-label="Mostrar seção"><span></span>'
row.querySelector('span').textContent=d.labels[i];let box=row.firstChild;box.checked=d.on[i];box.onchange=()=>{d.on[i]=box.checked;draw()}
if(i!==6){
for(let dir of [-1,1]){let b=document.createElement('button');b.textContent=dir<0?'↑':'↓';b.disabled=j+dir<0||j+dir>3;b.onclick=()=>{let arr=d.order;[arr[j],arr[j+dir]]=[arr[j+dir],arr[j]];controls();draw()};row.append(b)}
let l=document.createElement('label'),input=document.createElement('input');l.textContent='Título da seção '+(j+1);input.id='l'+i;input.value=d.labels[i];input.oninput=()=>{row.querySelector('span').textContent=d.labels[i]=input.value;draw()};l.append(input);$('headings').append(l)}
$('parts').append(row)}
$('sample').hidden=!pic;if(pic)$('sample').src=pic;galleries()}
for(let [k,v] of Object.entries(defaults))$(k).oninput=()=>{d[k]=typeof v==='number'?Number($(k).value):$(k).value;if(k==='niche')galleries();draw()}
function galleries(){$('galleries').replaceChildren()
for(let host of ['awwwards.com','land-book.com','siteinspire.com','godly.website','onepagelove.com','lapa.ninja']){
let a=document.createElement('a');a.href='https://www.google.com/search?q='+encodeURIComponent('site:'+host+' '+(d.niche||d.tag)+' website design');a.target='_blank';a.rel='noopener';a.textContent=host+' ↗';$('galleries').append(a)}}
let conf={}
fetch('/config').then(x=>x.json()).then(x=>conf=x).catch(()=>{}).finally(()=>{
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
d.promptbox=String(x.image||'').slice(0,2000);d.refs+='\n'+x.analysis+'\n'+links.join('\n');sync();$('apply').hidden=true}
}catch(e){$('webstate').textContent=e.message}finally{$('research').disabled=false}}
$('compose').onclick=()=>{$('promptbox').value=d.promptbox=('Editorial hero photograph, 16:9, '+d.brief+'. '+d.tag+'. Subject on the right, negative space on left, soft directional lighting, accent '+d.color+', no lettering, no logos, no watermark.').slice(0,2000);draw()}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(d.promptbox);$('hfstate').textContent='Prompt copiado.'}catch{$('promptbox').select();$('hfstate').textContent='Pressione Ctrl+C.'}}
function setPic(file){if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>15000000)throw Error('Use PNG, JPG ou WebP de até 15 MB.')
let reader=new FileReader;reader.onload=()=>{pic=reader.result;controls();draw();$('hfstate').textContent='Capa aplicada. Salve o projeto para manter a imagem.'};reader.readAsDataURL(file)}
$('upload').onchange=e=>{try{if(e.target.files[0])setPic(e.target.files[0])}catch(e){$('hfstate').textContent=e.message}}
$('clearpic').onclick=()=>{pic='';$('upload').value='';controls();draw()}
$('make').onclick=async()=>{
let out=$('hfstate'),job=JSON.parse(localStorage.livoraJob||'null')
if(!conf.hf)return out.textContent='Falta HF_API_KEY. Use o prompt no Higgsfield e importe a imagem.'
if(!job&&!d.promptbox.trim())return out.textContent='Crie um prompt primeiro.'
if(!job&&!confirm('Gerar uma imagem usando saldo do Higgsfield?'))return
$('make').disabled=true
try{if(!job){out.textContent='Enviando…';job=await post('image',{prompt:d.promptbox});localStorage.livoraJob=JSON.stringify(job)}
for(let i=0;i<32;i++){
out.textContent='Acompanhando imagem · '+(i+1);await new Promise(r=>setTimeout(r,Math.min(6000,1500+i*500)))
let x=await post('status',job)
if(['failed','nsfw','canceled','completed'].includes(x.status)){delete localStorage.livoraJob
if(x.status!=='completed'||!x.url?.startsWith('https://'))throw Error('Resultado: '+x.status)
out.textContent='Imagem pronta. ';let a=document.createElement('a');a.href=x.url;a.target='_blank';a.rel='noopener';a.textContent='Abrir imagem ↗';out.append(a)
try{setPic(await (await fetch(x.url,{credentials:'omit'})).blob())}catch{out.append(' Baixe e importe abaixo.')}return}}
out.textContent='Ainda em processamento. Clique novamente para consultar sem reenviar.'
}catch(e){out.textContent=e.message}finally{$('make').disabled=false;$('make').textContent=localStorage.livoraJob?'Consultar imagem':'Gerar capa no Higgsfield'}}
if(localStorage.livoraJob)$('make').textContent='Consultar imagem'
$('backup').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({d,pic})],{type:'application/json'}));a.download='livora-projeto.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
$('restore').onchange=async e=>{try{let f=e.target.files[0];if(!f||f.size>22000000)throw Error()
let {d:x,pic:p}=JSON.parse(await f.text())
if(![...keys,'brief','brand',...Object.keys(defaults)].every(k=>typeof x[k]===typeof d[k])||!/^#[a-f0-9]{6}$/i.test(x.color)||![0,1,2].includes(x.style)||!['Arial','Georgia','Verdana','Courier New'].includes(x.font)||!Array.isArray(x.order)||[...x.order].sort().join()!=='1,2,3,4'||!x.order.every(Number.isInteger)||!Array.isArray(x.labels)||x.labels.length!==7||!x.labels.every(s=>typeof s==='string')||!Array.isArray(x.on)||!x.on[5]||p!==''&&!/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(p))throw Error()
if(confirm('Substituir o projeto atual pelo arquivo selecionado?')){localStorage.livora=JSON.stringify(x);d=x;pic=p;sync()}}catch{alert('Arquivo inválido ou grande demais.')}e.target.value=''}
$('audit').onclick=async()=>{
let report=[],markup=page()
$('audit').disabled=true
try{for(let width of [360,390,768,1440]){
let el=document.createElement('iframe');el.style.cssText='position:fixed;left:-5000px;top:0;visibility:hidden;height:800px;width:'+width+'px';let loaded=new Promise(r=>el.onload=r);el.srcdoc=markup;document.body.append(el);await loaded
let doc=el.contentDocument,overflow=doc.documentElement.scrollWidth>width||[...doc.querySelectorAll('h1,h2,h3,p,strong,nav')].some(x=>x.getBoundingClientRect().right>width+1)
report.push((overflow?'⚠ Excesso de largura em ':'✓ Largura de ')+width+' px');el.remove()}
report.push(/^https:\/\/[^\s/]+|^mailto:[^@]+@/.test(d.link)?'✓ Contato preenchido':'⚠ Revise o link de contato',d.title.trim()&&d.brand.trim()&&d.cta.trim()?'✓ Marca, título e botão preenchidos':'⚠ Há conteúdo obrigatório vazio')
if(pic&&!d.alt.trim())report.push('⚠ Descreva a imagem de capa')
$('checklist').textContent=report.join('\n')}finally{$('audit').disabled=false}}
sync()
