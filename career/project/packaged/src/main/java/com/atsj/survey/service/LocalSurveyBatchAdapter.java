package com.atsj.survey.service;

import java.util.List;
import java.util.Objects;

/** Outbound adapter. Existing store and its original public API stay unchanged. */
public final class LocalSurveyBatchAdapter implements SurveyBatchWritePort {
    private final BatchSurveyStore store;

    public LocalSurveyBatchAdapter(BatchSurveyStore store) {
        this.store = Objects.requireNonNull(store, "MISSING_BATCH_STORE");
    }

    @Override
    public Result submit(List<Change> changes) {
        // The boundary carries non-null commands. Store-specific types are created only here.
        List<BatchSurveyStore.Change> translated = List.copyOf(changes).stream()
                .map(change -> new BatchSurveyStore.Change(
                        switch (change.operation()) {
                            case INSERT -> BatchSurveyStore.Operation.INSERT;
                            case REPLACE -> BatchSurveyStore.Operation.REPLACE;
                        }, change.survey()))
                .toList();
        return switch (store.apply(translated)) {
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
