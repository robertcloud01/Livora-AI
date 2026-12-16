import fs from 'node:fs'
let read=f=>fs.readFileSync(f,'utf8')
fs.writeFileSync('worker/index.js','const html='+JSON.stringify(read('ui/index.html'))+',js='+JSON.stringify(read('ui/app.js')+'\n'+read('ui/studio.js'))+';\n'+read('server.js'))
