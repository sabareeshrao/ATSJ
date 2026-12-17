# Required release checklist

Use this checklist for every new working day or curriculum revision. It is a contributor review gate, not an automatic test suite.

## Before authoring

- [ ] Read AGENTS.md, the latest repository head, day tracker, previous lesson and current code.
- [ ] Identify the new engineering objective and prerequisites; check prior topics and skills for semantic overlap.
- [ ] Select original interview questions not already introduced, or mark purposeful revision.
- [ ] Plan only substantive actions; eliminate file-opening-only steps and redundant narration.
- [ ] Identify the genuinely new information each communication will deliver.
- [ ] Identify new competencies versus existing competencies needing additional evidence.

## Before publishing

- [ ] Every replay event references a valid learning block; one action per normal step; no synthetic file-opening events.
- [ ] Day ranges are contiguous, counts equal actual events and catalogue entries, and stable lesson IDs are unique.
- [ ] No unnecessary duplicate titles, bodies, mentor explanations, question answers or checklist skills; review near-duplicates manually.
- [ ] Original question IDs and wording preserved; equivalent prompts grouped; question mappings point to correct days and steps.
- [ ] All communication arrivals have valid action steps and times; English only, no stale pop-ups.
- [ ] Skill IDs remain stable; evidence links resolve; learner ratings are not auto-assigned.
- [ ] Code and test outputs are actually verified, or clearly labelled unverified.
- [ ] Tracker, My Experience, day selector, typed day entry and interview-node display are intact.
- [ ] Run `node tests/day-navigation.cjs`; it must match all published days and actual replay ranges, verify latest-day dropdown and typed entry, day-end review links, and automatically support the next day. This check is also a Pages workflow gate.
- [ ] All data copies, archives, daily notes, progress totals and navigation links agree.
- [ ] Existing legacy bookmark migrations remain valid.
- [ ] Browser and mobile layouts tested where available; disclose anything not tested.

## After committing

- [ ] Re-fetch the commit and registries from main; confirm the intended update landed.
- [ ] Check Pages deployment status and live rendering where available; disclose pending or unavailable checks.
- [ ] Provide the current simulator link, day tracker and concise progress report.

## Concrete execution evidence (mandatory)

- [ ] Every execution step has command-by-command response data, including actual output, errors, exit/status and silent-command evidence.
- [ ] No generic expected-output placeholders or fabricated verification. Platform-specific examples are explicitly labeled and distinct from observed reference results.
- [ ] Mentor briefly explains the response and its impact on the next action (detailed interpretation deferred in project-first mode); successful, failing and corrected cases are visible and readable.
- [ ] All runtime, build, test, API, database and deployment steps include relevant concrete results; inspect terminal rendering for clipping.

## Beginner-first teaching gate

For project-first days (025 onward), defer the first two detailed mentor-only checks until the separate upgrade; retain the step granularity check and all executable evidence requirements. Each new mentor action should have a brief English explanation of the step and purpose.

- [ ] Every action explains its purpose, unfamiliar syntax, execution order, concrete behavior and next dependency at a beginner-accessible level.
- [ ] Commands explain executable names, flags, parameters, paths and responses; code explains new keywords, punctuation, expressions, data flow, control flow and common mistakes.
- [ ] Split complex implementations into meaningful logical stages when needed for understanding; do not impose an artificial low step count. Preserve link migrations and evidence. No file-opening-only steps.

## Mentor visual formatting

- [ ] Standalone commands and code examples use separate styled code blocks; inline syntax is distinguishable from explanatory text.
- [ ] Run `node tests/mentor-syntax.cjs` and `node tests/mentor-readability.cjs`; confirm code syntax colors remain readable, original code and plain-text output are preserved, and markup-like strings are displayed safely.
- [ ] Multiline code indentation, mentor font adjustment, scrolling and resizable window remain intact. No clipped commands, unformatted walls of text or unsafe HTML injection.

- [ ] Verify refresh resumes the current step from the canonical URL and after navigation from a deep link; verify legacy links, Back/Forward and stored-view fallback.

- [ ] Verify defect opening and closure evidence, red before closure, green at closure, reverse navigation, no future status leaks, no stale messages, and independent main-footer layout beside Connections. Confirm the communications pane stays hidden on every message-free step, including open and newly fixed defects.

## Roadmap maintenance

- [ ] Check the next objective against roadmap prerequisites and milestone scope; adjust provisional future day ranges when warranted.
- [ ] Record verified acceptance evidence and synchronize the roadmap registry and written view; do not auto-complete milestones based on day count.
- [ ] Verify live day/step/question/skill totals and stable milestone evidence links. Preserve the distinction between curriculum, product evidence and learner assessment.

## Mentor language and teaching-quality audit

- [ ] Preserve audited detailed Telugu-English notes for Days 001–024. From Day 025, inspect each brief English mentor note for step-specific purpose and concrete behavior; defer detailed Telugu teaching until the separate upgrade. Verify `mentorMode` and `mentorUpgrade` metadata and synchronized brief-English day list. Preserve actual outputs in the terminal/evidence.
- [ ] `node tests/mentor-language.cjs` passes for every published action; primary and demo mentor copies agree. The existing mentor-syntax test also runs this screen. A passing ratio screen does not replace editorial judgment.

## Accelerated curriculum gate (Day 052 onward)

- [ ] Read the actual main branch, latest published day, next assignment and 365-day roadmap; continue from the next unpublished day and preserve historical replay links.
- [ ] Select feature-oriented work linked to outstanding milestones and prerequisites; distinguish new competencies from reinforcement. Avoid isolated or repetitive daily tasks that do not advance the product.
- [ ] Combine related work into an efficient day without cutting substantive steps, interview coverage, independent practice, real command outputs, defect handling, regression testing or existing UI quality gates.
- [ ] Confirm the original 2,308-question inventory and all 13 phases and 55 milestone criteria, dependencies, IDs and historical evidence remain intact. No manufactured quotas or automatic mastery/verification.
- [ ] At each phase transition, audit every relevant acceptance criterion against actual evidence; record missing prerequisites and a corrective plan. If schedule compression would remove learning or verification, document and adjust future estimates instead of omitting work.
- [ ] Update the actual published-day registry, trackers, competency evidence, roadmap and versioned data consistently; report curriculum progression separately from technical acceptance and learner assessment.
