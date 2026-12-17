package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyCsvExport;
import com.atsj.survey.service.SurveyFilters;
import com.atsj.survey.service.SurveyRegistry;

public final class InventoryCsvExportDemo {
    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 2) throw new IllegalArgumentException("Provide manifest and minimum image count");
        var rule = SurveyFilters.minImages(Integer.parseInt(args[1]));
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        var before = registry.snapshot();
        String csv = SurveyCsvExport.render(before, rule);
        System.out.write(csv.getBytes(StandardCharsets.UTF_8));
        System.out.flush();
        if (System.out.checkError()) throw new IOException("CSV_WRITE_FAILED");
        System.err.println("Registry unchanged=" + before.equals(registry.snapshot()));
    }
}
