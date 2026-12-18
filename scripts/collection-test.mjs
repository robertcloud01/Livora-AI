import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const read=p=>fs.readFileSync(p,'utf8')
const {collections,pickCollection}=vm.runInNewContext(read('public/atelier.js')+';({collections,pickCollection})')
const fonts=vm.runInNewContext(read('ui/fonts.js')+';webFonts')
for(const [i,row] of collections.entries()){
 assert.ok(fonts.includes(row[5]),row[5])
 const w=new JSDOM(read('public/assets/look'+i+'.html'),{runScripts:'outside-only',url:'https://test.example/',beforeParse(w){w.HTMLCanvasElement.prototype.getContext=()=>null;w.matchMedia=()=>({matches:true})}}).window
 const doc=w.document
 for(const s of doc.scripts)w.eval(s.textContent)
 for(const a of doc.querySelectorAll('a[href^="#"]'))assert.ok(doc.getElementById(a.hash.slice(1)),a.href)
 assert.ok(doc.querySelector('figure img').src.endsWith('/look'+i+'.webp'))
 const choices=[...doc.querySelectorAll('input[type=radio]')]
 assert.equal(choices.length,3)
 for(const [j,c] of choices.entries()){c.click();assert.equal(doc.querySelector('[name=interesse]').selectedIndex,j)}
 if(i===3)assert.match(doc.querySelector('.module output').textContent,/3.640/)
 if(i===9)assert.match(doc.querySelector('.module output').textContent,/30 metros/)
 if(i===10){const b=doc.querySelector('.module button');b.click();assert.equal(b.textContent,'Pausar');b.click()}
 if(i===7){await doc.querySelector('.module button').onclick();assert.match(doc.querySelector('.module output').textContent,/indisponível/)}
 w.close()
}
for(const [i,txt] of ['supercarro','moda','perfume','fazenda','foguete','arquiteto','relógio','vinil','unhas','mergulho','academia','poltrona'].entries())assert.equal(pickCollection(txt),i)
console.log('12 coleções, fontes, âncoras, seletores e controles OK')
