# Day 051 — Actual reference execution

Linux / GNU Make / OpenJDK 21 compiler and archive modules / Python 3 standard library; POSIX shell. Commands from career/project. Day50 baseline: 1533 assertions plus parser probe, thirty-two JAR entry points and 170 production classes. 892 local baseline files match main. Root and child envelopes represent local lineage; no global latest-head store, authentication, concurrent transaction or durability claims. Native Windows/IDE not executed.

## D051-A03

```text
$ mkdir -p build/lineage
(No stdout/stderr)
Exit code: 0
```

```text
$ python3 -c 'from pathlib import Path; p=Path("build/snapshot/active.session").read_bytes(); Path("build/lineage/substitute.session").write_bytes(p.replace(b"Inspect,",b"Alternative,"))'
(No stdout/stderr)
Exit code: 0
```

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/lineage packaged/fixtures/lineage/RevisionOnlyParentProbe.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/packaged/main:build/lineage RevisionOnlyParentProbe build/snapshot/active.session build/lineage/substitute.session
naiveAccepted=true sameHistory=false
expectedReason=Inspect, "source" తెలుగు 😀
substituteReason=Alternative, "source" తెలుగు 😀
Exception in thread "main" java.lang.AssertionError: DEFECT: revision-only parent guard accepted divergent history
	at RevisionOnlyParentProbe.main(RevisionOnlyParentProbe.java:15)
Exit code: 1
```

## D051-A10

```text
$ mkdir -p build/lineage
(No stdout/stderr)
Exit code: 0
```

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/main packaged/src/main/java/com/atsj/survey/service/RemediationLineage.java packaged/src/main/java/com/atsj/survey/cli/RemediationLineageDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ sed 's/Inspect mismatch/Different mismatch reason/' build/snapshot/begin.tsv > build/lineage/sibling.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo root build/snapshot/initial.session build/lineage/root.entry
result=ROOT_CREATED
fingerprint=d8a50fc7c5b9eff2ff790ae1612944c60b97abdc3ec91442b5b0c3d3cff9f72f
parent=ROOT
scope=REVIEW-50
item=2 state=OPEN revision=0
item=3 state=OPEN revision=0
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/snapshot/begin.tsv build/lineage/active.entry
result=CHILD_CREATED added=2
fingerprint=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
parent=d8a50fc7c5b9eff2ff790ae1612944c60b97abdc3ec91442b5b0c3d3cff9f72f
scope=REVIEW-50
item=2 state=IN_REVIEW revision=1
item=3 state=IN_REVIEW revision=1
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/lineage/sibling.tsv build/lineage/sibling.entry
result=CHILD_CREATED added=2
fingerprint=693647c777de50c25cd8aad91ce3f217ef1d056d9fdf7a8784c5485462525bf1
parent=d8a50fc7c5b9eff2ff790ae1612944c60b97abdc3ec91442b5b0c3d3cff9f72f
scope=REVIEW-50
item=2 state=IN_REVIEW revision=1
item=3 state=IN_REVIEW revision=1
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/snapshot/next.tsv build/lineage/finished.entry
result=CHILD_CREATED added=2
fingerprint=6b1a1693a6a48a6ae96264d0dacb6aab92cc5542bbb94b44e124e8f3b1890482
parent=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
scope=REVIEW-50
item=2 state=REVIEWED revision=2
item=3 state=DEFERRED revision=2
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/lineage/active.entry
result=EDGE_VERIFIED added=2
fingerprint=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
parent=d8a50fc7c5b9eff2ff790ae1612944c60b97abdc3ec91442b5b0c3d3cff9f72f
scope=REVIEW-50
item=2 state=IN_REVIEW revision=1
item=3 state=IN_REVIEW revision=1
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/lineage/finished.entry
result=EDGE_VERIFIED added=2
fingerprint=6b1a1693a6a48a6ae96264d0dacb6aab92cc5542bbb94b44e124e8f3b1890482
parent=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
scope=REVIEW-50
item=2 state=REVIEWED revision=2
item=3 state=DEFERRED revision=2
Exit code: 0
```

```text
$ python3 ../day-051/setup/verify-lineage.py build/lineage/root.entry build/lineage/active.entry build/lineage/sibling.entry build/lineage/finished.entry build/snapshot/initial.session build/snapshot/active.session build/snapshot/finished.session
root bytes=187 sha256=d8a50fc7c5b9eff2ff790ae1612944c60b97abdc3ec91442b5b0c3d3cff9f72f
active bytes=398 sha256=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
sibling bytes=407 sha256=693647c777de50c25cd8aad91ce3f217ef1d056d9fdf7a8784c5485462525bf1
finished bytes=507 sha256=6b1a1693a6a48a6ae96264d0dacb6aab92cc5542bbb94b44e124e8f3b1890482
PASS independent exact payloads, three parent links and divergent sibling fingerprint
Exit code: 0
```

```text
$ cat build/lineage/finished.entry
ATSJ-LINEAGE/1
parent=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
ATSJ-SESSION/1
scope=REVIEW-50
totalIssues=3
selected=2
I	2	PATH_REVIEW	REJECTED	REQUEST_PATH_POLICY	-	REVIEWED	2
D	1	BEGIN_REVIEW	qa	2026-12-17T09:00:00Z	Inspect, "source" తెలుగు 😀
D	2	COMPLETE_REVIEW	qa	2026-12-17T10:00:00Z	Record disposition
I	3	INTEGRITY_REVIEW	MISMATCH	NONE	110	DEFERRED	2
D	1	BEGIN_REVIEW	qa	2026-12-17T09:01:00Z	Inspect mismatch
D	2	DEFER	qa	2026-12-17T10:01:00Z	Await context
END
Exit code: 0
```

## D051-A11

```text
$ sha256sum build/lineage/*.entry > build/lineage/before.sha256
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/sibling.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/snapshot/next.tsv build/lineage/wrong-parent.entry
result=LINEAGE_REJECTED code=PARENT_MISMATCH
Exit code: 2
```

```text
$ test ! -e build/lineage/wrong-parent.entry && echo 'No substituted-parent successor'
No substituted-parent successor
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/snapshot/begin.tsv build/lineage/stale.entry
result=BATCH_REJECTED line=3 reason=REVISION_CONFLICT
Exit code: 2
```

```text
$ test ! -e build/lineage/stale.entry && echo 'No stale-revision successor'
No stale-revision successor
Exit code: 0
```

```text
$ head -n 2 build/snapshot/begin.tsv > build/lineage/empty.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/lineage/empty.tsv build/lineage/empty.entry
result=LINEAGE_REJECTED code=EMPTY_BATCH
Exit code: 2
```

```text
$ test ! -e build/lineage/empty.entry && echo 'No empty-batch successor'
No empty-batch successor
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/snapshot/next.tsv build/lineage/finished.entry
Exception in thread "main" java.nio.file.FileAlreadyExistsException: /workspace/scratch/ba855da8e2ee/repo/career/project/build/lineage/finished.entry -> /workspace/scratch/ba855da8e2ee/repo/career/project/build/lineage/.atsj-export-14970105213367312003.tmp
	at java.base/sun.nio.fs.UnixException.translateToIOException(UnixException.java:94)
	at java.base/sun.nio.fs.UnixException.rethrowAsIOException(UnixException.java:106)
	at java.base/sun.nio.fs.UnixFileSystemProvider.createLink(UnixFileSystemProvider.java:557)
	at java.base/java.nio.file.Files.createLink(Files.java:1113)
	at com.atsj.survey.service.CsvFilePublisher.publishStaged(CsvFilePublisher.java:42)
	at com.atsj.survey.service.RemediationLineage.publish(RemediationLineage.java:128)
	at com.atsj.survey.service.RemediationLineage.publishSuccessor(RemediationLineage.java:125)
	at com.atsj.survey.cli.RemediationLineageDemo.main(RemediationLineageDemo.java:59)
Exit code: 1
```

```text
$ sha256sum -c build/lineage/before.sha256
build/lineage/active.entry: OK
build/lineage/finished.entry: OK
build/lineage/root.entry: OK
build/lineage/sibling.entry: OK
Exit code: 0
```

```text
$ test -z "$(find build/lineage -name '.atsj-export-*' -print)" && echo 'No abandoned staging file'
No abandoned staging file
Exit code: 0
```

## D051-A12

```text
$ python3 -c 'from pathlib import Path; p=Path("build/lineage/finished.entry").read_bytes(); Path("build/lineage/rewritten.entry").write_bytes(p.replace(b"Inspect mismatch",b"Rewritten mismatch reason"))'
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo inspect build/lineage/rewritten.entry
result=LOCAL_VALID
fingerprint=cba5339fff499280d8185f0082a7811a662163e2c4dad1b55d5a72654756ad2f
parent=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
scope=REVIEW-50
item=2 state=REVIEWED revision=2
item=3 state=DEFERRED revision=2
Exit code: 0
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/lineage/rewritten.entry
result=LINEAGE_REJECTED code=HISTORY
Exit code: 2
```

```text
$ java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/lineage/finished.entry
result=EDGE_VERIFIED added=2
fingerprint=6b1a1693a6a48a6ae96264d0dacb6aab92cc5542bbb94b44e124e8f3b1890482
parent=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
scope=REVIEW-50
item=2 state=REVIEWED revision=2
item=3 state=DEFERRED revision=2
Exit code: 0
```

```text
$ sha256sum -c build/lineage/before.sha256
build/lineage/active.entry: OK
build/lineage/finished.entry: OK
build/lineage/root.entry: OK
build/lineage/sibling.entry: OK
Exit code: 0
```

## D051-A16

```text
$ java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/packaged/test packaged/src/test/java/com/atsj/survey/service/RemediationLineageTest.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/packaged/main:build/packaged/test com.atsj.survey.service.RemediationLineageTest
PASS Root sentinel
PASS Exact envelope header
PASS Canonical SHA-256 text
PASS Fingerprint stable on restore
PASS Canonical full envelope byte parity
PASS Defensive array copy
PASS Child binds exact full parent fingerprint
PASS New entry has new fingerprint
PASS Root to child verified
PASS Restored child edge verified
PASS One item advances while other history remains
PASS Unchanged item full history preserved
PASS Immutable parent state unchanged
PASS Divergent siblings share revision
PASS Same revision different history yields different fingerprint
PASS Explicit sibling allowed
PASS Substituted sibling blocked (PARENT_MISMATCH)
PASS Child not attached to sibling (PARENT_MISMATCH)
PASS Expected digest cannot be root sentinel (PARENT_FORMAT)
PASS Uppercase expected digest rejected (PARENT_FORMAT)
PASS Root with history rejected (ROOT_HISTORY)
PASS Root may have zero selection
PASS Empty selection cannot create successor (EMPTY_BATCH)
PASS No-op batch rejected (EMPTY_BATCH)
PASS Locally valid history mutation changes fingerprint
PASS Rewritten accepted history rejected by edge (HISTORY)
PASS Skipping more than one revision rejected (HISTORY)
PASS History deletion rejected (HISTORY)
PASS Different scope rejected (METADATA)
PASS Different selection rejected (METADATA)
PASS Different original evidence rejected (METADATA)
PASS Unsupported envelope version rejected (HEADER)
PASS Short parent hash rejected (PARENT_FORMAT)
PASS Overlong parent field rejected (HEADER)
PASS Truncated header rejected (HEADER)
PASS Forged root history rejected (ROOT_HISTORY)
PASS Envelope byte cap (SIZE)
PASS Embedded snapshot validation retained
PASS Wrong expected parent fails before publish (PARENT_MISMATCH)
PASS Rejected successor absent
PASS Published child edge valid
PASS CREATE collision rejected
PASS Existing child unmodified
PASS Parent file unmodified
PASS No-op publication rejected (EMPTY_BATCH)
PASS No-op successor absent
PASS No abandoned staging files
47 checks passed
Exit code: 0
```

## D051-A18

```text
$ make package JAVAC='java -m jdk.compiler/com.sun.tools.javac.Main' JAR='java -m jdk.jartool/sun.tools.jar.Main'
rm -rf build
mkdir -p build/packaged/main build/packaged/test build/historical
Compiling 115 packaged production sources
Compiling 40 packaged test sources
Compiling 45 historical sources
=== com.atsj.survey.service.ManifestImportTest ===
PASS ID preserved; numeric whitespace stripped
PASS parser rejects INVALID_NUMERIC_FIELD
PASS parser rejects INVALID_COLUMN_COUNT
PASS parser rejects INVALID_COLUMN_COUNT
PASS parser rejects INVALID_NUMERIC_FIELD
PASS parser rejects INVALID_NUMERIC_FIELD
PASS parser rejects INVALID_ID
PASS parser rejects INVALID_COUNT
PASS parser rejects INVALID_BYTES
PASS parser rejects INVALID_LATITUDE
PASS parser rejects INVALID_LONGITUDE
PASS mixed summary counts
PASS physical line numbers include header
PASS duplicate row rejected
PASS trailing field correctly classified
PASS blank physical row rejected
PASS duplicate never overwrites accepted value
PASS accepted records retain input order
PASS UTF-8 ID decoded
PASS inventory includes accepted records only
PASS immutable outcome list
PASS repeat import is insert-only
PASS header-only manifest
PASS bad header fails before writes
PASS empty file must have header
PASS missing file propagates IOException without writes
PASS invalid UTF-8 propagates file-level IOException
PASS null path rejected
PASS null dependency rejected
PASS late read failure propagates
PASS successful earlier write remains after I/O failure
PASS borrowed reader not closed by importer
PASS try-with-resources owner closes reader after failure
33 checks passed
=== com.atsj.survey.service.ManifestParserProbe ===
Trailing empty longitude code: INVALID_NUMERIC_FIELD
Numeric cause preserved: true
=== com.atsj.survey.service.SurveyInterfaceTest ===
PASS empty store through interface
PASS empty inventory reports zero
PASS register through interface
PASS exact ID lookup through interface
PASS real inventory sum
PASS interface preserves insert-only rule
PASS interface accepts existing correction
PASS existing report reads fresh snapshot after update
PASS updated value and same size
PASS old snapshot retains old value
PASS first-registration order retained
PASS missing correction does not insert
PASS rejected change leaves inventory intact
PASS constructor does not read data
PASS report accepts a different snapshot implementation
PASS one snapshot per report invocation
PASS second invocation takes a fresh snapshot
PASS empty read-only source
PASS long total avoids int overflow
PASS null dependency rejected
20 checks passed
=== com.atsj.survey.service.SurveyUpdateEqualityTest ===
PASS register still refuses duplicate
PASS duplicate retains original reference
PASS explicit existing update succeeds
PASS replacement stored by exact ID
PASS update maintains size
PASS update preserves insertion order
PASS old snapshot keeps old value
PASS missing update refused
PASS missing update does not insert
PASS case-sensitive update
PASS null replacement rejected
PASS distinct references equal by value
PASS reflexive
PASS symmetric
PASS transitive
PASS consistent immutable comparison
PASS not equal to null
PASS not equal to another type
PASS same ID with changed metadata is unequal
PASS ID participates in equality
PASS count participates in equality
PASS bytes participate in equality
PASS latitude participates in equality
PASS longitude participates in equality
PASS signed zero is distinct
PASS equal values have equal hashes
PASS hash stable for immutable value
PASS HashSet deduplicates equal values
PASS HashSet keeps changed metadata
PASS HashMap finds equal value key
PASS different metadata is a different value key
PASS registry identity remains ID based
32 checks passed
=== com.atsj.survey.service.SurveyRegistryTest ===
PASS empty registry
PASS first registration
PASS second registration
PASS duplicate refused by ID value
PASS duplicate leaves size unchanged
PASS original reference retained
PASS original metadata retained
PASS missing valid ID
PASS case-sensitive lookup
PASS no silent trimming
PASS separate registry instance
PASS null survey rejected
PASS invalid lookup ID: null
PASS invalid lookup ID: 
PASS invalid lookup ID:  
PASS insertion order not sorted
PASS registration after rejected inputs
PASS snapshot independent of later additions
PASS new snapshot includes third survey
PASS snapshot mutation refused
PASS failed mutation leaves state unchanged
21 checks passed
=== com.atsj.survey.service.RoutingServiceTest ===
PASS manual review
PASS import bulk
PASS partner check
PASS import 99 normal
PASS import 100 high
PASS partner normal
PASS manual normal
PASS survey identity
PASS internal policy accessible in service package
PASS missing submission
PASS invalid record rejected before routing
11 checks passed
=== com.atsj.survey.service.ExternalIntakeServiceTest ===
PASS survey identity
PASS import route
PASS inclusive threshold
PASS manual route
PASS partner route
PASS UNKNOWN_SOURCE
PASS parser cause retained
PASS original enum cause retained
PASS INVALID_SOURCE
PASS INVALID_SOURCE
PASS MISSING_RECORD
PASS INVALID_ID
PASS INVALID_COUNT
PASS no invented cause for status rejection
PASS INVALID_BYTES
PASS INVALID_LATITUDE
PASS INVALID_LONGITUDE
PASS UNKNOWN_SOURCE
PASS valid request after rejection
19 checks passed
=== com.atsj.survey.service.PageTest ===
PASS first page order
PASS first page metadata
PASS first page next offset
PASS partial final page
PASS final page boundary
PASS offset at total
PASS empty source
PASS overflow-safe large limit
PASS INVALID_PAGE_OFFSET offset=-1 limit=2
PASS INVALID_PAGE_OFFSET offset=5 limit=2
PASS INVALID_PAGE_LIMIT offset=0 limit=0
PASS INVALID_PAGE_LIMIT offset=0 limit=-1
PASS MISSING_PAGE_SOURCE offset=0 limit=1
PASS source mutation does not alter page
PASS immutable page items
PASS selected null element rejected
PASS null outside selected slice not scanned
PASS producer wildcard and typed reads
PASS accepted survey page
PASS row outcome page
PASS review does not mutate registry
21 checks passed
=== com.atsj.survey.service.OrderedViewsTest ===
PASS natural comparable order and duplicates
PASS original source not sorted
PASS explicit comparator overrides natural order
PASS equal comparison preserves stable source order
PASS inherited supertype comparable bound
PASS supertype comparator consumes subtype values
PASS empty source
PASS single element
PASS MISSING_REVIEW_SOURCE
PASS MISSING_REVIEW_COMPARATOR
PASS null element rejected before sort
PASS sorted result immutable
PASS source mutation does not change sorted snapshot
PASS image descending and ID tie-break
PASS ascending ID on equal image count
PASS large byte counts descending
PASS large-byte sign symmetry
PASS ascending ID on equal bytes
PASS comparison equality not object equality
PASS zero comparison retains distinct entries
PASS representative transitivity
PASS actual manifest image order
PASS sort before paginate
PASS registry insertion order unchanged
PASS registry values unchanged
PASS actual fixture byte ranking
26 checks passed
=== com.atsj.survey.service.FilteredViewsTest ===
PASS consumer predicate, encounter order and duplicates
PASS source unchanged
PASS shallow snapshot independent of source edit
PASS immutable result
PASS empty source
PASS none match
PASS all match
PASS MISSING_FILTER_SOURCE
PASS MISSING_FILTER_RULE
PASS null element rejected before callbacks
PASS rule evaluated once per item in encounter order
PASS callback failure propagates
PASS lambda and anonymous class same result
PASS Comparable is also a functional interface
PASS inclusive image minimum
PASS inclusive byte minimum
PASS zero minima valid
PASS long boundary
PASS NEGATIVE_IMAGE_MINIMUM
PASS NEGATIVE_BYTE_MINIMUM
PASS EMPTY_ID_PREFIX
PASS EMPTY_ID_PREFIX
PASS exact UTF-8 case-sensitive prefix
PASS AND requires both rules
PASS OR admits either rule
PASS NOT complements composite
PASS AND skips right on false
PASS OR skips right on true
PASS AND evaluates right on true
PASS OR evaluates right on false
PASS factory captures original parameter value
PASS actual manifest preserves matching encounter order
PASS filter then sort then paginate
PASS second page exhausts matching total
PASS empty filtered page
PASS registry unchanged
36 checks passed
=== com.atsj.survey.service.SurveyStreamReviewTest ===
PASS global filter-sort and duplicate preservation
PASS stream and loop parity
PASS source unchanged
PASS unmodifiable stream list
PASS result unaffected by later source replacement
PASS sort before limit and map ID
PASS zero preview limit
PASS oversized preview retains all matches
PASS alternate byte ranking
PASS consumer variance and stable equal keys
PASS empty ranked source
PASS empty preview
PASS first encounter not highest ranked
PASS no match Optional empty
PASS empty source fallback
PASS findFirst short-circuits before later element
PASS independent fresh pipelines
PASS MISSING_STREAM_SOURCE
PASS MISSING_STREAM_RULE
PASS MISSING_STREAM_ORDER
PASS NEGATIVE_STREAM_LIMIT
PASS snapshot rejects null before short circuit
PASS callback failure propagates
PASS filter even then double
PASS natural ascending stream sort
PASS descending top three
PASS actual manifest loop parity
PASS actual ranked page total
PASS actual second page
PASS actual top ID projection
PASS actual first matching ID
PASS actual Unicode ID projection
PASS actual empty ranked page
PASS registry unchanged
34 checks passed
=== com.atsj.survey.service.SurveyNumericReviewTest ===
PASS record count not image count
PASS exact image total
PASS exact byte total
PASS minimum image count
PASS maximum image count
PASS average images per survey
PASS unweighted mean per-survey ratio
PASS weighted mean bytes per image
PASS predicate applied once per record in encounter order
PASS source unchanged
PASS summary survives source changes
PASS filter before reductions
PASS one match extrema
PASS single record average
PASS duplicate occurrences counted
PASS consumer variance
PASS zero identities for no matches
PASS empty extrema not zero
PASS empty averages not fabricated
PASS empty input
PASS valid zero bytes differs from absence
PASS widen image counts before addition
PASS exact long upper boundary
PASS int maximum remains representable
PASS primitive average over widened sum
PASS long byte overflow rejected
PASS MISSING_NUMERIC_SOURCE
PASS MISSING_NUMERIC_RULE
PASS null entry rejected before predicate
PASS callback exception propagated
PASS int sum wrap demonstration
PASS long sum wrap demonstration
PASS practice exact whole sum
PASS practice odd sum
PASS practice even sum
PASS practice odd square sum
PASS actual full manifest totals
PASS actual selected totals
PASS actual selected extrema and average
PASS actual byte averages
PASS actual registry and old report unchanged
41 checks passed
=== com.atsj.survey.service.SurveyGroupedReviewTest ===
PASS 9 is small
PASS 10 is medium
PASS 19 is medium
PASS 20 is large
PASS enum declaration order not encounter order
PASS small totals
PASS medium totals
PASS large totals
PASS group unweighted ratio
PASS group weighted ratio
PASS one filter visit per occurrence
PASS source unchanged
PASS summary independent of later source change
PASS group result immutable
PASS no matching groups
PASS empty source has no bands
PASS missing small key after filtering
PASS duplicate occurrences retained
PASS both keys in explicit order
PASS false retains rejected records
PASS true retains matching records
PASS partition predicate once per occurrence
PASS partition immutable
PASS empty partition has both zero summaries
PASS empty partition optional metrics absent
PASS all match still has false key
PASS none match still has true key
PASS predicate supertype accepted
PASS overflow within band rejected
PASS overflow within partition rejected
PASS separate representable groups even when global byte total overflows
PASS null grouping source rejected
PASS null partition predicate rejected
PASS null entry rejected
PASS no callback before snapshot validation
PASS partition callback exception propagated
PASS toMap rejects colliding keys
PASS group words by length without dropping values
PASS downstream counting counts elements in each key
PASS manifest small
PASS manifest medium
PASS manifest large
PASS manifest below threshold
PASS manifest at or above threshold
PASS registry and old inventory unchanged
45 checks passed
=== com.atsj.survey.service.SurveyMapReviewTest ===
PASS index preserves encountered keys
PASS index retains original immutable value
PASS identifier lookup is exact
PASS absent ID
PASS empty index
PASS index immutable
PASS index leaves source unchanged
PASS index owns its mapping snapshot
PASS identical duplicate rejected
PASS conflicting duplicate diagnostic
PASS representatives use enum order
PASS larger count wins, first tie retained
PASS reverse tie retains new first
PASS smaller later candidate cannot replace winner
PASS other bands unaffected
PASS absent bands not manufactured
PASS empty representatives
PASS representative map immutable
PASS representatives leave source unchanged
PASS representatives own snapshot
PASS group keys in enum order
PASS nested IDs preserve order and repetitions
PASS other band projected
PASS absent band omitted
PASS empty grouped map
PASS outer group map immutable
PASS nested list immutable
PASS grouping leaves source unchanged
PASS grouped IDs own snapshot
PASS null index source rejected
PASS null representative source rejected
PASS null grouped source rejected
PASS null index element rejected
PASS null representative element rejected
PASS null group element rejected
PASS manifest index parity
PASS accepted first duplicate remains
PASS manifest small representative
PASS manifest medium representative
PASS manifest large representative
PASS manifest small IDs retain both records
PASS grouped ID count equals accepted count
PASS registry unchanged
43 checks passed
=== com.atsj.survey.service.SurveyOptionalReviewTest ===
PASS present survey wraps original value
PASS exact case-sensitive absent lookup
PASS missing survey returns empty
PASS legacy null API unchanged
PASS required existing survey
PASS required lookup reports named missing error
PASS of rejects null
PASS ofNullable turns null into empty
PASS unchecked empty get fails
PASS eligible preferred wins
PASS fallback lookup and predicate remain lazy
PASS missing preferred uses fallback
PASS empty preferred skips predicate
PASS ineligible preferred uses eligible fallback
PASS fallback read after preferred rejection
PASS both ineligible gives empty
PASS both missing gives empty
PASS same ineligible ID gives empty
PASS same ID evaluated once
PASS selection does not mutate registry
PASS missing store rejected
PASS blank ID rejected
PASS null ID rejected
PASS invalid fallback rejected even when primary present
PASS null filter rejected
PASS null choice filter rejected
PASS invalid requests do not read store
PASS store failure propagates without fallback
PASS predicate failure propagates without fallback
PASS orElse evaluates argument eagerly
PASS orElseGet skips present fallback
PASS orElseGet evaluates empty fallback once
PASS map transforms present value
PASS map skips empty value
PASS filter skips empty value
PASS map null result becomes empty
PASS flatMap composes optional result
PASS flatMap callback must return Optional
PASS manifest preferred choice
PASS manifest fallback choice
PASS manifest no eligible selection
PASS stream ID flatMaps to survey
PASS empty stream selection remains empty
PASS manifest registry unchanged
44 checks passed
=== com.atsj.survey.service.SurveyRecordReviewTest ===
PASS record component accessors
PASS distinct references with equal record values
PASS equal records have equal hash
PASS ID participates in value equality
PASS images participate in value equality
PASS bytes participate in value equality
PASS equal values deduplicate in hash set
PASS generated display names and values
PASS domain projection matches direct value
PASS projection equality deliberately excludes coordinates
PASS zero bytes are permitted
PASS null ID rejected
PASS blank ID rejected
PASS zero images rejected
PASS negative images rejected
PASS negative bytes rejected
PASS null domain projection rejected
PASS constructor copies mutable input
PASS ID projection retains order
PASS size and first value
PASS record hash remains stable after source mutation
PASS report equality follows ordered component list
PASS reversed order is a different report
PASS record list accessor immutable
PASS derived ID list immutable
PASS null component list rejected
PASS null element rejected
PASS empty report is valid
PASS empty report has no first value
PASS eligible preferred mapped
PASS fallback mapped
PASS empty selection preserved
PASS invalid fallback still fails
PASS rule failure does not become absence
PASS ranking preserves existing deterministic ties
PASS projection parity with existing ranking
PASS review reads do not write registry
PASS old report remains stable after actual registry update
PASS fresh selection sees explicit registry update
PASS no matches returns empty report
PASS null source rejected by existing stream contract
PASS null rule rejected by existing stream contract
PASS null order rejected by existing stream contract
PASS mixed manifest preferred typed value
PASS mixed manifest fallback typed value
PASS mixed manifest ranked IDs
PASS mixed manifest empty report
PASS real manifest registry unchanged
48 checks passed
=== com.atsj.survey.service.SurveyOutcomeReviewTest ===
PASS instanceof binding obtains typed preferred payload
PASS fallback carries same value type
PASS empty outcome preserves both input IDs
PASS variant equality uses record values
PASS equal payloads with different variants are distinct
PASS preferred dispatch extracts nested components
PASS fallback dispatch extracts nested components
PASS empty dispatch extracts both IDs
PASS preferred optional bridge
PASS fallback optional bridge
PASS empty optional bridge
PASS preferred rejects null value
PASS fallback rejects null value
PASS empty result rejects null preferred
PASS empty result rejects blank fallback
PASS formatter rejects null outcome explicitly
PASS bridge rejects null outcome
PASS preferred selected when eligible
PASS preferred selection does not read or evaluate fallback
PASS missing preferred uses typed fallback
PASS missing preferred skips rule and reads fallback once
PASS ineligible preferred classified as fallback
PASS ineligible preferred and fallback read once each
PASS both ineligible produce explicit empty variant
PASS empty result preserves fallback lookup order
PASS same eligible ID uses preferred variant
PASS same selected ID read once
PASS same absent ID produces empty variant
PASS same missing ID read once
PASS ID matching remains case sensitive
PASS typed selection never writes registry
PASS missing store rejected
PASS invalid preferred rejected
PASS invalid fallback rejected before preferred read
PASS null rule rejected
PASS all invalid requests rejected before any store read
PASS store failure propagates unchanged without fallback
PASS rule failure propagates unchanged without fallback
PASS real manifest optional parity at 10
PASS real manifest typed variant at 10
PASS real manifest optional parity at 15
PASS real manifest typed variant at 15
PASS real manifest optional parity at 21
PASS real manifest typed variant at 21
PASS real manifest registry unchanged
PASS header-only manifest produces explicit empty variant
46 checks passed
=== com.atsj.survey.service.SurveyTimestampReviewTest ===
PASS record equality includes outcome and instant
PASS different instants remain distinct
PASS canonical first UTC timestamp
PASS canonical second UTC timestamp
PASS ISO instant text round trip
PASS overlap has identical local date and time
PASS first overlap offset
PASS second overlap offset
PASS first zoned conversion preserves instant
PASS second zoned conversion preserves instant
PASS explicit UTC presentation
PASS timeline order independent of local time
PASS null outcome rejected
PASS null timestamp rejected
PASS null display zone rejected
PASS null clock rejected
PASS preferred wrapped without changing outcome
PASS clock result retained
PASS one capture after preferred selection
PASS fallback wrapped
PASS one capture after fallback selection
PASS normal no-selection timestamped
PASS one capture after no selection
PASS same ID read once and stamped once
PASS invalid fallback rejected
PASS invalid request never reads clock or store
PASS store failure propagates without clock
PASS rule failure propagates without clock
PASS clock failure propagates without fallback
PASS timestamped reviews never write registry
PASS real manifest outcome parity 10
PASS clock zone does not alter timestamp 10
PASS deterministic capture 10
PASS real manifest outcome parity 15
PASS clock zone does not alter timestamp 15
PASS deterministic capture 15
PASS real manifest outcome parity 21
PASS clock zone does not alter timestamp 21
PASS deterministic capture 21
PASS manifest registry unchanged
PASS empty manifest yields stamped absence
41 checks passed
=== com.atsj.survey.service.SurveyReviewWindowTest ===
PASS one nanosecond before start excluded
PASS start included
PASS last nanosecond included
PASS end excluded
PASS after end excluded
PASS next window owns boundary
PASS elapsed duration computed from instant endpoints
PASS equal bounds yield empty window
PASS fixed 24h lookback distinct from 25h calendar day
PASS zero duration yields empty lookback
PASS reversed endpoints rejected
PASS negative lookback rejected
PASS null start rejected
PASS null end rejected
PASS null point rejected
PASS null lookback rejected
PASS null lookback end rejected
PASS instant underflow propagates
PASS spring start UTC
PASS spring end UTC
PASS spring calendar day 23 hours
PASS fall endpoints preserve actual offsets
PASS fall calendar day 25 hours
PASS UTC calendar day 24 hours
PASS adjacent calendar windows touch without gaps
PASS one calendar day reaches next midnight
PASS 24 elapsed hours do not reach fall next midnight
PASS calendar month handles shorter February
PASS skipped civil date has empty window
PASS null report date rejected
PASS null calendar zone rejected
PASS encounter order and equal duplicate entries retained
PASS filter leaves input unchanged
PASS filter owns independent immutable snapshot
PASS result rejects mutation
PASS empty input produces empty result
PASS empty window produces empty result
PASS null list rejected
PASS null window rejected
PASS null entry rejected even when no valid matches
PASS manifest outcomes filtered by time, including absence
PASS preferred outcome preserved
PASS fallback outcome preserved
PASS no eligible outcome preserved
PASS manifest registry unchanged
45 checks passed
=== com.atsj.survey.service.SurveyCostEstimatorTest ===
PASS Normalized rate equality
PASS Normalized rate hash parity
PASS Canonical six-place scale
PASS Zero rates allowed
PASS Maximum rate precision
PASS Exact trailing-zero normalization
PASS COST_RATE_OUT_OF_RANGE
PASS COST_RATE_OUT_OF_RANGE
PASS COST_RATE_PRECISION
PASS COST_RATE_PRECISION
PASS MISSING_COST_RATE
PASS MISSING_COST_RATE
PASS Image multiplication exact
PASS Decimal GB conversion preserves one byte
PASS No intermediate rounding
PASS Round combined total to cents
PASS Two half-cent lines exact
PASS Premature rounding regression
PASS HALF_UP exact midpoint
PASS Below midpoint rounds down
PASS Above midpoint rounds up
PASS Canonical exact total scale
PASS Aggregate image counts exceed int safely
PASS Aggregate bytes exceed long safely
PASS Large totals remain exact
PASS Input list unchanged
PASS Duplicate occurrences retained
PASS Result independent of later list mutation
PASS Empty estimate is zero with cents scale
PASS Empty exact total is zero
PASS Zero rates produce zero cost
PASS MISSING_COST_SURVEYS
PASS MISSING_COST_RATES
PASS MISSING_COST_SURVEY
PASS NEGATIVE_COST_COMPONENT
PASS MISSING_COST_COMPONENT
PASS Cost value canonical equality
PASS Only four accepted manifest records priced
PASS 37 accepted images priced exactly
PASS 370 accepted bytes priced exactly
PASS Manifest combined estimate exact
PASS Manifest estimate rounded once
PASS Manifest registry unchanged
43 checks passed
=== com.atsj.survey.service.ProcessingReferenceTest ===
PASS Named date group parsed
PASS Named sequence group parsed as integer
PASS Leading zeros reproduced
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_REFERENCE_SHAPE
PASS MISSING_PROCESSING_REFERENCE
PASS Leap day accepted
PASS INVALID_REFERENCE_DATE
PASS INVALID_REFERENCE_DATE
PASS INVALID_REFERENCE_DATE
PASS INVALID_REFERENCE_DATE
PASS Minimum year accepted
PASS Maximum supported date and sequence
PASS REFERENCE_YEAR_OUT_OF_RANGE
PASS REFERENCE_SEQUENCE_OUT_OF_RANGE
PASS MISSING_REFERENCE_DATE
PASS REFERENCE_YEAR_OUT_OF_RANGE
PASS REFERENCE_SEQUENCE_OUT_OF_RANGE
PASS REFERENCE_SEQUENCE_OUT_OF_RANGE
PASS Round trip PR-20261216-000042
PASS Round trip PR-00010101-000001
PASS Round trip PR-99991231-999999
PASS Round trip PR-20240229-000010
PASS Fixture confirms Arabic locale changes numeric formatting
PASS Canonical reference uses ASCII regardless of ambient locale
PASS Existing Unicode survey ID preserved
PASS Draft uses accepted snapshot metadata
PASS Separate structured reference
PASS UNKNOWN_SURVEY_ID
PASS UNKNOWN_SURVEY_ID
PASS INVALID_REFERENCE_SHAPE
PASS INVALID_ID
PASS MISSING_SURVEY_STORE
PASS MISSING_DRAFT_REFERENCE
PASS MISSING_DRAFT_SURVEY
PASS All draft attempts leave registry unchanged
PASS Explicit later update succeeds
PASS Existing immutable draft unaffected by later registry update
PASS New draft sees updated metadata
50 checks passed
=== com.atsj.survey.service.SurveyExactInventoryTest ===
PASS Empty exact identity
PASS Zero bytes allowed
PASS MISSING_EXACT_SURVEYS
PASS MISSING_EXACT_IMAGES
PASS MISSING_EXACT_BYTES
PASS NEGATIVE_EXACT_TOTAL
PASS NEGATIVE_EXACT_TOTAL
PASS NEGATIVE_EXACT_TOTAL
PASS INCONSISTENT_EXACT_TOTAL
PASS INCONSISTENT_EXACT_TOTAL
PASS INCONSISTENT_EXACT_TOTAL
PASS INCONSISTENT_EXACT_TOTAL
PASS INCONSISTENT_EXACT_TOTAL
PASS MISSING_EXACT_SURVEY
PASS MISSING_EXACT_TOTAL
PASS Largest long converts exactly
PASS Max plus one exact
PASS Image aggregation crosses int safely
PASS ArithmeticException
PASS Operands stay immutable
PASS Right identity
PASS Left identity
PASS Component-wise commutativity
PASS Component-wise associativity
PASS Two maximum byte metadata values exact
PASS Synthetic disjoint-summary composition exceeds long count
PASS Synthetic image total remains exact
PASS Synthetic byte total remains exact
PASS No primitive aggregate ceiling
PASS Predicate once per occurrence
PASS Duplicate accepted occurrences retained
PASS Filtered totals reflect repetitions
PASS Input list unchanged
PASS Result independent of later source mutation
PASS Empty list identity
PASS Reject-all identity
PASS MISSING_EXACT_SOURCE
PASS MISSING_EXACT_RULE
PASS NullPointerException
PASS Null source element rejected before predicate
PASS RULE_FAILED
PASS Independent partition totals combine exactly
PASS Ordinary manifest exact totals
PASS Legacy in-range totals agree
PASS Ordinary registry unchanged
PASS Both maximum metadata records accepted
PASS Large image total exact
PASS Large manifest byte total exact
PASS ArithmeticException
PASS ArithmeticException
PASS Large registry unchanged
51 checks passed
=== com.atsj.survey.service.SurveyInventoryTextReportTest ===
PASS Exact first report layout
PASS Second report independent
PASS No previous report rows
PASS Earlier returned String unchanged
PASS Empty report exact layout
PASS Reject-all report exact layout
PASS Encounter order preserved
PASS Duplicate occurrences retained
PASS Duplicate occurrences included in total
PASS Canonical LF line endings
PASS Backslash quote and whitespace escapes
PASS Escaped whitespace does not add physical lines
PASS No raw CR or tab in report
PASS ISO and Unicode control escapes
PASS No embedded ISO controls
PASS Control-containing ID remains one row
PASS Unpaired surrogate escaped
PASS Telugu and supplementary Unicode preserved
PASS Literal backslash-n distinguished from newline
PASS Identifier cannot create an extra TOTAL line
PASS Actual total unaffected by escaped identifier
PASS Predicate evaluated once per occurrence
PASS Excluded row absent
PASS Filtered total exact
PASS Input list unchanged
PASS Returned report independent of later source mutation
PASS MISSING_TEXT_SOURCE
PASS MISSING_TEXT_RULE
PASS NullPointerException
PASS Null entry rejected before predicate runs
PASS RULE_FAILED
PASS Later report unaffected by prior failed render
PASS Four accepted rows plus header and footer
PASS Imported Unicode ID retained
PASS Ordinary manifest totals
PASS Filtered manifest totals
PASS Filtered report exact physical lines
PASS Ordinary registry unchanged
PASS Maximum row byte values rendered exactly
PASS BigInteger footer unabridged
PASS Boundary metadata registry unchanged
41 checks passed
=== com.atsj.survey.service.SurveyCsvExportTest ===
PASS Header-only empty CSV
PASS Header-only reject-all CSV
PASS Canonical single record
PASS Encounter order and duplicate rows
PASS Final CRLF
PASS No incompatible summary footer
PASS Zero bytes rendered
PASS Maximum values exact decimal text
PASS Comma preserved inside quotes
PASS Embedded quote doubled
PASS Literal LF preserved
PASS Literal CR preserved
PASS Literal CRLF preserved
PASS Tab preserved in quoted field
PASS Spaces and literal backslash preserved
PASS Telugu and supplementary character preserved
PASS Exact UTF-8 round trip
PASS Machine data preserved; not spreadsheet sanitization
PASS CSV_UNSUPPORTED_ID_CODE_POINT
PASS CSV_UNSUPPORTED_ID_CODE_POINT
PASS CSV_UNSUPPORTED_ID_CODE_POINT
PASS CSV_UNSUPPORTED_ID_CODE_POINT
PASS Predicate once per occurrence
PASS Filtered duplicate rows
PASS Input list unchanged
PASS Earlier result independent of list mutation
PASS MISSING_CSV_SOURCE
PASS MISSING_CSV_RULE
PASS NullPointerException
PASS Null input rejected before predicate
PASS RULE_FAILED
PASS CSV_UNSUPPORTED_ID_CODE_POINT
PASS Excluded unsupported ID not serialized
PASS Later export independent of failure
PASS Ordinary accepted manifest exact CSV
PASS Selected manifest exact CSV
PASS Ordinary registry unchanged
PASS Boundary metadata exact rows
PASS Boundary registry unchanged
39 checks passed
=== com.atsj.survey.service.CsvFilePublisherTest ===
PASS Absolute normalized result
PASS CREATE publishes regular file
PASS Exact UTF-8 bytes without BOM
PASS Unicode and CRLF round trip
PASS CREATE clears temporary name
PASS CREATE rejects existing file (FileAlreadyExistsException)
PASS CREATE collision preserves prior bytes
PASS CREATE collision clears temporary name
PASS Explicit REPLACE replaces all bytes
PASS REPLACE clears temporary name
PASS REPLACE can publish absent target
PASS Missing parent rejected (NoSuchFileException)
PASS No implicit directory creation
PASS CREATE rejects existing directory (FileAlreadyExistsException)
PASS Directory retained after rejection
PASS REPLACE cannot overwrite directory with staged file (FileSystemException)
PASS Directory retained after failed replacement
PASS Failed publication clears temporary name
PASS Malformed UTF-16 fails UTF-8 staging (UnmappableCharacterException)
PASS Encoding failure preserves existing destination
PASS Encoding failure prevents new publication (UnmappableCharacterException)
PASS Failed encoding leaves no destination
PASS Encoding failure clears staging names
PASS Null path rejected (NullPointerException)
PASS Null text rejected (NullPointerException)
PASS Null mode rejected (NullPointerException)
PASS Root rejected as output filename (IllegalArgumentException)
PASS Isolated test directory cleaned
28 checks passed
=== com.atsj.survey.service.StreamingSurveyCsvTest ===
PASS Exact legacy parity with multiline Unicode and duplicate
PASS Predicate once per snapshot occurrence
PASS Incremental writes not one export-sized write
PASS Caller owns flush and close
PASS Filtered header-only output
PASS Null source rejected (IllegalArgumentException)
PASS Null predicate rejected (IllegalArgumentException)
PASS Null writer rejected (NullPointerException)
PASS Null entry rejected before write (NullPointerException)
PASS Invalid input produces no writes
PASS Mid-record I/O failure propagates (IOException)
PASS Direct writer may contain partial output
PASS Direct writer remains caller-owned on failure
PASS Try-with-resources retains primary body failure
PASS Close failure becomes suppressed
PASS Flush failure preserved during close
PASS Nested close failure preserved
PASS Closed staging file exact UTF-8 bytes
PASS CREATE collision rejected (FileAlreadyExistsException)
PASS Collision preserves complete prior export
PASS Partial staged write failure propagated (IOException)
PASS Failed staged write preserves previous export
PASS Malformed UTF-16 fails when owned writer closes (MalformedInputException)
PASS Close failure prevents replacement
PASS Predicate failure prevents new output (IllegalStateException)
PASS No partial file after rejected predicate
PASS Explicit replacement writes header-only file
PASS No staging leak after success or failure
PASS Isolated test directory cleaned
29 checks passed
=== com.atsj.survey.service.ZipCsvPublisherTest ===
PASS Normalized archive path
PASS Predicate once per occurrence
PASS Exactly one archive entry
PASS Fixed entry filename
PASS DEFLATED compression method
PASS Uncompressed entry size matches data
PASS CRC matches decompressed bytes
PASS Exact decompressed CSV parity including duplicates and multiline Unicode
PASS CREATE rejects archive collision (FileAlreadyExistsException)
PASS Collision preserves complete archive bytes
PASS Exactly one archive entry
PASS Fixed entry filename
PASS DEFLATED compression method
PASS Uncompressed entry size matches data
PASS CRC matches decompressed bytes
PASS REPLACE header-only archive
PASS Failed entry write propagates (IOException)
PASS Entry failure preserves previous archive
PASS UTF-8 encoder reports malformed content (MalformedInputException)
PASS Encoder close failure preserves archive
PASS Predicate failure propagates (IllegalStateException)
PASS Failed predicate leaves no new ZIP
PASS Invalid identifier rejects ZIP content (IllegalArgumentException)
PASS Invalid content leaves no ZIP
PASS Temporary staging names cleaned
PASS Isolated test directory removed
26 checks passed
=== com.atsj.survey.service.ArtifactSha256Test ===
PASS Known empty SHA-256 vector
PASS Known abc SHA-256 vector
PASS Canonical 64-character lowercase hex
PASS Known digest verifies
PASS Exact buffer-boundary parity: 1
PASS Read-only digest: 1
PASS Exact buffer-boundary parity: 8191
PASS Read-only digest: 8191
PASS Exact buffer-boundary parity: 8192
PASS Read-only digest: 8192
PASS Exact buffer-boundary parity: 8193
PASS Read-only digest: 8193
PASS Exact buffer-boundary parity: 16425
PASS Read-only digest: 16425
PASS Exact buffer-boundary parity: 1048589
PASS Read-only digest: 1048589
PASS Same-length changed fixture
PASS Same-length mutation detected by digest
PASS Expected digest retained
PASS Actual changed digest retained
PASS Changed digest differs
PASS Original artifact remains valid
PASS Verification does not repair or mutate artifact
PASS Bad expected digest rejected before file open (IllegalArgumentException)
PASS Uppercase digest rejected (IllegalArgumentException)
PASS Trailing whitespace rejected (IllegalArgumentException)
PASS Non-hex digest rejected (IllegalArgumentException)
PASS Null expected digest rejected (IllegalArgumentException)
PASS Invalid result digest rejected (IllegalArgumentException)
PASS Missing artifact I/O error propagated (NoSuchFileException)
PASS Null path rejected (NullPointerException)
PASS Verification did not create missing artifact
PASS Isolated test directory removed
33 checks passed
=== com.atsj.survey.service.ArtifactReceiptTest ===
PASS Exact Unicode basename
PASS Read byte count
PASS Known digest from same read
PASS Injected clock observation Instant
PASS Explicit local observation provenance
PASS Receipt value equality and consistent hashCode
PASS Exact receipt verifies
PASS Later observation captures coherent count and digest
PASS Earlier immutable receipt unchanged
PASS Single-pass measurement parity
PASS Count includes partial final buffer
PASS Empty artifact has zero measured bytes
PASS Identical bytes under different name rejected by policy
PASS Rename mismatch false
PASS Same-size mutation isolated to digest mismatch
PASS Changed bytes rejected
PASS Verification does not modify file
PASS Different length exposes size and digest mismatches
PASS Different length rejected
PASS Expected value retained
PASS Reject path traversal-like filename (IllegalArgumentException)
PASS Reject backslash separator (IllegalArgumentException)
PASS Reject control characters (IllegalArgumentException)
PASS Reject blank filename (IllegalArgumentException)
PASS Reject negative bytes (IllegalArgumentException)
PASS Reject malformed digest (IllegalArgumentException)
PASS Reject null observation time (NullPointerException)
PASS Reject null provenance (NullPointerException)
PASS Invalid measurement rejected (IllegalArgumentException)
PASS Invalid measurement digest rejected (IllegalArgumentException)
PASS Missing artifact fails (NoSuchFileException)
PASS Reject null clock before opening file (NullPointerException)
PASS Observation never creates artifact
PASS Isolated test directory removed
34 checks passed
=== com.atsj.survey.service.ArtifactReceiptCodecTest ===
PASS Exact UTF-8 canonical bytes, LF and equals preservation
PASS Unicode receipt round trip
PASS Canonical re-encoding identical
PASS Long maximum round trip
PASS Zero count round trip
PASS Returned byte array does not mutate receipt
PASS Reject noncanonical structure (IllegalArgumentException)
PASS Reject noncanonical structure (IllegalArgumentException)
PASS Reject noncanonical structure (IllegalArgumentException)
PASS Reject noncanonical structure (IllegalArgumentException)
PASS Reject noncanonical structure (IllegalArgumentException)
PASS Reject noncanonical structure (IllegalArgumentException)
PASS Reject noncanonical structure (IllegalArgumentException)
PASS Reject noncanonical structure (IllegalArgumentException)
PASS Reject noncanonical structure (IllegalArgumentException)
PASS Reject malformed UTF-8 (IllegalArgumentException)
PASS Reject noncanonical or out-of-range byte count: 03 (IllegalArgumentException)
PASS Reject noncanonical or out-of-range byte count: +3 (IllegalArgumentException)
PASS Reject noncanonical or out-of-range byte count: -3 (IllegalArgumentException)
PASS Reject noncanonical or out-of-range byte count: 3  (IllegalArgumentException)
PASS Reject noncanonical or out-of-range byte count: 9223372036854775808 (IllegalArgumentException)
PASS Reject uppercase digest (IllegalArgumentException)
PASS Reject noncanonical timestamp (IllegalArgumentException)
PASS Reject unknown provenance (IllegalArgumentException)
PASS Reject illegal filename (IllegalArgumentException)
PASS Exactly maximum receipt bytes accepted
PASS Maximum-sized document round trip
PASS Encoder rejects oversized receipt (IllegalArgumentException)
PASS Decoder rejects oversized input (IllegalArgumentException)
PASS Bounded file reader rejects oversized document (IllegalArgumentException)
PASS Published v1 receipt decoded
PASS CREATE collision fails (FileAlreadyExistsException)
PASS Existing receipt survives collision
PASS Oversized replacement fails before staging (IllegalArgumentException)
PASS Encoding failure preserves prior file
PASS Explicit REPLACE publishes complete new receipt
PASS No staged names remain
PASS Isolated test directory removed
38 checks passed
=== com.atsj.survey.service.ArtifactReceiptBatchTest ===
PASS One typed outcome per occurrence
PASS Original order including duplicate request
PASS Exact stage-specific mixed statuses and continuation
PASS Matched typed result
PASS Mismatch typed result
PASS Mismatch retains detailed flags
PASS Invalid receipt error precedes missing artifact error
PASS Receipt I/O diagnostic retained
PASS Artifact I/O diagnostic retained
PASS Two match occurrences
PASS One MISMATCH occurrence
PASS One INVALID_RECEIPT occurrence
PASS One RECEIPT_IO_ERROR occurrence
PASS One INVALID_ARTIFACT occurrence
PASS One ARTIFACT_IO_ERROR occurrence
PASS Counts reconcile to total
PASS Mixed report not all matched
PASS Report independent of mutable input
PASS Outcome list immutable (UnsupportedOperationException)
PASS Summary map immutable (UnsupportedOperationException)
PASS Batch never changes artifacts
PASS No missing artifact created
PASS All-valid duplicate batch
PASS Zero category retained
PASS Empty batch allMatched by vacuous truth
PASS Empty batch includes all zero counts
PASS Null batch rejected (NullPointerException)
PASS Null request rejected before processing (NullPointerException)
PASS Null artifact path rejected (NullPointerException)
PASS Null receipt path rejected (NullPointerException)
PASS Failure cannot claim match (IllegalArgumentException)
PASS Blank failure diagnostic rejected (IllegalArgumentException)
PASS Null report entry rejected (NullPointerException)
PASS Isolated test directory removed
34 checks passed
=== com.atsj.survey.service.BatchRequestManifestTest ===
PASS All physical rows retained
PASS Rejected and accepted counts reconcile
PASS First data physical line 2
PASS Exact Unicode and spaces in relative path
PASS Equals sign retained
PASS Last duplicate retains position
PASS Exact path and structural diagnostic order
PASS Missing ordinary path retained for batch I/O classification
PASS Outside file not changed
PASS Parsed row list immutable
PASS CRLF supported
PASS Header only without final LF
PASS Header only with final LF
PASS Wrong header rejected (REQUEST_MANIFEST_HEADER)
PASS BOM rejected (REQUEST_MANIFEST_HEADER)
PASS Invalid UTF-8 rejected (REQUEST_MANIFEST_INVALID_UTF8)
PASS Exact row limit accepted
PASS Extra row rejected globally (REQUEST_MANIFEST_TOO_MANY_ROWS)
PASS Exact byte bound accepted and invalid row diagnosed
PASS Oversized document rejected before decoding (REQUEST_MANIFEST_TOO_LARGE)
PASS Root must be directory (REQUEST_ROOT_NOT_DIRECTORY)
PASS Isolated test directory removed
22 checks passed
=== com.atsj.survey.service.ManifestValidationReportTest ===
PASS Physical lines preserved including rejection
PASS Exact order of mixed statuses
PASS Match flags retained
PASS Stable rejection code without comparison
PASS Mismatch keeps true and false flags
PASS Artifact failure code without raw message
PASS Stage failure codes
PASS Duplicate final match retained
PASS Summary reconciles matches and rejections
PASS Zero category and exact count vocabulary
PASS Derived total and aggregate verdict
PASS Source artifacts unchanged
PASS Report snapshots caller list
PASS Rows immutable (UnsupportedOperationException)
PASS Derived counts immutable (UnsupportedOperationException)
PASS Nonconsecutive physical lines rejected (IllegalArgumentException)
PASS Header is not data (IllegalArgumentException)
PASS Match must have all true flags (IllegalArgumentException)
PASS Mismatch requires flags (IllegalArgumentException)
PASS Rejection requires recognized code (IllegalArgumentException)
PASS Stage code must match status (IllegalArgumentException)
PASS Failure cannot carry comparison (IllegalArgumentException)
PASS Empty report counts and verdict
PASS Exact CSV schema and CRLF
PASS Comparison false distinct from unavailable field
PASS Rejection cells not applicable
PASS Failure uses stable stage code
PASS Export excludes paths and raw exception messages
PASS Staged publication returns exact target
PASS Published bytes match writer
PASS CREATE refuses existing destination (FileAlreadyExistsException)
PASS Collision leaves previous report unchanged
PASS No staged temporary file remains
PASS Empty export has header only
PASS Isolated test directory removed
35 checks passed
=== com.atsj.survey.service.RemediationReviewTest ===
PASS Limit and omitted count reconcile
PASS Late paths displace earlier lower priorities; same priority uses line
PASS Path policy and symlink share category
PASS Integrity mismatch counted independent of selection
PASS Row shape mapped to manifest format
PASS Receipt invalid and I/O share category
PASS Artifact invalid and I/O share category
PASS All category counts reconcile
PASS Full explicit order and stable physical-line ties
PASS Bounded review equals complete prefix
PASS Matching rows excluded
PASS Original mismatch flags remain accessible
PASS Tie at cutoff retains earlier physical line
PASS Original report unchanged
PASS Selected items immutable (UnsupportedOperationException)
PASS Category counts immutable (UnsupportedOperationException)
PASS Match cannot become remediation item (IllegalArgumentException)
PASS Incorrect category rejected (IllegalArgumentException)
PASS Zero limit is counts only
PASS Category counts independent of capacity
PASS Negative limit rejected (IllegalArgumentException)
PASS Over-limit rejected (IllegalArgumentException)
PASS Null report rejected (NullPointerException)
PASS Empty report yields empty review
PASS Empty report includes zero categories
PASS All matched report has no remediation
PASS Bounded heap equals full-sort oracle at max input and limit 0
PASS Reconcile max-input counts at limit 0
PASS Bounded heap equals full-sort oracle at max input and limit 1
PASS Reconcile max-input counts at limit 1
PASS Bounded heap equals full-sort oracle at max input and limit 2
PASS Reconcile max-input counts at limit 2
PASS Bounded heap equals full-sort oracle at max input and limit 17
PASS Reconcile max-input counts at limit 17
PASS Bounded heap equals full-sort oracle at max input and limit 100
PASS Reconcile max-input counts at limit 100
PASS Bounded heap equals full-sort oracle at max input and limit 255
PASS Reconcile max-input counts at limit 255
PASS Bounded heap equals full-sort oracle at max input and limit 256
PASS Reconcile max-input counts at limit 256
PASS Maximum input retained
41 checks passed
=== com.atsj.survey.service.RemediationWorkItemTest ===
PASS Initial snapshot remains open
PASS Started snapshot preserved
PASS Deferred snapshot preserved
PASS Resumed snapshot preserved
PASS Reviewed disposition complete
PASS Exact predecessor states
PASS Exact successor states
PASS Exact accepted decision order
PASS Explicit decision time retained
PASS Actor and reason retained
PASS Stable scoped key and original issue across snapshots
PASS Reviewed does not mean repaired
PASS History exposed immutably (UnsupportedOperationException)
PASS Same physical line in another review has another key
PASS Allow OPEN / BEGIN_REVIEW -> IN_REVIEW
PASS Prior history unchanged for OPEN / BEGIN_REVIEW
PASS Reject OPEN / DEFER (IllegalStateException)
PASS Prior history unchanged for OPEN / DEFER
PASS Reject OPEN / RESUME (IllegalStateException)
PASS Prior history unchanged for OPEN / RESUME
PASS Reject OPEN / COMPLETE_REVIEW (IllegalStateException)
PASS Prior history unchanged for OPEN / COMPLETE_REVIEW
PASS Reject IN_REVIEW / BEGIN_REVIEW (IllegalStateException)
PASS Prior history unchanged for IN_REVIEW / BEGIN_REVIEW
PASS Allow IN_REVIEW / DEFER -> DEFERRED
PASS Prior history unchanged for IN_REVIEW / DEFER
PASS Reject IN_REVIEW / RESUME (IllegalStateException)
PASS Prior history unchanged for IN_REVIEW / RESUME
PASS Allow IN_REVIEW / COMPLETE_REVIEW -> REVIEWED
PASS Prior history unchanged for IN_REVIEW / COMPLETE_REVIEW
PASS Reject DEFERRED / BEGIN_REVIEW (IllegalStateException)
PASS Prior history unchanged for DEFERRED / BEGIN_REVIEW
PASS Reject DEFERRED / DEFER (IllegalStateException)
PASS Prior history unchanged for DEFERRED / DEFER
PASS Allow DEFERRED / RESUME -> IN_REVIEW
PASS Prior history unchanged for DEFERRED / RESUME
PASS Reject DEFERRED / COMPLETE_REVIEW (IllegalStateException)
PASS Prior history unchanged for DEFERRED / COMPLETE_REVIEW
PASS Reject REVIEWED / BEGIN_REVIEW (IllegalStateException)
PASS Prior history unchanged for REVIEWED / BEGIN_REVIEW
PASS Reject REVIEWED / DEFER (IllegalStateException)
PASS Prior history unchanged for REVIEWED / DEFER
PASS Reject REVIEWED / RESUME (IllegalStateException)
PASS Prior history unchanged for REVIEWED / RESUME
PASS Reject REVIEWED / COMPLETE_REVIEW (IllegalStateException)
PASS Prior history unchanged for REVIEWED / COMPLETE_REVIEW
PASS Backdated decision rejected (IllegalArgumentException)
PASS Rejected timestamp does not change snapshot
PASS Equal timestamp accepted
PASS Null decision rejected (NullPointerException)
PASS Null issue rejected (NullPointerException)
PASS Invalid review ID rejected (IllegalArgumentException)
PASS Header line is not work-item key (IllegalArgumentException)
PASS Out-of-range line rejected (IllegalArgumentException)
PASS Maximum physical line accepted
PASS Malformed actor rejected (IllegalArgumentException)
PASS Blank actor rejected (IllegalArgumentException)
PASS Overlength actor rejected (IllegalArgumentException)
PASS Blank reason rejected (IllegalArgumentException)
PASS Control characters rejected (IllegalArgumentException)
PASS Overlength reason rejected (IllegalArgumentException)
PASS Unpaired surrogate rejected (IllegalArgumentException)
PASS Unicode reason trimmed without loss
PASS Reason bound counts Unicode code points
PASS Null action rejected (NullPointerException)
PASS Null timestamp rejected (NullPointerException)
PASS Cannot forge allowed action with incorrect target (IllegalArgumentException)
67 checks passed
=== com.atsj.survey.service.RemediationSessionTest ===
PASS Scope retained
PASS Total selected and omitted reconcile
PASS Priority order retained by ordered map
PASS Exact value-equal key finds selected item
PASS Same line in other scope not found
PASS Omitted key not found
PASS Initial items independently OPEN
PASS Exposed item list immutable (UnsupportedOperationException)
PASS Null key rejected (NullPointerException)
PASS Null prioritized review rejected (NullPointerException)
PASS Empty session still validates scope (IllegalArgumentException)
PASS No issues empty session
PASS Zero limit retains omitted count
PASS Empty batch is same snapshot no-op
PASS Two commands publish a new snapshot
PASS Update order does not reorder priority list
PASS Both independent decisions applied
PASS Both revisions increment once
PASS Old states unchanged
PASS Old histories unchanged
PASS Untouched immutable snapshot reused
PASS Counts immutable across updates
PASS Further command uses current item revision
PASS Earlier accepted snapshot retained
PASS Reviewed is not repaired
PASS Retry of original command rejected as stale
PASS Stale revision after valid first command typed rejection
PASS Stale revision after valid first command exact failure index/key/reason
PASS Stale revision after valid first command original snapshots unchanged
PASS Stale revision after valid first command no partial update escaped
PASS Duplicate command typed rejection
PASS Duplicate command exact failure index/key/reason
PASS Duplicate command original snapshots unchanged
PASS Duplicate command no partial update escaped
PASS Foreign scope typed rejection
PASS Foreign scope exact failure index/key/reason
PASS Foreign scope original snapshots unchanged
PASS Foreign scope no partial update escaped
PASS Unselected key typed rejection
PASS Unselected key exact failure index/key/reason
PASS Unselected key original snapshots unchanged
PASS Unselected key no partial update escaped
PASS Illegal later transition typed rejection
PASS Illegal later transition exact failure index/key/reason
PASS Illegal later transition original snapshots unchanged
PASS Illegal later transition no partial update escaped
PASS Backdated later decision typed rejection
PASS Backdated later decision exact failure index/key/reason
PASS Backdated later decision original snapshots unchanged
PASS Backdated later decision no partial update escaped
PASS Backdated rejection retains earlier seed only
PASS Fail first, revision checked before transition typed rejection
PASS Fail first, revision checked before transition exact failure index/key/reason
PASS Fail first, revision checked before transition original snapshots unchanged
PASS Fail first, revision checked before transition no partial update escaped
PASS Null batch malformed (NullPointerException)
PASS Null command rejected before staging (NullPointerException)
PASS Negative revision rejected (IllegalArgumentException)
PASS Null command key rejected (NullPointerException)
PASS Null decision rejected (NullPointerException)
PASS Impossible applied count rejected (IllegalArgumentException)
PASS Impossible rejection index rejected (IllegalArgumentException)
PASS Batch over manifest bound rejected (IllegalArgumentException)
PASS Maximum 256 distinct commands accepted
PASS Reverse command order leaves maximum session sorted
PASS Maximum batch all states and revisions correct
PASS Maximum original snapshot independent
PASS Input list modification does not change result
68 checks passed
=== com.atsj.survey.service.RemediationAuditTest ===
PASS Summary retains scope
PASS Selected plus omitted equals total
PASS Before snapshot counts
PASS All state keys included
PASS Exact four state counters
PASS State count reconciliation
PASS Sum revisions counts all four accepted decisions
PASS Original summary remains immutable
PASS State map cannot be mutated (UnsupportedOperationException)
PASS Rejected after valid staged command
PASS Rejection contributes no accepted decision
PASS Staged third decision not committed
PASS Null session rejected (NullPointerException)
PASS Exact CSV, escaped Unicode reason, ordered revisions and original status
PASS Identical snapshot is deterministic
PASS Prior snapshot audit remains header only
PASS Audit row count reconciles to revisions
PASS Zero selection header only
PASS Empty report header only
PASS Zero selection summary retains omitted
PASS All empty state counters zero
PASS Null session rejected by writer (NullPointerException)
PASS Null writer rejected (NullPointerException)
PASS Writer failure propagates (IOException)
PASS Caller owns writer on failure
PASS Publish returns created path
PASS UTF-8 file byte parity
PASS No-clobber collision rejected (FileAlreadyExistsException)
PASS Existing audit bytes unchanged
PASS No leaked staging files
PASS Maximum selected items and 512 accepted revisions
PASS Maximum audit includes all 512 decisions
PASS Stable first and last item despite reverse command order
PASS Original maximum snapshot unchanged
34 checks passed
=== com.atsj.survey.service.DecisionCommandFileTest ===
PASS Physical command line distinct from item line
PASS Exact Unicode comma quote reason
PASS Typed timestamp and action
PASS CRLF accepted
PASS No final newline accepted
PASS Both header-only forms
PASS Second terminal newline is blank row
PASS Unknown version rejected
PASS BOM not part of grammar
PASS Missing header
PASS Wrong header
PASS Malformed UTF-8 rejected
PASS One byte beyond bound rejected
PASS Exact byte bound reaches row diagnostics
PASS Wrong number of columns
PASS Extra tab rejected
PASS Reject item line 1
PASS Reject item line 258
PASS Reject item line 02
PASS Reject item line +2
PASS Reject item line -2
PASS Reject item line 2147483648
PASS Reject item line ٢
PASS Malformed scope
PASS Reject revision -1
PASS Reject revision 00
PASS Reject revision +0
PASS Reject revision 2147483648
PASS Reject revision ٠
PASS Action case sensitive
PASS Actor validation
PASS Malformed timestamp
PASS Noncanonical time rejected
PASS Reject invalid reason length/padding/control 0
PASS Reject invalid reason length/padding/control 8
PASS Reject invalid reason length/padding/control 241
PASS Reject invalid reason length/padding/control 8
PASS Reject invalid reason length/padding/control 8
PASS Maximum typed revision and Unicode reason
PASS Mixed rows retain all physical lines
PASS Parsed rows immutable (UnsupportedOperationException)
PASS Forged noncontiguous row rejected (IllegalArgumentException)
PASS Any invalid row rejects whole file
PASS Valid subset not applied
PASS File diagnostic propagated
PASS File rejection retains prior
PASS Both valid rows applied
PASS Priority order preserved
PASS Successful new session retains original
PASS Header only no-op
PASS Stale revision exact physical line/key/reason
PASS Stale revision original unchanged
PASS Duplicate key exact physical line/key/reason
PASS Duplicate key original unchanged
PASS Foreign key exact physical line/key/reason
PASS Foreign key original unchanged
PASS Unselected key exact physical line/key/reason
PASS Unselected key original unchanged
PASS Illegal action exact physical line/key/reason
PASS Illegal action original unchanged
PASS Backdated exact physical line/key/reason
PASS Backdated original unchanged
PASS Staged update discarded after backdated rejection
PASS Maximum rows and exact final physical line
PASS Maximum distinct commands applied
PASS Maximum original unchanged
PASS 257 rows rejected
PASS File read delegates to parser
PASS Bounded file read rejects extra byte
PASS Missing file propagates I/O failure (NoSuchFileException)
70 checks passed
=== com.atsj.survey.service.RemediationSnapshotTest ===
PASS New restored immutable session
PASS Selected and omitted metadata retained
PASS Priority order retained
PASS Exact issue evidence and scoped key 0
PASS Derived state and full transition history 0
PASS Exact issue evidence and scoped key 1
PASS Derived state and full transition history 1
PASS Exact comparison flags
PASS Round-trip Unicode reason
PASS Exact canonical round-trip bytes
PASS Same snapshot deterministic
PASS Restored revision continues lifecycle
PASS Earlier restored snapshot unchanged
PASS Stale revision rejected after restoration
PASS Original source unchanged
PASS Exact empty snapshot
PASS Empty snapshot restored
PASS Zero selection retains omission
PASS Claimed state cannot bypass lifecycle (STATE)
PASS Noncontiguous revision rejected (HISTORY)
PASS Illegal first transition rejected (HISTORY)
PASS Invalid actor rejected (HISTORY)
PASS Noncanonical timestamp rejected (HISTORY)
PASS Noncanonical reason rejected (HISTORY)
PASS Backdated replay rejected (HISTORY)
PASS Mismatched row cannot claim all comparison flags (ITEM)
PASS Inconsistent issue category rejected (ITEM)
PASS Selected cannot exceed total (COUNT)
PASS Noncanonical count rejected (COUNT)
PASS Unknown version rejected (VERSION)
PASS Trailing data rejected (STRUCTURE)
PASS Missing final LF rejected (STRUCTURE)
PASS CRLF not canonical snapshot (VERSION)
PASS Malformed UTF-8 rejected (UTF8)
PASS One byte beyond bound rejected (SIZE)
PASS Duplicate item key rejected (SELECTION)
PASS Reversed priority order rejected (SELECTION)
PASS Invalid scope rejected (SELECTION)
PASS Item history bound enforced before replay (COUNT)
PASS Published new file
PASS File read and canonical byte parity
PASS No-clobber collision
PASS Existing file unchanged
PASS No abandoned staging file
PASS Bounded file read (SIZE)
PASS Maximum 256 selected items restored
PASS Maximum 1024 decisions and 64 per item restored
PASS Encode rejects item beyond storage history limit (COUNT)
PASS Encode rejects total beyond storage history limit (COUNT)
PASS Encode rejects byte limit even when history counts valid (SIZE)
50 checks passed
=== com.atsj.survey.service.RemediationLineageTest ===
PASS Root sentinel
PASS Exact envelope header
PASS Canonical SHA-256 text
PASS Fingerprint stable on restore
PASS Canonical full envelope byte parity
PASS Defensive array copy
PASS Child binds exact full parent fingerprint
PASS New entry has new fingerprint
PASS Root to child verified
PASS Restored child edge verified
PASS One item advances while other history remains
PASS Unchanged item full history preserved
PASS Immutable parent state unchanged
PASS Divergent siblings share revision
PASS Same revision different history yields different fingerprint
PASS Explicit sibling allowed
PASS Substituted sibling blocked (PARENT_MISMATCH)
PASS Child not attached to sibling (PARENT_MISMATCH)
PASS Expected digest cannot be root sentinel (PARENT_FORMAT)
PASS Uppercase expected digest rejected (PARENT_FORMAT)
PASS Root with history rejected (ROOT_HISTORY)
PASS Root may have zero selection
PASS Empty selection cannot create successor (EMPTY_BATCH)
PASS No-op batch rejected (EMPTY_BATCH)
PASS Locally valid history mutation changes fingerprint
PASS Rewritten accepted history rejected by edge (HISTORY)
PASS Skipping more than one revision rejected (HISTORY)
PASS History deletion rejected (HISTORY)
PASS Different scope rejected (METADATA)
PASS Different selection rejected (METADATA)
PASS Different original evidence rejected (METADATA)
PASS Unsupported envelope version rejected (HEADER)
PASS Short parent hash rejected (PARENT_FORMAT)
PASS Overlong parent field rejected (HEADER)
PASS Truncated header rejected (HEADER)
PASS Forged root history rejected (ROOT_HISTORY)
PASS Envelope byte cap (SIZE)
PASS Embedded snapshot validation retained
PASS Wrong expected parent fails before publish (PARENT_MISMATCH)
PASS Rejected successor absent
PASS Published child edge valid
PASS CREATE collision rejected
PASS Existing child unmodified
PASS Parent file unmodified
PASS No-op publication rejected (EMPTY_BATCH)
PASS No-op successor absent
PASS No abandoned staging files
47 checks passed
=== AcceptedSurveyTest ===
PASS all accessor values
PASS fractional average
PASS MISSING_RECORD
PASS INVALID_ID
PASS INVALID_COUNT
PASS INVALID_BYTES
PASS INVALID_LATITUDE
PASS INVALID_LONGITUDE
PASS compact array and order
PASS empty import
PASS all invalid import
PASS null import contract
12 checks passed
=== BatchSubmissionTest ===
PASS zero arguments
PASS one argument default
PASS multiple arguments
PASS array order
PASS explicit source
PASS input unchanged
PASS coordinate preserved
PASS INVALID_SOURCE
PASS INVALID_SOURCE
PASS MISSING_ARRAY
PASS MISSING_RECORD
PASS INVALID_LATITUDE
12 checks passed
=== FullSurveyBatchTest ===
PASS valid record
PASS invalid latitude
PASS missing record
PASS blank ID
PASS null ID
PASS mixed totals
PASS first invalid index
PASS empty batch
PASS all valid
PASS null array contract
10 checks passed
=== RoutePolicyTest ===
PASS manual route
PASS import route
PASS partner route
PASS statement parity MANUAL
PASS statement parity IMPORT
PASS statement parity PARTNER
PASS import below threshold
PASS import at threshold
PASS partner not import
PASS null route rejected
PASS invalid count rejected
PASS external parser preserved
12 checks passed
=== SubmissionTest ===
PASS constructor default
PASS constructor explicit
PASS overload defaults agree
PASS explicit source preserved
PASS coordinate preserved
PASS fractional average
PASS INVALID_SOURCE
PASS INVALID_SOURCE
PASS missing accepted survey
PASS INVALID_LATITUDE
10 checks passed
=== SurveyBatchTest ===
PASS mixed accepted
PASS mixed rejected
PASS empty accepted
PASS empty rejected
PASS all invalid accepted
PASS all invalid rejected
PASS first invalid
PASS all valid
PASS empty search
9 checks passed
=== SurveyValidationTest ===
PASS normal -> VALID
PASS zero count -> INVALID_COUNT
PASS negative count -> INVALID_COUNT
PASS negative bytes -> INVALID_BYTES
PASS lower boundaries -> VALID
PASS upper boundaries -> VALID
PASS latitude outside -> INVALID_LATITUDE
PASS longitude outside -> INVALID_LONGITUDE
PASS NaN latitude -> INVALID_LATITUDE
PASS infinite longitude -> INVALID_LONGITUDE
PASS fractional average and zero count guard
12 checks passed
=== TypedSubmissionTest ===
PASS three categories
PASS enum identity
PASS display label
PASS default
PASS order and typed source
PASS metadata preserved
PASS external partner
PASS empty batch
PASS UNKNOWN_SOURCE
PASS UNKNOWN_SOURCE
PASS INVALID_SOURCE
PASS INVALID_SOURCE
PASS MISSING_ARRAY
PASS MISSING_RECORD
PASS INVALID_LATITUDE
PASS typed null source
PASS legacy contract unchanged
17 checks passed
All configured test entry points completed successfully.
mkdir -p build/dist
java -m jdk.jartool/sun.tools.jar.Main --create --file "build/dist/atsj-manifest.jar" --main-class "com.atsj.survey.cli.ManifestImportDemo" -C build/packaged/main .
Packaged build/dist/atsj-manifest.jar
Exit code: 0
```

## D051-A19

```text
$ java -jar build/dist/atsj-manifest.jar packaged/fixtures/manifest/mixed.tsv
Line 2: ACCEPTED
Line 3: ACCEPTED
Line 4: DUPLICATE_ID
Line 5: INVALID_NUMERIC_FIELD
Line 6: INVALID_NUMERIC_FIELD
Line 7: INVALID_COLUMN_COUNT
Line 8: INVALID_COUNT
Line 9: INVALID_LATITUDE
Line 10: INVALID_COLUMN_COUNT
Line 11: ACCEPTED
Line 12: ACCEPTED
Attempted=11 Accepted=4 Rejected=7
Registry size=4 Total images=37
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OrderedReviewDemo packaged/fixtures/manifest/mixed.tsv
Natural IDs=[SUR-1601, SUR-1602, SUR-1603, SUR-తెలుగు]
Image-ranked top=[SUR-1601, SUR-1602] Next=2
Image-ranked rest=[SUR-తెలుగు, SUR-1603]
Byte-ranked IDs=[SUR-1601, SUR-1602, SUR-తెలుగు, SUR-1603]
Original order=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]
Registry unchanged=true Images=37
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.FilteredReviewDemo packaged/fixtures/manifest/mixed.tsv
AND IDs=[SUR-1602, SUR-1601]
OR IDs=[SUR-1602, SUR-1601, SUR-తెలుగు]
NOT IDs=[SUR-1603, SUR-తెలుగు]
Prefix IDs=[SUR-తెలుగు]
Filtered ranked first=[SUR-1601] Total=2 Next=1
Filtered ranked second=[SUR-1602] Has next=false
Empty total=0
Original IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]
Registry unchanged=true Images=37
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.StreamReviewDemo packaged/fixtures/manifest/mixed.tsv
Stream ranked IDs=[SUR-1601, SUR-1602]
Page one=[SUR-1601] Total=2 Next=1
Page two=[SUR-1602] Has next=false
Top ID=[SUR-1601]
First encountered=SUR-1602
Missing match=<none>
Loop parity=true
Original IDs=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]
Registry unchanged=true Images=37
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.NumericReviewDemo packaged/fixtures/manifest/mixed.tsv
All Surveys=4 Images=37 Bytes=370
All Min=3 Max=20 AvgImages=9.25
All MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00
Filtered Surveys=2 Images=30 Bytes=300
Filtered Min=10 Max=20 AvgImages=15.00
Filtered MeanSurveyBytesPerImage=10.00 WeightedBytesPerImage=10.00
Empty Surveys=0 Images=0 Bytes=0
Empty Min=<none> Max=<none> AvgImages=<none>
Empty MeanSurveyBytesPerImage=<none> WeightedBytesPerImage=<none>
Loop parity=true
Registry unchanged=true Surveys=4
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.GroupedReviewDemo packaged/fixtures/manifest/mixed.tsv
SMALL Surveys=2 Images=7 Bytes=70
MEDIUM Surveys=1 Images=10 Bytes=100
LARGE Surveys=1 Images=20 Bytes=200
AtLeast10=false Surveys=2 Images=7 Bytes=70
AtLeast10=true Surveys=2 Images=30 Bytes=300
Filtered bands=[MEDIUM, LARGE]
Empty=false Surveys=0 Images=0 Bytes=0
Empty=true Surveys=0 Images=0 Bytes=0
Group parity=true
Partition parity=true
Registry unchanged=true
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.MapReviewDemo packaged/fixtures/manifest/mixed.tsv
Index keys=[SUR-1602, SUR-1601, SUR-1603, SUR-తెలుగు]
SUR-1602 images=10
Missing ID=null
SMALL representative=SUR-తెలుగు
MEDIUM representative=SUR-1602
LARGE representative=SUR-1601
SMALL IDs=[SUR-1603, SUR-తెలుగు]
MEDIUM IDs=[SUR-1602]
LARGE IDs=[SUR-1601]
Index parity=true
Grouped ID count=4
Registry unchanged=true
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OptionalReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15
Preferred present=true
Selected ID=SUR-1601
Selected images=20
First eligible ID=SUR-1601
Registry unchanged=true
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RecordReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15
Selected=SurveyReviewValue[id=SUR-1601, images=20, bytes=200]
Ranked IDs=[SUR-1601]
First ranked=SUR-1601
Report size=1
Registry unchanged=true
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.OutcomeReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15
Outcome=FALLBACK id=SUR-1601 images=20 bytes=200
Optional parity=true
Registry unchanged=true
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimestampReviewDemo packaged/fixtures/manifest/mixed.tsv SUR-1602 SUR-1601 15 2026-11-01T06:30:00Z America/Chicago
Outcome=FALLBACK id=SUR-1601 images=20 bytes=200
ReviewedAt=2026-11-01T06:30:00Z
Display=2026-11-01T01:30-05:00[America/Chicago]
Instant round trip=true
Outcome parity=true
Registry unchanged=true
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.TimeWindowReviewDemo packaged/fixtures/manifest/mixed.tsv 2026-11-01 America/Chicago
Report date=2026-11-01 zone=America/Chicago
Window UTC=[2026-11-01T05:00:00Z, 2026-11-02T06:00:00Z)
Elapsed=PT25H
Fixture reviews=4 matched=2
2026-11-01T05:00:00Z FALLBACK id=SUR-1601 images=20 bytes=200
2026-11-02T05:59:59.999999999Z NO_ELIGIBLE preferred=SUR-1602 fallback=SUR-1601
Registry unchanged=true
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.CostEstimateDemo packaged/fixtures/manifest/mixed.tsv 0.015 0.125
Illustrative rates USD/image=0.015000 USD/decimal GB=0.125000
Accepted surveys=4
Exact image cost=0.555000
Exact storage cost=0.000000046250000
Exact estimate=0.555000046250000
Rounded estimate USD=0.56
Registry unchanged=true
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ProcessingReferenceDemo packaged/fixtures/manifest/mixed.tsv SUR-తెలుగు PR-20261216-000042
Draft reference=PR-20261216-000042
Reference date=2026-12-16 sequence=42
Survey=SUR-తెలుగు images=4 bytes=40
Draft only; no job scheduled
Registry unchanged=true size=4
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ExactInventoryDemo packaged/fixtures/manifest/large-totals.tsv
Exact surveys=2
Exact images=4294967294
Exact bytes=18446744073709551614
Legacy exact byte conversion rejected: BigInteger out of long range
Prior checked-long report rejected: long overflow
Registry unchanged=true
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryTextReportDemo packaged/fixtures/manifest/large-totals.tsv 0
INVENTORY REPORT
row id="SUR-LARGE-A" images=2147483647 bytes=9223372036854775807
row id="SUR-LARGE-B" images=2147483647 bytes=9223372036854775807
TOTAL surveys=2 images=4294967294 bytes=18446744073709551614
Registry unchanged=true
Exit code: 0
```

```text
$ mkdir -p build/csv-exports
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryCsvExportDemo packaged/fixtures/manifest/large-totals.tsv 0 > build/csv-exports/jar-big.csv
Registry unchanged=true
Exit code: 0
```

```text
$ python3 ../day-035/setup/verify-csv.py big build/csv-exports/jar-big.csv
big: 109 UTF-8 bytes; 2 data records; all 3 fields per record
["id", "images", "bytes"]
["SUR-LARGE-A", "2147483647", "9223372036854775807"]
["SUR-LARGE-B", "2147483647", "9223372036854775807"]
Verified images=4294967294 bytes=18446744073709551614
PASS independent CSV round trip
Exit code: 0
```

```text
$ mkdir -p build/published
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryCsvFileDemo packaged/fixtures/manifest/mixed.tsv 0 build/published/jar.csv CREATE
Mode=CREATE; output=jar.csv; bytes=103
Registry unchanged=true
Exit code: 0
```

```text
$ python3 ../day-035/setup/verify-csv.py mixed build/published/jar.csv
mixed: 103 UTF-8 bytes; 4 data records; all 3 fields per record
["id", "images", "bytes"]
["SUR-1602", "10", "100"]
["SUR-1601", "20", "200"]
["SUR-1603", "3", "30"]
["SUR-తెలుగు", "4", "40"]
Verified images=37 bytes=370
PASS independent CSV round trip
Exit code: 0
```

```text
$ mkdir -p build/streamed
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryStreamingCsvDemo packaged/fixtures/manifest/mixed.tsv 0 build/streamed/jar.csv CREATE
Mode=CREATE; output=jar.csv; bytes=103
Registry unchanged=true
Exit code: 0
```

```text
$ python3 ../day-035/setup/verify-csv.py mixed build/streamed/jar.csv
mixed: 103 UTF-8 bytes; 4 data records; all 3 fields per record
["id", "images", "bytes"]
["SUR-1602", "10", "100"]
["SUR-1601", "20", "200"]
["SUR-1603", "3", "30"]
["SUR-తెలుగు", "4", "40"]
Verified images=37 bytes=370
PASS independent CSV round trip
Exit code: 0
```

```text
$ mkdir -p build/zip-exports
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.InventoryZipExportDemo packaged/fixtures/manifest/mixed.tsv 0 build/zip-exports/jar.zip CREATE
Mode=CREATE; archive=jar.zip; entry=inventory.csv; archive bytes=218
Registry unchanged=true
Exit code: 0
```

```text
$ python3 ../day-038/setup/verify-zip.py mixed build/zip-exports/jar.zip
ZIP entries=1; method=DEFLATED; archive=218 bytes; compressed entry=78; uncompressed entry=103
CRC32=94e2a0c1
["id", "images", "bytes"]
["SUR-1602", "10", "100"]
["SUR-1601", "20", "200"]
["SUR-1603", "3", "30"]
["SUR-తెలుగు", "4", "40"]
PASS independent ZIP and CSV verification
Exit code: 0
```

```text
$ mkdir -p build/digests
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactDigestDemo hash build/zip-exports/jar.zip > build/digests/jar.sha256
(No stdout/stderr)
Exit code: 0
```

```text
$ python3 ../day-039/setup/verify-digest.py build/zip-exports/jar.zip build/digests/jar.sha256
Artifact=jar.zip; bytes=218
Java SHA-256=15ce6c9c5c14cda1e4353a8600c679dfb7b807705f171d1da8414a9fd3a01b39
Python SHA-256=15ce6c9c5c14cda1e4353a8600c679dfb7b807705f171d1da8414a9fd3a01b39
PASS independent SHA-256 parity
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactDigestDemo verify build/zip-exports/jar.zip "$(cat build/digests/jar.sha256)"
Expected=15ce6c9c5c14cda1e4353a8600c679dfb7b807705f171d1da8414a9fd3a01b39
Actual=15ce6c9c5c14cda1e4353a8600c679dfb7b807705f171d1da8414a9fd3a01b39
Match=true
Exit code: 0
```

```text
$ mkdir -p build/receipts
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptDemo observe build/zip-exports/jar.zip > build/receipts/jar.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/receipts/jar.txt
filename=jar.zip
bytes=218
sha256=15ce6c9c5c14cda1e4353a8600c679dfb7b807705f171d1da8414a9fd3a01b39
observedAt=2026-12-17T08:56:13.267880516Z
provenance=LOCAL_READ_SHA256
Exit code: 0
```

```text
$ python3 ../day-040/setup/verify-receipt.py build/zip-exports/jar.zip build/receipts/jar.txt
Independent filename=jar.zip; bytes=218
Independent SHA-256=15ce6c9c5c14cda1e4353a8600c679dfb7b807705f171d1da8414a9fd3a01b39
PASS independent receipt observation parity
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptDemo verify build/zip-exports/jar.zip "$(sed -n 's/^filename=//p' build/receipts/jar.txt)" "$(sed -n 's/^bytes=//p' build/receipts/jar.txt)" "$(sed -n 's/^sha256=//p' build/receipts/jar.txt)" "$(sed -n 's/^observedAt=//p' build/receipts/jar.txt)" "$(sed -n 's/^provenance=//p' build/receipts/jar.txt)"
actualFilename=jar.zip
actualBytes=218
actualSha256=15ce6c9c5c14cda1e4353a8600c679dfb7b807705f171d1da8414a9fd3a01b39
filenameMatch=true
sizeMatch=true
digestMatch=true
match=true
Exit code: 0
```

```text
$ mkdir -p build/receipt-v1
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/zip-exports/jar.zip build/receipt-v1/jar.receipt CREATE
Receipt=jar.receipt; bytes=185
Exit code: 0
```

```text
$ python3 ../day-041/setup/verify-receipt-v1.py build/zip-exports/jar.zip build/receipt-v1/jar.receipt
Version=1; receipt bytes=185; artifact=jar.zip; artifact bytes=218
SHA-256=15ce6c9c5c14cda1e4353a8600c679dfb7b807705f171d1da8414a9fd3a01b39
PASS independent v1 receipt round trip
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo verify build/zip-exports/jar.zip build/receipt-v1/jar.receipt
filenameMatch=true
sizeMatch=true
digestMatch=true
match=true
Exit code: 0
```

```text
$ mkdir -p build/receipt-batch
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ReceiptBatchDemo build/zip-exports/jar.zip build/receipt-v1/jar.receipt build/zip-exports/jar.zip build/receipt-v1/jar.receipt > build/receipt-batch/jar.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/receipt-batch/jar.txt
item=1 status=MATCH filenameMatch=true sizeMatch=true digestMatch=true
item=2 status=MATCH filenameMatch=true sizeMatch=true digestMatch=true
MATCH=2
MISMATCH=0
INVALID_RECEIPT=0
RECEIPT_IO_ERROR=0
INVALID_ARTIFACT=0
ARTIFACT_IO_ERROR=0
total=2
allMatched=true
Exit code: 0
```

```text
$ python3 ../day-042/setup/verify-batch.py valid build/receipt-batch/jar.txt
Outcome order=MATCH,MATCH
Verified counts=MATCH:2, MISMATCH:0, INVALID_RECEIPT:0, RECEIPT_IO_ERROR:0, INVALID_ARTIFACT:0, ARTIFACT_IO_ERROR:0
PASS independent batch order and summary verification
Exit code: 0
```

```text
$ mkdir -p build/request-manifest
(No stdout/stderr)
Exit code: 0
```

```text
$ printf 'artifact\treceipt\nzip-exports/jar.zip\treceipt-v1/jar.receipt\nzip-exports/jar.zip\treceipt-v1/jar.receipt\n' > build/request-manifest/jar.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ReceiptManifestDemo build build/request-manifest/jar.tsv > build/request-manifest/jar.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/request-manifest/jar.txt
line=2 status=MATCH filenameMatch=true sizeMatch=true digestMatch=true
line=3 status=MATCH filenameMatch=true sizeMatch=true digestMatch=true
accepted=2
rejected=0
MATCH=2
MISMATCH=0
INVALID_RECEIPT=0
RECEIPT_IO_ERROR=0
INVALID_ARTIFACT=0
ARTIFACT_IO_ERROR=0
totalRows=2
allMatched=true
Exit code: 0
```

```text
$ python3 ../day-043/setup/verify-manifest-summary.py valid build/request-manifest/jar.txt
Line order=2:MATCH,3:MATCH
Rows=2; accepted=2; rejected=0
PASS independent physical-line and batch summary verification
Exit code: 0
```

```text
$ mkdir -p build/validation-report
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ManifestValidationReportDemo build build/request-manifest/jar.tsv build/validation-report/jar.csv > build/validation-report/jar.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/validation-report/jar.csv
line,status,code,filenameMatch,sizeMatch,digestMatch
2,MATCH,,true,true,true
3,MATCH,,true,true,true
Exit code: 0
```

```text
$ cat build/validation-report/jar.txt
report=/workspace/scratch/ba855da8e2ee/repo/career/project/build/validation-report/jar.csv
totalRows=2
REJECTED=0
MATCH=2
MISMATCH=0
INVALID_RECEIPT=0
RECEIPT_IO_ERROR=0
INVALID_ARTIFACT=0
ARTIFACT_IO_ERROR=0
allMatched=true
Exit code: 0
```

```text
$ python3 ../day-044/setup/verify-report.py valid build/validation-report/jar.csv build/validation-report/jar.txt
Physical rows=2:MATCH,3:MATCH
Counts=REJECTED:0, MATCH:2, MISMATCH:0, INVALID_RECEIPT:0, RECEIPT_IO_ERROR:0, INVALID_ARTIFACT:0, ARTIFACT_IO_ERROR:0
Exact six-column schema; flags and stable codes verified; no raw diagnostic fields
PASS independent CSV report round trip and summary reconciliation
Exit code: 0
```

```text
$ mkdir -p build/remediation
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationReviewDemo build build/request-manifest/jar.tsv 3 > build/remediation/jar.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/remediation/jar.txt
totalRows=2
limit=3
totalIssues=0
selected=0
omitted=0
PATH_REVIEW=0
INTEGRITY_REVIEW=0
MANIFEST_FORMAT=0
RECEIPT_REVIEW=0
ARTIFACT_REVIEW=0
Exit code: 0
```

```text
$ python3 ../day-045/setup/verify-remediation.py build/validation-report/jar.csv build/remediation/jar.txt 3
Full-sort oracle lines=
Total issues=0; selected=0; omitted=0
PASS independent full-sort priority oracle and category totals
Exit code: 0
```

```text
$ mkdir -p build/lifecycle
(No stdout/stderr)
Exit code: 0
```

```text
$ printf 'artifact\treceipt\nmissing.zip\treceipt-v1/jar.receipt\nzip-exports/jar.zip\tmissing.receipt\n../outside.zip\treceipt-v1/jar.receipt\nzip-exports/jar.zip\treceipt-v1/jar.receipt\n' > build/lifecycle/jar.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLifecycleDemo build build/lifecycle/jar.tsv REVIEW-46 walkthrough > build/lifecycle/jar.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/lifecycle/jar.txt
totalIssues=3
selected=1
scope=REVIEW-46 line=4 category=PATH_REVIEW originalStatus=REJECTED
initialState=OPEN
event=1 from=OPEN action=BEGIN_REVIEW to=IN_REVIEW actor=reviewer01 at=2026-12-17T09:00:00Z reason=Inspect reported issue
event=2 from=IN_REVIEW action=DEFER to=DEFERRED actor=reviewer01 at=2026-12-17T09:15:00Z reason=Await additional context
event=3 from=DEFERRED action=RESUME to=IN_REVIEW actor=reviewer02 at=2026-12-17T10:00:00Z reason=Review additional context
event=4 from=IN_REVIEW action=COMPLETE_REVIEW to=REVIEWED actor=reviewer02 at=2026-12-17T10:30:00Z reason=Document review disposition
priorState=OPEN
priorHistory=0
finalState=REVIEWED
finalHistory=4
originalStatus=REJECTED
repairPerformed=false
Exit code: 0
```

```text
$ python3 ../day-046/setup/verify-lifecycle.py walkthrough build/lifecycle/jar.txt
Independent state trace=OPEN -> IN_REVIEW -> DEFERRED -> IN_REVIEW -> REVIEWED
Four timestamped decisions; prior state OPEN; original validation still REJECTED
PASS independent lifecycle trace and immutable snapshot verification
Exit code: 0
```

```text
$ mkdir -p build/session/root/changed
(No stdout/stderr)
Exit code: 0
```

```text
$ printf abc > build/session/root/inventory.zip
(No stdout/stderr)
Exit code: 0
```

```text
$ printf abd > build/session/root/changed/inventory.zip
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/session/root/inventory.zip build/session/root/good.receipt CREATE
Receipt=good.receipt; bytes=189
Exit code: 0
```

```text
$ printf 'artifact\treceipt\nmissing.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\n../outside.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/session/mixed.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 conflict > build/session/jar-conflict.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/session/jar-conflict.txt
scope=REVIEW-47 total=3 selected=2 omitted=1
before line=4 state=OPEN revision=0 status=REJECTED
before line=3 state=OPEN revision=0 status=MISMATCH
result=REJECTED index=1 line=3 reason=REVISION_CONFLICT
original line=4 state=OPEN revision=0 status=REJECTED
original line=3 state=OPEN revision=0 status=MISMATCH
repairPerformed=false
Exit code: 0
```

```text
$ python3 ../day-047/setup/verify-session.py conflict build/session/jar-conflict.txt
PASS independent conflict: selected scope/order/counts, typed batch result, unchanged original snapshots and validation status
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSessionDemo build/session/root build/session/mixed.tsv REVIEW-47 2 success > build/session/jar-success.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/session/jar-success.txt
scope=REVIEW-47 total=3 selected=2 omitted=1
before line=4 state=OPEN revision=0 status=REJECTED
before line=3 state=OPEN revision=0 status=MISMATCH
result=APPLIED count=2
after line=4 state=IN_REVIEW revision=1 status=REJECTED
after line=3 state=IN_REVIEW revision=1 status=MISMATCH
original line=4 state=OPEN revision=0 status=REJECTED
original line=3 state=OPEN revision=0 status=MISMATCH
repairPerformed=false
Exit code: 0
```

```text
$ python3 ../day-047/setup/verify-session.py success build/session/jar-success.txt
PASS independent success: selected scope/order/counts, typed batch result, unchanged original snapshots and validation status
Exit code: 0
```

```text
$ mkdir -p build/audit/root/changed
(No stdout/stderr)
Exit code: 0
```

```text
$ printf abc > build/audit/root/inventory.zip
(No stdout/stderr)
Exit code: 0
```

```text
$ printf abd > build/audit/root/changed/inventory.zip
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/audit/root/inventory.zip build/audit/root/good.receipt CREATE
Receipt=good.receipt; bytes=189
Exit code: 0
```

```text
$ printf 'artifact\treceipt\nmissing.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\n../outside.zip\tgood.receipt\ninventory.zip\tmissing.receipt\ninventory.zip\tgood.receipt\n' > build/audit/mixed.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationAuditDemo build/audit/root build/audit/mixed.tsv REVIEW-48 3 walkthrough build/audit/jar-audit.csv > build/audit/jar-summary.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/audit/jar-summary.txt build/audit/jar-audit.csv
audit=jar-audit.csv
scope=REVIEW-48
totalIssues=4
selected=3
omitted=1
OPEN=1
IN_REVIEW=0
DEFERRED=1
REVIEWED=1
acceptedDecisions=6
priorAcceptedDecisions=0
rejectedAttempt=REVISION_CONFLICT index=1
item=4 state=REVIEWED revision=4 status=REJECTED
item=3 state=DEFERRED revision=2 status=MISMATCH
item=5 state=OPEN revision=0 status=RECEIPT_IO_ERROR
repairPerformed=false
reviewId,line,category,originalStatus,revision,fromState,toState,action,actor,reason,at
REVIEW-48,4,PATH_REVIEW,REJECTED,1,OPEN,IN_REVIEW,BEGIN_REVIEW,reviewer01,"Inspect, ""source"" — తెలుగు 😀",2026-12-17T10:00:00Z
REVIEW-48,4,PATH_REVIEW,REJECTED,2,IN_REVIEW,DEFERRED,DEFER,reviewer01,"Await context",2026-12-17T10:15:00Z
REVIEW-48,4,PATH_REVIEW,REJECTED,3,DEFERRED,IN_REVIEW,RESUME,reviewer01,"Context arrived",2026-12-17T10:30:00Z
REVIEW-48,4,PATH_REVIEW,REJECTED,4,IN_REVIEW,REVIEWED,COMPLETE_REVIEW,reviewer01,"Review disposition",2026-12-17T10:45:00Z
REVIEW-48,3,INTEGRITY_REVIEW,MISMATCH,1,OPEN,IN_REVIEW,BEGIN_REVIEW,reviewer02,"Inspect mismatch",2026-12-17T09:00:00Z
REVIEW-48,3,INTEGRITY_REVIEW,MISMATCH,2,IN_REVIEW,DEFERRED,DEFER,reviewer02,"Await receipt",2026-12-17T09:15:00Z
Exit code: 0
```

```text
$ python3 ../day-048/setup/verify-audit.py walkthrough build/audit/jar-audit.csv build/audit/jar-summary.txt
Selected=3; omitted=1; state counts={'REVIEWED': 1, 'DEFERRED': 1, 'OPEN': 1}; accepted decision rows=6
PASS independent audit: exact CSV fields, UTF-8/CRLF, ordered revisions, state counts, rejected attempt exclusion and original status
Exit code: 0
```

```text
$ mkdir -p build/commands/root/changed
(No stdout/stderr)
Exit code: 0
```

```text
$ printf abc > build/commands/root/inventory.zip
(No stdout/stderr)
Exit code: 0
```

```text
$ printf abd > build/commands/root/changed/inventory.zip
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/commands/root/inventory.zip build/commands/root/good.receipt CREATE
Receipt=good.receipt; bytes=189
Exit code: 0
```

```text
$ printf 'artifact\treceipt\n../outside.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\nmissing.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/commands/mixed.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect, "source" తెలుగు 😀\nREVIEW-49\t3\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/commands/valid.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect\nREVIEW-49\tbad\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/commands/defect.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/valid.tsv > build/commands/valid.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/commands/valid.txt
scope=REVIEW-49 total=3 selected=2 omitted=1
before item=2 state=OPEN revision=0 status=REJECTED
before item=3 state=OPEN revision=0 status=MISMATCH
result=APPLIED count=2
after item=2 state=IN_REVIEW revision=1 status=REJECTED
after item=3 state=IN_REVIEW revision=1 status=MISMATCH
acceptedDecisions=2
decision item=2 action=BEGIN_REVIEW actor=qa at=2026-12-17T09:00:00Z reason=Inspect, "source" తెలుగు 😀
decision item=3 action=BEGIN_REVIEW actor=qa at=2026-12-17T09:01:00Z reason=Inspect mismatch
original item=2 state=OPEN revision=0 status=REJECTED
original item=3 state=OPEN revision=0 status=MISMATCH
repairPerformed=false
Exit code: 0
```

```text
$ python3 ../day-049/setup/verify-commands.py valid build/commands/valid.txt
PASS independent valid: exact scope/item state, physical diagnostics or applied decisions, unchanged prior snapshot
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/defect.tsv > build/commands/mixed.txt
(No stdout/stderr)
Exit code: 2
```

```text
$ cat build/commands/mixed.txt
scope=REVIEW-49 total=3 selected=2 omitted=1
before item=2 state=OPEN revision=0 status=REJECTED
before item=3 state=OPEN revision=0 status=MISMATCH
result=ROWS_REJECTED count=1
invalid commandLine=4 code=ITEM_LINE
original item=2 state=OPEN revision=0 status=REJECTED
original item=3 state=OPEN revision=0 status=MISMATCH
repairPerformed=false
Exit code: 0
```

```text
$ python3 ../day-049/setup/verify-commands.py mixed build/commands/mixed.txt
PASS independent mixed: exact scope/item state, physical diagnostics or applied decisions, unchanged prior snapshot
Exit code: 0
```

```text
$ mkdir -p build/snapshot/root/changed
(No stdout/stderr)
Exit code: 0
```

```text
$ printf abc > build/snapshot/root/inventory.zip
(No stdout/stderr)
Exit code: 0
```

```text
$ printf abd > build/snapshot/root/changed/inventory.zip
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.ArtifactReceiptFileDemo observe build/snapshot/root/inventory.zip build/snapshot/root/good.receipt CREATE
Receipt=good.receipt; bytes=189
Exit code: 0
```

```text
$ printf 'artifact\treceipt\n../outside.zip\tgood.receipt\nchanged/inventory.zip\tgood.receipt\nmissing.zip\tgood.receipt\ninventory.zip\tgood.receipt\n' > build/snapshot/mixed.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-50\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect, "source" తెలుగు 😀\nREVIEW-50\t3\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/snapshot/begin.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSnapshotDemo start build/snapshot/root build/snapshot/mixed.tsv REVIEW-50 2 build/snapshot/initial.session > build/snapshot/initial.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/snapshot/initial.txt build/snapshot/initial.session
result=CREATED
scope=REVIEW-50 total=3 selected=2 omitted=1 decisions=0
item=2 state=OPEN revision=0 status=REJECTED
item=3 state=OPEN revision=0 status=MISMATCH
repairPerformed=false
ATSJ-SESSION/1
scope=REVIEW-50
totalIssues=3
selected=2
I	2	PATH_REVIEW	REJECTED	REQUEST_PATH_POLICY	-	OPEN	0
I	3	INTEGRITY_REVIEW	MISMATCH	NONE	110	OPEN	0
END
Exit code: 0
```

```text
$ python3 ../day-050/setup/verify-snapshot.py initial build/snapshot/initial.session build/snapshot/initial.txt
Snapshot bytes=160, selected=2, omitted=1, accepted decisions=0
PASS independent initial: exact UTF-8 snapshot schema, history revisions, original evidence and CLI state
Exit code: 0
```

```text
$ sha256sum build/snapshot/initial.session
d092d95abfad9389f729be709bf18a5d1c13f7c6ae105bbd02b1e1a8b4046c6d  build/snapshot/initial.session
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSnapshotDemo apply build/snapshot/initial.session build/snapshot/begin.tsv build/snapshot/active.session > build/snapshot/active.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/snapshot/active.txt build/snapshot/active.session
result=APPLIED count=2
scope=REVIEW-50 total=3 selected=2 omitted=1 decisions=2
item=2 state=IN_REVIEW revision=1 status=REJECTED
item=3 state=IN_REVIEW revision=1 status=MISMATCH
repairPerformed=false
ATSJ-SESSION/1
scope=REVIEW-50
totalIssues=3
selected=2
I	2	PATH_REVIEW	REJECTED	REQUEST_PATH_POLICY	-	IN_REVIEW	1
D	1	BEGIN_REVIEW	qa	2026-12-17T09:00:00Z	Inspect, "source" తెలుగు 😀
I	3	INTEGRITY_REVIEW	MISMATCH	NONE	110	IN_REVIEW	1
D	1	BEGIN_REVIEW	qa	2026-12-17T09:01:00Z	Inspect mismatch
END
Exit code: 0
```

```text
$ python3 ../day-050/setup/verify-snapshot.py active build/snapshot/active.session build/snapshot/active.txt
Snapshot bytes=311, selected=2, omitted=1, accepted decisions=2
PASS independent active: exact UTF-8 snapshot schema, history revisions, original evidence and CLI state
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSnapshotDemo inspect build/snapshot/active.session > build/snapshot/inspect-active.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/snapshot/inspect-active.txt
result=RESTORED
scope=REVIEW-50 total=3 selected=2 omitted=1 decisions=2
item=2 state=IN_REVIEW revision=1 status=REJECTED
item=3 state=IN_REVIEW revision=1 status=MISMATCH
repairPerformed=false
Exit code: 0
```

```text
$ python3 ../day-050/setup/verify-snapshot.py inspect-active build/snapshot/active.session build/snapshot/inspect-active.txt
Snapshot bytes=311, selected=2, omitted=1, accepted decisions=2
PASS independent inspect-active: exact UTF-8 snapshot schema, history revisions, original evidence and CLI state
Exit code: 0
```

```text
$ sha256sum build/snapshot/initial.session build/snapshot/active.session
d092d95abfad9389f729be709bf18a5d1c13f7c6ae105bbd02b1e1a8b4046c6d  build/snapshot/initial.session
6a734e40fe951b3f1c8773ee7628c2f8aaff222550fbd2a99bd2e296ffbba5c5  build/snapshot/active.session
Exit code: 0
```

```text
$ printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-50\t2\t1\tCOMPLETE_REVIEW\tqa\t2026-12-17T10:00:00Z\tRecord disposition\nREVIEW-50\t3\t1\tDEFER\tqa\t2026-12-17T10:01:00Z\tAwait context\n' > build/snapshot/next.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ sha256sum build/snapshot/initial.session build/snapshot/active.session
d092d95abfad9389f729be709bf18a5d1c13f7c6ae105bbd02b1e1a8b4046c6d  build/snapshot/initial.session
6a734e40fe951b3f1c8773ee7628c2f8aaff222550fbd2a99bd2e296ffbba5c5  build/snapshot/active.session
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSnapshotDemo apply build/snapshot/active.session build/snapshot/next.tsv build/snapshot/finished.session > build/snapshot/finished.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/snapshot/finished.txt build/snapshot/finished.session
result=APPLIED count=2
scope=REVIEW-50 total=3 selected=2 omitted=1 decisions=4
item=2 state=REVIEWED revision=2 status=REJECTED
item=3 state=DEFERRED revision=2 status=MISMATCH
repairPerformed=false
ATSJ-SESSION/1
scope=REVIEW-50
totalIssues=3
selected=2
I	2	PATH_REVIEW	REJECTED	REQUEST_PATH_POLICY	-	REVIEWED	2
D	1	BEGIN_REVIEW	qa	2026-12-17T09:00:00Z	Inspect, "source" తెలుగు 😀
D	2	COMPLETE_REVIEW	qa	2026-12-17T10:00:00Z	Record disposition
I	3	INTEGRITY_REVIEW	MISMATCH	NONE	110	DEFERRED	2
D	1	BEGIN_REVIEW	qa	2026-12-17T09:01:00Z	Inspect mismatch
D	2	DEFER	qa	2026-12-17T10:01:00Z	Await context
END
Exit code: 0
```

```text
$ python3 ../day-050/setup/verify-snapshot.py finished build/snapshot/finished.session build/snapshot/finished.txt
Snapshot bytes=420, selected=2, omitted=1, accepted decisions=4
PASS independent finished: exact UTF-8 snapshot schema, history revisions, original evidence and CLI state
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationSnapshotDemo inspect build/snapshot/finished.session > build/snapshot/inspect-finished.txt
(No stdout/stderr)
Exit code: 0
```

```text
$ cat build/snapshot/inspect-finished.txt
result=RESTORED
scope=REVIEW-50 total=3 selected=2 omitted=1 decisions=4
item=2 state=REVIEWED revision=2 status=REJECTED
item=3 state=DEFERRED revision=2 status=MISMATCH
repairPerformed=false
Exit code: 0
```

```text
$ python3 ../day-050/setup/verify-snapshot.py inspect-finished build/snapshot/finished.session build/snapshot/inspect-finished.txt
Snapshot bytes=420, selected=2, omitted=1, accepted decisions=4
PASS independent inspect-finished: exact UTF-8 snapshot schema, history revisions, original evidence and CLI state
Exit code: 0
```

```text
$ mkdir -p build/lineage
(No stdout/stderr)
Exit code: 0
```

```text
$ sed 's/Inspect mismatch/Different mismatch reason/' build/snapshot/begin.tsv > build/lineage/sibling.tsv
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo root build/snapshot/initial.session build/lineage/root.entry
result=ROOT_CREATED
fingerprint=d8a50fc7c5b9eff2ff790ae1612944c60b97abdc3ec91442b5b0c3d3cff9f72f
parent=ROOT
scope=REVIEW-50
item=2 state=OPEN revision=0
item=3 state=OPEN revision=0
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/snapshot/begin.tsv build/lineage/active.entry
result=CHILD_CREATED added=2
fingerprint=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
parent=d8a50fc7c5b9eff2ff790ae1612944c60b97abdc3ec91442b5b0c3d3cff9f72f
scope=REVIEW-50
item=2 state=IN_REVIEW revision=1
item=3 state=IN_REVIEW revision=1
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/lineage/sibling.tsv build/lineage/sibling.entry
result=CHILD_CREATED added=2
fingerprint=693647c777de50c25cd8aad91ce3f217ef1d056d9fdf7a8784c5485462525bf1
parent=d8a50fc7c5b9eff2ff790ae1612944c60b97abdc3ec91442b5b0c3d3cff9f72f
scope=REVIEW-50
item=2 state=IN_REVIEW revision=1
item=3 state=IN_REVIEW revision=1
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo advance build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/snapshot/next.tsv build/lineage/finished.entry
result=CHILD_CREATED added=2
fingerprint=6b1a1693a6a48a6ae96264d0dacb6aab92cc5542bbb94b44e124e8f3b1890482
parent=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
scope=REVIEW-50
item=2 state=REVIEWED revision=2
item=3 state=DEFERRED revision=2
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/root.entry "$(sha256sum build/lineage/root.entry | cut -d' ' -f1)" build/lineage/active.entry
result=EDGE_VERIFIED added=2
fingerprint=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
parent=d8a50fc7c5b9eff2ff790ae1612944c60b97abdc3ec91442b5b0c3d3cff9f72f
scope=REVIEW-50
item=2 state=IN_REVIEW revision=1
item=3 state=IN_REVIEW revision=1
Exit code: 0
```

```text
$ java -cp build/dist/atsj-manifest.jar com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/lineage/finished.entry
result=EDGE_VERIFIED added=2
fingerprint=6b1a1693a6a48a6ae96264d0dacb6aab92cc5542bbb94b44e124e8f3b1890482
parent=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
scope=REVIEW-50
item=2 state=REVIEWED revision=2
item=3 state=DEFERRED revision=2
Exit code: 0
```

```text
$ python3 ../day-051/setup/verify-lineage.py build/lineage/root.entry build/lineage/active.entry build/lineage/sibling.entry build/lineage/finished.entry build/snapshot/initial.session build/snapshot/active.session build/snapshot/finished.session
root bytes=187 sha256=d8a50fc7c5b9eff2ff790ae1612944c60b97abdc3ec91442b5b0c3d3cff9f72f
active bytes=398 sha256=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
sibling bytes=407 sha256=693647c777de50c25cd8aad91ce3f217ef1d056d9fdf7a8784c5485462525bf1
finished bytes=507 sha256=6b1a1693a6a48a6ae96264d0dacb6aab92cc5542bbb94b44e124e8f3b1890482
PASS independent exact payloads, three parent links and divergent sibling fingerprint
Exit code: 0
```

```text
$ cat build/lineage/finished.entry
ATSJ-LINEAGE/1
parent=b33652908b4ad6a2bb52f2fb443a49e38a49da278fb5654234722c101e9a95fe
ATSJ-SESSION/1
scope=REVIEW-50
totalIssues=3
selected=2
I	2	PATH_REVIEW	REJECTED	REQUEST_PATH_POLICY	-	REVIEWED	2
D	1	BEGIN_REVIEW	qa	2026-12-17T09:00:00Z	Inspect, "source" తెలుగు 😀
D	2	COMPLETE_REVIEW	qa	2026-12-17T10:00:00Z	Record disposition
I	3	INTEGRITY_REVIEW	MISMATCH	NONE	110	DEFERRED	2
D	1	BEGIN_REVIEW	qa	2026-12-17T09:01:00Z	Inspect mismatch
D	2	DEFER	qa	2026-12-17T10:01:00Z	Await context
END
Exit code: 0
```

```text
$ sh ../day-018/setup/11-verify-archive.sh
Artifact exists and is nonempty
com/atsj/survey/cli/ManifestImportDemo.class
Main-Class: com.atsj.survey.cli.ManifestImportDemo
Exact production class set: 175
No extra non-class payload (no Java source or TSV fixture)
Exit code: 0
```

