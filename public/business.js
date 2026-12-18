;(()=>{
function planApp(brief='',name=''){
const b=brief.toLowerCase(),salon=/salão|salao|manicure|nail|beleza|barbearia|unhas/.test(b)
const kind=salon||/agend|consultas?|horários?|reservas?/.test(b)?'booking':/loja|pedidos?|ecommerce|e-commerce|carrinho/.test(b)?'shop':'quote'
const brand=brief.match(/(?:chamad[oa]|nome[: ]+|marca[: ]+)\s*["“]?([\p{L}0-9 &_-]{2,60}?)(?=\s+(?:com|para|que|e )|[.,"”]|$)/iu)?.[1]?.trim()
const hours=b.match(/(\d{1,2})\s*(?:h|:00)?\s*(?:às|as|até|-)\s*(\d{1,2})/)
const team=brief.match(/(?:profissionais|equipe|funcionári[oa]s)\s*:\s*([^.;\n]+)/i)?.[1]?.split(/,| e /).map(s=>s.trim()).slice(0,10)
const services=salon?['Manicure','Pedicure','Alongamento']:kind==='booking'?['Atendimento','Avaliação','Retorno']:kind==='shop'?['Produto 01','Produto 02','Produto 03']:['Projeto','Consultoria','Outro serviço']
const entries=[...brief.matchAll(/(?:^|[,;:\n.])\s*([\p{L} 0-9-]{1,44}?)\s*(?:por |[-:] )?R\$\s*([0-9]+(?:,\d{1,2})?)/giu)]
let items=entries.map(m=>({name:m[1].trim(),cents:Math.round(Number(m[2].replace(',','.'))*100)})).slice(0,3)
if(!items.length)items=services.map(name=>({name,cents:0}))
return {brand:brand||name||'Minha marca',kind,items,team:team||['Equipe principal'],open:hours?+hours[1]:9,close:hours?+hours[2]:18,max:kind==='shop'?10:1,zone:/boa vista|manaus|roraima/i.test(b)?'America/Manaus':'America/Sao_Paulo',online:false}}
function verifyPlan(s){
if(!s||!['booking','shop','quote'].includes(s.kind))return 'Escolha um tipo de aplicativo.'
if(!s.brand?.trim()||s.brand.length>120)return 'Informe a marca (até 120 caracteres).'
if(!Array.isArray(s.items)||!s.items.length||s.items.length>3||s.items.some(x=>typeof x.name!=='string'||!x.name.trim()||x.name.length>80||!Number.isInteger(x.cents)||x.cents<0||x.cents>10000000))return 'Revise os nomes e preços. Máximo de R$ 100 mil por item.'
if(s.items.some(x=>!x.cents)&&(s.kind==='shop'||s.online))return 'Defina o preço de cada item antes de vender.'
if(!Number.isInteger(s.max)||s.max<1||s.max>100)return 'Defina um limite de 1 a 100 unidades.'
if(!['America/Manaus','America/Sao_Paulo','America/Rio_Branco','America/Noronha'].includes(s.zone))return 'Fuso horário inválido.'
if(s.kind==='booking'){
if(!Number.isInteger(s.open)||!Number.isInteger(s.close)||s.close<=s.open||s.open<0||s.close>24)return 'O encerramento deve ser posterior à abertura.'
if(!Array.isArray(s.team)||!s.team.length||s.team.length>10||s.team.some(x=>typeof x!=='string'||!x.trim()||x.length>50)||new Set(s.team.map(x=>x.trim().toLowerCase())).size!==s.team.length)return 'Informe até dez profissionais sem repetir nomes.'}
return ''}
function slotList(spec,day,now=new Date()){
if(!/^\d{4}-\d\d-\d\d$/.test(day))return []
let date=new Date(day+'T00:00:00Z')
if(!Number.isFinite(+date)||date.toISOString().slice(0,10)!==day||date.getUTCDay()===0)return []
let parts=new Intl.DateTimeFormat('sv-SE',{timeZone:spec.zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now).replace(' ','T')
let limit=new Date(Date.parse(parts.slice(0,10)) +90*86400000).toISOString().slice(0,10)
if(day>limit)return []
return Array.from({length:Math.max(0,Math.min(24,spec.close-spec.open))},(_,i)=>day+'T'+String(i+spec.open).padStart(2,'0')+':00').filter(x=>x>parts)}
function orderFrom(spec,b){
let item=spec.items[b.item],qty=spec.kind==='shop'?b.quantity:1
if(!Number.isInteger(b.item)||!item||!Number.isInteger(qty)||qty<1||qty>spec.max)throw Error('Revise o item e a quantidade.')
if(typeof b.contact!=='string'||b.contact.trim().length<3||b.contact.length>120||typeof b.note!=='string'||b.note.length>650)throw Error('Revise seu contato e a mensagem.')
const order={kind:spec.kind,item:item.name,amount:qty*item.cents,quantity:qty,contact:b.contact.trim(),note:b.note,slot:null,professional:null}
if(spec.kind==='booking'){
if(!Number.isInteger(b.pro)||!spec.team[b.pro]||!slotList(spec,String(b.slot).slice(0,10)).includes(b.slot))throw Error('Escolha um profissional e um horário futuro disponível.')
order.professional=spec.team[b.pro];order.slot=b.slot}
return order}
globalThis.LivoraPlan={planApp,verifyPlan,slotList,orderFrom}
})()
