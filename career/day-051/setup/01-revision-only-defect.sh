mkdir -p build/lineage
python3 -c 'from pathlib import Path; p=Path("build/snapshot/active.session").read_bytes(); Path("build/lineage/substitute.session").write_bytes(p.replace(b"Inspect,",b"Alternative,"))'
java -m jdk.compiler/com.sun.tools.javac.Main -encoding UTF-8 -cp build/packaged/main -d build/lineage packaged/fixtures/lineage/RevisionOnlyParentProbe.java
java -cp build/packaged/main:build/lineage RevisionOnlyParentProbe build/snapshot/active.session build/lineage/substitute.session
