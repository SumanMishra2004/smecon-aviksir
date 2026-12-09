const {chromium}=require(process.env.TEMP+'/smecon-browser-check/node_modules/playwright-core');
(async()=>{
const b=await chromium.launch({channel:'chrome'});
try{
const p=await b.newPage();
await p.goto('http://localhost:3000',{waitUntil:'domcontentloaded',timeout:90000});
await p.waitForSelector('#conference-title',{timeout:15000});
await p.evaluate(()=>document.fonts.ready);
for(const width of [320,375,430,480,640,768,820,1023,1024,1280,1366,1500,1501,1774,1920,2560]){
await p.setViewportSize({width,height:1200});
console.log(width,await p.evaluate(()=>{
const h=document.querySelector('#conference-title').closest('section'),n=document.querySelector('nav'),r=e=>e.getBoundingClientRect(),a=h.querySelector('ul'),d=h.querySelector('h2').nextElementSibling.nextElementSibling;
return [h.offsetHeight,n.scrollWidth>innerWidth?'nav-overflow':'ok',h.scrollWidth>h.clientWidth+1?'overflow':'ok',Array.from(h.querySelectorAll('img')).filter(e=>e.naturalWidth).length,Math.round(r(a).top-r(h.querySelector('a')).bottom),Math.round(r(d).top-r(d.previousElementSibling).bottom),Array.from(n.querySelectorAll('a')).some(e=>r(e).bottom>76)?'nav-wrap':''].join(' ')}));
if([320,768,1024,1366,1774].includes(width)) await p.screenshot({path:'test-'+width+'.png'});
}
await p.setViewportSize({width:768,height:1024});
await p.getByRole('button',{name:'Toggle menu'}).click();
console.log('drawer',await p.locator('nav').getByText('Programme',{exact:true}).last().isVisible());
await p.locator('nav').getByText('Programme',{exact:true}).last().click(); await p.waitForURL('**/schedule'); console.log('Programme navigation passed');}finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1})

