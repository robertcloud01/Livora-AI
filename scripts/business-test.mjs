import '../public/business.js'
import assert from 'node:assert/strict'
const {planApp,verifyPlan,slotList,orderFrom}=globalThis.LivoraPlan
const a=planApp('Salão em Boa Vista das 9h às 18h. Profissionais: Ana e Bia. Serviços: Manicure R$ 45, Pedicure R$ 55.')
assert.equal(verifyPlan(a),'');assert.equal(a.team.length,2);assert.equal(a.items[1].cents,5500)
assert.equal(slotList(a,'2027-01-03',new Date('2027-01-01')).length,0)
assert.equal(slotList(a,'2027-01-04',new Date('2027-01-01')).length,9)
assert.throws(()=>orderFrom(a,{item:0,contact:'teste',note:'',pro:0,slot:'2020-01-01T11:00'}))
let b=planApp('Loja: Camisa R$ 39,90.');assert.equal(verifyPlan(b),'')
assert.equal(orderFrom(b,{item:0,quantity:3,contact:'teste',note:'',amount:1}).amount,11970)
assert.throws(()=>orderFrom(b,{item:0,quantity:11,contact:'teste',note:''}))
console.log('Agenda, preço e limites OK')
