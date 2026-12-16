# Mentor language audit — Days 001–024

## Finding and repair

Baseline main: `7fbd7e2f829cc129eb8467a9ffbd6248cddfcc77`. The reported Day 22 (D022-A11, replay step 354) displayed a long English-heavy explanation. The text existed in the narration dataset; it was not a font, translator or browser rendering defect. The scan covered all 409 mentor actions. It identified 418 English-dominant prose passages in 226 actions; subsequent review also addressed 11 shorter English-only passages. Rewritten actions span 23 days; Day 005 had no flagged narrative. The report is a language screen followed by targeted editorial correction, not a claim that a numeric heuristic alone proves conversational quality.

- The Day 22 passage now explains the ID projection, snapshot, selection predicate, ranking and page metadata in Telugu-script sentence structure, with the Java expression in a separate syntax-highlightable block.
- Reviewed and rewrote flagged passages with a second language pass to address terse or English-dominant phrasing, keeping technical terms in English. Removed some duplicated prose; no change to lesson/action counts.
- Synchronized both mentor narration datasets. All 552 original fenced code/terminal blocks remain byte-for-byte in their original action and order; added one fenced Java example for D022-A11. Source, recorded results and execution evidence remain separate and untouched.
- No changes to the replay coordinates, project Java files, original question inventory or mappings, experience registry, communication contents, defect lifecycles, progress totals, mentor font controls or color palette.

## Verification

- `node tests/mentor-language.cjs`: all 409 actions and 1,185 prose paragraphs screened, no flagged English-dominant paragraphs, matching narration copies.
- Existing day-navigation and communication checks passed all 24 days and 409 steps, including defect lifecycle, quiet-panel behavior, and typed day routing.
- Existing mentor syntax/readability tests passed: 601 detected snippets, literal and Unicode handling, dark palette and contrast, desktop/mobile CSS sizing and stored preferences. All explicit output fences stayed unchanged. The snippet count includes heuristic detection of inline/implicit snippets and is not an action count.
- Clean package/re-execution on Linux / JDK 21: 433 assertions plus parser probe; all six JAR entry points, exact 48 production classes, no extra payload.
- New language screen integrated into the existing Pages syntax test and contributor rules. Its thresholds identify conspicuous English-heavy prose, not a measure of learner mastery, translation quality or word count. Manual editorial checks are still required. Native Windows/IDE and actual mobile rendering were not exercised.

## Continuity

Current 24 published days, 409 steps, 224 of 2,308 original questions introduced, 106 competencies and 191 communication entries remain unchanged. Cache version 43 refreshes the edited narration. Existing replay version remains 5.

**Scope update, Day 025:** The audit above remains the historical Days 001–024 baseline. New days use brief English notes by explicit user direction during project-first development. Detailed narration is deferred; the regression test checks each day’s recorded mentor mode instead of misclassifying intentional English notes as defects.
