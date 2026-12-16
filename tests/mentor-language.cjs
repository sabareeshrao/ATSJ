// Regression screen for English-dominant mentor prose; not a substitute for editorial review.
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
let paragraphs = 0;
for (const [id, narration] of Object.entries(blocks)) {
  assert(demo[id], 'Missing demo ' + id);
  assert.equal(narration, demo[id].te, 'Unsynchronized mentor copy ' + id);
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
console.log('PASS: ' + Object.keys(blocks).length + ' mentor actions, ' + paragraphs + ' prose paragraphs screened; no flagged English-heavy paragraphs, both narration copies synchronized. Editorial review still required.');
