# ATSJ repository instructions

These rules apply to every new working day, revision, audit and contributor. Read this file, the latest day registry, the competency registry and the existing replay before planning or modifying the project. The repository is the source of truth; do not rely on a previous chat's progress report.

## 1. Mandatory anti-redundancy rules

- One replay step per substantive engineering action. Open or create the relevant file automatically as part of that action. Do not add a separate file-opening, file-selection, or navigation-only step.
- Every step must introduce a new concept, meaningful code change, command execution, verification, defect investigation, engineering decision, or useful professional interaction. Do not inflate action or day counts.
- Explain a concept fully at its first appropriate occurrence. Later steps should briefly connect to that concept and focus on a genuinely new application, edge case, trade-off, integration or debugging problem.
- Review the prior days, lesson titles, mentor narration, code, questions and competencies before adding a day. Check semantic overlap, not only exact duplicate text.
- Preserve distinct engineering stages such as implementation, execution, defect reproduction, correction and regression testing when each adds evidence or understanding. Do not merge merely to reduce counts.
- Avoid repetitive filler in mentor narration, requirements, status updates, tests and summaries. Do not create artificial notes or files solely to manufacture more steps.
- Do not treat the provisional 365-working-day curriculum as a quota. Combine related future engineering work, but retain all milestone criteria, the original question inventory, concrete evidence, meaningful learning actions and independent practice. Extend or shorten the plan according to real learning requirements; never omit prerequisites or quality gates to meet the target.

## 2. Interview questions

- Preserve the original 2,308-question inventory, wording, IDs and source metadata. Never invent or silently delete original questions.
- Introduce questions at the actual relevant engineering action, after prerequisites are established. Never force a daily question quota.
- Group truly equivalent prompts under one shared answer while retaining each original ID and wording in the searchable registry and mappings. Maintain interview/equivalent-prompts.json. Related but distinct questions need distinct explanations.
- Revisit introduced questions as revision or application, not new coverage. Distinguish introduced from independently verified; never infer learner mastery from replay completion.
- Clicking a question-linked coordinate must reveal its questions and answers; keep the first answer expanded and related variants together.

## 3. Mentor and professional communications

- Mentor explanations for Days 001–024: preserve the audited, detailed natural Telugu-English narration. **From Day 025 onward, project-first mode:** only a brief, step-specific English explanation (normally one or two sentences) of what is happening and why. Detailed explanations are deferred to a dedicated mentor-upgrade pass. Record each day as `mentorMode: "brief-en"`, `mentorUpgrade: "pending"` in training-days.json and add the day to mentor-te.js `briefEnglishDays`. When a day is upgraded at the user’s direction, set `mentorMode: "detailed-te"`, `mentorUpgrade: "completed"` and remove it from briefEnglishDays. Keep both narration copies synchronized.
- Professional communications and interview answers: English only.
- Keep the recurring engineering team and consistent responsibilities. Teams, Outlook and meetings must each contribute distinct information: requirements, clarification, feedback, defects, decisions or handover evidence.
- Show communications only at the exact arrival step. Hide the panel on quiet steps; do not display stale messages. Group simultaneous arrivals and retain the separate repository archive. Do not send actual external messages.
- Maintain the project as an independent engineering learning journey. Do not claim real employment, production access or learner accomplishments that have not been demonstrated.

## 4. Personal experience and UI

- Keep the existing split-screen workspace, coordinate map, software-specific editor/terminal, and movable adjustable mentor and communication windows.
- My Experience must be checklist-first: light, colorful, compact, grouped by day, with actual checkboxes and a simple progress bar. No oversized metric boxes, unnecessary charts or excessive text.
- Reuse stable competency IDs. When a later task practices an existing skill, link new evidence or increase depth instead of creating another equivalent checklist item. Introduce a separate competency only for a genuinely distinct ability.
- Never mark a skill mastered automatically. Preserve browser-local assessments and the storage key atsj.personal-experience.v1.
- Keep the Tracker concise, with direct clickable steps and separate searchable interview questions. Keep My Experience beside Tracker and the day-end review shortcut.
- All three pages must support typed day-number navigation (Enter or Go) as well as the dropdown. Validate against actually published days; support future days without hardcoding a maximum.
- The main working-day menu must derive its registry from the published replay phases and demo events; never maintain a separate hardcoded `ATSJ_DAYS` array. Validate against `training-days.json` with `node tests/day-navigation.cjs` before release. Tracker and My Experience must request fresh day data.

## 5. Replay and data integrity

- Current replay version: 5. Normal events are substantive block IDs, not synthetic file-opening events. Keep block IDs, lesson IDs, paths and old link migrations stable.
- Current links use #step=N&rv=5 (or a stable lesson ID). Retain the historical version 4 mapping so older links resolve to the same action. Do not overwrite the old 112-step legacy sequence.
- Synchronize project-data.js events/phases/topics, source-01.js, mentor-te.js, terminal-data.js, tool-demo.js, demo-catalog.json, training-days.json, interview mappings/status/day records, communications datasets/archives, experience/skills.json and written trackers.
- Tracker navigation is derived from demo-catalog.json. Update tracker/steps.json if retained as a compatibility artifact.
- Each published day must have actual action and replay counts, exact step range, communication times, question counts, evidence links, independent exercises and next assignment. Keep existing Java source history intact.
- Compile and execute runnable reference code and regression tests. Record actual outputs and environment. Label Windows/IDE replay separately from verified execution. Do not claim browser testing, deployment success or learner verification without evidence.

## 6. Required release process

Before every day or change, follow [the release checklist](RELEASE_CHECKLIST.md). Resolve failures before publishing where feasible; otherwise explicitly disclose the blocker and do not mark unverified work verified. Check the current main branch and commit against its actual head; verify the resulting commit and tracker after publication. Provide direct page links, concise progress totals, and any remaining verification limitations.

The historical [redundancy audit](REDUNDANCY_AUDIT.md) records why these rules were introduced: 112 replay events were reduced to 56 meaningful actions without deleting learning content.

## 7. Mandatory concrete execution evidence — no placeholders

- Every executable command, build, test, API request, UI action with an observable result, database query or deployment operation must show its actual response, not a generic description of what should happen. Show input, stdout/stderr, relevant exit code/status, observable state and interpretation. Successful silent commands must explicitly state no output and show independently checked evidence such as exit 0 or a resulting file.
- Reproduce failing commands, include real error text and show the corrected command and its concrete result. For HTTP, include status and relevant body; for SQL, actual rows; for build/test, counts and failures; for UI, actual observable state or a clearly marked representative example when live execution is unavailable.
- Never fabricate observed output. Execute reference commands and retain captured evidence; where platform or software is unavailable, present an explicitly labeled representative response and a real equivalent reference where possible. Do not claim an illustrative Windows or IDE example was executed.
- Do not use placeholders such as "Expected: identify versions", "command succeeds", "same output", "verify result", or "complete locally" as substitutes for response data. If results are genuinely unavailable, mark the action unverified and state the missing evidence. Do not inflate learner progress.
- Mentor briefly explains what each important response proves, including failures and corrections, in project-first mode; detailed interpretation is deferred. Keep all concrete command responses and exit codes in the terminal, demo responses and evidence archive. Keep visible output readable, wrapped or horizontally scrollable, with command-response pairs and no clipped text. Preserve actual output and provenance in tool-demo.js responses and terminal-data.js.

## 8. Beginner-first step granularity and deferred detailed syntax instruction

**Project-first override from Day 025:** preserve the existing meaningful engineering granularity and executable evidence. The detailed syntax-teaching and narration requirements below apply when the deferred mentor upgrade is requested, not to the brief English notes used while building the project.

- Assume no prior knowledge of newly introduced syntax, tools, commands, parameters, operators, data types or code structure. Explain each unfamiliar keyword, symbol, argument, modifier and expression in context, including its role, execution order, state changes and actual observable response.
- Mentor must connect why this action is necessary, how to read the exact code or command, what it does, how to interpret the output, common mistakes and what the next action depends on. Use natural modern Telugu-English in Telugu script, not terse summaries. Use clear paragraphs and worked traces; no artificial word quotas.
- The anti-redundancy rule is not a step limit. Add more genuine learning/build steps whenever splitting a complex action into logical, independently understandable stages improves clarity. Do not squeeze a full class or difficult feature into one unexplained block to minimize counts. Opening files alone and repeating explanations are still not learning steps. Preserve prior links and evidence when refining granularity.
- Distinguish executable code, comments, illustrative snippets, expected predictions and observed execution. Never assume the learner knows how to read unfamiliar code. Explain new syntax fully the first time, then reinforce it through new applications rather than repeating definitions.

## 9. Mentor presentation format

- Render standalone commands and code snippets in separate dark, rounded, readable monospace code blocks; explanatory Telugu text remains normal paragraphs. Use inline code styling for embedded identifiers, expressions and keywords. Preserve multiline code indentation and allow wrapping/scrolling within the resizable pane. Do not present the whole narration as one unformatted text dump. New narration may use fenced code blocks and inline backticks; render safely as text, never injected HTML. Keep existing mentor font controls and scroll behavior. Use high-contrast syntax colors within Java code blocks and inline code (keywords, types, methods, literals, numbers, comments and operators). Preserve explicit plain-text output and original snippet text; never interpret narration as HTML.

## 10. Refresh-safe replay links

- The canonical simulator entry is https://sabareeshrao.github.io/ATSJ/. Each replay navigation must update the URL to the current step and replay version, and save the view. Refresh restores the current action rather than the original entry link. Explicit deep links take precedence over unrelated saved state; matching saved state preserves the view. Keep legacy migration and back/forward navigation intact.

## 11. Bug lifecycle in engineering communications

- Every reproduced defect or intentional negative fixture must have a stable ID, opening step and verified closure step (or null if unresolved), with exact execution evidence. Red BUG · NOT FIXED until verified; green FIXED only at/after successful correction evidence. Never mark fixed from source edits alone. Status is derived from replay position, never the latest global state. Show chips independently in the main replay footer immediately beside Connections. Never open the Engineering Communications window for bug status alone; it appears only for messages arriving at the exact current step, and closes on quiet steps. Same-step failure and correction are shown as fixed at the end of that step; future steps should separate reproduction and correction when meaningful. Expected validation rejections are not defects.

## 12. Overall product roadmap

- Read `roadmap/plan.json` and `PRODUCT_ROADMAP.md` before planning a new day. Map each new day's objective to the relevant milestone(s), respecting prerequisites; don't force the schedule or question counts.
- Maintain stable phase and milestone IDs, contiguous provisional day ranges, explicit dependencies, acceptance criteria and evidence links. Update milestone status only when the defined criteria have been demonstrated with actual execution or other appropriate evidence. Keep `PRODUCT_ROADMAP.md` synchronized with the registry. Preserve prior evidence and explain changes to future day estimates. Testing, security and documentation are cross-cutting, not postponed until their dedicated phases.
- The roadmap must derive published-day, step, question and skill counts from existing registries, not manual duplicate totals. Verified milestones are unweighted acceptance items, not a percentage of product effort or learner mastery. Never automatically mark milestones verified because their planned day range has elapsed.

## 13. Mentor language quality gate

**Project-first override from Day 025:** the language gate remains strict for audited Days 001–024. For explicitly deferred days, require a brief English note per action, synchronized copies, no long pasted command outputs, and pending upgrade metadata. Actual output remains in the terminal. Detailed upgraded days return to the Telugu quality gate.

- For detailed Telugu mentor days, every explanatory paragraph must use natural conversational Telugu sentence structure in Telugu script; keep Java identifiers, technical terminology, commands, exact English compiler messages and actual outputs in their original form. Introduce technical terms in context and connect the previous action, purpose, execution and observed result. Avoid telegraphic lists of English fragments.
- Review both `mentor-te.js` and the matching `tool-demo.js` narration, and keep them identical. Put standalone code and diagnostic output in fenced blocks; use inline code for identifiers where appropriate. Do not translate or invent observed outputs, original interview wording or English-only professional communications.
- Run `node tests/mentor-language.cjs` and the syntax/readability tests before every release. The language test is a conservative regression screen, not a measure of teaching quality or a Telugu word quota; manual editorial review remains mandatory. It runs automatically from the existing mentor syntax gate in Pages publishing. See [the Days 1–24 audit](MENTOR_LANGUAGE_AUDIT.md).

## 14. Accelerated 365-working-day delivery — mandatory from Day 052

- The user chose a provisional 365-working-day curriculum, replacing 750 days. Use `roadmap/plan.json` as the authoritative schedule. Preserve published Days 001–051, their step IDs, bookmarks, evidence, mentor content and assessments. When asked to "proceed" or "next day", inspect main and continue from the latest published day plus one; do not restart, skip ahead, or revert the target to 750.
- Compress time and redundant instruction, **not engineering scope**. Preserve all 13 phases and 55 milestone acceptance criteria, dependencies and evidence. Combine related implementation, integration, testing and review into coherent feature-oriented days rather than treating each minor Java concept as a separate day. Prefer vertical slices of the product instead of adding dozens of isolated utilities without a demonstrated product need.
- At the start of each day, inspect the previous handover, current code, published competencies, interview mappings and outstanding milestone criteria; identify what new technical capability the day delivers and how it contributes to the next phase. Prioritize closing prerequisites and moving towards an end-to-end working product. Reuse previously verified building blocks instead of reimplementing them. Core Java is provisionally complete by Day 055; transition to advanced Java on Day 056 and Spring Boot on Day 080 if prerequisites are satisfied.
- Combine closely related requirements, useful design decisions, implementation, real execution, failure reproduction, bug fixes, regression tests, interview application and independent practice within the same day when appropriate. Keep one replay step per meaningful action; never merge distinct learning or verification stages just to reduce the count. There is no fixed number of actions, classes, tests, questions or communications per day.
- Preserve the complete 2,308-question original inventory and all mappings. Introduce relevant prompts at the work that demonstrates their answers; group equivalent prompts without losing original IDs or wording, and keep genuinely distinct prompts separate. Do not equate coverage with independent learner mastery or force a daily question quota. Include focused retrieval, debugging and independent exercises in the relevant feature days.
- Maintain the existing split-screen, coordinate navigation, software-specific themes, brief English mentor mode (until requested detailed upgrade), actual terminal responses, exact-arrival English communications, independent bug status, searchable tracker and checklist-first My Experience. Do not sacrifice usability, accessibility or test evidence for schedule compression.
- At each phase boundary, compare completed acceptance criteria and executable evidence against **every** relevant milestone, identify gaps and verify prerequisites for the next phase. Carry legitimate unresolved work forward explicitly; do not mark a milestone complete because its day range ended. If scope, verification or practice cannot reasonably fit, propose and document a justified adjustment to future day ranges rather than silently drop coverage. Keep the user informed about trade-offs.
- The final deliverable remains a full-stack aerial survey and geospatial data platform, covering Java, Spring Boot, persistence, React, GIS/image processing, security, distributed processing, AWS, containers/orchestration, CI/CD, observability and final integration/release. Verify each applicable milestone and retain reproducible handover evidence. No claim of equivalent real employment experience, guaranteed mastery, or production readiness without evidence.
