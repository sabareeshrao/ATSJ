printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect\nREVIEW-49\t3\t1\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/commands/stale.tsv
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/stale.tsv > build/commands/stale.txt
cat build/commands/stale.txt
python3 ../day-049/setup/verify-commands.py stale build/commands/stale.txt
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect\n' > build/commands/duplicate.tsv
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/duplicate.tsv > build/commands/duplicate.txt
cat build/commands/duplicate.txt
python3 ../day-049/setup/verify-commands.py duplicate build/commands/duplicate.txt
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect\nOTHER\t3\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/commands/foreign.tsv
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/foreign.tsv > build/commands/foreign.txt
cat build/commands/foreign.txt
python3 ../day-049/setup/verify-commands.py foreign build/commands/foreign.txt
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect\nREVIEW-49\t4\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/commands/unknown.tsv
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/unknown.tsv > build/commands/unknown.txt
cat build/commands/unknown.txt
python3 ../day-049/setup/verify-commands.py unknown build/commands/unknown.txt
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect\nREVIEW-49\t3\t0\tCOMPLETE_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\n' > build/commands/illegal.tsv
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/illegal.tsv > build/commands/illegal.txt
cat build/commands/illegal.txt
python3 ../day-049/setup/verify-commands.py illegal build/commands/illegal.txt
