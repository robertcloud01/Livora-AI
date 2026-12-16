import handler from '../api/studio.js'
import assert from 'node:assert/strict'
process.env.STUDIO_PASSWORD='demo-only-example-1234'
const r={setHeader(){},status(n){this.n=n;return this},send(s){this.s=s}}
let req={headers:{host:'example.org'},method:'GET',query:{route:'admin'}}
await handler(req,r);assert.equal(r.n,401)
req.headers.authorization='Basic '+Buffer.from('admin:'+process.env.STUDIO_PASSWORD).toString('base64')
await handler(req,r);assert.equal(r.n,200);assert.match(r.s,/Livora/)
req.query.route='app.js';await handler(req,r);assert.match(r.s,/function controls/)
console.log('Vercel handler OK')
r.json=function(body){this.data=body}
req.headers={host:'example.org'}
req.query.route='projects'
await handler(req,r);assert.equal(r.n,401)
req.method='POST';req.headers.origin='https://other.org'
await handler(req,r);assert.equal(r.n,403)
req.headers.origin='https://example.org';req.headers['x-studio']='livora'
req.query.route='signup';req.body={user:'bad',password:'x'}
await handler(req,r);assert.equal(r.n,400)
console.log('Public routes OK')
