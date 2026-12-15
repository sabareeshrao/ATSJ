# Day 017 handover

- Makefile default test target clean-builds 31 packaged production, 7 packaged tests and 45 historical Java sources into isolated directories. Test command executes 14 assertion-test entry points (230 assertions) and one parser probe.
- Initial --release 21 failed in the reference modular compiler environment; ct.sym was absent. Source/target 21 using the actual JDK 21 and explicit UTF-8 compiled successfully; this is not a cross-release API compatibility promise.
- Initial packaged shell loop returned success despite a missing class; corrected set -e target returns make exit 2 and does not reach the later parser probe. Full configured test pass exits 0.
- Clean rebuild checks verified isolated class outputs, stale marker removal, generated-tree removal and source/fixture retention. Production-only demo retained 11 attempted, four accepted, seven rejected, 37 images.
- P01/M06 build tooling and documented package/source/test layout now verified within scope; M11 dependency-managed automation remains planned, no Maven/Gradle or pipeline claim.
- Next: jar packaging, application launch and classpath/resource boundaries. Learner assessment pending.
