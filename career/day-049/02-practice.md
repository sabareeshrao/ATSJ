# Independent practice
- Distinguish the command file physical line and the referenced item line. Try a wrong scope, wrong expected revision and an unselected item.
- Construct a file with a valid first row and malformed second row; predict why neither decision can apply. Compare the original state and revision with actual output.
- Try invalid UTF-8, an unsupported version, a noncanonical decimal and an invalid timestamp. Revisit Q2119 on charset and Q0256 on exception handling; explain why I/O errors remain separate from typed validation failures.
- Trace a session rejection from zero-based batch index 1 to physical command file line 4.
- Explain why a fresh CLI session cannot safely reload/collaborate on an earlier review without a durable session service.
