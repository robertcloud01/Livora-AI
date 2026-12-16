Deno.serve(async req=>{
const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(req.headers.get('x-registration')||''))),v=>v.toString(16).padStart(2,'0')).join('')
if(req.method!=='POST'||hash!=='acc5888dc7d60bb4ebe895a3ef2fe7814aa0f8487f65b0ac2b9a47495f68fa29')return new Response(null,{status:403})
const {user,password}=await req.json()
if(!/^[a-z0-9_]{4,28}$/.test(user)||typeof password!=='string'||password.length<10||new TextEncoder().encode(password).length>72)return new Response(null,{status:400})
const key=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
const result=await fetch(Deno.env.get('SUPABASE_URL')+'/auth/v1/admin/users',{method:'POST',headers:{apikey:key!,Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({email:user+'@users.livora.invalid',email_confirm:true,password})})
return new Response(null,{status:result.ok?201:result.status===422?409:502})
})
