# ATSJ-025 — Map-shaped review projections
The reviewer needs an immutable exact-ID lookup derived from the accepted snapshot and a single representative for each present image-count band. Reuse Day 24's band thresholds. The index rejects any duplicate ID (including identical values); do not silently overwrite or repair input. Preserve encounter order using LinkedHashMap. Missing keys return null through Map.get.

A representative is the survey with the most images in that band; ties retain the first encountered survey. This is an explicit local display policy, not a deletion rule. The representative map intentionally omits other candidates, so also offer a lossless map of band to immutable encounter-ordered ID list (including repeated occurrences). EnumMap orders present bands by declaration. Empty input yields empty maps; no empty-band placeholders.

All three operations work on copied, validated local snapshots and expose immutable result maps. They do not modify the registry or do concurrent processing. Validate duplicate rejection, tie order, empty and null inputs, nested collection ownership, real manifest parity and archive execution.
