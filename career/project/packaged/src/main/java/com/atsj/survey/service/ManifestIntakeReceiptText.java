package com.atsj.survey.service;

import com.atsj.survey.service.ManifestIntakeResult.*;
import java.util.Locale;
import java.util.Objects;
import java.util.OptionalInt;
import java.util.OptionalLong;

/** Stable diagnostic line, independent of exception messages, paths, default locale or time. */
public final class ManifestIntakeReceiptText {
    private ManifestIntakeReceiptText() {}

    public static String format(ManifestIntakeReceipt receipt) {
        return formatResult(ManifestIntakeResult.fromReceipt(receipt));
    }

    public static String formatResult(ManifestIntakeResult result) {
        Objects.requireNonNull(result, "result");
        String details = switch (result.detail()) {
            case Version version -> " version=" + number(version.observed());
            case Row row -> " line=" + row.line() + " code=" + quote(row.code());
            case Business rejected -> " line=" + rejected.line() + " reason="
                    + rejected.reason() + " id=" + quote(rejected.id())
                    + " version=" + number(rejected.observed());
            case Conflict stale -> " expectedVersion=" + stale.expected() + " actualVersion="
                    + stale.actual() + " action=" + result.action();
            case FileCode file -> " code=" + quote(file.code());
            case InfrastructureCode infrastructure -> " code=" + infrastructure.code();
            case NoDetail ignored -> " action=" + result.action();
        };
        return "status=" + result.status() + " publication=" + result.publication()
                + " committedInserts=" + number(result.committedInserts())
                + " registryTotal=" + number(result.registryTotal()) + details;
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
