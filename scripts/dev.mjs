import http from 'node:http'
import worker from '../worker/index.js'
http.createServer(async(req,res)=>{let r=await worker.fetch(new Request('http://localhost'+req.url),{});res.writeHead(r.status,Object.fromEntries(r.headers));res.end(await r.text())}).listen(Number(process.argv[process.argv.indexOf('--port')+1]||3000),'127.0.0.1')
