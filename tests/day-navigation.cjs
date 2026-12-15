// Runs the production day selector and shortcut scripts with a minimal DOM test double.
// Run: node tests/day-navigation.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const json = p => JSON.parse(read(p));
const elements = new Map(), observers = [];
class Element {
  constructor() { this.children = []; this.style = {}; this.dataset = {}; this.listeners = {}; this.attrs = {}; this.hidden = false; this.value = ''; }
  append(...children) { this.children.push(...children); }
  add(o) { this.append(o); }
  replaceChildren(...children) { this.children = children; }
  setAttribute(k,v) { this.attrs[k] = v; }
  removeAttribute(k) { delete this.attrs[k]; }
  addEventListener(k,listener) { this.listeners[k] = listener; }
  querySelectorAll(q) { if (q === "nav button") return ["All new","Teams","Outlook","Meetings"].map(channel=>{const b=new Element(); b.dataset.channel=channel; return b;}); return []; }
  querySelector(q) { if (!this[q]) this[q] = new Element(); return this[q]; }
}
const get = id => { if (!elements.has(id)) elements.set(id,new Element()); return elements.get(id); };
const document = {getElementById:get,querySelector:get,createElement:()=>new Element(),createTextNode:s=>s,activeElement:null};
const context = vm.createContext({
  window:{addEventListener(){}}, document,
  Option:class {constructor(text,value){this.text=text;this.value=String(value);}},
  MutationObserver:class {constructor(fn){this.fn=fn;} observe(){observers.push(this.fn);}}
});
const run = p => vm.runInContext(read(p), context, {filename:p});
run('project-data.js');
const data = context.window.DEEPRESEARCH_DATA;
// Exercise the exact replay construction used by code-ide.js, without canvas rendering.
context.data = data;
context.manifest = data.manifest;
context.paths = Object.keys(data.manifest);
const source = read('code-ide.js');
const init = source.slice(source.indexOf('const blocks=[],byPath='),source.indexOf('function prefixMigration('));
vm.runInContext(init+';window.replay=replay;', context);
const replay = context.window.replay;
const state = {step:1,selected:null,activePath:replay[0].path};
context.window.CODE_IDE = {replayPhases:data.phases,replay,state,setStep(n){state.step=n;state.activePath=replay[n-1].path;observers.forEach(fn=>fn());}};
run('day-jump.js');
run('tool-demo.js');
run('experience-link.js');
const days = json('training-days.json').filter(d=>d.status==='published');
const derived = JSON.parse(JSON.stringify(context.window.ATSJ_DAYS));
const latest = days.at(-1);
assert.deepEqual(derived,days.map(({day,title,start,end,actions,status})=>({day,title,start,end,actions,status})));
const select = get('dayIndex');
assert.equal(select.children.length,days.length+1);
assert.equal(select.children.at(-1).value,String(latest.start));
assert.equal(select.children.at(-1).text,'Day '+String(latest.day).padStart(3,'0')+' · '+latest.title);
const form = get('dayJumpMain'), input = form.querySelector('input'), message = form.querySelector('.dayJumpMessage');
input.value = String(latest.day);
form.listeners.submit({preventDefault(){}});
assert.equal(state.step,latest.start);
assert.equal(message.hidden,true);
assert.equal(get('experienceLink').href,'experience/?day='+latest.day);
context.window.CODE_IDE.setStep(1);
select.value = String(latest.start);
select.onchange();
assert.equal(state.step,latest.start);
context.window.CODE_IDE.setStep(latest.end);
assert.equal(get('experienceReview').hidden,false);
assert.equal(get('experienceReview').href,'experience/?day='+latest.day+'&view=daily');
input.value = String(latest.day+1);
form.listeners.submit({preventDefault(){}});
assert.equal(state.step,latest.end);
assert.equal(message.hidden,false);
assert.equal(message.textContent,'Day '+(latest.day+1)+' is not published yet. Latest: '+latest.day+'.');
assert.equal(context.window.ATSJ_DAY_JUMP.findDay('0',derived).error,'Enter a valid day number.');
assert.equal(context.window.ATSJ_DAY_JUMP.findDay('001',derived).day.day,1);
// Add a hypothetical next replay day to confirm there is no hardcoded upper bound.
const next = latest.day+1, nextStep = replay.length+1;
const dummy = {lessonId:'TEST-NEXT',id:'TEST-NEXT',number:nextStep};
const future = context.window.ATSJ_DAY_JUMP.fromReplay([...data.phases,{name:'Day '+String(next).padStart(3,'0')+' · Future test',ids:['TEST-NEXT']}],{...context.window.ATSJ_DEMO,'TEST-NEXT':{day:next,step:nextStep}},[...replay,{block:dummy}]);
assert.equal(context.window.ATSJ_DAY_JUMP.findDay(String(next),future).day.start,nextStep);
const catalog = json('demo-catalog.json');
assert.equal(catalog.length,replay.length);
for(const d of days)assert.deepEqual(catalog.filter(s=>s.day===d.day).map(s=>s.step),Array.from({length:d.actions},(_,i)=>d.start+i));
assert.match(read('tracker/tracker.js'),/fetch\(p,\{cache:"no-store"\}\)/);
assert.match(read('experience/experience.js'),/fetch\("\.\.\/training-days\.json",\{cache:"no-store"\}\)/);
console.log('PASS: '+days.length+' day options, '+replay.length+' replay steps, typed entry and dropdown jump to '+latest.start+', day-end review points to '+latest.day+', unpublished validation, future-day derivation, tracker catalog and fresh-data requests.');

// Verify per-action clock and both independent renderers, including multi-block source files.
run('communications-data.js');
run('bug-status.js');
run('communications.js');
const messages = context.window.ATSJ_COMMUNICATIONS.messages;
const db = context.window.ATSJ_COMMUNICATIONS.defects;
const demoByStep = new Map(Object.values(context.window.ATSJ_DEMO).map(d=>[d.step,d]));
for(let n=latest.start;n<=latest.end;n++){
  context.window.CODE_IDE.setStep(n);
  const d=demoByStep.get(n), expectedCount=messages.filter(m=>m.step===n).length;
  assert.equal(get('dayClock').textContent,'Day '+String(d.day).padStart(3,'0')+' · '+d.time);
  assert.equal(get('commsPane').hidden,expectedCount===0);
  assert.equal(get('commsCount').textContent,expectedCount?'('+expectedCount+')':'');
  if(!expectedCount)assert.equal(get('commsBody').children.length,0);
  const expected=db.filter(b=>b.day===d.day&&b.opened<=n);
  assert.equal(get('replayBugStatus').children.length,expected.length);
  for(let i=0;i<expected.length;i++)assert.equal(get('replayBugStatus').children[i].dataset.fixed,String(Number.isInteger(expected[i].verifiedAt)&&n>=expected[i].verifiedAt));
}
for (const defect of db.filter(b=>b.day===latest.day&&Number.isInteger(b.verifiedAt)&&b.verifiedAt>b.opened)) {
 for(const [step,fixed] of [[defect.verifiedAt,true],[defect.opened,false]]) {
  context.window.CODE_IDE.setStep(step);
  const chip=get('replayBugStatus').children.find(c=>c.children.some(id=>id.textContent===defect.id));
  assert.equal(chip.dataset.fixed,String(fixed));
  assert.equal(get('commsPane').hidden,!messages.some(m=>m.step===step));
 }
}
console.log('PASS: exact per-action clock, exact-step communication arrivals, empty quiet panel, independent bug chips and reverse navigation.');
