package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.service.ManifestValidationReport;
import com.atsj.survey.service.ManifestValidationCsv;

public final class ManifestValidationReportDemo {
    public static void main(String[] args) throws IOException {
        if (args.length != 3) throw new IllegalArgumentException("Provide trusted root, request manifest and new report path");
        var report = ManifestValidationReport.validate(Path.of(args[1]), Path.of(args[0]));
        var destination = ManifestValidationCsv.publish(report, Path.of(args[2]));
        System.out.println("report=" + destination);
        System.out.println("totalRows=" + report.rows().size());
        for (var status : ManifestValidationReport.Status.values()) {
            System.out.println(status + "=" + report.counts().get(status));
        }
        System.out.println("allMatched=" + report.allMatched());
        if (!report.allMatched()) System.exit(2);
    }
}
