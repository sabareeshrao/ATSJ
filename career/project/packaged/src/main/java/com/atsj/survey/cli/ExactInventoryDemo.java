package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyExactInventory;
import com.atsj.survey.service.SurveyExactTotals;
import com.atsj.survey.service.SurveyNumericReview;
import com.atsj.survey.service.SurveyRegistry;

public final class ExactInventoryDemo {
    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 1) throw new IllegalArgumentException("Provide manifest path");
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        var before = registry.snapshot();
        SurveyExactTotals totals = SurveyExactInventory.summarize(before, s -> true);
        System.out.println("Exact surveys=" + totals.surveys());
        System.out.println("Exact images=" + totals.images());
        System.out.println("Exact bytes=" + totals.bytes());
        try {
            System.out.println("Legacy exact byte conversion=" + totals.bytesAsLongExact());
        } catch (ArithmeticException e) {
            System.out.println("Legacy exact byte conversion rejected: " + e.getMessage());
        }
        try {
            var legacy = SurveyNumericReview.summarize(before, s -> true);
            System.out.println("Prior checked-long report bytes=" + legacy.getBytes());
        } catch (ArithmeticException e) {
            System.out.println("Prior checked-long report rejected: " + e.getMessage());
        }
        System.out.println("Registry unchanged=" + before.equals(registry.snapshot()));
    }
}
