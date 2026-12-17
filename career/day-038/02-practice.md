# Independent practice
1. Reproduce the ZIP central-directory defect after closing only the entry. Explain why flushing, closing an entry, finishing the archive, and closing its output stream are separate operations.
2. Trace the stream layers from CSV characters through the UTF-8 encoder, ZIP compression, byte buffer and file. Verify that the encoder's adapter does not close the underlying archive.
3. Verify entry name, DEFLATED method, CRC and exact decompressed CSV fields independently; compare to the uncompressed legacy CSV, including Unicode and duplicate IDs.
4. Force an encoding or predicate failure during staged generation and verify the destination is not replaced. Explain why compression is not encryption, why a tiny ZIP can have more bytes than its payload, and why input snapshots still require memory.
