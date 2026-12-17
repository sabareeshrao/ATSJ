# Reproduce the local Core Java operator acceptance
Requirements: Linux, POSIX shell, JDK 21 (compile, jar, javap modules), GNU Make, Python 3, standard core utilities. Run from the repository root:

```sh
cd career/project
sh -e ../day-054/setup/01-clean-package.sh
sh -e ../day-054/setup/02-archive-visibility.sh
sh -e ../day-054/setup/03-milestone-audit.sh
sh -e ../day-054/setup/05-external-workspaces.sh
```

The clean package must pass the full test inventory. The matrix script must emit M01–M07 ACCEPTED and exit 0. External runs use separate empty directories, absolute JAR paths and the current working directory /tmp. Each creates a controlled receipt fixture with a rejected path, changed artifact, missing artifact and matching artifact, selects two issues, begins both reviews, completes one and defers the other. Inspect and audit require retained root and tip digests; the independent oracle checks hashes, parent links and CSV reason escaping. Keep the original root separately in an actual operator workflow; this controlled local fixture extracts it at intake, not from an alleged trusted global head.

For a single fresh workspace from career/project:
```sh
project=$(pwd)
work=$(mktemp -d)
sh ../day-054/setup/run-operator-acceptance.sh "$project/build/dist/atsj-manifest.jar" "$work"
```
Observed result: HANDOVER_ACCEPTED, entries=3, auditRows=4, two edges, reviewed/deferred states and repairPerformed=false. See exact digests and outputs in [VERIFICATION.md](VERIFICATION.md).

Run the lines of setup/06-compare-guard.sh individually in career/project: compare both entries and CSV, retain output hashes, expect exit 2 HANDOVER_EMPTY_WORKSPACE_REQUIRED on the repeat into workspace A, then confirm every retained hash. Do not run the intentionally failing probes with shell exit-on-error; the next command verifies integrity. Retain the temp directories until reviewed.

No authentication, shared writable workspace safety, concurrent transaction guarantees, automatic repair, remote storage or native Windows validation are provided. This is a local repeatable acceptance run.
