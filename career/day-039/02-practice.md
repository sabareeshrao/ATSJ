# Independent practice
1. Calculate the SHA-256 of an existing ZIP; compare Java output to Python hashlib. Keep the original expected digest separately from the artifact.
2. Make a disposable same-length mutated copy. Compare file sizes and verify against the original expected digest; explain why calculating a new expected digest from the changed file is not a meaningful integrity check.
3. Test empty, abc, exact buffer size and a partial final buffer; explain how update(buffer, 0, read) avoids hashing stale bytes.
4. Reject malformed expected text, inspect actual and expected digest in the mismatch result, then explain CRC versus SHA-256 versus authentication. No encryption or guarantee about concurrent modification is provided.
