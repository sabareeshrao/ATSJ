# Packaged survey slice (Day 011)

This is the next evolution of the flat Day 001–010 project, not a second unrelated product. Historical src/ and fixtures/ are preserved for old lessons. Main sources use src/main/java/com/atsj/survey/{domain,service,cli}; tests use src/test/java. No build tool or real broker yet.

Domain owns validated metadata and value objects; service coordinates preparation and routing; cli invokes public APIs. RoutePolicy is package-private, behind RoutingService. RouteDecision is a local result, not evidence of an enqueued job.

Compile from career/project with a JDK; the actual reference compiler and outputs are in ../../day-011/VERIFICATION.md. Use a separate output tree (packaged/out) from the default-package lessons. Negative fixtures are deliberately excluded from normal compilation.

## Day 012 extension

Add error/SurveyInputException, ExternalIntakeService and IntakeDemo without altering Day 011 source. Recover per item only at CLI, preserve known parser cause, and return stable input error codes. Negative fixtures excluded from main compilation. See [actual reference evidence](../../day-012/VERIFICATION.md).

## Day 013 extension

Add SurveyRegistry and RegistryDemo, storing immutable AcceptedSurvey objects by exact ID in LinkedHashMap. Insert-only duplicate rejection, lookup and unmodifiable ordered snapshots; no persistence or update API yet. See [actual reference evidence](../../day-013/VERIFICATION.md).

## Day 017 build workflow

The previous manual compilation instructions remain historical. The current repeatable build starts from `career/project` using GNU Make, a POSIX shell and JDK 21. See [Makefile](../Makefile) and [execution evidence](../../day-017/VERIFICATION.md).

- `make test` (or just `make`): remove only generated `build/`, compile packaged production to `build/packaged/main`, compile packaged tests against that output to `build/packaged/test`, compile the historical flat source separately to `build/historical`, then run all configured test entry points.
- `make test-packaged` and `make test-historical`: run individual suites after a fresh compile. The explicit test lists must be updated when adding a new test main.
- `make demo`: run the committed mixed UTF-8 manifest with production classes only, from the correct working directory.
- `make clean`: delete only generated `build/`, not the source, fixtures or historical output roots. The new build root is ignored by Git.
- Compiler commands use JDK 21 source/target and explicit UTF-8. Linux reference has the JDK compiler module but no standalone javac; invoke `make test JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main'` there. A full JDK 21 normally uses `javac` directly. This Makefile assumes POSIX path/recipe semantics; native Windows execution is unverified. Use a suitable POSIX environment (e.g. WSL) if available.
- No external dependency resolution, JUnit, Maven, Gradle, packaged distribution or CI for the application yet.
