"""Independent exact canonical snapshot and CLI state verification."""
import sys
from pathlib import Path

mode, snapshot, trace = sys.argv[1:]
raw = Path(snapshot).read_bytes()
text = raw.decode("utf-8", errors="strict")
assert raw.endswith(b"\n") and b"\r" not in raw
stage = {
    "initial": 0, "active": 1, "inspect-active": 1,
    "finished": 2, "inspect-finished": 2, "stale": 2,
}[mode]
expected = ["ATSJ-SESSION/1", "scope=REVIEW-50", "totalIssues=3", "selected=2"]
state1 = ["OPEN", "IN_REVIEW", "REVIEWED"][stage]
state2 = ["OPEN", "IN_REVIEW", "DEFERRED"][stage]
expected.append(f"I\t2\tPATH_REVIEW\tREJECTED\tREQUEST_PATH_POLICY\t-\t{state1}\t{stage}")
if stage >= 1:
    expected.append('D\t1\tBEGIN_REVIEW\tqa\t2026-12-17T09:00:00Z\tInspect, "source" తెలుగు 😀')
if stage >= 2:
    expected.append("D\t2\tCOMPLETE_REVIEW\tqa\t2026-12-17T10:00:00Z\tRecord disposition")
expected.append(f"I\t3\tINTEGRITY_REVIEW\tMISMATCH\tNONE\t110\t{state2}\t{stage}")
if stage >= 1:
    expected.append("D\t1\tBEGIN_REVIEW\tqa\t2026-12-17T09:01:00Z\tInspect mismatch")
if stage >= 2:
    expected.append("D\t2\tDEFER\tqa\t2026-12-17T10:01:00Z\tAwait context")
expected.append("END")
assert text == "\n".join(expected) + "\n", text
result = {"initial":"result=CREATED", "active":"result=APPLIED count=2",
          "inspect-active":"result=RESTORED", "finished":"result=APPLIED count=2",
          "inspect-finished":"result=RESTORED",
          "stale":"result=BATCH_REJECTED commandLine=3 item=2 reason=REVISION_CONFLICT"}[mode]
assert Path(trace).read_text().splitlines() == [
    result, f"scope=REVIEW-50 total=3 selected=2 omitted=1 decisions={stage*2}",
    f"item=2 state={state1} revision={stage} status=REJECTED",
    f"item=3 state={state2} revision={stage} status=MISMATCH", "repairPerformed=false"
]
print(f"Snapshot bytes={len(raw)}, selected=2, omitted=1, accepted decisions={stage*2}")
print(f"PASS independent {mode}: exact UTF-8 snapshot schema, history revisions, original evidence and CLI state")
