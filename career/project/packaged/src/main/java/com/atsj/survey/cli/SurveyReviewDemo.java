package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImportResult;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.ManifestRowOutcome;
import com.atsj.survey.service.SurveyRegistry;
import com.atsj.survey.util.Page;

public final class SurveyReviewDemo {
    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 1) throw new IllegalArgumentException("Provide a manifest path");
        SurveyRegistry store = new SurveyRegistry();
        ManifestImportResult result = new ManifestImporter(store).importFile(Path.of(args[0]));

        Page<AcceptedSurvey> first = Page.from(store.snapshot(), 0, 2);
        System.out.println("Accepted total=" + first.getTotal() + " Offset=" + first.getOffset());
        for (AcceptedSurvey survey : first.getItems()) System.out.println(survey.getId());
        Page<AcceptedSurvey> next = Page.from(store.snapshot(), first.getNextOffset(), 2);
        System.out.println("Next offset=" + next.getOffset() + " Has next=" + next.hasNext());
        for (AcceptedSurvey survey : next.getItems()) System.out.println(survey.getId());

        Page<ManifestRowOutcome> diagnostics = Page.from(result.getOutcomes(), 0, 3);
        System.out.println("Diagnostic total=" + diagnostics.getTotal() + " Offset=" + diagnostics.getOffset());
        for (ManifestRowOutcome outcome : diagnostics.getItems()) {
            System.out.println("Line " + outcome.getLineNumber() + ": " + outcome.getCode());
        }
        System.out.println("Diagnostic next=" + diagnostics.getNextOffset() + " Has next=" + diagnostics.hasNext());
        System.out.println("Registry unchanged=" + (store.size() == first.getTotal()));
    }
}
