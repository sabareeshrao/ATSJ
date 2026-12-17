python3 -c 'from pathlib import Path; p=Path("build/lineage/finished.entry").read_bytes(); Path("build/lineage/rewritten.entry").write_bytes(p.replace(b"Inspect mismatch",b"Rewritten mismatch reason"))'
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo inspect build/lineage/rewritten.entry
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/lineage/rewritten.entry
java -cp build/packaged/main com.atsj.survey.cli.RemediationLineageDemo verify build/lineage/active.entry "$(sha256sum build/lineage/active.entry | cut -d' ' -f1)" build/lineage/finished.entry
sha256sum -c build/lineage/before.sha256
