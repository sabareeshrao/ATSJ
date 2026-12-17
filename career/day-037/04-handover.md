# Day 037 handover
- Incremental CSV output now writes the existing schema to a caller-owned Writer. A file publisher owns and closes the UTF-8 BufferedWriter before invoking the shared staged publication policy.
- Premature buffer visibility defect reproduced and corrected; close-time and mid-write failure isolation verified. Old String and file export contracts remain available. Source replay retains the Day 36 snapshot and shows the shared-policy refactor as an actual patch.
- Next: layered byte streams and compressed ZIP export artifact with explicit entry names, resource closure and independent archive verification.
- Brief English mentor notes; detailed upgrade and learner assessment pending.
