"""Independent exact expected diagnostic and state trace for CLI fixtures."""
import sys
from pathlib import Path

mode, trace = sys.argv[1:]
lines = Path(trace).read_text().splitlines()
assert lines[0] == "scope=REVIEW-49 total=3 selected=2 omitted=1"
assert lines[-1] == "repairPerformed=false"
original = ["item=2 state=OPEN revision=0 status=REJECTED",
            "item=3 state=OPEN revision=0 status=MISMATCH"]
assert [line for line in lines if line.startswith("before ")] == ["before " + item for item in original]
assert [line for line in lines if line.startswith("original ")] == ["original " + item for item in original]
result = [line for line in lines if line.startswith("result=")]
assert len(result) == 1
after = [line for line in lines if line.startswith("after ")]
invalid = [line for line in lines if line.startswith("invalid ")]
decisions = [line for line in lines if line.startswith("decision ")]
if mode == "valid":
    assert result == ["result=APPLIED count=2"]
    assert after == ["after item=2 state=IN_REVIEW revision=1 status=REJECTED",
                     "after item=3 state=IN_REVIEW revision=1 status=MISMATCH"]
    assert "acceptedDecisions=2" in lines
    assert decisions == [
        'decision item=2 action=BEGIN_REVIEW actor=qa at=2026-12-17T09:00:00Z reason=Inspect, "source" తెలుగు 😀',
        'decision item=3 action=BEGIN_REVIEW actor=qa at=2026-12-17T09:01:00Z reason=Inspect mismatch']
elif mode == "empty":
    assert result == ["result=APPLIED count=0"]
    assert after == ["after " + item for item in original]
    assert "acceptedDecisions=0" in lines and not decisions
elif mode in ("mixed", "diagnostics"):
    expected = ["invalid commandLine=4 code=ITEM_LINE"] if mode == "mixed" else [
        "invalid commandLine=4 code=ACTION", "invalid commandLine=5 code=TIMESTAMP"]
    assert result == [f"result=ROWS_REJECTED count={len(expected)}"]
    assert invalid == expected
    assert not after and not decisions
elif mode in ("version","header","utf8","too-large","too-many"):
    code = {"version":"VERSION","header":"HEADER","utf8":"INVALID_UTF8","too-large":"TOO_LARGE","too-many":"TOO_MANY_ROWS"}[mode]
    assert result == [f"result=FILE_REJECTED code={code}"]
    assert not after and not invalid and not decisions
else:
    scope, item, reason = {
        "stale": ("REVIEW-49",3,"REVISION_CONFLICT"),
        "duplicate": ("REVIEW-49",2,"DUPLICATE_KEY"),
        "foreign": ("OTHER",3,"FOREIGN_SCOPE"),
        "unknown": ("REVIEW-49",4,"UNKNOWN_KEY"),
        "illegal": ("REVIEW-49",3,"INVALID_TRANSITION"),
    }[mode]
    assert result == [f"result=BATCH_REJECTED commandLine=4 scope={scope} item={item} reason={reason}"]
    assert not after and not invalid and not decisions
print(f"PASS independent {mode}: exact scope/item state, physical diagnostics or applied decisions, unchanged prior snapshot")
