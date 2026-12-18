import fs from 'node:fs'
import {build} from 'esbuild'
const files=Object.fromEntries(fs.readdirSync('kit').map(x=>[x,fs.readFileSync('kit/'+x,'utf8')]))
files['business.js']=fs.readFileSync('public/business.js','utf8')
fs.writeFileSync('public/assets/kit.json',JSON.stringify(files))
await build({entryPoints:['src/zip.js'],bundle:true,format:'esm',minify:true,outfile:'public/assets/zip.js'})
