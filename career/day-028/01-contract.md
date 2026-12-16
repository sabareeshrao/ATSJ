# ATSJ-028 — Closed typed review outcomes
Represent the selection result as exactly one of Preferred, Fallback or NoEligible, using a sealed interface and immutable record variants. Selection preference is not a ranking. Preserve the Day 26 and 27 APIs, including exact case-sensitive IDs, input validation, lazy fallback and same-ID deduplication.

The adapter reuses the existing Optional projection. A selected ID equal to the preferred ID yields Preferred; another selected value is Fallback under the existing store contract. An empty result yields NoEligible with the original requested IDs. Missing and ineligible are both normal no-selection cases here, not operational errors. Propagate invalid input and store or rule failures rather than pretending no survey is eligible.

Handle the alternatives exhaustively using a Java 21 pattern switch, including record patterns to extract component values. No default branch conceals an omitted variant. Verify unauthorized implementations and missing switch branches using isolated failing compiler fixtures, then permitted implementations and complete dispatch. Preserve a bridge to Optional for consumers that only need presence.
