package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.util.List;
import java.util.Optional;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyFilters;
import com.atsj.survey.service.SurveyOrders;
import com.atsj.survey.service.SurveyRecordReview;
import com.atsj.survey.service.SurveyRegistry;
import com.atsj.survey.service.SurveyReviewReport;
import com.atsj.survey.service.SurveyReviewValue;

public final class RecordReviewDemo {
    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 4) throw new IllegalArgumentException("Provide manifest, preferred ID, fallback ID, minimum images");
        Predicate<AcceptedSurvey> rule = SurveyFilters.minImages(Integer.parseInt(args[3]));
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        List<AcceptedSurvey> original = registry.snapshot();

        Optional<SurveyReviewValue> selected = SurveyRecordReview.choose(registry, args[1], args[2], rule);
        SurveyReviewReport report = SurveyRecordReview.ranked(original, rule, SurveyOrders.BY_IMAGES_DESC);
        System.out.println("Selected=" + selected.map(SurveyReviewValue::toString).orElse("<none>"));
        System.out.println("Ranked IDs=" + report.ids());
        System.out.println("First ranked=" + report.first().map(SurveyReviewValue::id).orElse("<none>"));
        System.out.println("Report size=" + report.size());
        System.out.println("Registry unchanged=" + original.equals(registry.snapshot()));
    }
}
