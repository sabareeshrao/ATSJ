package com.atsj.survey.cli;

import java.io.IOException;
import java.nio.file.Path;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.ProcessingRequestDraft;
import com.atsj.survey.service.SurveyRegistry;

public final class ProcessingReferenceDemo {
    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 3) throw new IllegalArgumentException("Provide manifest, survey ID, processing reference");
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        var before = registry.snapshot();
        int status = 0;
        try {
            ProcessingRequestDraft draft = ProcessingRequestDraft.prepare(registry, args[1], args[2]);
            System.out.println("Draft reference=" + draft.reference().canonical());
            System.out.println("Reference date=" + draft.reference().date() + " sequence=" + draft.reference().sequence());
            System.out.println("Survey=" + draft.survey().id() + " images=" + draft.survey().images() + " bytes=" + draft.survey().bytes());
            System.out.println("Draft only; no job scheduled");
        } catch (IllegalArgumentException e) {
            System.err.println("Rejected: " + e.getMessage());
            status = 2;
        }
        System.out.println("Registry unchanged=" + before.equals(registry.snapshot()) + " size=" + registry.size());
        if (status != 0) System.exit(status);
    }
}
