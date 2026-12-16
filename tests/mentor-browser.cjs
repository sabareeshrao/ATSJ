// Optional local headless browser check. Start a static server at repository root,
// install Playwright and Chromium, then run:
// ATSJ_BROWSER_URL=http://127.0.0.1:8765/ node tests/mentor-browser.cjs
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.env.ATSJ_BROWSER_URL || 'http://127.0.0.1:8765/';
const parse = color => color.match(/[\d.]+/g).slice(0,3).map(Number);
const luminance = color => parse(color).map(n => n/255).map(n => n<=0.04045?n/12.92:((n+.055)/1.055)**2.4).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0);
const contrast = (a,b) => (Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.ATSJ_CHROMIUM || undefined,args:['--no-sandbox']});
 try {
  const url=base+'?v=40#step=345&rv=5';
  const desktop=await browser.newContext({viewport:{width:1440,height:900}});
  const page=await desktop.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url);await page.locator('#mentorBody .mentorCodeBlock').first().waitFor();
  const examine = async p=>p.locator('#mentorPane').evaluate(panel=>{
   const body=panel.querySelector('#mentorBody'),code=body.querySelector('.mentorCodeBlock'),narr=body.querySelector('.mentorNarration'),rect=panel.getBoundingClientRect();
   const b=getComputedStyle(body),c=getComputedStyle(code),n=getComputedStyle(narr);
   return {bg:b.backgroundColor,fg:b.color,font:parseFloat(b.fontSize),lineHeight:parseFloat(n.lineHeight),codeBg:c.backgroundColor,codeFg:c.color,codeFont:parseFloat(c.fontSize),codeFits:code.getBoundingClientRect().right<=body.getBoundingClientRect().right+1,scrolls:body.scrollHeight>body.clientHeight,bounds:[rect.left,rect.top,rect.right,rect.bottom],vw:window.innerWidth,vh:window.innerHeight,paragraphs:body.querySelectorAll('p').length};
  });
  const validate=s=>{
   assert.equal(s.bg,'rgb(16, 16, 16)');assert(contrast(s.fg,s.bg)>=7);
   assert(contrast(s.codeFg,s.codeBg)>=7);assert(s.codeFits&&s.scrolls);
   assert(s.lineHeight/s.font>=1.8);assert(s.codeFont>=.9*s.font);
   assert(s.bounds[0]>=0&&s.bounds[1]>=0&&s.bounds[2]<=s.vw+1&&s.bounds[3]<=s.vh+1);
   assert(s.paragraphs>0);
  };
  let s=await examine(page);validate(s);assert.equal(s.font,16);
  const syntax=await page.locator('#mentorBody .mentorCodeBlock').first().evaluate(pre=>[...pre.querySelectorAll('span[class^="mentorToken-"]')].map(span=>({color:getComputedStyle(span).color,kind:span.className,text:span.textContent})));
  assert(syntax.some(t=>t.kind==='mentorToken-keyword'&&t.text==='return'));
  assert(syntax.some(t=>t.kind==='mentorToken-method'&&t.text==='stream'));
  assert(syntax.some(t=>t.kind==='mentorToken-string'));
  assert(syntax.every(t=>contrast(t.color,s.codeBg)>=7));
  console.log('PASS live Java syntax colors');
  console.log('PASS desktop near-black body, text contrast '+contrast(s.fg,s.bg).toFixed(2)+':1, code contrast '+contrast(s.codeFg,s.codeBg).toFixed(2)+':1, font '+s.font+'px, Telugu line-height '+s.lineHeight+'px, readable wrapping/scrolling');
  await page.locator('#mentorLarger').click();assert.equal((await examine(page)).font,17);
  await page.locator('#mentorSmaller').click();assert.equal((await examine(page)).font,16);
  await page.locator('#mentorReset').click();assert.equal((await examine(page)).font,16);
  await page.locator('#mentorClose').click();assert(await page.locator('#mentorPane').isHidden());await page.locator('#toggleMentor').click();assert(await page.locator('#mentorPane').isVisible());
  await page.locator('#mentorHandle').focus();const before=(await examine(page)).bounds[0];await page.keyboard.press('ArrowRight');assert((await examine(page)).bounds[0]>before);
  await page.locator('#mentorResize').focus();const oldWidth=(await examine(page)).bounds[2]-(await examine(page)).bounds[0];await page.keyboard.press('ArrowRight');const changed=await examine(page);assert(changed.bounds[2]-changed.bounds[0]>oldWidth);
  await page.locator('#mentorReset').click();
  await page.reload();await page.locator('#mentorBody .mentorCodeBlock').first().waitFor();assert.equal(await page.evaluate(()=>window.CODE_IDE.state.step),345);
  assert.deepEqual(errors,[]);console.log('PASS desktop font increase/decrease/reset, close/reopen, keyboard move/resize, reload at step 345, no page errors');
  if(process.env.ATSJ_DESKTOP_SCREENSHOT){await page.locator('#mentorPane').screenshot({path:process.env.ATSJ_DESKTOP_SCREENSHOT});}
  const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const mp=await mobile.newPage();await mp.goto(url);await mp.locator('#mentorBody .mentorCodeBlock').first().waitFor();s=await examine(mp);validate(s);assert.equal(s.font,16);
  console.log('PASS narrow mobile viewport: mentor within viewport, code contained, scrollable prose, 16px type, same dark contrast');
  if(process.env.ATSJ_MOBILE_SCREENSHOT){await mp.locator('#mentorPane').screenshot({path:process.env.ATSJ_MOBILE_SCREENSHOT});}
  const prior=await browser.newContext({viewport:{width:1440,height:900}});
  const pp=await prior.newPage();await pp.addInitScript(()=>localStorage.setItem('atsj.career.ui.v2',JSON.stringify({x:20,y:590,w:420,h:240,font:14,mentor:true,terminal:true,termHeight:170})));
  await pp.goto(url);await pp.locator('#mentorBody .mentorCodeBlock').first().waitFor();assert.equal((await examine(pp)).font,16);
  const custom=await browser.newContext({viewport:{width:1440,height:900}});
  const cp=await custom.newPage();await cp.addInitScript(()=>localStorage.setItem('atsj.career.ui.v2',JSON.stringify({x:35,y:80,w:480,h:300,font:19,mentor:true,terminal:true,termHeight:170})));
  await cp.goto(url);await cp.locator('#mentorBody .mentorCodeBlock').first().waitFor();assert.equal((await examine(cp)).font,19);
  console.log('PASS legacy default preferences upgraded, custom 19px font preserved');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
