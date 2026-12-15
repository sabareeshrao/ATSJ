# Day 014 — Explicit update and value-equality contract
Registry identity: exact case-sensitive ID; register remains insert-only.
Update: replace the existing accepted value for its own ID; return false if absent; reject null; never insert, rename or reorder.
Replacement is a new immutable AcceptedSurvey; old snapshots retain their previous object values.
Value equality: compare ID, count, bytes, latitude and longitude; same ID alone is not equal metadata.
Use Double.compare for coordinates (signed zeros distinct); accepted validation already rejects non-finite values.
Equal objects must have equal hash codes; unequal objects may collide. No persistence or concurrent write guarantee.
