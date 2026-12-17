"""Formal P01 reference acceptance and deterministic source baseline; no learner rating."""
import hashlib
import json
from pathlib import Path
import re
import sys

def require(condition, message):
    if not condition:
        raise ValueError(message)

def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))

def inventory(project):
    files = sorted(p for p in project.rglob("*") if p.is_file()
                   and "build" not in p.relative_to(project).parts
                   and ".git" not in p.relative_to(project).parts)
    require(bool(files), "empty project inventory")
    return {p.relative_to(project).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()
            for p in files}

def decide(root, plan, audit):
    phases = plan["phases"]
    require(plan["targetDays"] == 365 and len(phases) == 13, "roadmap scope changed")
    all_ids = [m["id"] for p in phases for m in p["milestones"]]
    require(all_ids == [f"M{i:02}" for i in range(1, 56)], "milestone inventory changed")
    core, advanced = phases[:2]
    require((core["id"], core["start"], core["end"]) == ("P01", 1, 55), "P01 range changed")
    require(advanced["id"] == "P02" and advanced["start"] == 56
            and "P01" in advanced["requires"], "P02 prerequisite changed")
    require([m["id"] for m in core["milestones"]] == all_ids[:7], "P01 membership changed")
    accepted = re.findall(r"^(M\d\d) ACCEPTED\b", audit, re.M)
    require(accepted == all_ids[:7], "current evidence is incomplete or out of order")
    for milestone in core["milestones"]:
        mid = milestone["id"]
        require(milestone["status"] == "verified" and milestone["criteria"].strip(), f"{mid} not verified")
        links = milestone["evidence"]
        require(any(e["day"] < 54 for e in links) and any(e["day"] == 54 for e in links),
                f"{mid} missing historical/current trace")
        require(all((root / e["path"]).is_file() for e in links), f"{mid} missing linked file")
    require([m["id"] for m in advanced["milestones"]] == all_ids[7:11], "P02 membership changed")
    require(all(m["status"] == "planned" for m in advanced["milestones"]), "P02 status advanced prematurely")
    require("Executed test mains=50; assertion-reporting mains=49; Java assertions=1646" in audit,
            "current test inventory differs; review rather than silently accept")
    require("PASS: isolated operator entries and audit CSV identical" in audit,
            "isolated operator evidence missing")

def main():
    root, plan_path, audit_path, baseline_path = map(Path, sys.argv[1:5])
    mode = sys.argv[5]
    try:
        decide(root, read_json(plan_path), audit_path.read_text(encoding="utf-8"))
        actual = inventory(root / "career/project")
        if mode == "record":
            with baseline_path.open("x", encoding="utf-8") as out:
                json.dump(actual, out, indent=2, sort_keys=True)
                out.write("\n")
        elif mode == "verify":
            expected = read_json(baseline_path)
            changed = sorted(k for k in actual.keys() | expected.keys() if actual.get(k) != expected.get(k))
            require(not changed, "baseline mismatch: " + ", ".join(changed))
        else:
            raise ValueError("unknown mode")
        print("P01 ACCEPTED: M01-M07; historical and current evidence paths present")
        print("P02 READY TO START: M08-M11 remain planned; no acceptance claimed")
        print(f"BASELINE {mode.upper()}: {len(actual)} project files, SHA-256 content identity")
        print("PHASE GATE ACCEPTED: local reference only; learner assessment pending")
    except (ValueError, OSError, KeyError) as error:
        print(f"PHASE GATE BLOCKED: {error}", file=sys.stderr)
        return 1
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
