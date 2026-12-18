import {spawn} from 'node:child_process'
import {cpSync,copyFileSync,mkdtempSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {once} from 'node:events'
import {randomUUID,createHmac} from 'node:crypto'
import assert from 'node:assert/strict'
import '../public/business.js'
const dir=mkdtempSync(tmpdir()+'/livora-')
cpSync('kit',dir,{recursive:true});copyFileSync('public/business.js',dir+'/business.js')
const admin=randomUUID(),pw=randomUUID(),port=32000+Math.floor(Math.random()*10000),origin='http://localhost:'+port,base='http://127.0.0.1:'+port
let code=globalThis.LivoraPlan.planApp('Salão: Manicure R$ 55. Profissionais: Ana e Bia.')
code.online=true
writeFileSync(dir+'/config.json',JSON.stringify(code))
const wh='whsec_'+randomUUID(),server=spawn(process.execPath,['server.mjs'],{cwd:dir,env:{PATH:process.env.PATH,ADMIN_PASSWORD:admin,PORT:String(port),STRIPE_SECRET_KEY:'sk_test_dummy',STRIPE_WEBHOOK_SECRET:wh},stdio:['ignore','pipe','inherit']})
try{
await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Servidor indisponível')})])
function session(){let cookie='';return async (op,p={},status=200)=>{
const r=await fetch(base+'/runtime',{method:'POST',headers:{origin,cookie,'x-studio':'livora'},body:JSON.stringify({op,...p})})
cookie=r.headers.get('set-cookie')?.split(';')[0]||cookie
let x=await r.json();assert.equal(r.status,status,JSON.stringify(x));return x}}
let a=session(),b=session(),c=session()
await a('signup',{user:'clientea',password:pw});await b('signup',{user:'clienteb',password:pw});await c('login',{user:'admin',password:admin})
let slot=Array.from({length:5},(_,i)=>globalThis.LivoraPlan.slotList(code,new Date(Date.now()+(i+1)*86400000).toISOString().slice(0,10))).flat()[0]
let order={item:0,pro:0,slot,request:randomUUID(),contact:'Teste',note:''}
let {id}=await a('order',order);assert.equal((await a('order',order)).id,id)
await b('order',{...order,request:randomUUID()},409);assert.equal((await b('mine')).length,0)
await b('transition',{id,state:'confirmed'},403)
assert.equal((await c('mine')).length,1)
await c('transition',{id,state:'confirmed'})
let t=Math.floor(Date.now()/1000),payload=JSON.stringify({type:'checkout.session.completed',data:{object:{id:'cs_test',amount_total:5500,payment_status:'paid',currency:'brl',client_reference_id:id,livemode:false}}})
let sig=createHmac('sha256',wh).update(t+'.'+payload).digest('hex')
for(let value of ['bad',sig,sig]){
let r=await fetch(base+'/stripe',{method:'POST',headers:{'stripe-signature':'t='+t+',v1='+value},body:payload});assert.equal(r.status,value==='bad'?401:200)}
assert.equal((await a('mine'))[0].payment,'paid');await c('transition',{id,state:'cancelled'},409)
await c('transition',{id,state:'completed'});await a('logout');await a('mine',{},401)
await a('login',{user:'clientea',password:pw});assert.equal((await a('mine'))[0].state,'completed')
console.log('SQLite, 2 clientes, agenda, painel, autenticação e webhook simulado OK')
}finally{server.kill();rmSync(dir,{recursive:true,force:true})}
