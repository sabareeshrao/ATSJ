package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyFilters;
import com.atsj.survey.service.SurveyGroupedReview;
import com.atsj.survey.service.SurveyImageBand;
import com.atsj.survey.service.SurveyNumericReview;
import com.atsj.survey.service.SurveyNumericSummary;
import com.atsj.survey.service.SurveyRegistry;

public final class GroupedReviewDemo {
    private static void print(String label, SurveyNumericSummary summary) {
        System.out.println(label + " Surveys=" + summary.getSurveys()
                + " Images=" + summary.getImages() + " Bytes=" + summary.getBytes());
    }

    private static boolean matches(Collection<SurveyNumericSummary> groups, SurveyNumericSummary all) {
        long surveys = 0L, images = 0L, bytes = 0L;
        for (SurveyNumericSummary summary : groups) {
            surveys = Math.addExact(surveys, summary.getSurveys());
            images = Math.addExact(images, summary.getImages());
            bytes = Math.addExact(bytes, summary.getBytes());
        }
        return surveys == all.getSurveys() && images == all.getImages() && bytes == all.getBytes();
    }

    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 1) throw new IllegalArgumentException("Provide a manifest path");
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        List<AcceptedSurvey> source = registry.snapshot();

        Map<SurveyImageBand, SurveyNumericSummary> groups = SurveyGroupedReview.byBand(source, s -> true);
        groups.forEach((band, summary) -> print(band.name(), summary));
        Map<Boolean, SurveyNumericSummary> parts = SurveyGroupedReview.partition(source, SurveyFilters.minImages(10));
        parts.forEach((matched, summary) -> print("AtLeast10=" + matched, summary));
        System.out.println("Filtered bands=" + SurveyGroupedReview.byBand(source, SurveyFilters.minImages(10)).keySet());
        Map<Boolean, SurveyNumericSummary> empty = SurveyGroupedReview.partition(List.of(), s -> true);
        empty.forEach((matched, summary) -> print("Empty=" + matched, summary));

        SurveyNumericSummary all = SurveyNumericReview.summarize(source, s -> true);
        System.out.println("Group parity=" + matches(groups.values(), all));
        System.out.println("Partition parity=" + matches(parts.values(), all));
        System.out.println("Registry unchanged=" + source.equals(registry.snapshot()));
    }
}
