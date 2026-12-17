package com.atsj.survey.service;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import com.atsj.survey.service.SurveyBatchWritePort.Change;
import com.atsj.survey.service.SurveyBatchWritePort.Operation;
import com.atsj.survey.service.SurveyBatchWritePort.Result;
import com.atsj.survey.service.SurveyBatchWritePort.WriteFailure;

public final class SurveyBatchIntake {
    public record Request(Operation operation, SurveyRecord raw) {}
    public sealed interface Outcome permits Invalid, NoChanges, Submitted {}
    public record Invalid(int index, String code) implements Outcome {}
    public record NoChanges() implements Outcome {}
    public record Submitted(Result result) implements Outcome {
        public Submitted { Objects.requireNonNull(result, "MISSING_WRITE_RESULT"); }
    }

    private final SurveyBatchWritePort writer;

    public SurveyBatchIntake(SurveyBatchWritePort writer) {
        this.writer = Objects.requireNonNull(writer, "MISSING_BATCH_WRITER");
    }

    public Outcome submit(List<Request> requests) throws WriteFailure {
        if (requests == null) throw new IllegalArgumentException("MISSING_REQUESTS");
        List<Request> input = new ArrayList<>(requests);
        if (input.isEmpty()) return new NoChanges();

        List<Change> accepted = new ArrayList<>(input.size());
        for (int i = 0; i < input.size(); i++) {
            Request request = input.get(i);
            if (request == null) return new Invalid(i, "MISSING_REQUEST");
            if (request.operation() == null) return new Invalid(i, "MISSING_OPERATION");
            final AcceptedSurvey survey;
            try {
                survey = AcceptedSurvey.from(request.raw());
            } catch (IllegalArgumentException error) {
                return new Invalid(i, error.getMessage());
            }
            accepted.add(new Change(request.operation(), survey));
        }

        // Input validation precedes the one write call. Failure is propagated, not recast or retried.
        return new Submitted(writer.submit(List.copyOf(accepted)));
    }
}
