# Day 066 acceptance

- Actual Day 65 packaged baseline ignored a new invalid worker override and exited 0. This is a new startup requirement gap, not a retroactive defect in Day 65's documented fixed-default contract.
- Immutable settings enforce 1–4 both on direct construction and external resolution. Property wins, environment fallback only on absence, default 2; invalid selected inputs have stable stderr and no composition or write.
- Fresh local composition sessions retain independent state. Shared supplied ports share state only intentionally; actual imports at configured counts preserve ordered results.
- Existing Day 65 tests are rerun, new configuration cases and isolated packaged-process checks executed, original entry point retained. See [actual evidence](VERIFICATION.md).
- M09–M11 reinforced; no new milestone claimed. No live config reload, durable store, Spring runtime, or measured worker-performance claim. Hosted full JDK/Maven and Pages are separately subject to their workflow status.
