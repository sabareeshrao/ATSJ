# ATSJ — Overall product roadmap

[Interactive roadmap](https://sabareeshrao.github.io/ATSJ/roadmap/)

**Product:** Aerial survey and geospatial data management platform. A deployable full-stack system for registering surveys, validating metadata, managing imagery, routing and monitoring processing jobs, securing access and delivering reports.

This is a provisional engineering roadmap, not a commitment to dates or a claim of production readiness. Testing, security and documentation start early and continue throughout; later phases deepen them. Published curriculum, reference implementation and independently demonstrated learner skills are different measures.

## Accelerated 365-working-day schedule

Day 51 is the transition checkpoint. Published Days 001–051, replay IDs, source history, tests, question inventory and personal assessment data are unchanged. The remaining 314 day slots combine related tasks into longer integrated work sessions. All 13 phases, 55 milestone IDs, dependencies, criteria and verified evidence are retained. Core Java finishes provisionally on Day 55, then advanced Java and Spring Boot start earlier.

Compress calendar allocation, not acceptance criteria: integrate related changes, regression tests, interview questions and independent practice with the feature where they belong. Do not skip prerequisites, defect reproduction or verification; defer a date or expand the target if scope or independent practice needs more time. No promise of equivalent mastery or real employment experience. The 365-day estimate refers to working days, not necessarily one calendar year.

## Phase schedule

| Phase | Provisional days | Deliverable |
|---|---|---|
| P01 Core Java and domain modelling | 1–55 | A tested Java domain layer for survey metadata and processing decisions. |
| P02 Advanced Java and software design | 56–79 | Reusable services, storage contracts and maintainable processing components. |
| P03 Spring Boot and REST APIs | 80–114 | Runnable HTTP backend with documented survey endpoints. |
| P04 Database and persistence | 115–144 | Durable survey, asset and job metadata with migrations. |
| P05 React frontend and survey workspace | 145–174 | Browser UI for survey intake, search and inspection. |
| P06 Geospatial data and image processing | 175–210 | Imagery upload, spatial metadata and processing results. |
| P07 Security and access control | 211–230 | Authenticated, permission-aware application with protected assets. |
| P08 Messaging and distributed processing | 231–255 | Asynchronous processing jobs with observable lifecycle. |
| P09 AWS cloud infrastructure | 256–278 | Reproducible cloud environment with managed services. |
| P10 Docker and Kubernetes | 279–300 | Portable containerized application and controlled orchestration. |
| P11 CI/CD and release automation | 301–315 | Automated build, test and controlled release workflow. |
| P12 Observability and performance | 316–335 | Measurable reliability and documented operational limits. |
| P13 Final product integration and deployment | 336–365 | A demonstrable deployed aerial survey platform with a reproducible release and handover. |

## Milestone acceptance criteria

### P01 — Core Java and domain modelling

- [x] **M01 Validate survey metadata and numeric boundaries** — Reject invalid counts, byte sizes, coordinates, NaN and infinity; verify error codes and valid boundaries. [Day 3, step 40](https://sabareeshrao.github.io/ATSJ/#step=40&rv=5) ([evidence](career/day-003/VERIFICATION.md))
- [x] **M02 Process batches of survey records** — Preserve valid-record counts, rejection counts and first-invalid index; handle null, empty and invalid records. [Day 4, step 54](https://sabareeshrao.github.io/ATSJ/#step=54&rv=5) ([evidence](career/day-004/VERIFICATION.md)) [Day 5, step 68](https://sabareeshrao.github.io/ATSJ/#step=68&rv=5) ([evidence](career/day-005/VERIFICATION.md))
- [x] **M03 Enforce accepted-domain invariants** — Use private immutable state, controlled construction and tested accessors; reject invalid raw records. [Day 6, step 80](https://sabareeshrao.github.io/ATSJ/#step=80&rv=5) ([evidence](career/day-006/VERIFICATION.md))
- [x] **M04 Prepare typed submissions** — Support explicit defaults, varargs and controlled source categories; reject unknown external sources without breaking old callers. [Day 7, step 97](https://sabareeshrao.github.io/ATSJ/#step=97&rv=5) ([evidence](career/day-007/VERIFICATION.md)) [Day 8, step 111](https://sabareeshrao.github.io/ATSJ/#step=111&rv=5) ([evidence](career/day-008/VERIFICATION.md)) [Day 9, step 125](https://sabareeshrao.github.io/ATSJ/#step=125&rv=5) ([evidence](career/day-009/VERIFICATION.md))
- [x] **M05 Route surveys by category and priority** — Verify all enum routes, fall-through correction, exhaustive switch and the inclusive image-count threshold. These are local decisions, not queue operations. [Day 10, step 139](https://sabareeshrao.github.io/ATSJ/#step=139&rv=5) ([evidence](career/day-010/VERIFICATION.md))
- [x] **M06 Organize maintainable Java project** — Introduce packages, visibility boundaries, build tooling and documented source/test organization. [Day 011, Step 157](https://sabareeshrao.github.io/ATSJ/#step=157&rv=5): named packages, public facade, package-private boundary and source/test roots verified; formal build tooling pending at that checkpoint. [Day 17, step 264](https://sabareeshrao.github.io/ATSJ/#step=264&rv=5) ([evidence](career/day-017/VERIFICATION.md)): documented GNU Make local build, isolated source/test outputs, fail-fast test execution and repeatable cleanup verified. M06 scoped acceptance complete. [Day 18, step 279](https://sabareeshrao.github.io/ATSJ/#step=279&rv=5) ([evidence](career/day-018/VERIFICATION.md)): deepened with regression-gated executable JAR, actual launch and exact production class-set verification; milestone count unchanged. M11 dependency-managed build and automated quality gates remain planned.
- [x] **M07 Complete core domain behavior** — Cover collections, exceptions, interfaces, equality, file input and representative edge cases with repeatable automated tests. [Day 12, step 174](https://sabareeshrao.github.io/ATSJ/#step=174&rv=5) ([evidence](career/day-012/VERIFICATION.md)): checked error contract and per-item recovery verified. [Day 13, step 191](https://sabareeshrao.github.io/ATSJ/#step=191&rv=5) ([evidence](career/day-013/VERIFICATION.md)): typed in-memory insert-only registry, exact-ID lookup and ordered snapshots verified; interfaces, equality and file input remained at that checkpoint. [Day 14, step 207](https://sabareeshrao.github.io/ATSJ/#step=207&rv=5) ([evidence](career/day-014/VERIFICATION.md)): update-only replacement, value equality and consistent hashing verified; interfaces and file input remained at that checkpoint. [Day 15, step 223](https://sabareeshrao.github.io/ATSJ/#step=223&rv=5) ([evidence](career/day-015/VERIFICATION.md)): interface contract, read-only consumer and substitution with a test snapshot source verified; local file input remained at that checkpoint. [Day 16, step 244](https://sabareeshrao.github.io/ATSJ/#step=244&rv=5) ([evidence](career/day-016/VERIFICATION.md)): scoped UTF-8 TSV file input, per-row diagnostics, resource ownership and representative I/O edge cases verified. M07 defined criteria met; M06 tooling remained open at that checkpoint (verified Day 17); M08 and M09 remain planned pending phase prerequisites and full milestone acceptance. [Day 19, step 298](https://sabareeshrao.github.io/ATSJ/#step=298&rv=5) ([evidence](career/day-019/VERIFICATION.md)): deepened with reusable generic typed review pages, compatible producer lists, immutable bounded slices and 21 new checks. Milestone count unchanged. [Day 20, step 318](https://sabareeshrao.github.io/ATSJ/#step=318&rv=5) ([evidence](career/day-020/VERIFICATION.md)): deepened with safe metric ordering, generic comparison bounds, immutable sorted pages and 26 new checks. Milestone count unchanged. [Day 21, step 339](https://sabareeshrao.github.io/ATSJ/#step=339&rv=5) ([evidence](career/day-021/VERIFICATION.md)): deepened with verified lambda capture, composable predicates, immutable filtering before sorting/pagination and 36 new checks. Milestone count unchanged. [Day 22, step 360](https://sabareeshrao.github.io/ATSJ/#step=360&rv=5) ([evidence](career/day-022/VERIFICATION.md)): deepened with verified sequential stream lifecycle, ranked/first-match views, imperative parity and 34 new checks. Milestone count unchanged. [Day 23, step 382](https://sabareeshrao.github.io/ATSJ/#step=382&rv=5) ([evidence](career/day-023/VERIFICATION.md)): deepened with primitive stream numeric reports, exact overflow rejection, optional measurements, weighted ratio and 41 new checks. Milestone count unchanged. [Day 24, step 405](https://sabareeshrao.github.io/ATSJ/#step=405&rv=5) ([evidence](career/day-024/VERIFICATION.md)): deepened with lossless grouping, explicit partition contracts, composable checked summaries and 45 new checks. Milestone count unchanged. [Day 25, step 426](https://sabareeshrao.github.io/ATSJ/#step=426&rv=5) ([evidence](career/day-025/VERIFICATION.md)): deepened with strict ordered ID projection, explicit representative merge, lossless nested grouped IDs and 43 new checks. Milestone count unchanged. [Day 26, step 449](https://sabareeshrao.github.io/ATSJ/#step=449&rv=5) ([evidence](career/day-026/VERIFICATION.md)): deepened with explicit Optional absence, lazy eligible fallback and unchanged legacy API; 44 new checks. Milestone count unchanged. [Day 27, step 472](https://sabareeshrao.github.io/ATSJ/#step=472&rv=5) ([evidence](career/day-027/VERIFICATION.md)): deepened with validated record projections, compact defensive ownership and typed review results; 48 new checks. Milestone count unchanged. [Day 28, step 495](https://sabareeshrao.github.io/ATSJ/#step=495&rv=5) ([evidence](career/day-028/VERIFICATION.md)): deepened with sealed typed outcomes, exhaustive dispatch and selection compatibility; 46 new checks. Milestone count unchanged. [Day 29, step 516](https://sabareeshrao.github.io/ATSJ/#step=516&rv=5) ([evidence](career/day-029/VERIFICATION.md)): deepened with immutable completion timestamps, explicit zones and deterministic clock contracts; 41 new checks. Milestone count unchanged. [Day 30, step 538](https://sabareeshrao.github.io/ATSJ/#step=538&rv=5) ([evidence](career/day-030/VERIFICATION.md)): deepened with elapsed/calendar arithmetic, half-open regional date windows and immutable filtering; 45 new checks. Milestone count unchanged. [Day 31, step 560](https://sabareeshrao.github.io/ATSJ/#step=560&rv=5) ([evidence](career/day-031/VERIFICATION.md)): exact decimal rates, accumulated survey cost estimates and explicit final rounding; 43 new checks. Milestone count unchanged. [Day 32, step 582](https://sabareeshrao.github.io/ATSJ/#step=582&rv=5) ([evidence](career/day-032/VERIFICATION.md)): regex whole-field processing references, canonical formatting and independent local draft projection; 50 new checks. Milestone count unchanged. [Day 33, step 605](https://sabareeshrao.github.io/ATSJ/#step=605&rv=5) ([evidence](career/day-033/VERIFICATION.md)): composable arbitrary-precision inventory totals, checked primitive conversion, and legacy parity; 51 new checks. Milestone count unchanged. [Day 34, step 628](https://sabareeshrao.github.io/ATSJ/#step=628&rv=5) ([evidence](career/day-034/VERIFICATION.md)): independently owned plain-text inventory report, code-point display escapes and exact numeric totals; 41 new checks. Milestone count unchanged. [Day 35, step 651](https://sabareeshrao.github.io/ATSJ/#step=651&rv=5) ([evidence](career/day-035/VERIFICATION.md)): structured machine CSV with fixed schema, exact field quoting, explicit UTF-8 and independent round-trip checks; 39 new checks. Milestone count unchanged. [Day 36, step 670](https://sabareeshrao.github.io/ATSJ/#step=670&rv=5) ([evidence](career/day-036/VERIFICATION.md)): explicit UTF-8 file staging, no-clobber creation, opt-in atomic replacement and cleanup; 28 new checks. Milestone count unchanged. [Day 37, step 690](https://sabareeshrao.github.io/ATSJ/#step=690&rv=5) ([evidence](career/day-037/VERIFICATION.md)): incremental Writer CSV, shared staged publication, close-time failure safety and suppressed exceptions; 29 new checks. Milestone count unchanged. [Day 38, step 710](https://sabareeshrao.github.io/ATSJ/#step=710&rv=5) ([evidence](career/day-038/VERIFICATION.md)): layered ZIP stream ownership, central-directory completion, independent CRC and payload parity; 26 new checks. Milestone count unchanged. [Day 39, step 730](https://sabareeshrao.github.io/ATSJ/#step=730&rv=5) ([evidence](career/day-039/VERIFICATION.md)): streaming artifact SHA-256, canonical hex, independent digest parity and mutation rejection; 33 new checks. Milestone count unchanged. [Day 40, step 750](https://sabareeshrao.github.io/ATSJ/#step=750&rv=5) ([evidence](career/day-040/VERIFICATION.md)): coherent count/digest measurement, immutable receipts, explicit observation provenance and distinct comparison flags; 34 new checks. Milestone count unchanged. [Day 41, step 770](https://sabareeshrao.github.io/ATSJ/#step=770&rv=5) ([evidence](career/day-041/VERIFICATION.md)): versioned canonical receipt codec, reporting UTF-8 decoder, bounded parsing and separate staged receipt publication; 38 new checks. Milestone count unchanged. [Day 42, step 790](https://sabareeshrao.github.io/ATSJ/#step=790&rv=5) ([evidence](career/day-042/VERIFICATION.md)): ordered typed receipt batch isolation, stage-specific outcomes and independent summary reconciliation; 34 new checks. Milestone count unchanged. [Day 43, step 810](https://sabareeshrao.github.io/ATSJ/#step=810&rv=5) ([evidence](career/day-043/VERIFICATION.md)): bounded request parsing, path-policy diagnostics and independent physical-line summary reconciliation; 22 new checks. Milestone count unchanged. [Day 44, step 830](https://sabareeshrao.github.io/ATSJ/#step=830&rv=5) ([evidence](career/day-044/VERIFICATION.md)): immutable structured validation report, stable diagnostic codes and independent CSV readback; 35 new checks. Milestone count unchanged. [Day 45, step 850](https://sabareeshrao.github.io/ATSJ/#step=850&rv=5) ([evidence](career/day-045/VERIFICATION.md)): diagnostic-category aggregation, bounded worst-first priority queue and independent full-sort oracle; 41 new checks. Milestone count unchanged. [Day 46, step 870](https://sabareeshrao.github.io/ATSJ/#step=870&rv=5) ([evidence](career/day-046/VERIFICATION.md)): guarded work-item lifecycle, scoped key and chronological immutable decision history; 67 new checks. Milestone count unchanged. [Day 47, step 890](https://sabareeshrao.github.io/ATSJ/#step=890&rv=5) ([evidence](career/day-047/VERIFICATION.md)): ordered scoped-key session, expected revision and immutable staged batch application; 68 new checks. Milestone count unchanged. [Day 48, step 910](https://sabareeshrao.github.io/ATSJ/#step=910&rv=5) ([evidence](career/day-048/VERIFICATION.md)): zero-inclusive session state and revision summary, complete ordered audit CSV and no-clobber publication; 34 new checks. Milestone count unchanged. [Day 49, step 930](https://sabareeshrao.github.io/ATSJ/#step=930&rv=5) ([evidence](career/day-049/VERIFICATION.md)): bounded versioned decision-command file, canonical typed fields, complete parse gate and physical-line conflict mapping; 70 new checks. Milestone count unchanged. [Day 50, step 951](https://sabareeshrao.github.io/ATSJ/#step=951&rv=5) ([evidence](career/day-050/VERIFICATION.md)): canonical bounded local session snapshot, validated history reconstruction and revision-aware successor application; 50 new checks. Milestone count unchanged. [Day 51, step 972](https://sabareeshrao.github.io/ATSJ/#step=972&rv=5) ([evidence](career/day-051/VERIFICATION.md)): fingerprint-bound local single-batch snapshot lineage, exact metadata and prefix verification, no-clobber successor; 47 new checks. Milestone count unchanged. [Day 52, step 993](https://sabareeshrao.github.io/ATSJ/#step=993&rv=5) ([evidence](career/day-052/VERIFICATION.md)): complete tip-to-root anchored ancestry, bounded exact fingerprint resolution, partial-failure and maximum-depth verification; 39 new checks. Milestone count unchanged. [Day 53, step 1018](https://sabareeshrao.github.io/ATSJ/#step=1018&rv=5) ([evidence](career/day-053/VERIFICATION.md)): local end-to-end operator workflow, intake, guarded advancement, anchored inspection, verified audit and no-clobber; 27 new checks. Milestone count unchanged.

### P02 — Advanced Java and software design

- [ ] **M08 Build collection-based registries** — Register, find and update survey objects by stable ID; define duplicate handling and ordering.
- [ ] **M09 Separate domain and infrastructure** — Use interfaces, dependency inversion and appropriate patterns; unit tests run against test doubles.
- [ ] **M10 Implement file and concurrent processing foundations** — Read representative manifests safely; demonstrate bounded parallel work, error handling and resource cleanup.
- [ ] **M11 Establish build and quality automation** — Repeatable dependency-managed build, unit tests, static checks and documented local setup.

### P03 — Spring Boot and REST APIs

- [ ] **M12 Bootstrap Spring Boot service** — Start application from documented command; configuration and health endpoint work.
- [ ] **M13 Expose survey lifecycle endpoints** — Create, list, retrieve and update surveys with validated request/response contracts and appropriate HTTP statuses.
- [ ] **M14 Implement consistent API error handling** — Invalid inputs, missing resources and conflicts return stable error responses; integration tests verify them.
- [ ] **M15 Publish API documentation and contract tests** — Document endpoint schemas and example requests; automated tests cover successful and failed flows.

### P04 — Database and persistence

- [ ] **M16 Design relational data model** — Define keys, relationships, constraints and migrations for surveys, image metadata and jobs.
- [ ] **M17 Persist and query domain records** — Implement repository access, filtering, pagination and transactions; verify data survives restarts.
- [ ] **M18 Test persistence failures and integrity** — Exercise rollback, duplicate constraints, concurrent updates and database integration tests.
- [ ] **M19 Establish storage abstraction** — Separate imagery object references from relational metadata; test storage adapter behavior and failure cleanup.

### P05 — React frontend and survey workspace

- [ ] **M20 Create frontend application shell** — Provide navigation, accessible layout, reusable components and local development setup.
- [ ] **M21 Implement survey management screens** — Create, list, filter and inspect persisted surveys using actual backend endpoints.
- [ ] **M22 Handle API states and validation** — Show loading, errors, empty results and form validation with meaningful feedback.
- [ ] **M23 Verify end-to-end survey workflow** — Browser test covers creating and retrieving a survey; no reliance on mock-only success.

### P06 — Geospatial data and image processing

- [ ] **M24 Upload and retrieve imagery** — Store actual image objects, associate them with surveys, validate file types and size, verify retrieval.
- [ ] **M25 Extract and validate spatial metadata** — Read representative image/geospatial metadata; document coordinate reference systems and handle absent or invalid values.
- [ ] **M26 Display survey footprints and assets** — Render locations or footprints on a map with representative datasets and verify coordinate correctness.
- [ ] **M27 Execute a reproducible imagery processing workflow** — Run a bounded real image-processing task, store derived results and report errors; document supported formats and limits.

### P07 — Security and access control

- [ ] **M28 Implement authentication and account lifecycle** — Verify login, logout, token/session expiry and secure credential handling.
- [ ] **M29 Enforce authorization and ownership** — Role and resource-level checks prevent unauthorized reads, modifications and downloads.
- [ ] **M30 Protect upload and API boundaries** — Enforce size/type limits, input validation, secret management and abuse protections.
- [ ] **M31 Verify security and audit trails** — Test unauthorized and cross-account access; capture security-relevant events without exposing secrets.

### P08 — Messaging and distributed processing

- [ ] **M32 Create persistent job lifecycle** — Track queued, running, succeeded and failed jobs; enforce legal transitions.
- [ ] **M33 Connect processing workers and messaging** — Submit jobs to a broker and consume them; verify actual delivery and processing.
- [ ] **M34 Handle failure, retry and duplicate delivery** — Bound retries, make processing idempotent and expose dead-letter/recovery behavior.
- [ ] **M35 Surface job status and results** — API and UI display processing progress and errors; test end-to-end asynchronous workflow.

### P09 — AWS cloud infrastructure

- [ ] **M36 Provision network and IAM boundaries** — Define infrastructure as code, least-privilege roles and isolated network configuration.
- [ ] **M37 Integrate cloud object and data storage** — Verify S3 imagery operations and managed persistence with appropriate access and backup controls.
- [ ] **M38 Deploy backend and processing workloads** — Deploy chosen AWS compute and messaging services; capture health and job execution evidence.
- [ ] **M39 Document cost and recovery controls** — Budget limits, resource cleanup, backup restore and infrastructure teardown verified in a controlled environment.

### P10 — Docker and Kubernetes

- [ ] **M40 Build reproducible container images** — Run backend and worker containers with configuration, health checks and non-root execution.
- [ ] **M41 Compose local integrated environment** — Run application dependencies together with documented startup and cleanup.
- [ ] **M42 Deploy Kubernetes workloads** — Verify services, deployments, configuration and secrets in an appropriate test cluster.
- [ ] **M43 Validate scaling and rolling updates** — Test readiness, restart recovery, rollout and scaling behavior; document trade-offs versus managed AWS alternatives.

### P11 — CI/CD and release automation

- [ ] **M44 Automate build and test pipelines** — Run unit, integration and relevant frontend tests automatically on changes.
- [ ] **M45 Automate artifact and deployment stages** — Produce versioned artifacts; deploy to a controlled environment with approvals and recorded outputs.
- [ ] **M46 Verify release rollback and migration safety** — Exercise failed deployment recovery and compatible database changes.
- [ ] **M47 Enforce quality and security gates** — Required checks, dependency scans and release evidence prevent unverified promotion.

### P12 — Observability and performance

- [ ] **M48 Instrument application and jobs** — Capture structured logs, metrics and trace correlation without leaking sensitive data.
- [ ] **M49 Create monitoring and alerts** — Dashboard shows health, errors, job latency and backlog; test an alert and recovery.
- [ ] **M50 Measure and improve performance** — Run repeatable workload tests, identify bottlenecks and document before/after results.
- [ ] **M51 Exercise operational recovery** — Test failure scenarios, data restore, runbooks and resource/cost limits in the reference environment.

### P13 — Final product integration and deployment

- [ ] **M52 Complete the full survey workflow** — Authorized user creates survey, uploads real imagery, starts processing, monitors results and retrieves outputs through integrated UI.
- [ ] **M53 Deliver reporting and export** — Produce usable survey/job summaries and downloadable results with tested permissions.
- [ ] **M54 Pass release acceptance** — Run end-to-end, security, regression, recovery and deployment checks against a release candidate; record outstanding limitations.
- [ ] **M55 Publish final release and handover** — Provide reproducible setup, architecture, API/user documentation, demonstration, deployment evidence and cleanup instructions.

## Maintenance

`roadmap/plan.json` is the canonical provisional schedule and milestone registry. The interactive page calculates published day counts, step/question counts and phase progress from the live repository registries. Change milestone status only on concrete acceptance evidence, and synchronize this written view. Do not count a day as completed product functionality or mark learner mastery from reference execution. Revise future ranges when prerequisites or scope change; preserve milestone IDs and historical evidence. The 750-day estimate is not a quota.
