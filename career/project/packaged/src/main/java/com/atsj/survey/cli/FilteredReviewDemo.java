package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyFilters;
import com.atsj.survey.service.SurveyInventoryReport;
import com.atsj.survey.service.SurveyOrders;
import com.atsj.survey.service.SurveyRegistry;
import com.atsj.survey.util.FilteredViews;
import com.atsj.survey.util.OrderedViews;
import com.atsj.survey.util.Page;

public final class FilteredReviewDemo {
    private static List<String> ids(List<AcceptedSurvey> source) {
        List<String> values = new ArrayList<>();
        for (AcceptedSurvey survey : source) values.add(survey.getId());
        return values;
    }

    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 1) throw new IllegalArgumentException("Provide a manifest path");
        SurveyRegistry store = new SurveyRegistry();
        new ManifestImporter(store).importFile(Path.of(args[0]));
        List<AcceptedSurvey> original = store.snapshot();

        Predicate<AcceptedSurvey> images = SurveyFilters.minImages(4);
        Predicate<AcceptedSurvey> bytes = SurveyFilters.minBytes(100L);
        Predicate<AcceptedSurvey> both = images.and(bytes);
        List<AcceptedSurvey> matches = FilteredViews.matching(original, both);
        System.out.println("AND IDs=" + ids(matches));
        System.out.println("OR IDs=" + ids(FilteredViews.matching(original, images.or(bytes))));
        System.out.println("NOT IDs=" + ids(FilteredViews.matching(original, both.negate())));
        System.out.println("Prefix IDs=" + ids(FilteredViews.matching(original, SurveyFilters.idStartsWith("SUR-తెల"))));

        List<AcceptedSurvey> ranked = OrderedViews.sorted(matches, SurveyOrders.BY_IMAGES_DESC);
        Page<AcceptedSurvey> first = Page.from(ranked, 0, 1);
        Page<AcceptedSurvey> second = Page.from(ranked, first.getNextOffset(), 1);
        System.out.println("Filtered ranked first=" + ids(first.getItems())
                + " Total=" + first.getTotal() + " Next=" + first.getNextOffset());
        System.out.println("Filtered ranked second=" + ids(second.getItems()) + " Has next=" + second.hasNext());
        List<AcceptedSurvey> noMatches = FilteredViews.matching(original, SurveyFilters.minImages(100));
        System.out.println("Empty total=" + Page.from(noMatches, 0, 1).getTotal());
        System.out.println("Original IDs=" + ids(store.snapshot()));
        System.out.println("Registry unchanged=" + original.equals(store.snapshot())
                + " Images=" + new SurveyInventoryReport(store).totalImages());
    }
}
