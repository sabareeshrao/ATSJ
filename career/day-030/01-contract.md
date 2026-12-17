# ATSJ-030 — Review time windows
Filter completed TimestampedReview values by their reviewedAt Instant, not the survey capture date or local timestamp. The half-open window [start, end) includes start and excludes end so adjacent reporting windows cannot double-count a boundary event. Reversed endpoints are invalid; equal endpoints describe an empty window.

An elapsed lookback uses Duration and an explicit end Instant. A regional calendar day uses LocalDate, the next calendar date and an explicit ZoneId; it is not always 24 hours. AtStartOfDay obtains the earliest valid time for each date. A completely skipped local date yields an empty window. Keep elapsed duration distinct from calendar Period.

Filter an already supplied list (not a persistence query), preserve encounter order and duplicates, reject null input or null entries, and return an independent immutable list. Do not repeat the selection or read the clock when filtering existing evidence. The earlier day APIs and typed absence semantics remain unchanged.
