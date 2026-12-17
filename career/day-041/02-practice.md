# Independent practice
1. Reproduce a duplicate field passing a naive map parser; verify the strict codec rejects the duplicate before accessing an artifact.
2. Encode a receipt containing Unicode and an embedded equals sign, inspect the exact UTF-8 bytes and LF boundaries, then decode and re-encode it.
3. Try unsupported version, duplicate or missing fields, CRLF, invalid UTF-8, noncanonical count/time and inputs over 4096 bytes. Explain why a bounded read uses MAX+1.
4. Publish a v1 receipt separately, independently compare it to the stable artifact and verify a modified copy. Demonstrate CREATE collision protection, explicit replacement and why a receipt is not a signature.
