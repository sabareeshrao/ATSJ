package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyRegistry;
import com.atsj.survey.service.SurveyOrders;
import com.atsj.survey.service.SurveyInventoryReport;
import com.atsj.survey.util.OrderedViews;
import com.atsj.survey.util.Page;

public final class OrderedReviewDemo {
    private static List<String> ids(List<AcceptedSurvey> surveys) {
        List<String> result = new ArrayList<>();
        for (AcceptedSurvey survey : surveys) result.add(survey.getId());
        return result;
    }

    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 1) throw new IllegalArgumentException("Provide a manifest path");
        SurveyRegistry store = new SurveyRegistry();
        new ManifestImporter(store).importFile(Path.of(args[0]));
        List<AcceptedSurvey> original = store.snapshot();

        System.out.println("Natural IDs=" + OrderedViews.natural(ids(original)));
        List<AcceptedSurvey> byImages = OrderedViews.sorted(original, SurveyOrders.BY_IMAGES_DESC);
        Page<AcceptedSurvey> top = Page.from(byImages, 0, 2);
        System.out.println("Image-ranked top=" + ids(top.getItems()) + " Next=" + top.getNextOffset());
        System.out.println("Image-ranked rest=" + ids(Page.from(byImages, top.getNextOffset(), 2).getItems()));

        List<AcceptedSurvey> byBytes = OrderedViews.sorted(original, SurveyOrders.BY_BYTES_DESC);
        System.out.println("Byte-ranked IDs=" + ids(byBytes));
        System.out.println("Original order=" + ids(store.snapshot()));
        System.out.println("Registry unchanged=" + original.equals(store.snapshot())
                + " Images=" + new SurveyInventoryReport(store).totalImages());
    }
}
