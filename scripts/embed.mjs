import fs from 'node:fs'
let read=f=>fs.readFileSync(f,'utf8')
fs.writeFileSync('worker/index.js','const html='+JSON.stringify(read('ui/index.html'))+',js='+JSON.stringify(['public/assets/looks.js','public/atelier.js','ui/signature.js','ui/instrument.js','ui/direction.js','public/modules.js','public/labs.js','public/business.js','ui/business-editor.js','ui/fonts.js','ui/runtime.js'].map(read).join('\n')+'\n'+read('ui/app.js')+'\n'+read('ui/studio.js'))+';\n'+read('server.js'))
