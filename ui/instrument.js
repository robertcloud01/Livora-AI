function instrument(doc,editable){
 const stage=doc.createElement('div')
 stage.id='press'
 stage.innerHTML=`<style>
 #press{background:#080911;color:#f4f2e9;font:12px monospace;position:relative;padding:2vw;isolation:isolate}
 #press .display{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
 #press .mark{font:900 clamp(40px,8vw,145px)/.95 Arial;letter-spacing:-.085em}
 #press canvas{width:100%;height:clamp(340px,62vh,890px);display:block;touch-action:pan-y;cursor:crosshair;background:radial-gradient(ellipse,#102569,transparent 68%)}
 #press .desk{border-top:1px solid #ffffff60;display:flex;flex-wrap:wrap;gap:16px;align-items:center;padding:18px 0}
 #press button,#press a{font:inherit;cursor:pointer;background:none;border:1px solid #ffffff70;padding:12px 16px;color:inherit}
 #press button:hover,#press button:focus-visible{background:#d7ff53;color:#070707}
 #press label{display:grid;gap:8px}
 #press input{accent-color:#c8ff51;width:110px;margin:0}
 #press output{color:#d7ff53}
 #press:fullscreen{overflow:auto}
 @media(max-width:700px){#press{padding:16px}#press canvas{height:42vh}#press .desk{gap:10px}}
 </style><div class=display><div class=mark></div><span>01 — MATRIZ SONORA<br>Arraste ou use as setas</span><output>440 Hz</output><a href="#top">Disco ↓</a></div>
 <canvas tabindex=0 aria-label="Gravura sonora. Use as setas para alterar a onda."></canvas>
 <div class=desk><label>Sulcos<input type=range min=18 max=140 value=78></label><label>Fase<input type=range min=1 max=100 value=34></label><label>Velocidade<input type=range min=0 max=100 value=32></label><button>Paleta ↗</button><button>Pausar</button><button>Ativar som</button><button>Tela cheia</button><button>Salvar PNG ↓</button></div>`
 stage.querySelector('.mark').textContent=d.brand
 if(editable){stage.querySelector('canvas').remove();stage.querySelector('.desk').textContent='Clique para testar a gravura sonora →';stage.id='experiencia';stage.style.cssText='padding:3vw;background:#080911;color:#fff;cursor:pointer';stage.querySelector('.mark').style.fontSize='6vw'}
 doc.body.prepend(stage)
 if(!editable){const script=doc.createElement('script');script.textContent='('+soundPrint.toString()+')()';doc.body.append(script)}
}
function soundPrint(){
 const root=document.querySelector('#press'),canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d')
 if(!ctx)return
 const [density,phase,speed]=root.querySelectorAll('input'),[palette,pause,sound,full,save]=root.querySelectorAll('button'),out=root.querySelector('output')
 const palettes=[['#2153ff','#b5ffff','#d2ff4f'],['#ff284f','#ffcf91','#e3bbff'],['#7555ff','#ffffff','#ff763a']]
 let x=.43,y=.54,t=0,hue=0,last=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,raf,osc,audio,gain
 function render(){
 const w=canvas.width,h=canvas.height,k=Math.min(w,h),n=+density.value,tau=Math.PI*2,ink=palettes[hue]
 ctx.fillStyle='#080911';ctx.fillRect(0,0,w,h)
 ctx.lineWidth=Math.max(1,k/850)
 ctx.strokeStyle='#ffffff16'
 for(let i=0;i<w;i+=k/8){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,h);ctx.stroke()}
 for(let i=0;i<n;i++){
 const f=i/n,r=k*(.055+.32*f),a=t+f*4
 ctx.beginPath()
 for(let j=0;j<=240;j++){
 const u=j*tau/240,dist=r*(1+.19*Math.cos(u*3+a)+.1*Math.sin(5*u-t+f*phase.value*.13)+.28*(y-.5)*Math.sin(u*9+f*9))
 const px=w*.5+dist*Math.cos(u)*(1+.51*Math.min(1,w/h-1))+(x-.5)*w*.33*Math.sin(f*5+t)
 const py=h*.5+dist*Math.sin(u)*.91+(y-.5)*k*.21*Math.cos(u*2+f*4)
 ctx.lineTo(px,py)}
 ctx.strokeStyle=i%13===0?ink[2]:ink[i%4===0?1:0];ctx.stroke()}
 ctx.fillStyle=ink[2];ctx.fillRect(x*w-4,y*h-4,8,8)
 const hz=Math.round(55*2**(x*4));out.textContent=hz+' Hz / '+n+' sulcos'
 if(osc)osc.frequency.setTargetAtTime(hz,audio.currentTime,.025)}
 function tick(now){if(paused||!visible)return
 if(now-last>33){t+=Math.min(60,now-last)*speed.value*.000022;last=now;render()}
 raf=requestAnimationFrame(tick)}
 function resume(){cancelAnimationFrame(raf);pause.textContent=paused?'Continuar':'Pausar';render();if(visible&&!paused)raf=requestAnimationFrame(tick)}
 new ResizeObserver(()=>{const ratio=Math.min(2,devicePixelRatio);canvas.width=canvas.clientWidth*ratio;canvas.height=canvas.clientHeight*ratio;render()}).observe(canvas)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible&&osc)sound.click();resume()}).observe(canvas)
 const clamp=v=>Math.min(1,Math.max(0,v))
 function point(e){const r=canvas.getBoundingClientRect();x=clamp((e.clientX-r.left)/r.width);y=clamp((e.clientY-r.top)/r.height);render()}
 canvas.onpointermove=canvas.onpointerdown=point
 canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();x=clamp(x+(e.key==='ArrowRight'?.04:e.key==='ArrowLeft'?-.04:0));y=clamp(y+(e.key==='ArrowUp'?-.04:e.key==='ArrowDown'?.04:0));render()}
 density.oninput=phase.oninput=speed.oninput=render
 pause.onclick=()=>{paused=!paused;resume()}
 palette.onclick=()=>{hue=(hue+1)%3;render()}
 sound.onclick=async()=>{if(osc){gain.gain.setTargetAtTime(0,audio.currentTime,.01);osc.stop(audio.currentTime+.06);osc=null;sound.textContent='Ativar som';return}
 try{audio??=new AudioContext();await audio.resume();osc=audio.createOscillator();gain=audio.createGain();gain.gain.value=.038;osc.connect(gain).connect(audio.destination);osc.start();sound.textContent='Desligar som';render()}catch{sound.textContent='Som indisponível'}}
 full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen()}catch{root.classList.toggle('wide');root.style.cssText=root.classList.contains('wide')?'position:fixed;inset:0;z-index:100;overflow:auto':'';full.textContent=root.classList.contains('wide')?'Restaurar':'Tela cheia'}}
 save.onclick=()=>{const a=document.createElement('a');a.download='gravura-sonora.png';a.href=canvas.toDataURL('image/png');a.click()}
 resume()}
