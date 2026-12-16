package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.util.List;
import java.util.Locale;
import java.util.OptionalDouble;
import java.util.OptionalInt;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyFilters;
import com.atsj.survey.service.SurveyNumericReview;
import com.atsj.survey.service.SurveyNumericSummary;
import com.atsj.survey.service.SurveyRegistry;

public final class NumericReviewDemo {
    private static String display(OptionalInt value) {
        return value.isPresent() ? Integer.toString(value.getAsInt()) : "<none>";
    }

    private static String display(OptionalDouble value) {
        return value.isPresent() ? String.format(Locale.ROOT, "%.2f", value.getAsDouble()) : "<none>";
    }

    private static void print(String label, SurveyNumericSummary s) {
        System.out.println(label + " Surveys=" + s.getSurveys() + " Images=" + s.getImages()
                + " Bytes=" + s.getBytes());
        System.out.println(label + " Min=" + display(s.getMinimumImages())
                + " Max=" + display(s.getMaximumImages()) + " AvgImages=" + display(s.getAverageImages()));
        System.out.println(label + " MeanSurveyBytesPerImage=" + display(s.getMeanSurveyBytesPerImage())
                + " WeightedBytesPerImage=" + display(s.getWeightedBytesPerImage()));
    }

    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 1) throw new IllegalArgumentException("Provide a manifest path");
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        List<AcceptedSurvey> original = registry.snapshot();
        Predicate<AcceptedSurvey> rule = SurveyFilters.minImages(4).and(SurveyFilters.minBytes(100L));
        SurveyNumericSummary all = SurveyNumericReview.summarize(original, s -> true);
        SurveyNumericSummary filtered = SurveyNumericReview.summarize(original, rule);
        print("All", all);
        print("Filtered", filtered);
        print("Empty", SurveyNumericReview.summarize(original, SurveyFilters.minImages(100)));

        long count = 0L, images = 0L, bytes = 0L;
        for (AcceptedSurvey survey : original) {
            if (rule.test(survey)) {
                count++;
                images = Math.addExact(images, survey.getCount());
                bytes = Math.addExact(bytes, survey.getBytes());
            }
        }
        System.out.println("Loop parity=" + (count == filtered.getSurveys()
                && images == filtered.getImages() && bytes == filtered.getBytes()));
        System.out.println("Registry unchanged=" + original.equals(registry.snapshot())
                + " Surveys=" + registry.size());
    }
}
