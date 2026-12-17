# Day 061 handover

The local BatchSurveyStore synchronization boundary now covers all operations on one instance. Competing complete batches, duplicate conflicts, legacy single operations, ordered consistent snapshots and the existing application port have executable regression evidence. Read the remaining scope limits in the boundary decision and acceptance matrix. M08/M09/M10 are deepened, not counted as new milestones.

Day 62: introduce a versioned snapshot and conditional batch publication contract to detect stale read-modify-write intentions. Demonstrate two callers reading the same generation and one stale expected-version attempt, with no partial publication and backward compatibility. Keep monitor-based atomicity, preserve ordered stable IDs and typed failures; don't confuse an in-memory version check with database optimistic locking or a durable transaction.
