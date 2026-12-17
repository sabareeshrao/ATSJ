package com.atsj.survey.cli;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Path;
import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.error.SurveyInputException;
import com.atsj.survey.service.ManifestImporter;
import com.atsj.survey.service.SurveyCostEstimate;
import com.atsj.survey.service.SurveyCostEstimator;
import com.atsj.survey.service.SurveyCostRates;
import com.atsj.survey.service.SurveyRegistry;
import com.atsj.survey.service.SurveyReviewValue;

public final class CostEstimateDemo {
    public static void main(String[] args) throws IOException, SurveyInputException {
        if (args.length != 3) throw new IllegalArgumentException("Provide manifest, USD/image, USD/decimal GB");
        SurveyCostRates rates = new SurveyCostRates(new BigDecimal(args[1]), new BigDecimal(args[2]));
        SurveyRegistry registry = new SurveyRegistry();
        new ManifestImporter(registry).importFile(Path.of(args[0]));
        List<AcceptedSurvey> before = registry.snapshot();
        List<SurveyReviewValue> values = before.stream().map(SurveyReviewValue::from).toList();
        SurveyCostEstimate estimate = SurveyCostEstimator.estimate(values, rates);
        System.out.println("Illustrative rates USD/image=" + rates.perImage().toPlainString()
                + " USD/decimal GB=" + rates.perDecimalGb().toPlainString());
        System.out.println("Accepted surveys=" + values.size());
        System.out.println("Exact image cost=" + estimate.imageCost().toPlainString());
        System.out.println("Exact storage cost=" + estimate.storageCost().toPlainString());
        System.out.println("Exact estimate=" + estimate.exactTotal().toPlainString());
        System.out.println("Rounded estimate USD=" + estimate.roundedUsd().toPlainString());
        System.out.println("Registry unchanged=" + before.equals(registry.snapshot()));
    }
}
