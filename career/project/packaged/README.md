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

## Day 018 executable artifact

From `career/project`, with JDK 21 and GNU Make in a POSIX environment:

- `make package` runs the complete clean regression target first, then packages only `build/packaged/main` into `build/dist/atsj-manifest.jar`. The executable manifest names `com.atsj.survey.cli.ManifestImportDemo`. A failing test stops before packaging; clean removes any previous generated artifact.
- `java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv` executes the CLI. Pass an absolute external input path when launching from a different working directory. The JAR does not embed user-supplied manifests, fixture TSVs, test classes, Java sources or the historical class root.
- Inspect with `jar --list --file build/dist/atsj-manifest.jar`; optionally inspect META-INF/MANIFEST.MF using `unzip -p`. A JAR without Main-Class can still run using `java -cp <jar> <fully-qualified-main> <file>`, but not `java -jar`.
- The modular Linux reference lacks standalone javac and jar launchers: `make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'`. Full JDK 21 normally supplies both launchers. GNU Make and POSIX shell are required; native Windows launch not verified.
- Generated build/ is ignored by Git. This is a local runnable archive, not an installer, signed release, byte-for-byte reproducible artifact or deployed service. No dependency manager or Spring Boot runtime yet.

[Day 018 actual build, archive and launch evidence](../../day-018/VERIFICATION.md).

## Day 019 reusable type-safe review pages

`com.atsj.survey.util.Page<T>` exposes immutable shallow page slices of a typed source list. The static factory accepts `List<? extends T>` (producer), zero-based offset in [0,total] and a positive limit. It uses bounded arithmetic and a copied selected list, rejects invalid bounds/null source and selected null elements, and maintains total/next-offset metadata. It is local list pagination, not concurrency-safe database pagination.

Run the new review demonstration after clean compile from career/project:
`java -cp build/packaged/main com.atsj.survey.cli.SurveyReviewDemo packaged/fixtures/manifest/mixed.tsv`.
It pages the existing accepted-survey snapshot and the existing manifest diagnostic outcomes independently, without mutating the store. The original executable JAR entry point remains ManifestImportDemo; the review demo can also be invoked via `java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.SurveyReviewDemo ...`.

The normal Make test list adds PageTest (21 checks plus 230 previous assertions). The isolated variance probe lives in fixtures/generics and is not shipped in the JAR. See [Day 019 execution evidence](../../day-019/VERIFICATION.md).

## Day 020 ordered review views

`OrderedViews.natural` requires a naturally comparable type with `<T extends Comparable<? super T>>`. `OrderedViews.sorted` accepts a producer list and `Comparator<? super T>`, copies before sorting and returns an immutable shallow list. Null source/comparator/elements rejected; equal comparison retains elements in stable order.

`SurveyOrders.BY_IMAGES_DESC` and `BY_BYTES_DESC` rank primary values descending, then exact ID ascending. AcceptedSurvey has no universal natural order. Use safe comparison methods, not narrowing subtraction. Sort the full captured snapshot before passing it to Page.from; the original registry order and values remain unchanged.

From career/project after clean compile:
`java -cp build/packaged/main com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv`.
The JAR also exposes this explicit classpath main, while its default executable remains ManifestImportDemo. OrderedViewsTest adds 26 checks to the existing 251; isolated ByteOrderProbe lives outside normal build. [Day 020 evidence](../../day-020/VERIFICATION.md).

## Day 021 functional filtered review views

`FilteredViews.matching` accepts a producer list and a consumer `Predicate<? super T>`. It validates a shallow snapshot before callback invocation, retains matching references in encounter order (including duplicates), returns an unmodifiable copy and propagates callback failures. It does not guarantee concurrency safety or isolate side-effecting predicates. `SurveyFilters` provides validated inclusive image and byte minima and exact nonempty case-sensitive ID prefix. Use `and`, `or` and `negate` to compose, then filter before ordering and pagination. Page total is the matching count.

Run from career/project after clean compile: `java -cp build/packaged/main com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv`. Also invoke this class via the production JAR classpath; default ManifestImportDemo unchanged. FilteredViewsTest adds 36 checks (313 total), and CaptureProbe resides outside the production/test build. [Day 021 execution evidence](../../day-021/VERIFICATION.md).

## Day 022 sequential stream review

`SurveyStreamReview` uses an immutable shallow snapshot, existing predicates and comparators, and fresh sequential streams for each terminal operation. It returns all ranked matches for pagination, a bounded sorted ID projection, or an Optional first matching ID in encounter order. `toList()` creates an unmodifiable list; it does not clone elements. Sorting is stateful; laziness does not guarantee less work or better speed. No parallel, database or transactional guarantees.

After clean compile from career/project, run `java -cp build/packaged/main com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv` or the equivalent production JAR classpath command. The default executable entry remains ManifestImportDemo. SurveyStreamReviewTest adds 34 checks (347 total). Isolated StreamReuseProbe is outside normal build. [Day 022 evidence](../../day-022/VERIFICATION.md).
