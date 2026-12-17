"""Negative fixtures are disposable copies, not mutations to the accepted project."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile

root = Path.cwd()
gate = root / "career/day-055/setup/phase-gate.py"
plan = root / "roadmap/plan.json"
audit = root / "career/project/build/day55-gate/phase-evidence.log"
baseline = root / "career/day-055/BASELINE.json"
with tempfile.TemporaryDirectory(prefix="atsj-gate-") as temp:
    temp = Path(temp)
    changed = json.loads(plan.read_text())
    changed["phases"][0]["milestones"][-1]["status"] = "planned"
    bad_plan = temp / "plan.json"
    bad_plan.write_text(json.dumps(changed))
    output = temp / "must-not-exist.json"
    result = subprocess.run([sys.executable, str(gate), str(root), str(bad_plan),
                             str(audit), str(output), "record"], capture_output=True, text=True)
    print(result.stderr.strip())
    print(f"gate exit={result.returncode}; baseline created={output.exists()}")
    assert result.returncode == 1 and not output.exists()
    changed = json.loads(baseline.read_text())
    changed["Makefile"] = "0" * 64
    bad_baseline = temp / "baseline.json"
    bad_baseline.write_text(json.dumps(changed))
    result = subprocess.run([sys.executable, str(gate), str(root), str(plan),
                             str(audit), str(bad_baseline), "verify"], capture_output=True, text=True)
    print(result.stderr.strip())
    print(f"gate exit={result.returncode}")
    assert result.returncode == 1 and "baseline mismatch: Makefile" in result.stderr
print("PASS: both negative fixtures rejected; original plan and baseline unchanged")
