# Day 056 — Actual reference execution

Linux/OpenJDK 21/GNU Make, all commands from career/project. The naive test is an intentional negative composition fixture, not a defect in the previously documented per-item registry. Raw command and build outputs retained in [evidence](evidence/).

## D056-A02

```text
$ sh ../day-056/setup/run-naive.sh
DUPLICATE SUR-BASE
before=[SUR-BASE]
after=[SUR-BASE, SUR-NEW]
Exception in thread "main" java.lang.AssertionError: BATCH_PREFIX_PUBLISHED
	at NaiveBatchProbe.main(NaiveBatchProbe.java:24)
Exit code: 1
```

## D056-A12

```text
$ sh -e ../day-056/setup/package.sh
Compiling 120 packaged production sources
Compiling 43 packaged test sources
Compiling 45 historical sources
All configured test entry points completed successfully.
Packaged build/dist/atsj-manifest.jar
Executed mains=51; assertion-reporting mains=50; checks=1682
Exit code: 0
```

## D056-A13

```text
$ sh -e ../day-056/setup/focused.sh
PASS first ID registered through original interface
PASS second ID registered through original interface
PASS duplicate registration retains original
PASS exact ID value lookup
PASS case-sensitive missing ID
PASS single update does not insert
PASS typed mixed batch counts
PASS caller list independent after publication
PASS first-registration order and input-order appends
PASS replacement keeps exact identity
PASS retained snapshot keeps prior values
PASS old value identity preserved
PASS published snapshot unmodifiable
PASS empty batch no-op
PASS late existing duplicate typed rejection
PASS existing duplicate discards staged prefix
PASS missing replacement typed rejection
PASS missing replacement discards previous replacement
PASS same ID rejected across different commands
PASS repeated ID does not publish staged insert
PASS duplicate replacement ID rejected
PASS repeated replacement retains current version
PASS null element typed rejection at exact index
PASS null element discards prefix
PASS null list rejected explicitly
PASS null operation rejected
PASS null survey rejected
PASS case variant remains distinct exact ID
PASS case variant does not replace original
PASS ordered case variant appended
PASS legacy single update delegates after batch publication
PASS legacy update preserves order after batch
PASS replacement only batch
PASS replacement only keeps registration order
PASS separate owner separate state
PASS existing inventory renderer consumes exact ordered accepted snapshot
INVENTORY REPORT
row id="SUR-B" images=3 bytes=30
row id="SUR-A" images=2 bytes=20
row id="SUR-C" images=4 bytes=40
row id="SUR-D" images=5 bytes=50
row id="sur-b" images=6 bytes=60
TOTAL surveys=5 images=20 bytes=200
36 checks passed
Exit code: 0
```

## D056-A14

```text
$ sh -e ../day-056/setup/accept-package.sh
Artifact exists and is nonempty
com/atsj/survey/cli/ManifestImportDemo.class
Main-Class: com.atsj.survey.cli.ManifestImportDemo
Exact production class set: 197
No extra non-class payload (no Java source or TSV fixture)
Applied[inserted=1, replaced=1, total=3]
Rejected[index=1, id=SUR-101, reason=ALREADY_REGISTERED]
INVENTORY REPORT
row id="SUR-101" images=3 bytes=30
row id="SUR-100" images=4 bytes=40
row id="SUR-102" images=5 bytes=50
TOTAL surveys=3 images=12 bytes=120
PACKAGED_REGISTRY_ACCEPTED
Exit code: 0
```

Full package: 51 mains (50 assertion-reporting, parser probe), 1,682 existing plus new checks, 36 focused new checks, 197 exact production class entries. One new production source. M08 verified for the local single-owner reference. No code coverage, concurrency, database transaction, browser, Windows/IDE, production or learner assessment claim.
