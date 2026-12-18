import {createRoot} from 'react-dom/client'
import StarBorder from './bits/StarBorder'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {animate} from 'motion'
const mount=document.querySelector('[data-movement]')
if(mount&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const c=getComputedStyle(document.body).getPropertyValue('--a').trim()
 createRoot(mount).render(<StarBorder as="a" href="#s6" radius={3} duration={+mount.dataset.movement||5} color={c} thickness={2}>{mount.textContent}</StarBorder>)
 gsap.registerPlugin(ScrollTrigger)
 for(const block of document.querySelectorAll('body>section,footer')){
 gsap.from(block,{y:28,duration:.74,ease:'power3.out',scrollTrigger:{trigger:block,start:'top 96%',once:true}})
 }
 for(const a of document.querySelectorAll('header nav a')){
 a.onpointerenter=()=>animate(a,{y:-4},{duration:.2})
 a.onpointerleave=()=>animate(a,{y:0},{duration:.2})
 }
}
