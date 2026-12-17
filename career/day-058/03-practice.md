# Independent practice
1. Create a three-row UTF-8 TSV with a late invalid count; predict the physical-line diagnostic and record the number of port calls. Correct the row and check ordered publication.
2. Change the worker count to one, then four. Explain why the results remain ordered despite changed completion order. Reproduce the deliberate completion-order fixture and repair it using submitted futures.
3. Construct an input one byte above the cap, and a header-only manifest. Explain why neither can write; distinguish file rejection from a no-op.
4. Interrupt a caller waiting for a controlled worker. Observe cancellation, cleanup and unchanged write-call count. Explain why cancellation is cooperative, not a hard deadline.
