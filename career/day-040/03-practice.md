# Independent practice
1. Reproduce the split size/digest observation defect. Trace count and SHA-256 through the same read loop, including empty input and a partial final buffer.
2. Observe an existing ZIP, compare its printed receipt with the independent Python verifier and retain expected values separately.
3. Verify the original file, an identical renamed copy, a same-length changed copy under the same name, and a longer changed copy. Explain exactly which comparison flags differ.
4. Construct an immutable receipt with an injected Clock. Explain why a local observation does not authenticate provenance or preserve concurrent file stability, and why filenames are compared rather than resolved from metadata.
