package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import java.util.List;

/**
 * Optional application-owned conditional capability.
 * Versions are opaque to callers except equality; use with the same store lifetime.
 * A stale result requires a new business decision, not an automatic retry.
 */
public interface VersionedSurveyBatchPort extends SurveyBatchWritePort {
    record VersionedSnapshot(long version, List<AcceptedSurvey> surveys) {
        public VersionedSnapshot {
            if (version < 0) throw new IllegalArgumentException("INVALID_VERSION");
            surveys = List.copyOf(surveys);
        }
    }
    sealed interface ConditionalResult permits VersionMatched, StaleVersion {}
    record VersionMatched(Result result, long version) implements ConditionalResult {}
    record StaleVersion(long expected, long actual) implements ConditionalResult {}

    /** Obtain one coherent ordered view, not separate reads of data and version. */
    VersionedSnapshot versionedSnapshot();

    /** Compare and submit atomically; matched may still contain a typed business rejection. */
    ConditionalResult submitIfVersion(long expectedVersion, List<Change> changes) throws WriteFailure;
}
