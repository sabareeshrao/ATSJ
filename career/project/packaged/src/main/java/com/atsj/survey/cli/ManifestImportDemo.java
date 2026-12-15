package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.InvalidPathException;
import java.nio.file.Path;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.ManifestImportResult;
import com.atsj.survey.service.ManifestRowOutcome;
import com.atsj.survey.service.SurveyInventoryReport;
import com.atsj.survey.service.SurveyRegistry;
import com.atsj.survey.service.SurveyStore;

public final class ManifestImportDemo {
    public static void main(String[] args) {
        if (args.length != 1) {
            System.err.println("Usage: ManifestImportDemo <local-manifest.tsv>");
            System.exit(2);
            return;
        }
        SurveyStore store = new SurveyRegistry();
        try {
            ManifestImportResult result = new ManifestImporter(store).importFile(Path.of(args[0]));
            for (ManifestRowOutcome outcome : result.getOutcomes()) {
                System.out.println("Line " + outcome.getLineNumber() + ": " + outcome.getCode());
            }
            System.out.println("Attempted=" + result.getAttempted() + " Accepted="
                    + result.getAccepted() + " Rejected=" + result.getRejected());
            System.out.println("Registry size=" + store.size() + " Total images="
                    + new SurveyInventoryReport(store).totalImages());
        } catch (IOException e) {
            System.err.println("FILE_IO_ERROR: " + e.getClass().getSimpleName()
                    + " Registry size=" + store.size());
            System.exit(2);
        } catch (SurveyInputException e) {
            System.err.println("FILE_HEADER_ERROR: " + e.getCode() + " Registry size=" + store.size());
            System.exit(2);
        } catch (InvalidPathException e) {
            System.err.println("FILE_PATH_ERROR: InvalidPathException Registry size=" + store.size());
            System.exit(2);
        }
    }
}
