python3 -c 'from pathlib import Path; raw=Path("build/snapshot/active.session").read_bytes(); Path("build/snapshot/bad-state.session").write_bytes(raw.replace(b"\tIN_REVIEW\t1\n",b"\tREVIEWED\t1\n",1)); Path("build/snapshot/bad-revision.session").write_bytes(raw.replace(b"D\t1\t",b"D\t2\t",1)); Path("build/snapshot/bad-flags.session").write_bytes(raw.replace(b"\t110\t",b"\t111\t",1))'
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo inspect build/snapshot/bad-state.session
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo inspect build/snapshot/bad-revision.session
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo inspect build/snapshot/bad-flags.session
java -cp build/packaged/main com.atsj.survey.cli.RemediationSnapshotDemo apply build/snapshot/bad-state.session build/snapshot/next.tsv build/snapshot/invalid-successor.session
test ! -e build/snapshot/invalid-successor.session && echo 'Malformed snapshot produced no successor'
python3 ../day-050/setup/verify-snapshot.py inspect-active build/snapshot/active.session build/snapshot/inspect-active.txt
python3 ../day-050/setup/verify-snapshot.py inspect-finished build/snapshot/finished.session build/snapshot/inspect-finished.txt
