package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.util.List;
import java.util.function.Predicate;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyFilters;
import com.atsj.survey.service.SurveyInventoryReport;
import com.atsj.survey.service.SurveyOrders;
import com.atsj.survey.service.SurveyRegistry;
import com.atsj.survey.service.SurveyStreamReview;
import com.atsj.survey.util.FilteredViews;
import com.atsj.survey.util.OrderedViews;
import com.atsj.survey.util.Page;

public final class StreamReviewDemo {
    private static List<String> ids(List<AcceptedSurvey> surveys) {
        return surveys.stream().map(AcceptedSurvey::getId).toList();
    }

    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 1) throw new IllegalArgumentException("Provide a manifest path");
        SurveyRegistry store = new SurveyRegistry();
        new ManifestImporter(store).importFile(Path.of(args[0]));
        List<AcceptedSurvey> original = store.snapshot();
        Predicate<AcceptedSurvey> rule = SurveyFilters.minImages(4).and(SurveyFilters.minBytes(100L));
        List<AcceptedSurvey> ranked = SurveyStreamReview.rankedMatches(original, rule, SurveyOrders.BY_IMAGES_DESC);
        Page<AcceptedSurvey> first = Page.from(ranked, 0, 1);
        Page<AcceptedSurvey> second = Page.from(ranked, first.getNextOffset(), 1);
        System.out.println("Stream ranked IDs=" + ids(ranked));
        System.out.println("Page one=" + ids(first.getItems()) + " Total=" + first.getTotal() + " Next=" + first.getNextOffset());
        System.out.println("Page two=" + ids(second.getItems()) + " Has next=" + second.hasNext());

        System.out.println("Top ID=" + SurveyStreamReview.topIds(original, rule, SurveyOrders.BY_IMAGES_DESC, 1));
        System.out.println("First encountered=" + SurveyStreamReview.firstMatchingId(original, rule).orElse("<none>"));
        System.out.println("Missing match=" + SurveyStreamReview.firstMatchingId(original, SurveyFilters.minImages(100)).orElse("<none>"));
        List<AcceptedSurvey> loopRanked = OrderedViews.sorted(FilteredViews.matching(original, rule), SurveyOrders.BY_IMAGES_DESC);
        System.out.println("Loop parity=" + ranked.equals(loopRanked));
        System.out.println("Original IDs=" + ids(store.snapshot()));
        System.out.println("Registry unchanged=" + original.equals(store.snapshot())
                + " Images=" + new SurveyInventoryReport(store).totalImages());
    }
}
