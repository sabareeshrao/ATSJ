"""Check Maven archive against independent Make production output, not a hardcoded count."""
from pathlib import Path
from zipfile import ZipFile
import sys

archive = Path(sys.argv[1] if len(sys.argv) > 1 else "target/atsj-manifest-0.59.0.jar")
main = Path("build/packaged/main")
expected = {p.relative_to(main).as_posix() for p in main.rglob("*.class")}
assert expected, "Run Make package first to produce independent reference classes"
metadata = {
    "META-INF/MANIFEST.MF",
    "META-INF/maven/com.atsj/atsj-manifest/pom.xml",
    "META-INF/maven/com.atsj/atsj-manifest/pom.properties",
}
with ZipFile(archive) as jar:
    entries = [i.filename for i in jar.infolist() if not i.is_dir()]
    assert len(set(entries)) == len(entries), "Duplicate archive files"
    classes = {x for x in entries if x.endswith(".class")}
    assert classes == expected, f"Class drift: missing={sorted(expected-classes)}, extra={sorted(classes-expected)}"
    assert set(entries) - classes == metadata, "Unexpected non-class payload"
    assert b"Main-Class: com.atsj.survey.cli.ManifestImportDemo" in jar.read("META-INF/MANIFEST.MF")
print(f"Exact Maven production class set: {len(classes)}")
print("Only expected Maven metadata; no JUnit, test, historical or fixture payload")
print("Executable manifest Main-Class verified")
