import fs from 'node:fs'
import {JSDOM} from 'jsdom'
const read=p=>fs.readFileSync(p,'utf8')
const images=Array.from({length:12},(_,i)=>'data:image/webp;base64,'+fs.readFileSync('public/look'+i+'.webp').toString('base64'))
fs.writeFileSync('public/assets/looks.js','const lookImages='+JSON.stringify(images)+';')
const w=new JSDOM(read('ui/index.html'),{url:'https://example.org/admin',runScripts:'outside-only'}).window
w.fetch=async()=>({ok:false,json:async()=>({})})
w.eval(['public/assets/looks','public/atelier','public/modules','public/labs','public/business','ui/business-editor','ui/fonts','ui/runtime','ui/direction','ui/app','ui/studio'].map(x=>read(x+'.js')).join('\n')+'\nwindow.demo=i=>{d.brief=collections[i][3];direct(i,true);sync();return page(false,true)}')
for(let i=0;i<12;i++){
const html=w.demo(i)
if(!html.includes(images[i])||!html.includes('collection-detail'))throw Error('Modelo inválido '+i)
fs.writeFileSync('public/assets/look'+i+'.html',html)}
await new Promise(r=>setTimeout(r,20));w.close()
