# Day 016 — Local manifest input contract
Accept a trusted local UTF-8 tab-separated (TSV) file with exactly the header id, count, bytes, latitude, longitude (tab-delimited).
One physical line per record; no quoted or multiline fields, no header trimming or BOM. Five fields exactly; blank line is a rejected row.
Preserve ID text verbatim; strip surrounding whitespace from numeric fields and use Java numeric parsing, then existing domain validation.
Read with BufferedReader; owned file reader closes on success or failure. Borrowed reader stays open for its caller.
Valid rows use insert-only SurveyStore.register; duplicate IDs never overwrite. Return immutable line-number/code outcomes and counts.
Missing or unreadable files, decoding errors, and missing/wrong headers are file-level failures; late I/O failure preserves prior writes. No transaction or untrusted upload support.
