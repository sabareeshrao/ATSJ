"""Independent ZIP and CSV fixture verification; run from career/project."""
import csv
import io
import json
import pathlib
import runpy
import sys
import zipfile
import zlib

fixtures = runpy.run_path(str(pathlib.Path(__file__).resolve().parents[1].parent / "day-035/setup/verify-csv.py"))
kind, filename, *reference = sys.argv[1:]
path = pathlib.Path(filename)
with zipfile.ZipFile(path) as archive:
    assert archive.namelist() == ["inventory.csv"], archive.namelist()
    info = archive.getinfo("inventory.csv")
    assert info.compress_type == zipfile.ZIP_DEFLATED
    assert not info.is_dir()
    assert archive.testzip() is None, "CRC validation failed"
    raw = archive.read(info)
    assert info.file_size == len(raw)
    assert info.CRC == zlib.crc32(raw)
    print(f"ZIP entries=1; method=DEFLATED; archive={path.stat().st_size} bytes; compressed entry={info.compress_size}; uncompressed entry={len(raw)}")
    print(f"CRC32={info.CRC:08x}")
assert raw.startswith(b"id,images,bytes\r\n") and raw.endswith(b"\r\n")
rows = list(csv.reader(io.StringIO(raw.decode("utf-8"), newline=""), strict=True))
assert rows == [fixtures["HEADER"], *fixtures["EXPECTED"][kind]], rows
for row in rows:
    print(json.dumps(row, ensure_ascii=False))
if reference:
    assert raw == pathlib.Path(reference[0]).read_bytes()
    print("PASS decompressed CSV byte parity")
print("PASS independent ZIP and CSV verification")
