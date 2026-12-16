package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyImageBand;
import com.atsj.survey.service.SurveyMapReview;
import com.atsj.survey.service.SurveyRegistry;

public final class MapReviewDemo {
    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 1) throw new IllegalArgumentException("Provide a manifest path");
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        List<AcceptedSurvey> source = registry.snapshot();

        Map<String, AcceptedSurvey> index = SurveyMapReview.byId(source);
        System.out.println("Index keys=" + index.keySet());
        AcceptedSurvey lookup = index.get("SUR-1602");
        System.out.println("SUR-1602 images=" + (lookup == null ? "<none>" : lookup.getCount()));
        System.out.println("Missing ID=" + index.get("MISSING"));

        Map<SurveyImageBand, AcceptedSurvey> representatives = SurveyMapReview.representativeByBand(source);
        representatives.forEach((band, survey) -> System.out.println(band + " representative=" + survey.getId()));
        Map<SurveyImageBand, List<String>> ids = SurveyMapReview.idsByBand(source);
        ids.forEach((band, values) -> System.out.println(band + " IDs=" + values));
        long groupedCount = ids.values().stream().mapToLong(List::size).sum();
        System.out.println("Index parity=" + List.copyOf(index.values()).equals(source));
        System.out.println("Grouped ID count=" + groupedCount);
        System.out.println("Registry unchanged=" + source.equals(registry.snapshot()));
    }
}
