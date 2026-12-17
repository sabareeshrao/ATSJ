# Independent practice
- Reproduce the deliberately premature per-item write fixture and predict the recorder call count before running it. Explain why the valid prefix is called before an invalid second input is detected.
- Inject a writer lambda that captures commands and returns a fixed typed conflict. Prove that a late invalid record yields zero calls; a valid batch yields exactly one immutable list with distinct operations preserved.
- Inject a writer that throws a checked WriteFailure with an original cause. Explain why a failed response is not proof that the write did not commit and why a blind retry could be unsafe.
- Compile the port and use case with domain classes only. Explain the direction of source dependencies and why the local adapter is assembled outside the use case.
- Reproduce the packaged consumer and compare the accepted snapshot after input rejection and business rejection. No database, concurrency or Spring claiming yet.
