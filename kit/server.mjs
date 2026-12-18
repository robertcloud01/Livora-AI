import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {createHash,randomBytes,randomUUID,scrypt,timingSafeEqual,createHmac} from 'node:crypto'
import {promisify} from 'node:util'
import {readFileSync,mkdirSync} from 'node:fs'
import './business.js'
const {orderFrom,verifyPlan}=globalThis.LivoraPlan
const env=process.env,port=Number(env.PORT||3000),origin=env.PUBLIC_URL||'http://localhost:'+port,admin=env.ADMIN_PASSWORD||''
if(admin.length<16)throw Error('Defina ADMIN_PASSWORD com pelo menos 16 caracteres.')
if(env.PUBLIC_URL&&!/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(origin))throw Error('PUBLIC_URL deve ser HTTPS, sem barra final.')
const spec=JSON.parse(readFileSync('config.json','utf8')),fault=verifyPlan(spec)
if(fault)throw Error(fault)
const pay=spec.online&&env.STRIPE_SECRET_KEY?.startsWith('sk_')&&env.STRIPE_WEBHOOK_SECRET?.startsWith('whsec_')
if(spec.online&&!pay)throw Error('Configure as duas chaves Stripe ou desative online em config.json.')
const data=env.DATA_DIR||'data'
mkdirSync(data,{recursive:true,mode:0o700})
const db=new DatabaseSync(data+'/app.sqlite')
db.exec(`pragma journal_mode=WAL;pragma foreign_keys=ON;pragma busy_timeout=4000;
create table if not exists users(id text primary key,name text unique,salt text,hash text);
create table if not exists sessions(token text primary key,uid text,expires int);
create table if not exists orders(id text primary key,uid text,request text,kind text,item text,amount integer,quantity integer,professional text,slot text,contact text,note text,state text default 'pending',payment text default 'open',receipt text unique,created_at text default current_timestamp,unique(uid,request));
create unique index if not exists exclusive_time on orders(lower(professional),slot) where slot is not null and state<>'cancelled';`)
const get=(sql,...p)=>db.prepare(sql).get(...p),run=(sql,...p)=>db.prepare(sql).run(...p),all=(sql,...p)=>db.prepare(sql).all(...p)
const digest=v=>createHash('sha256').update(v).digest(),eq=(x,y)=>timingSafeEqual(digest(x),digest(y)),derive=promisify(scrypt)
const assets={'/':'index.html','/business.js':'business.js','/client.js':'client.js','/client.css':'client.css','/site.html':'site.html'}
const limit=new Map()
const deny=(msg,status=400)=>{throw Object.assign(new Error(msg),{status})}
const fields='id,kind,item,amount,quantity,professional,slot,contact,note,state,payment,created_at'
const server=createServer(async(req,res)=>{
const send=(obj,status=200)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(obj))}
res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','same-origin')
const path=req.url.split('?')[0],post=req.method==='POST'
try{
if(!post&&Object.hasOwn(assets,path)){
if(path==='/site.html')res.setHeader('Content-Security-Policy',"sandbox allow-scripts allow-popups allow-forms allow-downloads; default-src 'none'; img-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src data: https://fonts.gstatic.com")
else res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'")
res.setHeader('Content-Type',path.endsWith('css')?'text/css':path.endsWith('js')?'text/javascript':'text/html;charset=utf-8')
return res.end(readFileSync(assets[path]))}
if(!post)return deny('Rota indisponível',404)
let raw=''
req.setEncoding('utf8')
for await(let chunk of req){raw+=chunk;if(raw.length>200000)deny('Conteúdo muito grande.',413)}
if(path==='/stripe'&&pay){
const parts=(req.headers['stripe-signature']||'').split(','),ts=Number(parts.find(s=>s.startsWith('t='))?.slice(2))
if(!ts||Math.abs(Date.now()/1000-ts)>300)deny('Assinatura vencida.',401)
const signature=createHmac('sha256',env.STRIPE_WEBHOOK_SECRET).update(ts+'.'+raw).digest('hex')
if(!parts.some(p=>eq(p,'v1='+signature)))deny('Assinatura inválida.',401)
let event=JSON.parse(raw),s=event.data?.object
if(['checkout.session.completed','checkout.session.async_payment_succeeded'].includes(event.type)&&s?.payment_status==='paid'&&s.currency==='brl'&&s.livemode===env.STRIPE_SECRET_KEY.startsWith('sk_live_')){
let tx=get('select * from orders where id=?',s.client_reference_id||'')
if(!tx||tx.amount!==s.amount_total||tx.receipt&&tx.receipt!==s.id)deny('Confira o pagamento.',409)
run("update orders set payment='paid',receipt=?,state=case when state='pending' then 'confirmed' else state end where id=?",s.id,tx.id)}
return send({received:true})}
if(path!=='/runtime'||req.headers.origin!==origin||req.headers['x-studio']!=='livora')deny('Origem inválida.',403)
let b=JSON.parse(raw),op=b.op
const sid=digest((req.headers.cookie||'').match(/(?:^|; )lv=([a-f0-9]+)/)?.[1]||'').toString('hex')
const set=t=>res.setHeader('Set-Cookie','lv='+t+'; HttpOnly; SameSite=Lax; Path=/; Max-Age='+(t?86400:0)+(env.PUBLIC_URL?'; Secure':''))
let u=get('select uid from sessions where token=? and expires>?',sid,Date.now())?.uid,isAdmin=u==='admin'
if(op==='load')return send({spec,user:u?(isAdmin?'admin':get('select name from users where id=?',u).name):null,owner:isAdmin,online:!!pay})
if(op==='logout'){run('delete from sessions where token=?',sid);set('');return send({ok:true})}
if(op==='login'||op==='signup'){
let user=String(b.user||'').toLowerCase(),pw=b.password
if(!/^[a-z0-9_]{4,28}$/.test(user)||typeof pw!=='string'||pw.length<10||pw.length>100)deny('Confira usuário e senha.')
let k=req.socket.remoteAddress+':'+Math.floor(Date.now()/600000)
if(limit.size>5000)limit.clear();limit.set(k,(limit.get(k)||0)+1);if(limit.get(k)>40)deny('Aguarde alguns minutos.',429)
if(user==='admin'){if(op==='signup'||!eq(admin,pw))deny('Credenciais inválidas.',401);u='admin'}
else{
let row=get('select * from users where name=?',user),salt=row?.salt||randomBytes(16).toString('hex'),hash=(await derive(pw,salt,64)).toString('hex')
if(op==='signup'){if(row)deny('Nome indisponível.',409);u=randomUUID();run('insert into users values(?,?,?,?)',u,user,salt,hash)}
else{if(!row||!eq(hash,row.hash))deny('Credenciais inválidas.',401);u=row.id}}
let t=randomBytes(32).toString('hex');run('delete from sessions where expires<? or token=?',Date.now(),sid);run('insert into sessions values(?,?,?)',digest(t).toString('hex'),u,Date.now()+86400000);set(t);return send({ok:true})}
if(op==='slots')return send(all("select slot from orders where lower(professional)=lower(?) and substr(slot,1,10)=? and state<>'cancelled'",spec.team[b.pro]||'',String(b.day)).map(x=>x.slot))
if(!u)deny('Entre para continuar.',401)
if(op==='mine')return send(isAdmin?all('select '+fields+' from orders order by created_at desc limit 500'):all('select '+fields+' from orders where uid=? order by created_at desc limit 250',u))
if(op==='order'&&!isAdmin){
if(!/^[0-9a-f-]{36}$/.test(b.request))deny('Pedido inválido.')
let prev=get('select id from orders where uid=? and request=?',u,b.request);if(prev)return send(prev)
let o;try{o=orderFrom(spec,b)}catch(e){deny(e.message)}
const id=randomUUID()
run('insert into orders(id,uid,request,kind,item,amount,quantity,professional,slot,contact,note) values(?,?,?,?,?,?,?,?,?,?,?)',id,u,b.request,o.kind,o.item,o.amount,o.quantity,o.professional,o.slot,o.contact,o.note)
return send({id})}
if(op==='transition'&&isAdmin){
let tx=get('select * from orders where id=?',b.id)
if(!tx||!({pending:['confirmed','cancelled'],confirmed:['completed','cancelled']}[tx.state]||[]).includes(b.state)||b.state==='cancelled'&&tx.payment==='paid')deny('Mudança indisponível.',409)
run('update orders set state=? where id=?',b.state,b.id);return send({ok:true})}
if(op==='pay'&&pay){
const o=get("select * from orders where id=? and uid=? and state in ('pending','confirmed') and payment='open'",b.id,u)
if(!o||!o.amount)deny('Pedido indisponível.')
const form=new URLSearchParams({mode:'payment',client_reference_id:o.id,success_url:origin+'/?retorno=1',cancel_url:origin+'/?retorno=0','line_items[0][quantity]':'1','line_items[0][price_data][currency]':'brl','line_items[0][price_data][unit_amount]':String(o.amount),'line_items[0][price_data][product_data][name]':o.item+' × '+o.quantity})
let r=await fetch('https://api.stripe.com/v1/checkout/sessions',{method:'POST',headers:{Authorization:'Bearer '+env.STRIPE_SECRET_KEY,'Idempotency-Key':'checkout-'+o.id},body:form})
let session=await r.json();if(!r.ok||!session.url)deny('Checkout indisponível.',502);return send({url:session.url})}
deny('Operação indisponível.',403)
}catch(e){if(String(e.message).includes('UNIQUE'))return send({error:'Horário ou nome já utilizado. Selecione outro.'},409)
send({error:e.status?e.message:'Não foi possível concluir a operação.'},e.status||500)}})
server.listen(port,env.PUBLIC_URL?'0.0.0.0':'127.0.0.1',()=>console.log(origin))
