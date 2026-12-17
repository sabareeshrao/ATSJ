package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.CsvFilePublisher;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyCsvExport;
import com.atsj.survey.service.SurveyFilters;
import com.atsj.survey.service.SurveyRegistry;

public final class InventoryCsvFileDemo {
    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 4) {
            throw new IllegalArgumentException("Provide manifest, minimum images, output path, CREATE|REPLACE");
        }
        var mode = CsvFilePublisher.Mode.valueOf(args[3]);
        var rule = SurveyFilters.minImages(Integer.parseInt(args[1]));
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        var before = registry.snapshot();
        String csv = SurveyCsvExport.render(before, rule);
        Path published = CsvFilePublisher.publish(Path.of(args[2]), csv, mode);
        System.out.println("Mode=" + mode + "; output=" + published.getFileName()
                + "; bytes=" + Files.size(published));
        System.out.println("Registry unchanged=" + before.equals(registry.snapshot()));
    }
}
