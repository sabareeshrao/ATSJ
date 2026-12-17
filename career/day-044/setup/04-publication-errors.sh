cp build/validation-report/mixed.csv build/validation-report/mixed-before.csv
java -cp build/packaged/main com.atsj.survey.cli.ManifestValidationReportDemo build/validation-report/root build/validation-report/empty.tsv build/validation-report/mixed.csv
cmp build/validation-report/mixed-before.csv build/validation-report/mixed.csv
python3 -c 'from pathlib import Path; print("Staging files:", len(list(Path("build/validation-report").glob(".atsj-export-*")))); assert not list(Path("build/validation-report").glob(".atsj-export-*"))'
printf 'bad\theader\n' > build/validation-report/bad.tsv
java -cp build/packaged/main com.atsj.survey.cli.ManifestValidationReportDemo build/validation-report/root build/validation-report/bad.tsv build/validation-report/not-created.csv
python3 -c 'from pathlib import Path; p=Path("build/validation-report/not-created.csv"); print("Report exists:",p.exists()); assert not p.exists()'
