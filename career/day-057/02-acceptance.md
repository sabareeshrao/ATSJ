# M09 — Domain and infrastructure separation acceptance
| Original criterion | Verified local evidence |
|---|---|
| Use interfaces | Application-owned SurveyBatchWritePort exposes only ordered write capability with independent command and result types. No BatchSurveyStore or SurveyRegistry types cross it. |
| Dependency inversion | SurveyBatchIntake depends on SurveyBatchWritePort via constructor. The port and intake compile with only domain classes; no concrete adapter or store class exists on the application compile classpath. |
| Appropriate patterns | LocalSurveyBatchAdapter explicitly maps commands and typed results at the composition edge and delegates once to the existing staged registry. The original Day 56 implementation is unchanged. |
| Unit tests against test doubles | RecordingWriter verifies zero calls on rejected input, one immutable ordered call on success, unchanged result, checked failure identity/cause and no blind retry. A real adapter substitutes into the same use case. |
| Packaged verification | 52 configured mains, 1,720 checks including 38 new focused assertions; production-only archive of 213 class entries. Independent JAR consumer accepts two surveys, rejects invalid input and duplicate conflict, and retains five images and 50 bytes in the report. |
M09 is verified for this local reference. M10 bounded parallel file processing and M11 dependency-managed build are not yet verified. No Spring container, database adapter or actual external infrastructure failure is claimed.
