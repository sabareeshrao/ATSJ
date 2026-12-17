package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import java.util.List;
import java.util.Objects;

/** Application-owned write capability. No concrete storage types cross this boundary. */
@FunctionalInterface
public interface SurveyBatchWritePort {
    enum Operation { INSERT, REPLACE }

    record Change(Operation operation, AcceptedSurvey survey) {
        public Change {
            Objects.requireNonNull(operation, "MISSING_OPERATION");
            Objects.requireNonNull(survey, "MISSING_ACCEPTED_SURVEY");
        }
    }

    enum Reason { NULL_CHANGE, REPEATED_BATCH_ID, ALREADY_REGISTERED, NOT_REGISTERED }
    sealed interface Result permits Applied, Rejected {}
    record Applied(int inserted, int replaced, int total) implements Result {}
    record Rejected(int index, String id, Reason reason) implements Result {}

    /** An infrastructure failure is not a business rejection; commit state may be unknown. */
    final class WriteFailure extends Exception {
        @java.io.Serial
        private static final long serialVersionUID = 1L;
        public WriteFailure(String message, Throwable cause) { super(message, cause); }
    }

    /**
     * Apply an ordered batch of non-null commands as one local state transition.
     * Rejected means no prefix published; WriteFailure must not be treated as a rejection or retried blindly.
     */
    Result submit(List<Change> changes) throws WriteFailure;
}
