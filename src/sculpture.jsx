import {createRoot} from 'react-dom/client'
import {useState} from 'react'
import {Canvas} from '@react-three/fiber'
import {Shape,ExtrudeGeometry} from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const root=document.querySelector('[data-sculpture]')
const body=new Shape()
body.moveTo(-2.55,-.1)
body.lineTo(-2.3,.24);body.bezierCurveTo(-1.4,.37,-1.32,.4,-.52,.88)
body.quadraticCurveTo(.1,1.11,1.48,.55)
body.lineTo(2.45,.5);body.lineTo(2.38,-.1);body.lineTo(-2.55,-.1)
const shell=new ExtrudeGeometry(body,{depth:1.52,bevelSize:.075,bevelThickness:.1,bevelSegments:4})
function Box({size,at,color,angle=0,r=.08}){
 return <mesh position={at} rotation-z={angle} geometry={new RoundedBoxGeometry(...size,3,r)}><meshStandardMaterial color={color} metalness={.32} roughness={.4}/></mesh>}
function Wheel({x,z}){
return <group position={[x,-.13,z]}>
 <mesh><torusGeometry args={[.405,.118,18,48]}/><meshStandardMaterial color="#18181a"/></mesh>
 <mesh><cylinderGeometry args={[.34,.34,.12,48]}/><meshStandardMaterial color="#303038"/></mesh>
 {Array.from({length:7},(_,i)=><group key={i} rotation-z={i*Math.PI*2/7}><Box at={[0,.17,.01]} size={[.072,.34,.13]} color="#aaaeb1"/></group>)}
</group>}
function Model({id,c}){
if(id===0)return <group>
 <mesh geometry={shell} position={[0,0,-.76]}><meshStandardMaterial color={c} roughness={.27} metalness={.4}/></mesh>
 <Box size={[2.1,.42,1.78]} at={[.2,.65,0]} color="#15181e" angle={-.03} r={.19}/>
 <Box size={[4,.1,1.79]} at={[0,-.1,0]} color="#121212"/>
 <Box size={[.12,.09,1.54]} at={[-2.43,.16,0]} color="white"/>
 <Box size={[.14,.12,1.65]} at={[2.42,.32,0]} color="#fc1313"/>
 {[-1.58,1.58].flatMap(x=>[-.9,.9].map(z=><Wheel key={x+':'+z} x={x} z={z}/>))}
 </group>
if(id===2)return <group rotation-z={-.12}>
 <mesh geometry={new RoundedBoxGeometry(2.42,2.36,1.12,6,.19)}><meshPhysicalMaterial color={c} transmission={.62} ior={1.48} thickness={1} roughness={.09} clearcoat={1}/></mesh>
 <Box size={[2,1.73,.83]} at={[0,-.16,0]} color={c}/>
 <Box size={[.49,.44,.49]} at={[0,1.3,0]} color="#b58a4f"/>
 <Box size={[1.25,.52,.82]} at={[0,1.73,0]} color="#392313"/>
 </group>
if(id===4)return <mesh><sphereGeometry args={[1.66,96,48]}/><meshStandardMaterial color={c} wireframe/></mesh>
return <group rotation-y={-.42}>
<Box size={[3,.82,2.4]} at={[0,-.4,0]} color={c} r={.35}/>
<Box size={[3,2,.88]} at={[0,.57,-.82]} color={c} r={.42}/>
{[-1.2,1.2].map(x=><Box key={x} size={[.73,1.12,2.22]} at={[x,.07,.07]} color={c} r={.35}/>)}
<Box size={[2.25,.42,1.92]} at={[0,-.95,0]} color="#332924"/>
</group>}
function Studio(){
const [angle,turn]=useState(-26),[c,paint]=useState('#d79b56')
return <><div style={{height:'clamp(240px,45vw,550px)',background:'radial-gradient(#454344,#111)',marginBottom:16}}>
<Canvas dpr={[1,1.5]} frameloop="demand" camera={{position:[0,1.6,10],fov:32}}>
<hemisphereLight intensity={2.5}/><directionalLight position={[-4,6,4]} intensity={4}/><directionalLight position={[3,2,-5]} intensity={3}/>
<group rotation-y={angle*Math.PI/180}><Model id={Number(root.dataset.sculpture)} c={c}/></group></Canvas></div>
<label>Girar · {angle}° <input type="range" min="-180" max="180" value={angle} onChange={e=>turn(+e.target.value)}/></label>　<label>Cor <input style={{position:'static',opacity:1}} type="color" value={c} onChange={e=>paint(e.target.value)}/></label></>}
if(root&&document.createElement('canvas').getContext('webgl2'))createRoot(root).render(<Studio/>)
