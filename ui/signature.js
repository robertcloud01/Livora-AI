const signatures=[
 ['Garagem','Escolha seu modo','Agendar visita','rail','s3,s2,s5,s6,s4'],
 ['Créditos','Índice da coleção','Falar com o ateliê','magazine','s2,s5,s3,s6,s4'],
 ['Notas finais','A última impressão','Escrever à maison','letter','s3,s4,s6,s5,s2'],
 ['Caderno de campo','Mapa de produção','Consultar a equipe','map','s4,s2,s6,s5,s3'],
 ['Controle de missão','Fim da transmissão','Abrir canal','signal','s2,s4,s5,s6,s3'],
 ['Planta baixa','Voltar ao pátio','Conversar com o escritório','plan','s3,s6,s2,s5,s4'],
 ['Mecanismo','Hora local','Contatar a oficina','clock','s5,s3,s2,s6,s4'],
 ['Ficha técnica','Fim do lado B','Falar com o estúdio','disc','s3,s5,s4,s2,s6'],
 ['Mostruário','Escolha seu tom','Consultar agenda','polish','s2,s6,s5,s4,s3'],
 ['Expedição','Retorno à superfície','Consultar saídas','depth','s4,s3,s5,s6,s2'],
 ['Linha de chegada','Mais uma volta','Escolher sessão','race','s5,s2,s4,s6,s3'],
 ['Matéria','Biblioteca de tecidos','Solicitar catálogo','swatch','s3,s2,s6,s4,s5']
]
function signature(doc,editable){
const i=d.look,valid=Number.isInteger(i)&&signatures[i]
if(!valid&&(!Number.isInteger(d.composition)||d.composition<0))return
const [section,caption,action,theme,order]=valid||['Índice',d.tag,'Contato',['rail','magazine','letter','plan','signal'][d.composition]||'letter','']
const body=doc.body,main=doc.querySelector('main'),foot=doc.querySelector('footer'),module=doc.querySelector('.module')
if(i===7)instrument(doc,editable)
main.id='top'
body.dataset.scene=theme
if(valid&&!d.customOrder){
 let cursor=main
 const route=order.split(',')
 if(module)route.splice([0,1,1,0,1,2,1,0,0,1,0,2][i],0,'collection-detail')
 for(const id of route){const item=doc.getElementById(id);if(item){cursor.after(item);cursor=item}}
 if(d.lab)doc.querySelector('#experiencia')?.after(main)
}
if(module&&valid){
 if(i===3){
 const pins=doc.createElement('div');pins.className='pins'
 const radios=module.querySelectorAll('input[type=radio]')
 radios.forEach((radio,j)=>{
 const pin=doc.createElement('button')
 pin.style.left=[56,70,52][j]+'%';pin.style.top=[12,47,75][j]+'%'
 pin.textContent=radio.parentElement.textContent+' ↗'
 pins.append(pin)})
 main.querySelector('article').append(pins)
 if(!editable){const script=doc.createElement('script');script.textContent="document.querySelectorAll('.pins button').forEach((b,j)=>b.onclick=()=>{document.querySelectorAll('.module input[type=radio]')[j].click();document.querySelector('.module').scrollIntoView()})";doc.body.append(script)}
 }
 const nav=doc.querySelector('nav'),a=doc.createElement('a')
 a.textContent=section;a.href='#collection-detail';nav.prepend(a)
 if([0,2,4,11].includes(i)&&d.sculpture!==false){
 let mount=doc.createElement('div');mount.dataset.sculpture=i;mount.className='object-view'
 mount.innerHTML='<p>Estudo 3D · ative WebGL 2 para girar a peça e experimentar cores.</p>'
 module.append(mount)
 if(!editable)addAsset(doc,'sculpture.js')
 }}
const css=doc.createElement('style')
css.textContent=`
body>footer{display:grid;grid-template-columns:minmax(0,1fr) auto;padding:6vw 5vw;align-items:center;gap:2rem;isolation:isolate;position:relative;overflow:hidden}
footer .identity{font:500 clamp(40px,10vw,185px)/1 inherit;letter-spacing:-.065em;font-size:clamp(40px,10vw,185px);overflow-wrap:anywhere;line-height:1}
footer .index{display:flex;flex-wrap:wrap;gap:16px}
footer a{border-bottom:1px solid;padding-bottom:4px}
footer .stamp{font:12px monospace;text-transform:uppercase;letter-spacing:.12em}
footer .stamp,footer .index{grid-column:1/-1}
footer .motif{position:absolute;inset:0;z-index:-1;pointer-events:none}
footer time{display:block;font:6vw monospace}
.object-view{margin:40px 0}
.module .object-view label{display:inline-flex;align-items:center;gap:10px;max-width:100%}
.module .object-view input[type=range]{width:min(26vw,280px)}
[data-scene=rail] footer{background:radial-gradient(ellipse at 50% 110%,#a82011,#100a0a 72%);color:white}
[data-scene=rail] .motif:before{content:'';position:absolute;top:12%;right:5%;width:40%;height:3px;background:#ff5345;box-shadow:0 0 25px 6px red}
[data-scene=rail] main article figure{height:54vw}
[data-scene=magazine] footer{background:#191817;color:#f0eee8;grid-template-columns:1fr;justify-items:center;text-align:center}
[data-scene=magazine] .identity,[data-scene=letter] .identity,[data-scene=polish] .identity{font-family:Georgia,serif;font-style:italic}
[data-scene=magazine] #s2{display:grid;grid-template-columns:repeat(2,1fr);gap:2vw}
[data-scene=magazine] #s2 h3:nth-child(3){grid-column:2}
[data-scene=letter] footer{padding:10vw;background:#e9deca;color:#503021;text-align:center;justify-items:center;grid-template-columns:1fr}
[data-scene=letter] footer .motif{inset:18px;border:1px solid #886435}
[data-scene=map] footer{background:#192e16;color:#ddff8e}
[data-scene=map] .motif{background:repeating-radial-gradient(ellipse at 80% 60%,transparent 0 22px,#c9ff6438 23px 24px)}
[data-scene=map] #s2 h3{font-family:monospace!important}
[data-scene=signal] footer{background:#060608;color:#ffe6c7;padding:10vw 5vw}
[data-scene=signal] .motif{background:radial-gradient(ellipse 85% 60% at 55% 115%,#150f09 70%,#ffd595 71%,#fc641d 72%,transparent 79%)}
[data-scene=signal] #s2 h3{border-left:1px solid var(--a);padding-left:4vw;margin-left:8vw}
[data-scene=plan] footer{background:repeating-linear-gradient(90deg,#30393022 0 1px,transparent 1px 10vw),repeating-linear-gradient(#30393022 0 1px,transparent 1px 10vw)}
[data-scene=plan] .identity{font-size:7vw;border:2px solid;padding:3vw;width:fit-content}
[data-scene=plan] main article figure{aspect-ratio:1.15;height:auto}
[data-scene=clock] footer{background:#161510;color:#e2cca7;min-height:45vw}
[data-scene=clock] .motif{background:repeating-conic-gradient(#ddd 0 1deg,transparent 1deg 6deg);mask:radial-gradient(circle,#0000 60%,black 61% 68%,transparent 69%);inset:auto;right:-7vw;width:46vw;height:46vw;opacity:.36}
[data-scene=clock] .identity{font-size:5vw;letter-spacing:.03em;text-transform:uppercase}
[data-scene=disc] footer{background:#1624ce;color:white;min-height:42vw}
[data-scene=disc] .motif{background:repeating-radial-gradient(circle at 80% 70%,#09092a 0 5px,#12166c 6px 7px);clip-path:circle(32vw at 80% 70%)}
[data-scene=disc] main article figure{border-radius:50%;width:55vw;height:55vw;margin:0 auto}
[data-scene=polish] footer{background:#711332;color:#ffd1de}
[data-scene=polish] .motif{background:radial-gradient(circle at 78% 40%,#e97a93,transparent 27%)}
[data-scene=polish] main article figure{border-radius:0 50% 50% 0}
[data-scene=depth] footer{background:linear-gradient(#041013,#025965);padding-top:16vw;color:white}
[data-scene=depth] .motif{width:4%;background:repeating-linear-gradient(transparent 0 21px,#a5e7eb 22px 23px)}
[data-scene=depth] main article{padding-top:32vw}
[data-scene=race] footer{background:#dbff3f;color:#111;font-weight:bold;text-transform:uppercase}
[data-scene=race] .identity{font-style:italic;font-weight:900}
[data-scene=race] .motif{background:repeating-conic-gradient(#111 0 25%,transparent 0 50%) 0 0/36px 36px;height:36px}
[data-scene=swatch] footer{background:#402a20;color:#f5e5cb;border-bottom:4vw solid #b85823}
[data-scene=swatch] .identity{letter-spacing:.01em;font-family:Georgia}
[data-scene=swatch] main article figure{border-radius:50% 50% 0 0}
@media(max-width:700px){body>footer{grid-template-columns:1fr;padding:60px 7vw}footer .identity{font-size:14vw}footer .index{font-size:13px}main article figure{height:66vw!important}main nav{flex-wrap:wrap} [data-scene=depth] main article{padding-top:0}}
[data-scene=rail] main article{display:block;position:relative;color:white;min-height:clamp(540px,52vw,1100px)}
[data-scene=rail] main article figure{position:absolute;inset:0;width:100%;height:100%}
[data-scene=rail] main figure img{object-position:50% 61%}
[data-scene=rail] main figure:after{content:'';position:absolute;inset:0;background:linear-gradient(#0009,transparent 50%,transparent 72%,#0009)}
[data-scene=rail] main article>div{display:flex;justify-content:space-between;align-items:start;flex-wrap:wrap;gap:12px}
[data-scene=rail] main h1{margin:0;font-size:7vw}
[data-scene=rail] main h1 em{color:#ffdeca}
[data-scene=rail] main article small{display:none}
[data-scene=rail] main article p{width:26%;opacity:1}
[data-scene=rail] main .btn{background:white;color:black}
[data-scene=map] main article{padding:0;min-height:75vh;display:flex;align-items:center}
[data-scene=map] main article figure{inset:0;height:100%;width:100%;clip-path:none}
[data-scene=map] main article>div{background:#17250fef;max-width:43%;padding:4vw;margin-left:4vw}
[data-scene=map] main h1{font-size:6vw}
[data-scene=map] .pins{position:absolute;inset:0;margin:0;background:none;pointer-events:none;max-width:none;width:100%;padding:0}
.pins button{position:absolute;pointer-events:auto;background:#dfff62;color:#102500;padding:12px 16px;border:none;font:600 13px monospace;cursor:pointer}
.pins button:hover,.pins button:focus{background:white}
[data-scene=clock] main article{text-align:center;padding:12vw 0}
[data-scene=clock] main article>div{margin:auto}
[data-scene=clock] main p{margin:20px auto}
[data-scene=clock] main article figure:after{background:#0007}
[data-scene=clock] main h1{letter-spacing:.01em;font-size:7vw}
[data-scene=letter] main article{padding-block:10vw}
[data-scene=letter] main article figure{border-radius:50% 50% 0 0}
[data-scene=polish] main{background:#fadce3}
[data-scene=magazine] main strong{font:italic 3vw Georgia}
[data-scene=magazine] main h1{font-size:9vw}
[data-scene=signal] main header,[data-scene=depth] main header{position:absolute;top:0;left:0;right:0;background:linear-gradient(#000b,transparent)}
[data-scene=depth] main article{padding:24vw 5vw 5vw}
[data-scene=depth] #collection-detail{position:relative}
[data-scene=swatch] main{background:#eee1ca}
[data-scene=swatch] main h1{font-size:8vw}
[data-scene=plan] main header{border-bottom:1px solid}
[data-scene=plan] main article{display:flex;flex-direction:column;padding:2vw 5vw}
[data-scene=plan] main article>div{display:flex;align-items:center;justify-content:space-between;gap:20px}
[data-scene=plan] main h1{font-size:5vw;margin:1vw 0}
[data-scene=plan] main article small{display:none}
[data-scene=plan] main article p{width:28%;margin:0}
[data-scene=plan] main article figure{position:relative;inset:0;width:100%;height:36vw}
[data-scene=plan] main img{object-position:50% 62%}
@media(max-width:700px){
main header nav a:not(:last-child){display:inline-block}
main header nav{font-size:11px;width:100%;justify-content:space-between}
[data-scene=rail] main article>div{padding:5vw}
[data-scene=rail] main article{padding-top:67vw;min-height:0}
[data-scene=rail] main article p{width:95%;margin-bottom:0}
[data-scene=rail] main h1,[data-scene=magazine] main h1,[data-scene=swatch] main h1{font-size:13vw}
[data-scene=magazine] main strong{font-size:27px}
[data-scene=magazine] main article,[data-scene=swatch] main article{flex-direction:column-reverse}
[data-scene=letter] main article figure{width:78%;margin:auto}
[data-scene=map] main article{padding-top:0;min-height:0}
[data-scene=map] main article>div{margin:0;max-width:none;width:100%}
[data-scene=map] main article .pins{margin:0;max-width:none;height:60vw}
[data-scene=map] main article h1,[data-scene=plan] main article h1,[data-scene=clock] main article h1{font-size:12vw}
[data-scene=plan] main article>div{display:block}
[data-scene=plan] main article p{width:100%;margin-bottom:25px}
body:is([data-scene=signal],[data-scene=depth],[data-scene=clock]) main article{min-height:88svh;justify-content:end}
body:is([data-scene=signal],[data-scene=depth],[data-scene=clock]) main article figure{position:absolute;inset:0;height:100%!important}
body:is([data-scene=signal],[data-scene=depth],[data-scene=clock]) main article figure:after{display:block;background:linear-gradient(transparent,#000e)}
}
@media(min-width:760px){
body:is([data-scene=rail],[data-scene=signal],[data-scene=plan],[data-scene=map]) #s6{display:grid;grid-template-columns:1fr 1fr;gap:5vw}
body:is([data-scene=rail],[data-scene=signal],[data-scene=plan],[data-scene=map]) #s6 h2{margin:0;align-self:center}
body:is([data-scene=letter],[data-scene=magazine],[data-scene=polish]) #s6{text-align:center}
body:is([data-scene=letter],[data-scene=magazine],[data-scene=polish]) #inquiry{margin:auto;text-align:left}
body:is([data-scene=disc],[data-scene=race],[data-scene=depth]) #inquiry{grid-template-columns:1fr 1fr 2fr;max-width:none;align-items:start}
}
body:is([data-scene=letter],[data-scene=magazine],[data-scene=plan]) #inquiry :is(input,textarea,select){border:0;border-bottom:1px solid;border-radius:0}
[data-scene=polish] #s6{background:#ffd9e2}
[data-scene=disc] #s6{background:#101268;color:white}
[data-scene=rail] #s6{background:linear-gradient(100deg,#3a0808,#090909)}
[data-scene=map] #s6{background:#18251a;color:white}
[data-scene=clock] #s6{text-align:center}
[data-scene=clock] #inquiry{margin:auto}
`
doc.head.append(css)
if(foot){
const links=[...doc.querySelectorAll('nav a')].map(a=>a.cloneNode(true))
foot.innerHTML='<div class="motif"></div><div class="stamp"></div><div class="identity"></div><a href="#top">↑ Início</a><div class="index"></div>'
foot.querySelector('.stamp').textContent=section+'　/　'+(d.signoff||caption)
foot.querySelector('.identity').textContent=d.brand
foot.querySelector('.index').append(...links)
if(theme==='clock'){const time=doc.createElement('time');time.textContent='00:00:00';foot.querySelector('.identity').append(time)
if(!editable){const s=doc.createElement('script');s.textContent="setInterval(()=>document.querySelector('footer time').textContent=new Date().toLocaleTimeString('pt-BR'),1000)";doc.body.append(s)}}
if(theme==='swatch'||theme==='polish'){const samples=doc.createElement('div');for(const tone of (theme==='polish'?['#feaeae','#fb3852','#be0324']:['#f2d5ac','#b47149','#81412a'])){const sample=doc.createElement('span');sample.style.cssText='display:inline-block;width:6vw;height:6vw;background:'+tone+';border-radius:'+(theme==='polish'?'100%':'0');samples.append(sample)}foot.append(samples)}
}
if(!editable&&d.movement!==false){
const mount=doc.createElement('span');mount.dataset.movement=Number(d.motionSpeed)||5
const a=doc.createElement('a');a.href='#s6';a.textContent=d.cta||action;mount.append(a)
;(module||main).append(mount)
addAsset(doc,'movement.css');addAsset(doc,'movement.js')}
}
function addAsset(doc,name){
const css=name.endsWith('.css'),node=doc.createElement(css?'link':'script')
node.dataset.pack=name
if(css){node.rel='stylesheet';node.href='/assets/'+name}else{node.src='/assets/'+name;node.defer=true}
doc.head.append(node)}
async function portable(html){
const doc=new DOMParser().parseFromString(html,'text/html')
for(const n of doc.querySelectorAll('[data-pack]')){
 const name=n.dataset.pack
 if(!['movement.css','movement.js','sculpture.js'].includes(name))throw Error('Recurso desconhecido.')
 const res=await fetch('/assets/'+name);if(!res.ok)throw Error('Falha ao baixar '+name)
 const block=doc.createElement(name.endsWith('css')?'style':'script')
 block.textContent=(await res.text()).replace(/<\/script/gi,'<\\/script')
 n.remove();doc.body.append(block)}
const img=doc.querySelector('figure img')
if(img&&/^\/look\d+\.webp$/.test(img.getAttribute('src'))){
 const r=await fetch(img.getAttribute('src'));if(!r.ok)throw Error('Erro na foto')
 const blob=await r.blob();img.src=await new Promise((ok,fail)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=fail;f.readAsDataURL(blob)})}
return '<!doctype html>'+doc.documentElement.outerHTML}
