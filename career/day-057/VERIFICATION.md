# Day 057 — Actual reference execution

Linux/OpenJDK 21/GNU Make, all commands from career/project. The premature-write probe is an intentional negative composition fixture, not a prior production API defect. Raw command and build output retained in [evidence](evidence/).

## D057-A03

```text
$ sh ../day-057/setup/run-premature.sh
RECORDED_WRITE SUR-GOOD
INPUT_REJECTED INVALID_COUNT
portCalls=1
Exception in thread "main" java.lang.AssertionError: WRITE_BEFORE_COMPLETE_VALIDATION
	at PrematureWriteProbe.main(PrematureWriteProbe.java:25)
Exit code: 1
```

## D057-A15

```text
$ sh -e ../day-057/setup/package.sh
Compiling 123 packaged production sources
Compiling 44 packaged test sources
Compiling 45 historical sources
All configured test entry points completed successfully.
Packaged build/dist/atsj-manifest.jar
Executed mains=52; assertion-reporting mains=51; checks=1720
Exit code: 0
```

## D057-A16

```text
$ sh -e ../day-057/setup/verify-boundary.sh
PASS: port and intake compiled with only domain classes; no concrete storage adapter on classpath
Compiled application class entries: 14
Exit code: 0
```

## D057-A17

```text
$ sh -e ../day-057/setup/focused.sh
PASS empty request does not invent store totals
PASS empty list does not call writer
PASS null input list rejected
PASS mandatory writer constructor dependency
PASS late invalid domain record returns exact index and code
PASS late invalid record cannot publish valid prefix
PASS null request indexed
PASS missing operation indexed
PASS missing raw record indexed
PASS domain coordinate validation reused
PASS all input rejection paths make zero calls
PASS successful result passed through
PASS complete batch uses exactly one port call
PASS both accepted commands transferred
PASS operation and encounter order retained
PASS accepted domain value passed, not raw request
PASS replacement metadata retained
PASS caller list mutation does not affect submitted commands
PASS port receives immutable list
PASS business rejection retained
PASS rejection not retried
PASS same checked infrastructure failure propagated
PASS original cause retained
PASS infrastructure failure not blindly retried
PASS broken port implementation fails loudly
PASS broken result not retried
PASS real adapter translates successful mixed batch
PASS real adapter keeps existing registry order
PASS real replacement applied
PASS duplicate maps typed reason and index
PASS real duplicate discards prefix
PASS missing replacement maps typed reason
PASS real missing replacement discards prefix
PASS repeated exact ID maps typed reason
PASS real repeated ID discards prefix
PASS late invalid raw input blocked before real adapter
PASS late invalid raw input leaves real state intact
PASS adapter requires store at edge
38 checks passed
Exit code: 0
```

## D057-A18

```text
$ sh -e ../day-057/setup/accept-package.sh
Artifact exists and is nonempty
com/atsj/survey/cli/ManifestImportDemo.class
Main-Class: com.atsj.survey.cli.ManifestImportDemo
Exact production class set: 213
No extra non-class payload (no Java source or TSV fixture)
Submitted[result=Applied[inserted=2, replaced=0, total=2]]
Invalid[index=1, code=INVALID_COUNT]
Submitted[result=Rejected[index=1, id=SUR-PORT-B, reason=ALREADY_REGISTERED]]
INVENTORY REPORT
row id="SUR-PORT-A" images=2 bytes=20
row id="SUR-PORT-B" images=3 bytes=30
TOTAL surveys=2 images=5 bytes=50
PACKAGED_PORT_ACCEPTED
Exit code: 0
```

Full package: 52 mains (51 assertion-reporting, parser probe), 1,720 passing checks including 38 new focused checks, 213 exact production class entries. Isolated application compile emitted 14 class entries without storage adapter. M09 local reference verified. No code coverage, concurrency, database, externally observed infrastructure failure, browser, Windows/IDE, production or learner assessment claim.
