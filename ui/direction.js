const compositions=['Faixa panorâmica','Editorial espelhado','Caderno de produto','Índice técnico','Cinema']
function direct(i,example=false){
d.artBrief=d.brief;delete d.rationale
const row=collections[i]
if(!row){
if(d.look!==undefined){delete d.look;delete d.module;delete d.options}
d.composition=/luxo|elegante|sofisticad/i.test(d.brief)?2:/cinema|imersiv/i.test(d.brief)?4:/tech|software|saas/i.test(d.brief)?3:1
d.font=['Anton','DM Sans','Bodoni Moda','Space Grotesk','Manrope'][d.composition]
d.bodyFace='DM Sans';d.radius=3;d.effect='mask'
return}
const [brand,tag,title,intro,,font,color,layout,heading,...list]=row
const choices=list.map(x=>x.split(' / '))
const mode=example?layout:/cinema|imersiv/i.test(d.brief)?4:/editorial/i.test(d.brief)?1:/minimalis/i.test(d.brief)?2:layout
Object.assign(d,{look:i,composition:mode,font,bodyFace:'DM Sans',style:[1,2].includes(layout)?2:0,color:'#'+color,effect:['mask','rise','zoom','mask','zoom'][mode],size:[10,8,7,8,9][mode],radius:2,layout:'split',alt:tag,module:'look'+i,showModule:true,options:[heading,'Selecione uma opção para explorar.',...choices.flat()],lab:''})
if(example){
d.on[4]=false;d.on[3]=[3,8,10].includes(i);d.on[1]=![2,6,7,9].includes(i)
d.on[2]=![3,8,10].includes(i)
pic=''
Object.assign(d,{brand,tag,title,intro,one:choices[0][1],two:choices[1][1],three:choices[2][1],cta:['Agendar test-drive','Consultar tamanhos','Pedir amostra','Falar com a equipe','Consultar missão','Visitar o projeto','Marcar apresentação','Solicitar faixa','Agendar horário','Consultar expedições','Agendar treino','Pedir catálogo'][i],about:choices.map(a=>a[1]+' — '+a[2]).join(' '),how:'Indique sua escolha e envie suas dúvidas pelo formulário abaixo.',faq:'Como falar com '+brand+'?',answer:'Escolha o assunto e deixe uma mensagem no final da página.',end:'Contato · '+brand})
d.labels[1]=['Modos','Peças','Notas','Talhões','Etapas','Ambientes','Mecanismo','Frequências','Acabamentos','Luz','Sessão','Tecidos'][i]
d.business=planApp(i===8?'salão':i===0||i===10?'agenda':'orçamento',brand)
d.business.items=choices.map(a=>({name:a[1],cents:0}))
d.plannedBrief=d.brief
}else{
if(d.tag==='Apresentamos'){d.tag=tag;d.title=d.brand==='Minha marca'?tag:d.brand;d.intro=heading}
if(d.business?.kind==='quote'&&d.one==='Atendimento'){
;[d.one,d.two,d.three]=choices.map(x=>x[1])
d.business.items=choices.map(x=>({name:x[1],cents:0}))
d.about=d.brand+' · '+choices.map(a=>a[1]).join(' / ')}
if(d.business?.items?.some(x=>x.cents)){
d.options=['Seleção de '+d.brand,'Confira os itens disponíveis.',...[0,1,2].flatMap(n=>{const t=d.business.items[n];return t?[t.name,t.cents?(t.cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):'Sob consulta',d.brand]:['Contato','Outras opções','Consulte a equipe.']})]}}
}
function artControls(){
const box=document.createElement('details')
box.innerHTML='<summary>Direção de arte</summary><label>Coleção visual<select id=collection></select></label><label>Composição<select id=compo></select></label><p>Trocar a coleção atualiza cores, fontes e seletor. Sua foto tem prioridade sobre a capa sugerida.</p>'
box.insertAdjacentHTML('beforeend','<label>Assinatura do rodapé<input id=signoff maxlength=100></label><label><input style="width:auto" id=moving type=checkbox> Movimento e botão React Bits</label><label>Duração da volta em segundos<input type=range min=2 max=12 id=speedBits></label><label><input style="width:auto" type=checkbox id=sculpt> 3D em VØLT, Aether, Orbital e Monolith</label>')
if(location.pathname==='/admin')box.insertAdjacentHTML('beforeend','<label><input id=survey type=checkbox style="width:auto"> Pesquisar ao gerar e aplicar a direção sugerida (API paga)</label>')
$('generate').before(box)
for(const [id,key] of [['moving','movement'],['sculpt','sculpture'],['speedBits','motionSpeed'],['signoff','signoff']])$(id).oninput=e=>{d[key]=e.target.type==='checkbox'?e.target.checked:e.target.value;draw()}
$('collection').add(new Option('Sem coleção','-1'))
collections.forEach((r,i)=>$('collection').add(new Option(r[0]+' · '+r[1],i)))
compositions.forEach((r,i)=>$('compo').add(new Option(r,i)))
$('compo').add(new Option('Clássica','-1'))
$('collection').onchange=()=>{direct(+$('collection').value);sync()}
$('compo').onchange=()=>{d.composition=+$('compo').value;draw()}}
function artDirection(doc,editable){
const n=d.composition,i=d.look
if(!Number.isInteger(n)||!compositions[n])return
const has=Number.isInteger(i)&&collections[i]
const css=doc.createElement('style')
css.textContent=`
main header{padding:2.5vw 5vw;position:relative;z-index:2}main strong i,main small:before{display:none}
main strong{letter-spacing:-.04em}main nav a:last-child{border-radius:0;border:none;border-bottom:1px solid;padding:6px 0}
main article{padding:5vw;isolation:isolate}main article>div{width:100%}
main article figure{inset:auto;mask-image:none;overflow:hidden;opacity:1}
main article h1{letter-spacing:-.055em;line-height:1;margin:2.5vw 0;font-weight:${[1,2].includes(n)?400:600}}
main article em{box-shadow:none;font-style:${n===1?'italic':'normal'}}
main article p{font-size:clamp(16px,1.45vw,23px);opacity:.94;max-width:43ch}
main small{letter-spacing:.18em}main .btn{border-radius:${Number(d.radius)||0}px}
body>section{padding-inline:5vw}body>section h2{letter-spacing:-.04em}
body .module{padding:6vw 5vw}body .module label{border-radius:2px}
body .module label:has(:checked){color:${d.style?'white':'black'}}
body .module aside{border-top:1px solid #8886}
body .module aside b{font-size:clamp(34px,5vw,86px)}
body .module button{cursor:pointer;color:inherit;background:transparent;border:1px solid;padding:12px 22px}
body .module output{display:block;margin:18px 0;font-size:24px}
body .module input[type=range]{position:static;opacity:1;width:min(400px,90%);accent-color:var(--a)}
${[
'main article{display:flex;flex-direction:column-reverse;padding:0 0 5vw}main article figure{position:relative;width:100%;height:43vw}main article>div{padding:3vw 5vw;display:grid;grid-template-columns:58% 42%;align-items:center}main h1{grid-row:2/4;text-transform:uppercase}main article small{grid-column:1/-1}main article a{width:fit-content}',
'main article{padding:9vw 5vw 11vw 55%}main article figure{left:0;top:0;width:50%;height:100%}main article p{width:98%}main article img{object-position:50% 50%}',
'main article{padding:8vw 54% 10vw 5%}main article figure{right:5%;top:0;width:44%;height:93%}main article p{width:100%}main article h1{letter-spacing:-.045em}',
'main article{padding-top:1vw}main article figure{right:5%;width:49%;height:90%;top:0;clip-path:polygon(10% 0,100% 0,100% 90%,90% 100%,0 100%,0 10%)}main article>div{width:44%}main article h1{text-transform:uppercase}main article p{width:96%}main small{font-family:monospace!important}',
'main article{padding:15vw 5vw 6vw;background:#090909;color:white}main article figure{inset:0;width:100%;height:100%;opacity:.88}main article figure:after{content:"";position:absolute;inset:0;background:linear-gradient(80deg,#000e,transparent 95%),linear-gradient(0deg,#0009,transparent)}main article>div{max-width:75%}main article em{color:white}'
][n]}
@media(min-width:760px){body>section:is(#s3,#s4,#s5){display:grid;grid-template-columns:45% 55%;align-items:start}body>section:is(#s3,#s4,#s5) h2{margin:0}body>section#s2 h3:hover{padding-left:3vw;transition:padding .35s}}
@media(max-width:700px){main header{padding:20px 5%;gap:15px;flex-wrap:wrap}main nav{font-size:12px;gap:12px}main article{padding:0 0 30px;display:flex;flex-direction:column}main article figure{position:relative;inset:auto;width:100%;height:59vw;clip-path:none;opacity:1}main article figure:after{display:none}main article>div{padding:7vw 5vw;width:100%;max-width:none;display:block}main article h1{font-size:clamp(35px,${Number(d.size)*1.55}vw,100px);margin:5vw 0}main article p{width:100%}body .module{padding:12vw 5vw}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}*{animation:none!important;transition:none!important}}`
doc.head.append(css)
if(has&&!pic){
const img=doc.createElement('img');img.src=lookImages[i];img.alt=d.alt||collections[i][1];doc.querySelector('figure').replaceChildren(img)}
const m=doc.querySelector('.module')
if(!has||!m)return
m.id='collection-detail';doc.querySelector('main').after(m)
if(!editable){const sc=doc.createElement('script');sc.textContent='('+explore.toString()+')('+i+')';doc.body.append(sc)}
}
function explore(i){
const m=document.querySelector('#collection-detail'),img=document.querySelector('figure img'),options=[...m.querySelectorAll('input[type=radio]')]
const out=document.createElement('output')
function focus(){
const x=options.findIndex(el=>el.checked)
if(img){
img.style.transition=matchMedia('(prefers-reduced-motion: reduce)').matches?'none':'filter .55s,scale .55s'
img.style.scale=String(1+x*.12)
img.style.filter=['none','saturate(.65) contrast(1.12)','saturate(1.3) brightness(.87)'][x]}
const field=document.querySelector('[name=interesse]')
if(field&&field.options[x])field.selectedIndex=x
if(i===3){const a=[120,84,56][x];range.value=[62,58,65][x];range.oninput=()=>out.textContent=a+' ha × '+range.value+' sc/ha = '+(a*range.value).toLocaleString('pt-BR')+' sacas';range.oninput()}
if(i===9){range.value=x*15;range.oninput()}
if(i===10){clearInterval(timer);remaining=[60,40,20][x];out.textContent=remaining+' s';button.textContent='Iniciar'}
}
const range=document.createElement('input'),button=document.createElement('button')
let remaining,timer,ctx
if(i===3||i===9){
range.type='range';range.max=i===3?140:40;range.setAttribute('aria-label',i===3?'Sacas por hectare':'Profundidade')
m.append(range,out)
if(i===9)range.oninput=()=>{out.textContent=range.value+' metros · simulação de luz';m.style.background='hsl(192 80% '+(23-range.value*.44)+'%)';m.style.color='white'}
}
if(i===7||i===10){
m.append(button,out)
if(i===7){
button.textContent='Ouvir frequência'
button.onclick=async()=>{try{ctx??=new AudioContext();await ctx.resume();const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime;osc.frequency.value=[55,220,880][options.findIndex(el=>el.checked)];gain.gain.setValueAtTime(.08,t);gain.gain.exponentialRampToValueAtTime(.001,t+1);osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(t+1);out.textContent=osc.frequency.value+' Hz'}catch{out.textContent='Áudio indisponível neste navegador.'}}
}else button.onclick=()=>{if(button.textContent==='Pausar'){clearInterval(timer);button.textContent='Retomar';return}
if(!remaining)focus()
button.textContent='Pausar';timer=setInterval(()=>{out.textContent=--remaining+' s';if(!remaining){clearInterval(timer);button.textContent='Repetir'}},1000)}}
options.forEach(el=>el.onchange=focus);focus()}
