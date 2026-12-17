# M11 acceptance — verified scoped reference

| Original criterion | Actual evidence |
|---|---|
| Repeatable dependency-managed build | Day 59 hosted full Maven clean verify succeeded. Day 60 quality-code commit 1842119ec8a7b3dce406cbbf80514c18bf57a5b7: pinned Maven 3.9.9/full JDK 21; first online clean verify and second offline clean verify both BUILD SUCCESS. Exact SHA-256 equality plus cmp byte identity. |
| Unit tests | Hosted Surefire 47 cases, 0 failures, 0 errors, 0 skipped in each build (45 bridged legacy mains + two native methods). Independent strict Make and local console retain 53 mains, 1,759 existing main-based checks; do not double-count. |
| Static checks | Four serial compiler warnings reproduced with -Xlint:all -Werror. Four explicit serial version declarations; strict local source/target checks passed, hosted Maven production and test compilation with --release 21 and warnings-as-errors passed. Hosted strict Make includes historical exercises. |
| Documented local setup | Pinned distribution SHA-512 bootstrap and deliberate corruption rejection; full JDK/Maven version gate; documented commands, archive and repeatability checks in [quality-build.md](quality-build.md). |

Exact Maven production class set: 220, only expected metadata, main class and CLI verified with 11 attempted, 4 accepted, 7 rejected, 37 total images. The two clean builds produced SHA-256 d5c3b105817a2228b9e5229b5206df44d137f177610cfa1a67bd5ebf2e0cf5c8.

[Hosted quality run](https://github.com/sabareeshrao/ATSJ/actions/runs/50159069508) · [Actual outputs](VERIFICATION.md).

M11 verified for the scoped build reference. Repeatability is within the tested toolchain and inputs; not a cross-platform guarantee, full static/security audit, production readiness, code coverage or learner mastery. JDK feature version is fixed; patch version may change. CI emitted a Node 20 action deprecation warning at the earlier checkpoint; upgrade workflow action versions in future maintenance rather than conflate with Java acceptance. All phases and milestone criteria retained; P02 remains scheduled through Day 79.
