package com.atsj.survey.service;

import com.atsj.survey.service.ManifestIntakeReceipt.*;
import java.util.Locale;
import java.util.Objects;
import java.util.OptionalInt;
import java.util.OptionalLong;

/** Stable diagnostic line, independent of exception messages, paths, default locale or time. */
public final class ManifestIntakeReceiptText {
    private ManifestIntakeReceiptText() {}

    public static String format(ManifestIntakeReceipt receipt) {
        Objects.requireNonNull(receipt, "receipt");
        String status = switch (receipt) {
            case Published ignored -> "APPLIED";
            case Empty ignored -> "EMPTY";
            case RowRejected ignored -> "ROW_REJECTED";
            case BusinessRejected ignored -> "BUSINESS_REJECTED";
            case Stale ignored -> "STALE";
            case FileRejected ignored -> "FILE_REJECTED";
            case ReadFailure ignored -> "READ_FAILURE";
            case WorkerFailure ignored -> "WORKER_FAILURE";
            case WriteUncertain ignored -> "WRITE_UNCERTAIN";
        };
        String details = switch (receipt) {
            case Published applied -> " version=" + number(applied.observedVersion());
            case Empty empty -> " version=" + number(empty.observedVersion());
            case RowRejected row -> " line=" + row.result().line() + " code=" + quote(row.result().code());
            case BusinessRejected rejected -> " line=" + rejected.physicalLine() + " reason="
                    + rejected.result().reason().name() + " id=" + quote(rejected.result().id())
                    + " version=" + number(rejected.observedVersion());
            case Stale stale -> " expectedVersion=" + stale.result().expected() + " actualVersion="
                    + stale.result().actual() + " action=REFRESH_AND_DECIDE";
            case FileRejected file -> " code=" + quote(file.code());
            case ReadFailure ignored -> " code=FILE_IO_FAILURE";
            case WorkerFailure ignored -> " code=WORKER_EXECUTION_FAILURE";
            case WriteUncertain ignored -> " action=RECONCILE_BEFORE_RETRY";
        };
        return "status=" + status + " publication=" + receipt.publication()
                + " committedInserts=" + number(receipt.committedInserts())
                + " registryTotal=" + number(receipt.registryTotal()) + details;
    }

    private static String number(OptionalInt value) {
        return value.isPresent() ? Integer.toString(value.getAsInt()) : "UNKNOWN";
    }
    private static String number(OptionalLong value) {
        return value.isPresent() ? Long.toString(value.getAsLong()) : "UNKNOWN";
    }

    // IDs may contain spaces, quotes and controls; preserve identity without creating a second log line.
    private static String quote(String value) {
        if (value == null) return "ABSENT";
        StringBuilder text = new StringBuilder().append('"');
        for (int i = 0; i < value.length(); i++) {
            char c = value.charAt(i);
            if (c == '"' || c == '\\') text.append('\\').append(c);
            else if (Character.isISOControl(c) || c == 0x2028 || c == 0x2029)
                text.append('\\').append('u').append(String.format(Locale.ROOT, "%04x", (int) c));
            else text.append(c);
        }
        return text.append('"').toString();
    }
}
