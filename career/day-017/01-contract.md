# Repeatable project build and test contract

- Build from career/project with GNU Make, a POSIX shell and JDK 21. No external dependencies, Maven or Gradle in this slice.
- Fresh outputs: build/packaged/main, build/packaged/test, build/historical; compile production first, tests against production, historical code separately.
- Explicit UTF-8 and Java 21 target; include only normal source roots, exclude negative fixtures and generated output.
- make test is the default; all 14 assertion-test entry points (230 assertions) plus the corrected parser probe must succeed.
- A missing or failing test must fail the entire target immediately. Do not accept a later success as proof all earlier tests passed.
- make demo runs the existing manifest fixture using only production classes. make clean removes generated build/ only.
- No application-source rewrite or learner mastery claim. Build tooling is local and offline; dependency management, distribution and pipeline automation remain later milestones.
