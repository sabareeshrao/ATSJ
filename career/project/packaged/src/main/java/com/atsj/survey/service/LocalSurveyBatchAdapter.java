package com.atsj.survey.service;

import java.util.List;
import java.util.Objects;

/** Outbound adapter. Exposes the optional versioned capability without changing the original write API. */
public final class LocalSurveyBatchAdapter implements VersionedSurveyBatchPort {
    private final BatchSurveyStore store;

    public LocalSurveyBatchAdapter(BatchSurveyStore store) {
        this.store = Objects.requireNonNull(store, "MISSING_BATCH_STORE");
    }

    @Override
    public Result submit(List<Change> changes) {
        return translateResult(store.apply(translateChanges(changes)));
    }

    @Override
    public VersionedSnapshot versionedSnapshot() {
        var snapshot = store.versionedSnapshot();
        return new VersionedSnapshot(snapshot.version(), snapshot.surveys());
    }

    @Override
    public ConditionalResult submitIfVersion(long expectedVersion, List<Change> changes) {
        return switch (store.applyIfVersion(expectedVersion, translateChanges(changes))) {
            case BatchSurveyStore.VersionMatched m -> new VersionMatched(translateResult(m.result()), m.version());
            case BatchSurveyStore.StaleVersion stale -> new StaleVersion(stale.expected(), stale.actual());
        };
    }

    private static List<BatchSurveyStore.Change> translateChanges(List<Change> changes) {
        // The boundary carries non-null commands. Store-specific types are created only here.
        return List.copyOf(changes).stream()
                .map(change -> new BatchSurveyStore.Change(
                        switch (change.operation()) {
                            case INSERT -> BatchSurveyStore.Operation.INSERT;
                            case REPLACE -> BatchSurveyStore.Operation.REPLACE;
                        }, change.survey()))
                .toList();
    }

    private static Result translateResult(BatchSurveyStore.Result result) {
        return switch (result) {
            case BatchSurveyStore.Applied a -> new Applied(a.inserted(), a.replaced(), a.total());
            case BatchSurveyStore.Rejected r -> new Rejected(r.index(), r.id(),
                    switch (r.reason()) {
                        case NULL_CHANGE -> Reason.NULL_CHANGE;
                        case REPEATED_BATCH_ID -> Reason.REPEATED_BATCH_ID;
                        case ALREADY_REGISTERED -> Reason.ALREADY_REGISTERED;
                        case NOT_REGISTERED -> Reason.NOT_REGISTERED;
                    });
        };
    }
}
