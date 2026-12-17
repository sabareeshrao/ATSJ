# Day 066 handover

The operator loads explicit startup settings at main and delegates validated composition to a plain Java factory. Default remains two workers; allowed values 1–4, property precedence over environment, rejected selected values fail before composition. Same-session receipts and exit codes remain unchanged; old JAR main remains intact. The supplied port seam supports explicit lifecycle ownership without claiming persistence.

Day 67 — Intake application request boundary and stable batch result mapping. Define a transport-independent request value and one application-facing use case for conditional intake, with explicit expected version and validated path/request contract, while retaining existing operator diagnostics. Prepare bounded request/result semantics for eventual Spring REST adaptation, not an HTTP layer yet. Reuse the receipt and composition boundaries rather than duplicating the importer.
