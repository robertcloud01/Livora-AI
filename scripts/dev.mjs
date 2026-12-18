import http from 'node:http'
import {readFile} from 'node:fs/promises'
import worker from '../worker/index.js'
const mime={json:'application/json',html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp'}
http.createServer(async(req,res)=>{
const url=new URL(req.url,'http://localhost')
if(req.method!=='GET'){res.writeHead(405);return res.end()}
if(url.pathname==='/admin'||url.pathname==='/app.js'||url.pathname==='/config'){
if(url.pathname==='/admin')url.pathname='/'
let r=await worker.fetch(new Request(url),{});res.writeHead(r.status,Object.fromEntries(r.headers));return res.end(await r.text())}
if(url.pathname==='/me'){res.writeHead(401);return res.end('{}')}
try{let f=url.pathname==='/'?'/index.html':url.pathname
if(!/^\/(assets\/)?[a-zA-Z0-9_-]+\.(html|css|js|json|webp)$/.test(f))throw Error()
let b=await readFile('public'+f);res.writeHead(200,{'Content-Type':mime[f.split('.').pop()]});res.end(b)}
catch{res.writeHead(404);res.end()}
}).listen(Number(process.argv.includes('--port')?process.argv[process.argv.indexOf('--port')+1]:3000),'127.0.0.1')
