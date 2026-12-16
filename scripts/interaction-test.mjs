import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const read=f=>fs.readFileSync(f,'utf8')
const tools=vm.runInNewContext(['public/labs.js','ui/fonts.js','ui/runtime.js'].map(read).join('\n')+'\n;({detectLab,labMarkup,contactOK,webFonts})',{URL})
assert.ok(tools.webFonts.length>1900)
for(const [prompt,id] of [['luminária','lum'],['sequenciador','beat'],['simulador de safra','crop']]){
assert.equal(tools.detectLab(prompt),id)
const text=tools.labMarkup(id,'<tag>','Marca',read('public/assets/lamp.js'))
assert(!text.includes('<tag>'))
assert.equal(text.match(/<\/script>/gi).length,1)
new vm.Script(text.split('<script>')[1].split('</script>')[0])
}
for(const x of ['','mailto:sem-endereco','https://wa.me/55','https://example.org','javascript:void(0)'])assert(!tools.contactOK(x))
for(const x of ['mailto:ola@livora.test','https://wa.me/5595999999999','https://livora-ai-rho.vercel.app'])assert(tools.contactOK(x))
console.log('Catálogo, scripts interativos e validação de contato OK')
