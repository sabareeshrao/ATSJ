"""Independent parser for the documented machine CSV fixtures; run from career/project."""
import csv
import json
import pathlib
import sys

HEADER = ["id", "images", "bytes"]
EXPECTED = {
    "edge": [
        ["SUR-A,B", "1", "10"], ['SUR-"quote"', "2", "20"],
        ["SUR-LF\nnext", "3", "30"], ["SUR-CR\rnext", "4", "40"], ["SUR-CRLF\r\nnext", "5", "50"],
        [" SUR-తెలుగు-😀\\ ", "6", "60"], ["SUR-tab\tend", "7", "70"],
        ["=1+1", "8", "80"], ["SUR-A,B", "1", "10"],
        ["SUR-MAX", "2147483647", "9223372036854775807"],
    ],
    "mixed": [["SUR-1602", "10", "100"], ["SUR-1601", "20", "200"],
              ["SUR-1603", "3", "30"], ["SUR-తెలుగు", "4", "40"]],
    "filtered": [["SUR-1602", "10", "100"], ["SUR-1601", "20", "200"]],
    "big": [["SUR-LARGE-A", "2147483647", "9223372036854775807"],
            ["SUR-LARGE-B", "2147483647", "9223372036854775807"]],
    "empty": [],
}

def main():
    kind, filename = sys.argv[1:]
    path = pathlib.Path(filename)
    raw = path.read_bytes()
    assert raw.startswith(b"id,images,bytes\r\n"), "Missing canonical UTF-8 header"
    assert raw.endswith(b"\r\n"), "Missing final CRLF"
    with path.open(encoding="utf-8", newline="") as f:
        actual = list(csv.reader(f, strict=True))
    expected = [HEADER, *EXPECTED[kind]]
    assert actual == expected, f"Round-trip mismatch: {actual!r}"
    print(f"{kind}: {len(raw)} UTF-8 bytes; {len(actual)-1} data records; all {len(HEADER)} fields per record")
    for row in actual:
        print(json.dumps(row, ensure_ascii=False))
    print("Verified images=" + str(sum(int(row[1]) for row in actual[1:]))
          + " bytes=" + str(sum(int(row[2]) for row in actual[1:])))
    print("PASS independent CSV round trip")

if __name__ == "__main__":
    main()
