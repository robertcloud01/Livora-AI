import worker from '../worker/index.js'
import {timingSafeEqual,createHash} from 'node:crypto'
const base='https://iabegxjuqtstqjvdsqso.supabase.co',apikey='sb_publishable_TxLYxHNdfLPqHA3J9U9vvg_PLSnotDK'
const hits=new Map()
const valid=u=>typeof u==='string'&&/^[a-z0-9_]{4,28}$/.test(u)
export default async function handler(req,res){
res.setHeader('Cache-Control','private, no-store')
res.setHeader('X-Content-Type-Options','nosniff')
res.setHeader('Referrer-Policy','same-origin')
res.setHeader('X-Frame-Options','SAMEORIGIN')
const path=String(req.query.route||''),url=new URL('https://'+req.headers.host)
const post=req.method==='POST',body=post?req.body||{}:{}
const fail=(s,e)=>res.status(s).json({error:e})
if(post&&(req.headers.origin!==url.origin||req.headers['x-studio']!=='livora'))return fail(403,'Origem inválida')
const cookies=Object.fromEntries((req.headers.cookie||'').split('; ').map(c=>c.split('=')))
const cookie=(token='',seconds=0)=>res.setHeader('Set-Cookie','__Host-livora='+token+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+seconds)
const call=async(endpoint,data,method=data?'POST':'GET',token)=>fetch(base+endpoint,{method,headers:{apikey,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json',Prefer:'return=representation'},body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(16000)})
try{
if(post&&['signup','login'].includes(path)){
const user=String(body.user||'').trim().toLowerCase(),password=body.password
if(!valid(user)||typeof password!=='string'||password.length<10||Buffer.byteLength(password)>72)return fail(400,'Use um usuário de 4 a 28 caracteres e uma senha de 10 a 72 bytes.')
const ip=req.headers['x-vercel-forwarded-for']||req.socket?.remoteAddress,idx=createHash('sha256').update(ip+':'+path+Math.floor(Date.now()/600000)).digest('hex')
if(hits.size>5000)hits.clear()
hits.set(idx,(hits.get(idx)||0)+1)
if(hits.get(idx)>(path==='signup'?5:25))return fail(429,'Tente novamente em dez minutos.')
if(path==='signup'){
if(!process.env.REGISTRATION_KEY)return fail(503,'Cadastro temporariamente indisponível.')
let r=await fetch(base+'/functions/v1/livora-signup',{method:'POST',headers:{'x-registration':process.env.REGISTRATION_KEY,'Content-Type':'application/json'},body:JSON.stringify({user,password})})
if(!r.ok)return fail(r.status,r.status===409?'Nome indisponível. Escolha outro.':'Cadastro indisponível. Tente novamente mais tarde.')}
let r=await call('/auth/v1/token?grant_type=password',{email:user+'@users.livora.invalid',password})
if(!r.ok)return fail(401,'Não foi possível entrar. Confira o usuário e a senha.')
let data=await r.json();cookie(data.access_token,data.expires_in);return res.json({user})}
let token=cookies['__Host-livora']
if(path==='logout'&&post){cookie();if(token)await call('/auth/v1/logout?scope=local',{},'POST',token).catch(()=>{});return res.json({ok:true})}
if(path==='admin'||(path==='config'&&req.query.admin==='1')||['research','image','status'].includes(path)){
const password=process.env.STUDIO_PASSWORD
const supplied=Buffer.from(req.headers.authorization||''),expected=Buffer.from('Basic '+Buffer.from('admin:'+password).toString('base64'))
if(!password||supplied.length!==expected.length||!timingSafeEqual(supplied,expected)){res.setHeader('WWW-Authenticate','Basic realm="Livora Studio"');return res.status(401).send('Acesso restrito')}
}else if(path==='config')return res.json({web:false,hf:false})
else if(path!=='app.js'){
const auth=token&&await call('/auth/v1/user',null,'GET',token)
if(!auth?.ok){if(path==='editor')return res.redirect(302,'/?entrar=1');return fail(401,'Entre novamente para continuar.')}
const account=await auth.json()
if(path==='me')return res.json({user:account.email.split('@')[0],id:account.id})
if(path==='projects'){
const id=post?body.id:req.query.id
if(id&&!/^[a-f0-9-]{36}$/i.test(id))return fail(400,'Identificador inválido')
let endpoint='/rest/v1/projects?owner_id=eq.'+account.id+(id?'&id=eq.'+id:'')
let method='GET',payload
if(post){
if(body.remove&&id)method='DELETE'
else{
if(typeof body.name!=='string'||!body.name.trim()||!body.content||JSON.stringify(body.content).length>3000000)return fail(400,'Revise o nome e use uma imagem menor.')
method=id?'PATCH':'POST';payload={name:body.name.trim().slice(0,120),content:body.content,updated_at:new Date().toISOString()}
if(!id)endpoint='/rest/v1/projects'
}}
endpoint+=(endpoint.includes('?')?'&':'?')+'select=id,name,updated_at'+(!post&&id?',content':'')+(!post&&!id?'&order=updated_at.desc&limit=100':'')
const r=await call(endpoint,payload,method,token)
if(!r.ok)return fail(400,'Não foi possível acessar o projeto. Confira o tamanho da imagem.')
const entries=await r.json()
if(id&&!entries.length)return fail(404,'Projeto não encontrado.')
return res.json(post||id?entries[0]:entries)}
if(path!=='editor')return fail(404,'Página não encontrada.')}
url.pathname=['admin','editor'].includes(path)?'/':'/'+path
const result=await worker.fetch(new Request(url,{method:req.method,headers:{origin:req.headers.origin||'','x-studio':req.headers['x-studio']||''},body:post?JSON.stringify(body):undefined}),process.env)
res.setHeader('Content-Type',result.headers.get('Content-Type'))
res.status(result.status).send(await result.text())
}catch{return fail(503,'Serviço temporariamente indisponível. Tente novamente.')}}
