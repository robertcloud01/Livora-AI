const {chromium}=require('playwright'),{spawn}=require('node:child_process'),fs=require('node:fs')
const base='http://127.0.0.1:4179',server=spawn(process.execPath,['scripts/dev.mjs','--port','4179'])
const path=process.env.QA_DIR||require('node:os').tmpdir()+'/livora-qa'
fs.mkdirSync(path,{recursive:true})
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--enable-unsafe-swiftshader']})
const errors=[],layouts=new Set()
try{
const page=await browser.newPage({reducedMotion:'no-preference'})
page.setDefaultTimeout(4500)
page.on('pageerror',x=>errors.push([page.url(),x.message]))
await page.route('https://**/*',r=>r.abort())
for(const width of [1366,390]){
await page.setViewportSize({width,height:850})
for(const i of ['home',7,0,1,2,3,4,5,6,8,9,10,11]){
await page.goto(base+(i==='home'?'/':'/assets/look'+i+'.html'))
await page.waitForTimeout(200)
if(i===3){
 const over=await page.evaluate(()=>{const p=document.querySelector('.pins button').getBoundingClientRect(),img=document.querySelector('figure').getBoundingClientRect();return p.y>=img.y&&p.bottom<=img.bottom})
 if(!over)errors.push(['Mapa deslocado',width])}
if(i===7){
 await page.locator('#press canvas').press('ArrowRight')
 const download=page.waitForEvent('download')
 await page.getByText('Salvar PNG ↓').click()
 if(!(await download).suggestedFilename().endsWith('.png'))throw Error('PNG')
 await page.locator('#press button').nth(1).click()
 await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))}
if(i!=='home'){
 await page.waitForSelector('.star-border')
 layouts.add(await page.evaluate(()=>[...document.querySelectorAll('body>section,body>main,body>.module,body>footer')].map(x=>x.id||x.tagName).join('/')))
 if(!await page.locator('footer .identity').count())errors.push(['footer',i])
 if(i===0||i===3||i===7)await page.screenshot({path:path+'/full-'+width+'-'+i+'.png',fullPage:true})
 if([0,2,4,11].includes(i))console.log('3D',i,await page.locator('.object-view canvas').count())
 if(await page.locator('figure img').evaluate(el=>el.naturalWidth)<1500)errors.push([i,'image'])}
await page.waitForTimeout(680)
await page.screenshot({path:path+'/'+width+'-'+i+'.png'})
if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))errors.push([i,width,'overflow'])
console.log(i,width)}
}
if(layouts.size<7)errors.push(['Somente '+layouts.size+' sequências diferentes'])
console.log('Sequências distintas',layouts.size)
await page.setViewportSize({width:1366,height:850})
await page.goto(base+'/admin')
await page.locator('summary').filter({hasText:'Direção de arte'}).click()
await page.selectOption('#collection','0')
await page.click('#mode')
await page.frameLocator('#live').locator('.star-border').waitFor()
await page.click('#returnEdit')
await page.locator('#destination').fill('mailto:contato@livora.test')
const saved=page.waitForEvent('download',{timeout:20000})
await page.click('#save')
const html=await (await saved).path()
if(fs.readFileSync(html,'utf8').includes('data-pack='))throw Error('Assets pendentes')
await page.goto("about:blank")
await page.setContent(fs.readFileSync(html,'utf8'))
await page.waitForSelector('.star-border')
console.log('Exportação HTML OK')
}finally{console.log(JSON.stringify(errors));if(errors.length)process.exitCode=1;await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.kill())
