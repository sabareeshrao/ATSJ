# M10 acceptance — file and concurrent processing foundations

| Original criterion | Evidence |
|---|---|
| Read representative manifests safely | UTF-8 bounded snapshot, exact byte/row/line boundaries, malformed encoding, invalid header and read/close failure checks; independent JAR consumer reads two-row files. |
| Demonstrate bounded parallel work | One to four workers, bounded 256-task submission, latch-controlled two-worker overlap and reversed completion; ordered commands remain in physical file order. |
| Error handling | Earliest invalid row, unexpected worker cause, caller interruption, typed duplicate rejection and original checked port failure; no write on malformed or incomplete input. |
| Resource cleanup | Owned stream closed on success/rejection/read failure; close failure propagated; private executor shuts down, unfinished futures cancelled, interruption and worker termination demonstrated; temporary file removed. |

M10 accepted for this finite local reference; no benchmark, global concurrency limit, malicious path/special-file policy, hard deadline, concurrent registry safety or durable transaction claim. M11 remains planned.
