import {build} from 'esbuild'
import fs from 'node:fs'
fs.mkdirSync('public/assets',{recursive:true})
for(let name of ['visual','lamp']){
await build({entryPoints:['src/'+name+'.jsx'],bundle:true,jsx:'automatic',minify:true,legalComments:'inline',outfile:'public/assets/'+name+'.js',banner:{js:'/*! '+fs.readFileSync(name==='visual'?'src/bits/LICENSE.md':'node_modules/three/LICENSE','utf8')+' */'}})}
