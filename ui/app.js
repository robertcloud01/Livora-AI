const studioCache=location.pathname==="/admin"?localStorage:{}
const $=id=>document.getElementById(id),frame=document.querySelector('iframe'),msg=t=>$('status').textContent=t
const models=[
['musical áudio audio som música podcasts mixagem','Produção musical','O som da sua|identidade.','Da primeira ideia à mixagem final, criamos experiências sonoras para artistas e marcas.','Produção musical','Sound design','Mixagem e masterização'],
['arquitetura obra interiores casas decoração','Arquitetura e interiores','Espaços para|viver melhor.','Projetamos ambientes que combinam sua rotina, a luz natural e os materiais certos.','Projetos residenciais','Interiores','Reformas'],
['unhas manicure nail beleza salão esmaltação','Nail studio','Suas mãos,|seu estilo.','Escolha a cor, o formato e o acabamento para a sua próxima visita.','Manicure','Alongamento','Nail art'],
['agro fazenda agricultura agrícola safra rural','Tecnologia agrícola','Sua lavoura|em detalhes.','Acompanhe cada talhão e planeje as operações da fazenda com dados do campo.','Mapeamento','Gestão de safra','Monitoramento'],
['academia esporte fitness treino personal corrida','Treinamento','Mova-se no|seu ritmo.','Encontre um treino que se encaixe na sua rotina e acompanhe sua evolução.','Avaliação','Treino individual','Aulas em grupo'],
['clínica saúde dentista odontologia consulta','Atendimento clínico','Cuidado em|cada visita.','Tire suas dúvidas e agende um horário com nossa equipe.','Consulta inicial','Avaliação','Acompanhamento'],
['software saas programação tecnologia sistemas aplicativos','Soluções digitais','Menos rotina,|mais tempo.','Conecte suas ferramentas e simplifique o trabalho da equipe.','Automação','Integrações','Sistemas sob medida']]
const keys=['tag','title','intro','one','two','three','cta','link','about','how','faq','answer','end']
const names=['Categoria','Título (use | para quebrar linha)','Descrição','Serviço 1','Serviço 2','Serviço 3','Botão','Link https:// ou mailto:','Sobre','Processo','Pergunta','Resposta','Chamada final']
let d=JSON.parse(studioCache.livora||'null')||{brand:$('brand').value,brief:$('brief').value,style:0,color:'#acff51',on:Array(7).fill(true)},pic=''
function local(){
let words=d.brief.toLowerCase().split(/[^a-zÀ-ÿ]+/i),score=m=>m[0].split(' ').filter(x=>words.includes(x)).length,m=models.slice().sort((a,b)=>score(b)-score(a))[0]
let v=score(m)?m.slice(1):['Apresentamos',d.brand,d.brief.split(/[.!?]/)[0],'Atendimento','Planejamento','Execução']
Object.assign(d,Object.fromEntries(keys.map((k,i)=>[k,[...v,/agend|consulta/i.test(d.brief)?'Agendar horário':'Pedir orçamento',d.link||'',d.brand+' trabalha com '+v.slice(3).join(', ').toLowerCase()+'.','Conte o que você precisa. Definimos juntos o escopo, o prazo e o valor antes de começar.','Como solicito uma proposta?','Envie uma breve descrição do projeto e a data desejada para nossa equipe.','Vamos conversar?'][i]])))}
if(!d.title)local()
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
function wave(){
let paths=''
for(let i=0;i<132;i++){
let t=i/132,p=''
for(let x=-40;x<=840;x+=5){
let y=340+Math.sin(x/108+t*4)*95+Math.cos(x/69-t*2)*65+Math.sin(x/185-t*5)*75+(t-.5)*220
p+=(p?'L':'M')+x+' '+Math.round(y)}
paths+='<path opacity="'+(.32+.68*Math.sin(t*3.14))+'" d="'+p+'"/>'}
return '<svg viewBox="0 0 800 680" fill="none" stroke="currentColor" stroke-width="1.25">'+paths+'</svg>'}
const art=wave()
function basePage(){
let [tag,title,intro,a,b,c,cta,link,about,how,q,r,end]=keys.map(k=>esc(d[k])),brand=esc(d.brand),light=d.style>0,accent=d.color,bg=light?'#faf9f5':'#0b0d0e',ink=light?'#191919':'#fafafa',on=d.on
let url=/^(https:\/\/|mailto:).+/i.test(link)?link:'#s6',btn='<a class="btn" href="'+url+'">'+cta+'　↗</a>'
let sections=['Início','Serviços','Sobre','Processo','Dúvidas','Contato','Rodapé']
return `<!doctype html><html lang="pt-BR"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${brand}</title><style>
*{box-sizing:border-box}body{margin:0;background:${bg};color:${ink};font:16px Arial;--a:${accent}}main{position:relative;overflow:hidden}header,section,footer{padding:5% 7%;position:relative}header,footer,nav{display:flex;align-items:center;justify-content:space-between;gap:3vw;font-size:13px}header{padding-block:3.5%}strong{font-size:clamp(18px,2.45vw,38px);letter-spacing:-.06em;display:flex;align-items:center;gap:10px}i{display:flex;align-items:center;gap:3px;transform:skew(-12deg)}u{background:var(--a);width:4px;height:16px;border-radius:4px}u:nth-child(2){height:32px}u:nth-child(3){height:23px}a{color:inherit;text-decoration:none}nav a:last-child{border:1px solid #8888;padding:11px 19px;border-radius:30px}a:hover{opacity:.75}article{position:relative;padding:8% 7% 10%}figure{position:absolute;right:-11%;width:70%;top:0;height:100%;margin:0;display:grid;align-items:center;color:var(--a);mask-image:linear-gradient(90deg,transparent,#000 38%);pointer-events:none}svg,img{width:100%}img{height:100%;object-fit:cover;position:absolute}article>div{position:relative;width:64%}small{font:bold 11px Arial;letter-spacing:.16em;text-transform:uppercase}small:before{content:'';display:inline-block;width:26px;height:2px;background:var(--a);vertical-align:middle;margin-right:12px}h1,h2{font:${d.style===2?'normal 9vw Georgia':'600 9vw Arial'};letter-spacing:-.075em;line-height:.98;margin:4% 0;overflow-wrap:anywhere}em{font-style:normal;color:${light?ink:'var(--a)'};${light?'box-shadow:inset 0 -.19em var(--a)':''}}p{max-width:560px;font-size:clamp(15px,1.85vw,22px);line-height:1.55;opacity:.76;margin:0 0 2em}article p{width:75%}.btn{display:inline-block;background:var(--a);color:${parseInt(accent.slice(1,3),16)*.299+parseInt(accent.slice(3,5),16)*.587+parseInt(accent.slice(5),16)*.114>145?'black':'white'};padding:16px 24px;border-radius:40px;font:bold 14px Arial}section,footer{border-top:1px solid #8885}h2{font-size:clamp(32px,5vw,80px)}h3{padding:22px 0;border-top:1px solid #8884;font-size:clamp(20px,3vw,46px);margin:0;letter-spacing:-.04em}summary{cursor:pointer;margin-bottom:18px}@media(max-width:620px){nav a:not(:last-child){display:none}header{padding-block:22px}article>div,article p{width:100%}h1{font-size:13vw;margin:22px 0}article{padding-bottom:54%}figure{top:auto;bottom:0;width:120%;height:48%;mask-image:linear-gradient(transparent,#000 35%)}section{padding-block:32px}}
</style><main><header><strong><i><u></u><u></u><u></u></i>${brand}</strong><nav>${[1,2,5].filter(i=>on[i]).map(i=>'<a href="#s'+(i+1)+'">'+sections[i]+'</a>').join('')}</nav></header>
<article><figure>${pic?'<img alt="" src="'+pic+'">':art}</figure><div><small>${tag}</small><h1>${title.replace('|','<br><em>')}</em></h1><p>${intro}</p>${btn}</div></article></main>
${['',[a,b,c].map((x,i)=>'<h3>0'+(i+1)+'　　 '+x+'</h3>').join(''),'<p>'+about+'</p>','<p>'+how+'</p>','<details><summary>'+q+'</summary><p>'+r+'</p></details>',url==='#s6'?'':btn].map((x,i)=>i&&on[i]?'<section id="s'+(i+1)+'"><h2>'+(i===5?end:sections[i])+'</h2>'+x+'</section>':'').join('')}${on[6]?'<footer>© '+brand+'</footer>':''}</html>`}
function draw(){studioCache.livora=JSON.stringify(d);let y=frame.contentWindow.scrollY;frame.onload=()=>{frame.contentWindow.scrollTo(0,y);wire()};frame.srcdoc=page(true).replace('<main>','<base href="about:srcdoc"><main>')}
function sync(){
$('brand').value=d.brand;$('brief').value=d.brief;$('stylepick').selectedIndex=d.style
$('fields').innerHTML=''
keys.forEach((k,i)=>{let l=document.createElement('label'),el=document.createElement('textarea');l.textContent=names[i];el.style.height='75px';el.value=d[k];el.oninput=()=>{d[k]=el.value;if(k==='link')$('destination').value=d.link;draw()};$('fields').append(l,el)})
$('parts').innerHTML=''
;['Início','Serviços','Sobre','Processo','Dúvidas','Contato','Rodapé'].forEach((k,i)=>{let l=document.createElement('label');l.innerHTML='<input style="width:auto" type=checkbox '+(d.on[i]?'checked ':'')+([0,5].includes(i)?'disabled':'')+'> '+k;l.firstChild.onchange=e=>{d.on[i]=e.target.checked;draw()};$('parts').append(l)})
document.querySelectorAll('#dots button').forEach(b=>b.classList.toggle('active',b.title===d.color));controls();draw()}
for(let color of ['#acff51','#69dcff','#a991ff','#ff7856','#ff93bf'].reverse()){let b=document.createElement('button');b.style.background=b.title=color;b.onclick=()=>{d.color=color;sync()};$('dots').prepend(b)}
$('color').oninput=e=>{d.color=e.target.value;sync()}
$('stylepick').onchange=e=>{d.style=e.target.selectedIndex;draw()}
$('brand').oninput=e=>{d.brand=e.target.value;draw()}
$('brief').oninput=e=>d.brief=e.target.value
$('mobile').onclick=$('desktop').onclick=e=>{let m=e.currentTarget.id==='mobile';frame.style.width=m?'min(390px,100%)':'100%';$('mobile').classList.toggle('active',m);$('desktop').classList.toggle('active',!m)}
$('expand').onclick=()=>document.querySelector('#expand span').textContent=document.body.classList.toggle('hide')?'Voltar':'Expandir'
$('upload').onchange=e=>{let f=e.target.files[0];if(!f)return;let reader=new FileReader;reader.onload=()=>{pic=reader.result;draw();msg('Imagem temporária. Exporte antes de sair.')};reader.readAsDataURL(f)}
$('clearpic').onclick=()=>{pic='';$('upload').value='';draw()}
$('newp').onclick=()=>{if(confirm('Substituir o projeto atual? Exporte antes de continuar.')){delete studioCache.livora;location.reload()}}
$('save').onclick=exportSite
$('generate').onclick=async()=>{
if(!d.brand.trim()||!d.brief.trim())return msg('Preencha a marca e o projeto.')
const newBrief=d.artBrief!==d.brief;d.lab=detectLab(d.brief);local();if(d.lab){delete d.look;delete d.module;delete d.composition}if(!d.lab){applyBrief();if(d.artBrief!==d.brief)direct(pickCollection(d.brief));d.artBrief=d.brief}sync();$('generate').disabled=true;let session
try{
if($('survey')?.checked&&location.pathname==='/admin'){
 if(!conf.web){msg('Direção local aplicada. Pesquisa indisponível sem chave no servidor.');return}
 if(confirm('Enviar briefing, nicho e notas à OpenAI para pesquisa paga e aplicar a direção sugerida?')){
 const draft=d,snapshot=JSON.stringify(d)
 msg('Comparando direções de arte e referências…')
 try{
 const {design,links}=await post('research',{prompt:[d.brief,d.niche,d.refs].join('\n').slice(0,3500)})
 if(draft!==d||JSON.stringify(d)!==snapshot){msg('Projeto alterado durante a busca. Mantive suas edições.');return}
 if(!Array.isArray(links)||!links.length||!design?.analysis)throw Error('Sem fontes verificáveis.')
 const mode=({split:2,poster:4,center:0})[design.layout]
 if(Number.isInteger(mode))d.composition=mode
 if(/^#[a-f0-9]{6}$/i.test(design.color))d.color=design.color
 if([0,1,2].includes(design.style))d.style=design.style
 for(const k of ['title','intro'])if(typeof design[k]==='string'&&design[k].trim())d[k]=design[k]
 d.refs=[d.refs,design.analysis,...links].join('\n')
 d.promptbox=String(design.image||'').slice(0,2000)
 sync();msg('Direção aplicada. Confira as '+links.length+' fontes nas referências.');return
 }catch(e){msg('Direção local mantida. '+e.message);return}
 }}
let opt={expectedOutputs:[{type:'text',languages:['pt']}]}
let state=window.LanguageModel?await LanguageModel.availability(opt):'unavailable';if(state==='unavailable'||(state==='downloadable'&&!confirm('Baixar o modelo de IA do navegador? O download pode consumir vários GB.')))throw Error()
msg('Escrevendo com a IA local…');session=await LanguageModel.create(opt)
const original=d,brief=d.brief,brand=d.brand,layout=d.composition
let ret=await session.prompt('Considere o público, a ação comercial, a leitura mobile e o enquadramento da imagem. Escolha composition como índice numérico de 0 a 4 em '+JSON.stringify(compositions)+'. Escolha effect entre mask, rise, zoom ou scroll. Inclua composition, effect e rationale (uma frase sobre a decisão visual) no JSON. '+'Atue como diretor de arte e redator. Avalie cinco conceitos distintos e escolha o mais específico para a marca. Escreva em português, com detalhes concretos do briefing. Evite slogans genéricos, clichês e promessas sem prova. Respeite a direção '+compositions[d.composition]+' e a linguagem editorial '+(collections[d.look]?.[2]||d.tag)+'. Não invente fatos. Responda apenas JSON com estas chaves e funções: '+JSON.stringify(Object.fromEntries(keys.map((k,i)=>[k,names[i]])))+'. Título de até 5 palavras. Marca: '+d.brand+'. Briefing: '+d.brief)
let obj=JSON.parse(ret.slice(ret.indexOf('{'),ret.lastIndexOf('}')+1));if(!obj.title)throw Error()
if(d!==original||brief!==d.brief||brand!==d.brand)return
if(newBrief&&!d.lab&&layout===d.composition&&Number.isInteger(obj.composition)&&compositions[obj.composition]){
d.composition=obj.composition
if(['mask','rise','zoom','scroll'].includes(obj.effect))d.effect=obj.effect
d.rationale=typeof obj.rationale==='string'?obj.rationale.slice(0,220):''}
for(let k of keys)if(k!=='link'&&!(d.business&&['one','two','three','cta','how','faq','answer'].includes(k))&&typeof obj[k]==='string'&&obj[k])d[k]=obj[k]
sync();msg('IA local · '+(compositions[d.composition]||'Clássica')+' '+(d.rationale||''))
}catch{msg('Modelo local aplicado. IA do navegador indisponível.')}finally{session?.destroy();$('generate').disabled=false;document.querySelector('section').scrollIntoView()}}
msg(window.LanguageModel?'IA local sujeita à disponibilidade':'Modo modelos • IA do navegador indisponível')
