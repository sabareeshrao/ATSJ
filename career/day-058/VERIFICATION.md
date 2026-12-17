# Day 058 — Actual reference execution

Linux/OpenJDK 21/GNU Make, all commands from career/project. The ordering probe is an intentional negative composition fixture, not a prior production API defect. Raw outputs retained in [evidence](evidence/).

## D058-A05

```text
$ sh ../day-058/setup/run-order-probe.sh
Input order: [SUR-A, SUR-B]
Completion-order collection: [SUR-B, SUR-A]
Exception in thread "main" java.lang.AssertionError: COMPLETION_ORDER_CHANGED_INPUT_ORDER
	at CompletionOrderProbe.main(CompletionOrderProbe.java:18)
Exit code: 1
```

## D058-A16

```text
$ sh -e ../day-058/setup/package.sh
Compiling 125 packaged production sources
Compiling 45 packaged test sources
Compiling 45 historical sources
All configured test entry points completed successfully.
Packaged build/dist/atsj-manifest.jar
Executed mains=53; assertion-reporting mains=52; checks=1759
Exit code: 0
```

## D058-A17

```text
$ sh -e ../day-058/setup/focused.sh
39 checks passed
Exit code: 0
```

## D058-A18

```text
$ sh -e ../day-058/setup/accept-package.sh
Artifact exists and is nonempty
com/atsj/survey/cli/ManifestImportDemo.class
Main-Class: com.atsj.survey.cli.ManifestImportDemo
Exact production class set: 220
No extra non-class payload (no Java source or TSV fixture)
Valid manifest: Submitted[result=Applied[inserted=2, replaced=0, total=2]]
Invalid manifest: InvalidRow[line=3, code=INVALID_COUNT]
Retained order: [SUR-A, SUR-B]
Retained image count: 5
Temporary manifest removed: true
Exit code: 0
```

Full package: 53 mains (52 assertion-reporting, parser probe), 1,759 passing checks including 39 new focused checks, 220 exact production class entries. M10 local reference verified. No browser, Windows/IDE, production, global workload, performance, durable transaction or learner assessment claim.
