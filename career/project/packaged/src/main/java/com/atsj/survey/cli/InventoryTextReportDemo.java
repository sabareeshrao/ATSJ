package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyFilters;
import com.atsj.survey.service.SurveyInventoryTextReport;
import com.atsj.survey.service.SurveyRegistry;

public final class InventoryTextReportDemo {
    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 2) throw new IllegalArgumentException("Provide manifest and minimum image count");
        var rule = SurveyFilters.minImages(Integer.parseInt(args[1]));
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        var before = registry.snapshot();
        System.out.print(SurveyInventoryTextReport.render(before, rule));
        System.out.println("Registry unchanged=" + before.equals(registry.snapshot()));
    }
}
