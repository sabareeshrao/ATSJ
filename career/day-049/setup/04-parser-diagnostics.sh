printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\nREVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect\nREVIEW-49\t3\t0\tBAD_ACTION\tqa\t2026-12-17T09:01:00Z\tInspect mismatch\nREVIEW-49\t3\t0\tBEGIN_REVIEW\tqa\tbad-time\tInspect mismatch\n' > build/commands/diagnostics.tsv
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/diagnostics.tsv > build/commands/diagnostics.txt
cat build/commands/diagnostics.txt
python3 ../day-049/setup/verify-commands.py diagnostics build/commands/diagnostics.txt
printf 'ATSJ-DECISIONS/2\n' > build/commands/version.tsv
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/version.tsv > build/commands/version.txt
cat build/commands/version.txt
python3 ../day-049/setup/verify-commands.py version build/commands/version.txt
printf 'ATSJ-DECISIONS/1\nwrong\n' > build/commands/header.tsv
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/header.tsv > build/commands/header.txt
cat build/commands/header.txt
python3 ../day-049/setup/verify-commands.py header build/commands/header.txt
printf '\303\050' > build/commands/utf8.tsv
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/utf8.tsv > build/commands/utf8.txt
cat build/commands/utf8.txt
python3 ../day-049/setup/verify-commands.py utf8 build/commands/utf8.txt
python3 -c 'from pathlib import Path; Path("build/commands/too-large.tsv").write_bytes(b"x"*65537)'
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/too-large.tsv > build/commands/too-large.txt
cat build/commands/too-large.txt
python3 ../day-049/setup/verify-commands.py too-large build/commands/too-large.txt
python3 -c 'from pathlib import Path; Path("build/commands/too-many.tsv").write_bytes(("ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\n"+ "REVIEW-49\t2\t0\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect\n"*257).encode("utf-8"))'
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/too-many.tsv > build/commands/too-many.txt
cat build/commands/too-many.txt
python3 ../day-049/setup/verify-commands.py too-many build/commands/too-many.txt
printf 'ATSJ-DECISIONS/1\nreviewId\tline\texpectedRevision\taction\tactor\tat\treason\n' > build/commands/empty.tsv
java -cp build/packaged/main com.atsj.survey.cli.DecisionCommandDemo build/commands/root build/commands/mixed.tsv REVIEW-49 2 build/commands/empty.tsv > build/commands/empty.txt
cat build/commands/empty.txt
python3 ../day-049/setup/verify-commands.py empty build/commands/empty.txt
