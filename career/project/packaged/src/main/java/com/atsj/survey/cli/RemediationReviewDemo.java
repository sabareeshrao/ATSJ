package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.service.ManifestValidationReport;
import com.atsj.survey.service.RemediationReview;

public final class RemediationReviewDemo {
    public static void main(String[] args) throws IOException {
        if (args.length != 3) throw new IllegalArgumentException("Provide trusted root, request manifest and remediation limit");
        int limit = Integer.parseInt(args[2]);
        RemediationReview.validateLimit(limit);
        var report = ManifestValidationReport.validate(Path.of(args[1]), Path.of(args[0]));
        var review = RemediationReview.from(report, limit);
        System.out.println("totalRows=" + report.rows().size());
        System.out.println("limit=" + review.limit());
        System.out.println("totalIssues=" + review.totalIssues());
        System.out.println("selected=" + review.items().size());
        System.out.println("omitted=" + review.omitted());
        for (var category : RemediationReview.Category.values()) {
            System.out.println(category + "=" + review.counts().get(category));
        }
        int rank = 0;
        for (var item : review.items()) {
            var row = item.row();
            System.out.println("rank=" + (++rank) + " line=" + row.line() + " category=" + item.category()
                    + " status=" + row.status() + " code=" + row.code());
        }
    }
}
