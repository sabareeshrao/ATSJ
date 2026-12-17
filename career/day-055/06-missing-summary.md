# BUG-055-B — Acceptance runner did not retain its summary
The corrected operator runner returned exit 0 and printed both acceptance results and the byte-parity marker. The phase gate then failed because its input, build/day55-gate/operator-summary.log, had never been published.
Keep the upstream runner's exit status and write its stdout to the exact path consumed by run-gate.sh. Replay the genuine phase gate only after both required evidence artifacts exist. Avoid synthesizing a PASS marker.
