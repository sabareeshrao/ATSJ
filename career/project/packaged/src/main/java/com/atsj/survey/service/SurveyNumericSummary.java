package com.atsj.survey.service;

import java.util.OptionalDouble;
import java.util.OptionalInt;

public final class SurveyNumericSummary {
    private final long surveys;
    private final long images;
    private final long bytes;
    private final OptionalInt minimumImages;
    private final OptionalInt maximumImages;
    private final OptionalDouble averageImages;
    private final OptionalDouble meanSurveyBytesPerImage;
    private final OptionalDouble weightedBytesPerImage;

    SurveyNumericSummary(long surveys, long images, long bytes,
            OptionalInt minimumImages, OptionalInt maximumImages,
            OptionalDouble averageImages, OptionalDouble meanSurveyBytesPerImage,
            OptionalDouble weightedBytesPerImage) {
        this.surveys = surveys;
        this.images = images;
        this.bytes = bytes;
        this.minimumImages = minimumImages;
        this.maximumImages = maximumImages;
        this.averageImages = averageImages;
        this.meanSurveyBytesPerImage = meanSurveyBytesPerImage;
        this.weightedBytesPerImage = weightedBytesPerImage;
    }

    public long getSurveys() { return surveys; }
    public long getImages() { return images; }
    public long getBytes() { return bytes; }
    public OptionalInt getMinimumImages() { return minimumImages; }
    public OptionalInt getMaximumImages() { return maximumImages; }
    public OptionalDouble getAverageImages() { return averageImages; }
    public OptionalDouble getMeanSurveyBytesPerImage() { return meanSurveyBytesPerImage; }
    public OptionalDouble getWeightedBytesPerImage() { return weightedBytesPerImage; }
}
