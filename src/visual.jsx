import {createRoot} from 'react-dom/client'
import Threads from './bits/Threads'
import StarBorder from './bits/StarBorder'
const el=document.querySelector('#threads'),action=document.querySelector('#start-action')
let reduced=matchMedia('(prefers-reduced-motion: reduce)')
if(el&&!reduced.matches&&window.WebGL2RenderingContext&&document.createElement('canvas').getContext('webgl2')){
const rt=createRoot(el)
function show(){rt.render(<Threads color="#234aaa" accentColor="#93eaff" lineCount={110} speed={.32} amplitude={1.15} angle={-9} distance={.48} waves={1.45} softness={1.15} thickness={.75} enableMouseInteraction paused={document.hidden||reduced.matches}/>)}
show();document.addEventListener('visibilitychange',show);reduced.addEventListener('change',show)
}
if(action&&!reduced.matches)createRoot(action).render(<StarBorder type="submit" backgroundColor="#1b1726" color="#c9ff47" trailColor="#6d95ff" thickness={2} radius={14} duration={4}>Criar site <span aria-hidden="true">↑</span></StarBorder>)
