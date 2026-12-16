import w from '../worker/index.js'
import assert from 'node:assert/strict'
const post=async(path,data,env={})=>w.fetch(new Request('https://test.local/'+path,{method:'POST',headers:{origin:'https://test.local','x-studio':'livora'},body:JSON.stringify(data)}),env)
assert.equal((await post('research',{prompt:'test'})).status,503)
assert.equal((await post('image',{prompt:'test'})).status,503)
const env={HF_API_KEY:'fake',OPENAI_API_KEY:'fake'}
global.fetch=async url=>Response.json(url.endsWith('responses')?{output:[{action:{sources:[{url:'https://www.awwwards.com/sites/test'},{url:'https://example.org'}]}},{content:[{type:'output_text',text:'{"analysis":"example"}'}]}]}:url.endsWith('status')?{status:'completed',images:[{url:'https://example.org/test.png'}]}:{request_id:'test-id'})
let a=await (await post('image',{prompt:'test'},env)).json()
assert.equal((await post('status',{...a,id:'false'},env)).status,400)
assert.equal((await (await post('status',a,env)).json()).status,'completed')
assert.equal((await (await post('research',{prompt:'test'},env)).json()).links.length,1)
console.log('OK')
