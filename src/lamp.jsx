import * as T from 'three'
const root=document.querySelector('#lum'),mount=root.querySelector('.model')
const scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.1,80)
cam.position.set(0,1.7,9.2);cam.lookAt(0,.1,0)
let renderer
try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}catch{}
const lamp=new T.Group();scene.add(lamp)
const paint=new T.MeshStandardMaterial({color:0xba4824,metalness:.29,roughness:.35,side:T.DoubleSide})
const brass=new T.MeshStandardMaterial({color:0xd0ad6f,metalness:.5,roughness:.36})
const opal=new T.MeshStandardMaterial({color:0xffebc8,emissive:0xffad51,emissiveIntensity:.65})
function add(geo,m,y,x=0,z=0){let a=new T.Mesh(geo,m);lamp.add(a);a.position.set(x,y,z);return a}
function cyl(top,bottom,h,y,m=paint,x=0,z=0){return add(new T.CylinderGeometry(top,bottom,h,80),m,y,x,z)}
cyl(.88,.95,.14,-1.89);cyl(.5,.7,.09,-1.78,brass);cyl(.065,.065,2.72,-.41,brass,-.38)
cyl(.067,.067,2.7,-.41,paint,.38)
cyl(.59,.62,.16,.46);cyl(.2,.2,.28,1.8,brass)
const globe=add(new T.SphereGeometry(.91,64,48),opal,.91);globe.scale.y=.78
for(let i=0;i<12;i++){let y=.48+i*.112,r=1.7*Math.sqrt(1-Math.pow(i/12,2));let ring=add(new T.LatheGeometry([new T.Vector2(.38,.035),new T.Vector2(r-.04,0),new T.Vector2(r,-.035),new T.Vector2(r,-.054),new T.Vector2(.38,-.018)],96),paint,y);ring.rotation.z=.055}
add(new T.SphereGeometry(.11,24,16),brass,-1.75,.59,.21)
const light=new T.PointLight(0xffb25e,4,6);light.position.y=.2;scene.add(light,new T.HemisphereLight(0xfff6ef,0x8a716a,1.65))
for(let [x,y,z,n] of [[4,6,2,2.2],[-4,3,-4,3],[-3,2,3,.7]]){let l=new T.DirectionalLight(0xfff3e1,n);l.position.set(x,y,z);scene.add(l)}
let spin=!matchMedia('(prefers-reduced-motion: reduce)').matches,down,angle=.44
const btn=root.querySelector('.spin'),power=root.querySelector('.power')
function label(){btn.textContent=spin?'Pausar giro':'Girar peça';btn.setAttribute('aria-pressed',spin)}
btn.onclick=()=>{spin=!spin;label()};label()
power.onclick=()=>{let off=root.classList.toggle('off');power.textContent=off?'Acender':'Apagar';light.intensity=off?0:4;opal.emissiveIntensity=off?0:.65;render()}
root.querySelectorAll('[data-tone]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-tone]').forEach(c=>c.setAttribute('aria-pressed',b===c));paint.color.set(b.dataset.tone);root.style.setProperty('--shade',b.dataset.tone);root.querySelector('output').textContent=b.title;render()})
let fallback
function render(){if(!renderer){fallback?.();return}lamp.rotation.y=angle;renderer.render(scene,cam)}
mount.onpointerdown=e=>{mount.setPointerCapture(e.pointerId);down=e.clientX;spin=false;label()}
mount.onpointermove=e=>{if(down!=null){angle+=(e.clientX-down)*.015;down=e.clientX;render()}}
mount.onlostpointercapture=()=>down=null
if(renderer){
mount.replaceChildren(renderer.domElement);renderer.setPixelRatio(Math.min(devicePixelRatio,1.8))
new ResizeObserver(()=>{let w=mount.clientWidth,h=mount.clientHeight;if(!h||!w)return;cam.aspect=w/h;cam.position.z=Math.max(9.2,7/cam.aspect);cam.updateProjectionMatrix();renderer.setSize(w,h);render()}).observe(mount)
let visible=true;new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(mount)
renderer.setAnimationLoop(()=>{if(spin&&visible&&!document.hidden){angle+=.006;render()}})
 }else{
const cv=document.createElement('canvas'),g=cv.getContext('2d')
mount.replaceChildren(cv)
let visible=true
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(mount)
fallback=()=>{
let w=mount.clientWidth,h=mount.clientHeight;if(!w||!h)return
let ratio=Math.min(devicePixelRatio,2)
if(cv.width!==Math.round(w*ratio)||cv.height!==Math.round(h*ratio)){
cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio);cv.style.width=w+'px';cv.style.height=h+'px'}
let s=ratio*Math.min(w/4.2,h/5.1)
g.resetTransform();g.clearRect(0,0,cv.width,cv.height);g.translate(cv.width/2,cv.height/2);g.scale(s,s)
const shade='#'+paint.color.getHexString()
const toned=n=>'#'+paint.color.clone().multiplyScalar(n).getHexString()
const metal=r=>{let grad=g.createLinearGradient(-r,0,r,0)
for(let [v,n] of [[0,.4],[.14,.75],[.34,1.5],[.55,1],[.89,.45],[1,.77]])grad.addColorStop(v,toned(n));return grad}
function disc(x,y,r,t,fill,tilt=0){g.fillStyle=fill;g.beginPath();g.ellipse(x,y,r,t,tilt,0,Math.PI*2);g.fill()}
disc(0,1.93,.96,.17,toned(.24));disc(0,1.84,.96,.16,metal(.96))
disc(0,1.79,.64,.11,'#b28b59')
if(light.intensity){let glow=g.createRadialGradient(0,-.37,.25,0,-.37,2.6);glow.addColorStop(0,'#ffc669bd');glow.addColorStop(1,'#ffb42a00');disc(0,0,2.6,2.6,glow)}
for(let sign of [-1,1]){let x=.4*Math.cos(angle)*sign,z=.4*Math.sin(angle)*sign;g.fillStyle=sign>0?shade:'#9f753b';g.fillRect(x-.055,-.67,.11,2.45+z*.17);g.fillStyle='#ffffff60';g.fillRect(x-.033,-.66,.015,2.43+z*.17)}
disc(.72*Math.cos(angle+.6),1.76+.12*Math.sin(angle+.6),.064,.065,'#c7944c')
disc(0,-.61,.92,.56,light.intensity?'#fff5c9':'#eee7d9')
for(let i=0;i<12;i++){let r=1.72*Math.sqrt(1-(i/12)**2),y=-.46-i*.112,t=.066*Math.cos(angle)
disc(0,y+.037,r,.088*r,toned(.23),t);disc(0,y,r,.088*r,metal(r),t)}
disc(0,-1.84,.18,.055,'#b68d55')
}
new ResizeObserver(render).observe(mount)
function loop(){if(visible&&spin&&!document.hidden){angle+=.009;render()}requestAnimationFrame(loop)}
render();loop()
}
