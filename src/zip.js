import {zipSync,strToU8} from 'fflate'
export function pack(files){return zipSync(Object.fromEntries(Object.entries(files).map(([k,v])=>[k,strToU8(v)])),{level:5})}
