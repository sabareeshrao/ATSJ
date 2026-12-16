// Dependency-free regression test: token colors, literal output and DOM-safe rendering.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
class El{
 constructor(tag){this.tag=tag;this.className='';this.children=[];this.text='';}
 append(...nodes){this.children.push(...nodes);}
 set textContent(value){this.text=String(value);this.children=[];}
 get textContent(){return this.text+this.children.map(c=>typeof c==='string'?c:c.textContent).join('');}
}
const context=vm.createContext({window:{},document:{createElement:tag=>new El(tag),createTextNode:s=>s}});
for(const file of ['mentor-renderer.js','mentor-te.js'])vm.runInContext(read(file),context,{filename:file});
const {parts,syntax,render}=context.window.ATSJ_MENTOR_RENDER;
const tokens=(s,lang)=>Array.from(syntax(s,lang));
const literal=(s,lang)=>assert.equal(tokens(s,lang).map(t=>t.text).join(''),s);
const check=(all,value,kind)=>assert(all.some(t=>t.text===value&&t.kind===kind),value+' is not '+kind);
const sample='SourceCategory parsed = SourceCategory.fromExternal("IMPORT");\nSystem.out.println("Same constant: " + (parsed == SourceCategory.IMPORT));';
let all=tokens(sample,'java');
check(all,'SourceCategory','type');check(all,'fromExternal','method');check(all,'"IMPORT"','string');
check(all,'println','method');check(all,'==','operator');check(all,'IMPORT','constant');
literal(sample,'java');
const stream='return source.stream()\n    .filter(n -> n >= 4)\n    .map(n -> "IMG-" + n)\n    .toList();';
all=tokens(stream,'java');check(all,'return','keyword');check(all,'filter','method');check(all,'4','number');check(all,'->','operator');check(all,'"IMG-"','string');literal(stream,'java');
const edge='/* multi\nline comment */\nString html = "<img src=x onerror=alert(1)>";\nString u = "తెలుగు"; // literal\nlong n = 1_000L;\nvar empty = null;';
all=tokens(edge,'java');check(all,'/* multi\nline comment */','comment');check(all,'"<img src=x onerror=alert(1)>"','string');check(all,'"తెలుగు"','string');check(all,'1_000L','number');check(all,'null','constant');literal(edge,'java');
const output='PASS sample\nreturn source.stream()\nExit code: 0';
assert.deepEqual(tokens(output,'text').map(t=>[t.text,t.kind]),[[output,'']]);
const shell='java -cp build com.atsj.Demo';
check(tokens(shell,'bash'),'java','method');check(tokens(shell,'bash'),'-cp','keyword');literal(shell,'bash');
const powershell='Get-Command java -ErrorAction SilentlyContinue';
check(tokens(powershell,'powershell'),'Get-Command','method');check(tokens(powershell,'powershell'),'-ErrorAction','keyword');literal(powershell,'powershell');
const codeFence='\x60\x60\x60';
const snippet=codeFence+'java\n'+sample+'\n'+codeFence;
const target=new El('div');render(target,'తెలుగు explanation with `return`.\n\n'+snippet+'\n\n'+codeFence+'text\n'+output+'\n'+codeFence);
assert.equal(target.children[0].tag,'p');
const inline=target.children[0].children.find(c=>c.tag==='code');
assert.equal(inline.children[0].className,'mentorToken-keyword');
const pre=target.children[1];assert.equal(pre.children[0].textContent,sample);
assert.equal(pre.children[0].children[0].className,'mentorToken-type');
assert.equal(target.children[2].children[0].textContent,output);
assert.equal(target.children[2].children[0].children.length,1);
const safe=new El('div');render(safe,codeFence+'java\n'+edge+'\n'+codeFence);
assert.equal(safe.textContent,edge);
assert(safe.children[0].children[0].children.every(c=>typeof c==='string'||c.tag==='span'));
assert.equal(parts(codeFence+'java\n'+sample+'\n'+codeFence)[0].language,'java');
assert.equal(parts(codeFence+'text\n'+output+'\n'+codeFence)[0].language,'text');
// Check all historical blocks, including Unicode, whitespace and deliberately malformed source.
const narration=context.window.TRANSCRIPT_MENTOR_TE;
let total=0,java=0,plain=0;
for(const value of Object.values(narration.blocks)){
 const parsed=parts(value),node=new El('div');render(node,value);
 const codes=parsed.filter(p=>p.kind==='code'),pres=node.children.filter(e=>e.tag==='pre');
 assert.equal(codes.length,pres.length);
 codes.forEach((p,i)=>{
  literal(p.text,p.language);assert.equal(pres[i].textContent,p.text);
  if(p.language==='java')java++;
  if(p.language==='text'){plain++;assert(pres[i].children[0].children.every(c=>typeof c==='string'));}
  total++;
 });
}
const html=read('index.html');
const luminance=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0);
const contrast=(a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
for(const kind of ['keyword','type','method','string','number','constant','comment','operator']){
 const match=html.match(new RegExp('#mentorBody \\.mentorToken-'+kind+'\\{color:(#[0-9a-f]{6})\\}'));
 assert(match,kind);for(const bg of ['#080808','#242424'])assert(contrast(match[1],bg)>=7,kind+' color has insufficient contrast');
 console.log(kind+' '+match[1]+': '+contrast(match[1],'#080808').toFixed(2)+':1 code / '+contrast(match[1],'#242424').toFixed(2)+':1 inline');
}
console.log('PASS exact enum example, lazy stream, Unicode, Java tokens, shell commands, inline code, safe DOM, no highlighting of explicit output.');
console.log('PASS original code text preserved in '+total+' snippets across '+Object.keys(narration.blocks).length+' historical actions ('+java+' Java-labelled, '+plain+' plain-output labelled).');

// The Pages workflow already calls this test; include the language gate here.
require('./mentor-language.cjs');
