package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.util.List;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyFilters;
import com.atsj.survey.service.SurveyOutcomeReview;
import com.atsj.survey.service.SurveyRecordReview;
import com.atsj.survey.service.SurveyRegistry;
import com.atsj.survey.service.SurveyReviewOutcome;

public final class OutcomeReviewDemo {
    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 4) throw new IllegalArgumentException("Provide manifest, preferred ID, fallback ID, minimum images");
        Predicate<AcceptedSurvey> rule = SurveyFilters.minImages(Integer.parseInt(args[3]));
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        List<AcceptedSurvey> original = registry.snapshot();

        SurveyReviewOutcome outcome = SurveyOutcomeReview.choose(registry, args[1], args[2], rule);
        System.out.println("Outcome=" + SurveyOutcomeReview.describe(outcome));
        System.out.println("Optional parity=" + SurveyOutcomeReview.selected(outcome).equals(
                SurveyRecordReview.choose(registry, args[1], args[2], rule)));
        System.out.println("Registry unchanged=" + original.equals(registry.snapshot()));
    }
}
