# Startup configuration contract

Move the worker-count decision out of the operator into an immutable validated settings value and an explicit Java composition root. Keep the bounded domain parser, receipt facade, conditional write port and original JAR entry point.

Configuration is read only at the executable edge: JVM property `atsj.intake.workers` > environment variable `ATSJ_INTAKE_WORKERS` > default 2. A present value must be exactly one ASCII digit 1–4 (no signs, whitespace, leading zeros or alternate numerals). An invalid winning source never falls back to a valid lower-priority source; an unselected source is irrelevant. Resolve once for the lifetime of a session, not on every request.

Validate operator arguments first, then configuration, then compose. Invalid selected input returns exit 2 with stable stderr `status=CONFIG_ERROR code=INVALID_INTAKE_WORKERS`, empty stdout, no composition, file access or write. Existing usage errors and receipt/exit policy remain unchanged. Public in-process run uses deterministic defaults; the executable main reads the ambient property and environment explicitly.
