package com.atsj.survey.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import com.atsj.survey.service.DecisionCommandFile.*;
import com.atsj.survey.service.RemediationWorkItem.Key;

public final class DecisionCommandApplication {
    private DecisionCommandApplication() {}
    public sealed interface Result permits FileRejected, RowsRejected, BatchRejected, Applied {}
    public record FileRejected(FileCode code) implements Result {
        public FileRejected { Objects.requireNonNull(code, "code"); }
    }
    public record RowsRejected(List<Invalid> rows) implements Result {
        public RowsRejected {
            rows = List.copyOf(rows);
            if (rows.isEmpty()) throw new IllegalArgumentException("COMMAND_NO_ROW_ERRORS");
        }
    }
    public record BatchRejected(int physicalLine, Key key, RemediationSession.Rejection reason) implements Result {
        public BatchRejected {
            if (physicalLine < 3 || physicalLine > DecisionCommandFile.MAX_ROWS + 2)
                throw new IllegalArgumentException("COMMAND_PHYSICAL_LINE");
            Objects.requireNonNull(key, "key");
            Objects.requireNonNull(reason, "reason");
        }
    }
    public record Applied(RemediationSession session, int count) implements Result {
        public Applied {
            Objects.requireNonNull(session, "session");
            if (count < 0 || count > session.items().size()) throw new IllegalArgumentException("COMMAND_APPLIED_COUNT");
        }
    }

    public static Result apply(RemediationSession session, ParseResult parsed) {
        Objects.requireNonNull(session, "session");
        Objects.requireNonNull(parsed, "parsed");
        if (parsed instanceof Malformed error) return new FileRejected(error.code());
        List<Row> rows = ((Parsed) parsed).rows();
        var invalid = new ArrayList<Invalid>();
        var commands = new ArrayList<RemediationSession.Command>();
        for (Row row : rows) {
            switch (row) {
                case Invalid error -> invalid.add(error);
                case Accepted accepted -> commands.add(accepted.command());
            }
        }
        // Never apply the valid subset of a malformed input.
        if (!invalid.isEmpty()) return new RowsRejected(invalid);
        return switch (session.applyBatch(commands)) {
            case RemediationSession.Applied success -> new Applied(success.session(), success.appliedCount());
            case RemediationSession.Rejected failure -> new BatchRejected(
                    rows.get(failure.index()).line(), failure.key(), failure.reason());
        };
    }
}
