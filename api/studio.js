import worker from '../worker/index.js'
import {timingSafeEqual} from 'node:crypto'
export default async function handler(req,res){
const password=process.env.STUDIO_PASSWORD
res.setHeader('Cache-Control','private, no-store')
if(!password||password.length<16)return res.status(503).send('Configure STUDIO_PASSWORD com pelo menos 16 caracteres na Vercel e faça um novo deploy.')
const supplied=Buffer.from(req.headers.authorization||''),expected=Buffer.from('Basic '+Buffer.from('admin:'+password).toString('base64'))
if(supplied.length!==expected.length||!timingSafeEqual(supplied,expected)){
res.setHeader('WWW-Authenticate','Basic realm="Livora Studio", charset="UTF-8"')
return res.status(401).send('Acesso restrito')}
const url=new URL('https://'+req.headers.host)
const path=String(req.query.route||'')
if(!['','app.js','config','image','research','status'].includes(path))return res.status(404).end()
url.pathname='/'+path
const result=await worker.fetch(new Request(url,{method:req.method,headers:{origin:req.headers.origin||'','x-studio':req.headers['x-studio']||''},body:req.method==='POST'?JSON.stringify(req.body):undefined}),process.env)
res.setHeader('Content-Type',result.headers.get('Content-Type'))
res.status(result.status).send(await result.text())}
