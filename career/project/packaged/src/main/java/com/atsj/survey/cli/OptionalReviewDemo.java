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
import com.atsj.survey.service.SurveyOptionalReview;
import com.atsj.survey.service.SurveyRegistry;
import com.atsj.survey.service.SurveyStreamReview;

public final class OptionalReviewDemo {
    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 4) throw new IllegalArgumentException("Provide manifest, preferred ID, fallback ID, minimum images");
        Predicate<AcceptedSurvey> rule = SurveyFilters.minImages(Integer.parseInt(args[3]));
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        List<AcceptedSurvey> source = registry.snapshot();

        Optional<AcceptedSurvey> chosen = SurveyOptionalReview.choose(registry, args[1], args[2], rule);
        System.out.println("Preferred present=" + SurveyOptionalReview.lookup(registry, args[1]).isPresent());
        System.out.println("Selected ID=" + chosen.map(AcceptedSurvey::getId).orElseGet(() -> "<none>"));
        System.out.println("Selected images=" + chosen.map(s -> Integer.toString(s.getCount())).orElse("<none>"));

        Optional<AcceptedSurvey> first = SurveyStreamReview.firstMatchingId(source, rule)
                .flatMap(id -> SurveyOptionalReview.lookup(registry, id));
        System.out.println("First eligible ID=" + first.map(AcceptedSurvey::getId).orElse("<none>"));
        System.out.println("Registry unchanged=" + source.equals(registry.snapshot()));
    }
}
