// Mode-aware mentor regression screen; not a substitute for editorial review.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const load = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const ctx = vm.createContext({window: {}});
vm.runInContext(load('mentor-te.js'), ctx);
vm.runInContext(load('tool-demo.js').split('window.ATSJ_DAYS=')[0], ctx);
const blocks = ctx.window.TRANSCRIPT_MENTOR_TE.blocks;
const demo = ctx.window.ATSJ_DEMO;
const days = JSON.parse(load('training-days.json'));
assert.equal(Object.keys(blocks).length, days.reduce((total, day) => total + day.actions, 0));
const issues = [];
let paragraphs = 0, detailed = 0, brief = 0;
const briefDays = days.filter(d => d.mentorMode === 'brief-en').map(d => d.day);
assert.deepEqual(Array.from(ctx.window.TRANSCRIPT_MENTOR_TE.briefEnglishDays || []), briefDays);
for (const day of days) {
  if (day.day <= 24) assert(!briefDays.includes(day.day), 'Historical mentor must stay detailed');
  else {
    assert(['brief-en', 'detailed-te'].includes(day.mentorMode), 'Missing mentor mode: Day ' + day.day);
    assert.equal(day.mentorUpgrade, day.mentorMode === 'brief-en' ? 'pending' : 'completed');
  }
}
for (const [id, narration] of Object.entries(blocks)) {
  assert(demo[id], 'Missing demo ' + id);
  assert.equal(narration, demo[id].te, 'Unsynchronized mentor copy ' + id);
  const day = demo[id].day;
  if (briefDays.includes(day)) {
    brief++;
    assert(!/[\u0c00-\u0c7f]/u.test(narration), 'Brief English note contains Telugu prose: ' + id);
    assert(!/\`\`\`|\n\s*\n/.test(narration), 'Brief note must not paste code/output or multiple paragraphs: ' + id);
    const words = narration.trim().split(/\s+/).length;
    assert(words >= 6 && words <= 75 && /[A-Za-z]/.test(narration), 'Brief note length/language: ' + id);
    if (demo[id].verified) assert(demo[id].responses?.length && demo[id].result, 'Missing actual output: ' + id);
    continue;
  }
  detailed++;
  assert(/[\u0c00-\u0c7f]/u.test(narration), 'Missing Telugu in ' + id);
  // Code and raw terminal results inside fences or inline code are intentionally not localized.
  const prose = narration.split(/(```[\s\S]*?```)/g);
  for (let i = 0; i < prose.length; i += 2) {
    for (const paragraph of prose[i].split(/\n\s*\n/)) {
      const clean = paragraph.replace(/`[^`]*`/g, '');
      const en = (clean.match(/[A-Za-z]+/g) || []).length;
      const te = (clean.match(/[\u0c00-\u0c7f]+/gu) || []).length;
      if (en + te === 0) continue;
      paragraphs++;
      if ((en >= 6 && te === 0) || (en >= 15 && te <= Math.max(2, Math.floor(en / 10)))) {
        issues.push(id + ': English-heavy prose: ' + paragraph.trim().slice(0, 120));
      }
    }
  }
}
assert.equal(issues.length, 0, issues.join('\n'));
assert(blocks['D022-A11'].includes('surveys.stream().map(AcceptedSurvey::getId).toList()'));
assert(blocks['D022-A11'].includes('మొదట'));
console.log('PASS: ' + detailed + ' detailed mentor actions (' + paragraphs + ' prose paragraphs, no flagged English-heavy passages), ' + brief + ' brief English actions, synchronized narration copies and explicit upgrade status. Editorial review still required.');
