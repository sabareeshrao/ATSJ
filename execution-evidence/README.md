# Command response audit — Days 001–004

All 14 terminal/IDE execution checkpoints have concrete command-response records. Nine Java source files were copied from the repository and compiled using OpenJDK 21.0.12.1 on Linux. All runnable classes were executed; both intentional failures returned exit 1, the corrected run returned exit 0, 12 validation assertions and 9 batch assertions passed. Windows PowerShell directory listings, PATH selection and IntelliJ Run window are representative examples, not observed Windows/IDE output. The environment does not have PowerShell or IntelliJ. Reference Java outputs are actual Linux results. No learner execution is inferred.

See [commands.json](commands.json) for command, output, exit code, platform and verification flags. Browser rendering remains unverified.

## Day 005

Eight additional verified Linux commands, including one intentional null-dereference failure and ten passing regression assertions. [Actual outputs](../career/day-005/VERIFICATION.md).

## Day 006

Nine observed Linux command responses including one intentional private-field compile error, corrected accessor/import output, 12 new and 10 previous regression assertions. [Actual outputs](../career/day-006/VERIFICATION.md).

## Day 007

Fourteen observed Linux command responses, including two intentional compiler failures, corrected executions, seven overload-selection cases and 10 new plus 22 previous regression assertions. [Actual outputs](../career/day-007/VERIFICATION.md).

## Day 008

Thirteen Linux command responses, including one intentional compiler failure, its correction, seven varargs invocation cases, strict batch execution and 12 new plus 32 previous regression assertions. [Actual outputs](../career/day-008/VERIFICATION.md).

## Days 004–008 audit

[Supplemental actual loop execution](../career/day-004/LOOP_AUDIT_VERIFICATION.md) and [machine-readable evidence](day-004-supplement.json).

## Day 009

Twelve observed Linux command responses including the incompatible enum-argument diagnostic, corrected calls, 17 new and 44 previous assertions. [Actual outputs](../career/day-009/VERIFICATION.md).

## Day 010

Nine observed commands, one semantic failure and one compiler failure, verified corrections and 12 new assertions. Earlier full suites not rerun. [Evidence](../career/day-010/VERIFICATION.md).

## Day 011

Compiler module available (standalone javac executable absent); Linux OpenJDK 21.0.13.1. Two isolated compiler errors and verified public-client correction. Eleven new integration assertions plus 94 historical checks across all eight earlier test programs. [Actual outputs](../career/day-011/VERIFICATION.md).

## Day 012

18 observed Linux responses, two intentional failure reproductions, corrected mixed intake and 124 passing assertions (19 new, 105 prior). [Actual outputs](../career/day-012/VERIFICATION.md).

## Day 013

17 observed Linux responses, intentional duplicate-overwrite reproduction, corrected ordered registry and 145 passing assertions (21 new, 124 prior). [Actual outputs](../career/day-013/VERIFICATION.md).

## Day 014

19 observed Linux command responses, one pre-change equality failure, corrected update/equality executions and 177 passing assertions (32 new, 145 prior). [Actual outputs](../career/day-014/VERIFICATION.md).

## Day 015

18 observed Linux command responses, one pre-adaptation interface-type compile failure, corrected interface workflow, and 197 passing assertions (20 new, 177 prior). [Actual outputs](../career/day-015/VERIFICATION.md).

## Day 016

26 observed Linux command responses, one trailing-empty-field diagnostic failure corrected, actual mixed/empty/missing/wrong-header file responses, and 230 passing assertions (33 new, 197 prior). [Actual outputs](../career/day-016/VERIFICATION.md).

## Day 017

14 observed Linux command responses. Initial compiler flag failure and masked shell-loop test failure reproduced and corrected; actual clean build, all 230 regression assertions, parser probe, production-only demo and nine artifact checks passed. [Actual outputs](../career/day-017/VERIFICATION.md).

## Day 018

21 observed Linux command responses. Plain archive explicit classpath launch, missing Main-Class failure and corrected executable launch, failed test gating, 230 prior assertions, five archive checks, relative/absolute external input paths and CLI boundaries verified. [Actual outputs](../career/day-018/VERIFICATION.md).

## Day 019

14 observed Linux command responses. Invariant generic argument compile failure and producer wildcard correction, runtime class comparison, actual survey and diagnostic review, 21 new assertions (251 total), old and new JAR launches and 34 production classes verified. [Actual outputs](../career/day-019/VERIFICATION.md).

## Day 020

15 observed Linux command responses. Incorrect byte ranking and Long.compare correction, natural and custom sorted review pages, 26 new assertions (277 total), both JAR launches and 37 production classes verified. [Actual outputs](../career/day-020/VERIFICATION.md).

## Day 021

12 observed Linux command responses. Non-effectively-final lambda compiler failure and capture correction, actual filter-sort-page pipeline, 36 new assertions (313 total), three JAR launches and 40 production classes verified. [Actual outputs](../career/day-021/VERIFICATION.md).

## Day 022

14 observed Linux command responses. Consumed-stream runtime failure and fresh-pipeline correction, concrete lazy trace, stream review/loop parity, 34 new assertions (347 total), four JAR launches and 42 production classes verified. [Actual outputs](../career/day-022/VERIFICATION.md).

## Day 023

15 observed Linux command responses. Both primitive overflow failures reproduced, checked reduction fixed, matching counts and weighted reporting verified. 41 new checks (388 total), five JAR launches, exact45 production classes. [Actual outputs](../career/day-023/VERIFICATION.md).

## Day 024

16 observed Linux command responses. Duplicate-key toMap failure reproduced and groupingBy correction verified; real grouped and partitioned manifest reports reconcile. 45 new checks (433 total), six JAR launches, exact 48 production classes. [Actual outputs](../career/day-024/VERIFICATION.md).

## Day 025

18 observed Linux command responses. Incorrect first-wins representative reproduced and corrected. Strict index and grouped-ID manifest parity verified. 43 new checks (476 total), seven JAR launches, exact 50 production classes. [Actual outputs](../career/day-025/VERIFICATION.md).

## Day 026

24 observed Linux command responses. Optional.of(null) failure reproduced and corrected; present/fallback/empty selection and supplier evaluation verified. 44 new checks (520 total), eight JAR launches, exact 52 production classes. [Actual outputs](../career/day-026/VERIFICATION.md).

## Day 027

27 observed Linux command responses. Mutable record component alias reproduced and corrected; generated value semantics, typed selection and immutable ranking verified. 48 new checks (568 total), nine JAR launches, exact 56 production classes. [Actual outputs](../career/day-027/VERIFICATION.md).

## Day 028

28 observed Linux command responses. Unauthorized sealed subtype and incomplete switch diagnostics reproduced and corrected; typed outcome dispatch and Optional parity verified. 46 new checks (614 total), ten JAR launches, exact 62 production classes. [Actual outputs](../career/day-028/VERIFICATION.md).

## Day 029

28 observed Linux command responses. DST local timestamp collision reproduced and corrected; deterministic clock capture and existing selection parity verified. 41 new checks (655 total), eleven JAR launches, exact 65 production classes. [Actual outputs](../career/day-029/VERIFICATION.md).

## Day 030

29 observed Linux command responses. Inclusive boundary duplication reproduced and corrected; DST calendar windows, skipped date and immutable filtering verified. 45 new checks (700 total), twelve JAR launches, exact 68 production classes. [Actual outputs](../career/day-030/VERIFICATION.md).

## Day 031

28 observed Linux command responses. Premature rounding reproduced and corrected; exact image and decimal-GB pricing with final cent rounding verified. 43 new checks (743 total), thirteen JAR launches, exact 72 production classes. [Actual outputs](../career/day-031/VERIFICATION.md).

## Day 032

31 observed Linux command responses. Substring validation reproduced and corrected; strict date, ASCII shape, locale-stable references and immutable local drafts verified. 50 new checks (793 total), fourteen JAR launches, exact 75 production classes. [Actual outputs](../career/day-032/VERIFICATION.md).

## Day 033

30 observed Linux command responses. Unsafe exact-total narrowing reproduced and corrected; exact large aggregate counts, compositional invariants, and compatibility verified. 51 new checks (844 total), fifteen JAR launches, exact 78 production classes. [Actual outputs](../career/day-033/VERIFICATION.md).

## Day 034

34 observed Linux command responses. Shared builder leakage and raw ID multiline defects reproduced and corrected; independent immutable text and exact total parity verified. 41 new checks (885 total), sixteen JAR launches, exact 80 production classes. [Actual outputs](../career/day-034/VERIFICATION.md).

## Day 035

42 observed Linux command responses. Naive delimiter defect reproduced and corrected; independent Python parser verifies ten edge-case rows, four manifest exports and packaged output. 39 new checks (924 total), seventeen JAR launches, exact 82 production classes. [Actual outputs](../career/day-035/VERIFICATION.md).

## Day 036

44 observed Linux command responses. Default write truncation defect reproduced and corrected; independently parsed persisted outputs. 28 new checks (952 total), eighteen JAR launches, exact 85 production classes. [Actual outputs](../career/day-036/VERIFICATION.md).

## Day 037

47 observed Linux command responses. Premature buffered visibility reproduced and corrected; independent parser and byte parity verified. 29 new checks (981 total), nineteen JAR launches, exact 90 production classes. [Actual outputs](../career/day-037/VERIFICATION.md).

## Day 038

49 observed Linux command responses. Unfinished central directory defect reproduced and corrected; independent ZIP structure, CRC and CSV parity verified. 26 new checks (1007 total), twenty JAR launches, exact 94 production classes. [Actual outputs](../career/day-038/VERIFICATION.md).

## Day 039

55 observed Linux command responses. Size-only verification defect reproduced and corrected; independently calculated SHA-256 parity, mismatch rejection and known vectors verified. 33 new checks (1040 total), twenty-one JAR entry points, exact 97 production classes. [Actual outputs](../career/day-039/VERIFICATION.md).

## Day 040

62 observed Linux command responses. Split observation defect reproduced and corrected; coherent measurement and independent receipt field parity verified. 34 new checks (1074 total), twenty-two JAR entry points, exact 103 production classes. [Actual outputs](../career/day-040/VERIFICATION.md).

## Day 041

63 observed Linux command responses. Duplicate overwrite defect reproduced and corrected; independent canonical receipt round-trip and artifact parity verified. 38 new checks (1112 total), twenty-three JAR entry points, exact 105 production classes. [Actual outputs](../career/day-041/VERIFICATION.md).

## Day 042

68 observed Linux command responses. Fail-fast receipt defect reproduced and corrected; mixed, valid and empty batches independently reconciled. 34 new checks (1146 total), twenty-four JAR entry points, exact 114 production classes. [Actual outputs](../career/day-042/VERIFICATION.md).

## Day 043

77 observed Linux command responses. Lexical path escape reproduced and corrected; mixed, valid and empty manifests independently reconciled. 22 new checks (1168 total), twenty-five JAR entry points, exact 120 production classes. [Actual outputs](../career/day-043/VERIFICATION.md).

## Day 044

89 observed Linux command responses. Accepted-only report loss reproduced and corrected; mixed, valid and empty CSV reports independently reconciled. 35 new checks (1203 total), twenty-six JAR entry points, exact 127 production classes. [Actual outputs](../career/day-044/VERIFICATION.md).

## Day 045

99 observed Linux command responses. Premature cutoff defect reproduced and corrected; bounded and complete reviews independently reconciled. 41 new checks (1244 total), twenty-seven JAR entry points, exact 132 production classes. [Actual outputs](../career/day-045/VERIFICATION.md).

## Day 046

92 observed Linux command responses. Unchecked transition defect reproduced and corrected; valid state trace and immutable prior snapshot independently verified. 67 new checks (1311 total), twenty-eight JAR entry points, exact 139 production classes. [Actual outputs](../career/day-046/VERIFICATION.md).

## Day 047

123 observed Linux command responses. Partial application defect reproduced and corrected; typed rejected and successful snapshot traces independently verified. 68 new checks (1379 total), twenty-nine JAR entry points, exact 146 production classes. [Actual outputs](../career/day-047/VERIFICATION.md).

## Day 048

121 observed Linux command responses. Latest-only audit defect reproduced and corrected; exact accepted history, state and revision counts independently reconciled. 34 new checks (1413 total), thirty JAR entry points, exact 149 production classes. [Actual outputs](../career/day-048/VERIFICATION.md).

## Day 049

165 observed Linux command responses. Invalid-row filtering defect reproduced and corrected; complete input validation, physical diagnostics and immutable session outcomes independently verified. 70 new checks (1483 total), thirty-one JAR entry points, exact 165 production classes. [Actual outputs](../career/day-049/VERIFICATION.md).

## Day 050

170 observed Linux command responses. Claimed-state trust defect reproduced and corrected; canonical byte parity, validated restoration and revision-aware continuation independently verified. 50 new checks (1533 total), thirty-two JAR entry points, exact 170 production classes. [Actual outputs](../career/day-050/VERIFICATION.md).

## Day 051

166 observed Linux command responses. Revision-only parent substitution defect reproduced and corrected; independent whole-envelope SHA-256, exact payload/parent links, stale and substituted parent rejection, prefix mutation rejection and no-clobber verified. 47 new checks (1580 total), thirty-three JAR entry points, exact 175 production classes. [Actual outputs](../career/day-051/VERIFICATION.md).

## Day 052

36 observed Linux command responses. One-edge-only history gap and compiler import ambiguity reproduced; full lineage verification and typed failure diagnostics pass. 39 new checks (1619 total); 128-edge hard-limit acceptance and exact 182 production classes with packaged CLI parity. [Actual outputs](../career/day-052/VERIFICATION.md).

## Day 053

54 observed Linux command responses. Integrated operator workflow accepts verified intake and two decision batches, rejects incomplete ancestry and command failures, and exports four verified audit rows. 27 new checks (1646 total), packaged CLI and exact 190 production classes. [Actual outputs](../career/day-053/VERIFICATION.md).

## Day 054

22 actual Linux command responses. Seven milestone evidence checks, 1,646 existing Java assertions, 190 production classes, two independent workspaces, intentionally missing marker and guarded rerun. [Actual outputs](../career/day-054/VERIFICATION.md).

## Day 055

8 observed Linux command responses: clean package and seven acceptance checks, two real handover evidence defects reproduced and corrected, 286-file exact source baseline, and two rejected phase gate probes. [Actual outputs](../career/day-055/VERIFICATION.md).

## Day 056

Four observed Linux command responses: naive loop fails with a partial prefix; full package runs 51 mains and 1,682 checks; 36 focused checks and external production archive consumer pass. [Actual outputs](../career/day-056/VERIFICATION.md).

## Day 057

Five observed Linux command responses: premature per-item call fixture exits 1; clean package runs 52 mains and 1,720 checks; application compiles without storage adapter, 38 focused checks and external archived consumer pass. [Actual outputs](../career/day-057/VERIFICATION.md).

## Day 058

Four observed Linux command responses: completion-order fixture exits 1; clean package runs 53 mains and 1,759 checks; 39 focused checks and independent JAR consumer pass. [Actual outputs](../career/day-058/VERIFICATION.md).

## Day 059

Actual Maven version and model validate, failed direct Maven resolution and interrupted partial fetch, missing-registry negative probe and parity, 53-main Make package, trimmed compiler error and 47-case JUnit console verification, independent Make JAR consumer. Full Maven verify not observed locally. [Actual outputs](../career/day-059/VERIFICATION.md).

## Day 060

Recovered Day 59 full hosted Maven success; strict compiler warning failure and corrected regression, corrupt and valid Maven archives, hosted strict Make and Maven, exact archive boundary and byte-identical offline clean repeat. [Actual outputs](../career/day-060/VERIFICATION.md).

## Day 061

Original single-owner concurrent lost-publication failure, corrected 15 named checks, exact test inventory parity, strict Make and JUnit regression, independent Make archive CLI and hosted full Maven/offline repeat with byte-identical artifacts. [Actual outputs](../career/day-061/VERIFICATION.md).

## Day 062

Original stale-intention failure, 39 corrected focused checks, strict Make and JUnit regression, independent archive CLI and hosted full Maven/offline repeat with byte-identical artifacts. [Actual outputs](../career/day-062/VERIFICATION.md).

## Day 063

Original stale-intake gap, 35 corrected focused checks, strict Make and JUnit regression, independent archive CLI and hosted full Maven/offline repeat with byte-identical artifacts. [Actual outputs](../career/day-063/VERIFICATION.md).

## Day 064

Original unsafe lost-acknowledgement consumer, 52 corrected focused checks with exact receipt output, strict Make and JUnit regression, archive CLI and hosted full Maven/offline repeat with byte-identical artifacts. [Actual outputs](../career/day-064/VERIFICATION.md).

## Day 065

Focused source/fixture failure and correction, initial Make test discovery failure, 27 focused checks, local strict Make and independent JUnit, exact archive compatibility and twelve isolated packaged CLI executions. [Actual outputs](../career/day-065/VERIFICATION.md).

## Day 066

Day 65 packaged baseline against new invalid-configuration requirement, 50 new focused checks and 27 prior CLI checks, strict Make and JUnit, exact archive and 10 startup plus 12 prior packaged process cases. [Actual outputs](../career/day-066/VERIFICATION.md).

## Day 067

Day 66 raw request baseline, 28 new focused checks and 129 existing focused checks, strict Make and JUnit, exact legacy archive and 12 prior operator plus 10 startup process cases. [Actual outputs](../career/day-067/VERIFICATION.md).
