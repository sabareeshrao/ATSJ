mkdir -p build/commands-probes build/commands
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect\nREVIEW-49\tbad\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInvalid line\n' > build/commands/defect.tsv
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/commands-probes packaged/fixtures/decisioncommands/FilterInvalidCommandsProbe.java
java -cp build/packaged/main:build/commands-probes FilterInvalidCommandsProbe build/commands/defect.tsv
