public final class TypedSubmissionService {
    public static TypedSubmission[] prepareAll(SurveyRecord... records) {
        return prepareAllFrom(SourceCategory.MANUAL, records);
    }
    public static TypedSubmission[] prepareAllFrom(SourceCategory source, SurveyRecord... records) {
        if (source == null) throw new IllegalArgumentException("INVALID_SOURCE");
        SurveySubmission[] legacy = BatchSubmissionService.prepareAllFrom(source.name(), records);
        TypedSubmission[] result = new TypedSubmission[legacy.length];
        for (int i = 0; i < legacy.length; i++) {
            result[i] = new TypedSubmission(legacy[i].getSurvey(), source);
        }
        return result;
    }
    public static TypedSubmission[] prepareExternal(String source, SurveyRecord... records) {
        return prepareAllFrom(SourceCategory.fromExternal(source), records);
    }
}
