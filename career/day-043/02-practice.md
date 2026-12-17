# Independent practice
1. Reproduce naive relative resolve escaping the root without opening anything outside it. Exercise absolute, traversal, empty component, backslash and symlink rejection under the stable-root policy.
2. Construct an LF and CRLF TSV with repeated path pairs, a malformed row, a missing artifact and an invalid receipt. Trace physical line numbers through parsing and batch validation.
3. Exercise bad header, invalid UTF-8, exact byte and row boundaries and header-only input. Explain whole-document versus per-row failure.
4. Explain why lexical path checks plus rejecting existing symlinks do not provide adversarial race-safe confinement, and why expected receipts must remain independently trusted.
