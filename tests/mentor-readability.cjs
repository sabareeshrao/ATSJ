// Dependency-free readability checks for the floating mentor (optional browser checks in mentor-browser.cjs).
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const adapter = fs.readFileSync(require('node:path').join(__dirname,'../transcript-adapter.js'),'utf8');
const lastRule = selector => {
  const re = new RegExp(selector.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\{([^}]+)\\}','g');
  const rules=[...html.matchAll(re)];assert(rules.length,selector);return rules.at(-1)[1];
};
const prop = (selector,key) => {const matches=lastRule(selector).match(new RegExp('(?:^|;)'+key+':([^;]+)'));assert(matches,selector+' '+key);return matches[1]};
const lum=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0);
const contrast=(fg,bg)=>(Math.max(lum(fg),lum(bg))+.05)/(Math.min(lum(fg),lum(bg))+.05);
const bg=prop('#mentorBody','background');const fg=prop('#mentorBody','color');
assert.equal(bg,'#101010');
for(const [label,foreground,background] of [
 ['Mentor prose',fg,bg],
 ['Code block',prop('#mentorBody .mentorCodeBlock','color'),prop('#mentorBody .mentorCodeBlock','background')],
 ['Inline code',prop('#mentorBody .mentorInline','color'),prop('#mentorBody .mentorInline','background')],
 ['Metadata',prop('#mentorBody small','color'),bg]
]) {const ratio=contrast(foreground,background);assert(ratio>=7,label);console.log(label+': '+ratio.toFixed(2)+':1 contrast');}
assert(lastRule('#mentorBody div[lang=te]').includes('line-height:1.9'));
assert(lastRule('#mentorBody .mentorCodeBlock').includes('overflow-x:auto'));
assert(lastRule('#mentorBody .mentorCodeBlock').includes('white-space:pre-wrap'));
assert(lastRule('#mentorBody .mentorCodeBlock').includes('var(--mentor-font)*.93'));
assert(lastRule('#mentorBody').includes('overflow:auto'));
const snippet=adapter.slice(adapter.indexOf("const STORAGE="),adapter.indexOf('const persist='));
const prefs=(w,h,saved)=>vm.runInNewContext(snippet+'\nprefs', {document:{documentElement:{clientWidth:w,clientHeight:h}},localStorage:{getItem:()=>saved?JSON.stringify(saved):null}});
let p=prefs(1440,900,null);assert.equal(p.font,16);assert.equal(p.w,520);assert.equal(p.h,340);
p=prefs(390,844,null);assert.equal(p.font,16);assert.equal(p.w,366);
p=prefs(1440,900,{w:420,h:240,font:14,x:20,y:590});assert.equal(p.font,16);assert.equal(p.w,520);assert.equal(p.h,340);
p=prefs(1440,900,{w:480,h:300,font:19,x:35,y:80});assert.equal(p.font,19);assert.equal(p.w,480);assert.equal(p.h,300);
assert(adapter.includes('mentorSmaller')&&adapter.includes('mentorLarger')&&adapter.includes('mentorReset')&&adapter.includes("pointerDrag(handle,'move')")&&adapter.includes("pointerDrag(resize,'size')"));
console.log('PASS dark palette, contrast, readable code and Telugu spacing, desktop/mobile sizing, legacy defaults and saved custom preferences.');
