import {JSDOM} from 'jsdom'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {pack} from '../src/zip.js'
import {unzipSync} from 'fflate'
const read=p=>readFileSync(p,'utf8')
const make=html=>new JSDOM(html,{url:'https://example.org/admin',runScripts:'outside-only',beforeParse(w){
 w.fetch=async p=>({ok:true,json:async()=>JSON.parse(read('public'+p))})
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
 w.HTMLElement.prototype.scrollIntoView=()=>{}
}}).window
const w=make(read('ui/index.html'))
const code=['public/assets/looks','public/atelier','ui/signature','ui/instrument','ui/direction','public/modules','public/labs','public/business','ui/business-editor','ui/fonts','ui/runtime','ui/app','ui/studio'].map(x=>read(x+'.js')).join('\n')
w.eval(code+'\nwindow.go=async brief=>{d.brief=brief;local();applyBrief();sync();await buildApp(true);return [$("appTester").srcdoc,await kitData(),readBusiness()]}')
const tick=()=>new Promise(r=>setTimeout(r,10))
for(const [brief,kind,amount] of [
 ['Salão chamado Aurora. Boa Vista. Profissionais: Ana e Bia. Serviços: Manicure R$ 45, Pedicure R$ 55.','booking',45],
 ['Loja de roupas. Produtos: Camisa R$ 90, Calça R$ 120.','shop',180],
 ['Orçamento de interiores.','quote',0]
]){
 const [h,files,spec]=await w.go(brief)
 assert.equal(spec.kind,kind)
 const zip=unzipSync(pack({...files,'config.json':JSON.stringify(spec)}))
 for(const path of ['site.html','server.mjs','config.json','compose.yaml','business.js'])assert.ok(zip[path]?.length)
 const v=make(h),$=id=>v.document.getElementById(id)
 v.eval([...v.document.scripts].map(s=>s.textContent).join('\n'))
 await tick()
 $('open').click()
 await tick()
 const f=$('buy'),fields=f.elements
 fields.contact.value='Contato de teste'
 if(kind==='booking'){
 let date=new Date(Date.now()+86400000*3)
 if(!date.getUTCDay())date.setUTCDate(date.getUTCDate()+1)
 fields.day.value=date.toISOString().slice(0,10)
 await fields.day.onchange()
 fields.slot.selectedIndex=1
 assert.ok(fields.slot.value)
 }
 if(kind==='shop')fields.quantity.value=2
 f.oninput()
 if(amount)assert.ok($('total').textContent.includes(amount+',00'))
 await f.onsubmit({preventDefault(){}})
 assert.ok($('records')?.textContent.includes('Contato de teste'),$('notice').textContent)
 const change=async demoRole=>{v.dispatchEvent(new v.MessageEvent('message',{source:v,data:{demoRole}}));await tick()}
 await change('admin')
 await $('records').querySelector('button').onclick()
 await change('user')
 assert.ok($('records').textContent.includes('Confirmado'))
 console.log(kind,'OK')
 v.close()
}
w.close()
