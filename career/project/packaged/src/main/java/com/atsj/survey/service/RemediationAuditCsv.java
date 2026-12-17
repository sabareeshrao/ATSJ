package com.atsj.survey.service;

import java.io.IOException;
import java.io.Writer;
import java.nio.file.Path;
import java.util.Objects;

public final class RemediationAuditCsv {
    public static final String HEADER =
            "reviewId,line,category,originalStatus,revision,fromState,toState,action,actor,reason,at";
    private RemediationAuditCsv() {}

    // The upstream Decision contract already validates Unicode and rejects controls.
    private static String quoteReason(String reason) {
        return "\"" + reason.replace("\"", "\"\"") + "\"";
    }

    public static void write(RemediationSession session, Writer out) throws IOException {
        Objects.requireNonNull(session, "session");
        Objects.requireNonNull(out, "out");
        out.write(HEADER + "\r\n");
        for (var item : session.items()) {
            var history = item.history();
            for (int i = 0; i < history.size(); i++) {
                var transition = history.get(i);
                var decision = transition.decision();
                // Scope/actor identifiers, enums, numbers and ISO instant contain no CSV delimiters.
                out.write(String.join(",", item.key().reviewId(), Integer.toString(item.key().line()),
                        item.issue().category().name(), item.issue().row().status().name(),
                        Integer.toString(i + 1), transition.from().name(), transition.to().name(),
                        decision.action().name(), decision.actor(), quoteReason(decision.reason()),
                        decision.at().toString()));
                out.write("\r\n");
            }
        }
    }

    public static Path publish(RemediationSession session, Path destination) throws IOException {
        Objects.requireNonNull(session, "session");
        return StreamingCsvFilePublisher.publishContent(destination, CsvFilePublisher.Mode.CREATE,
                writer -> write(session, writer));
    }
}
