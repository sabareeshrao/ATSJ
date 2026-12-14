public class SurveyValidationTest {
    private static void check(String label, String expected, String actual) {
        if (!expected.equals(actual)) throw new AssertionError(label + ": " + actual);
        System.out.println("PASS " + label + " -> " + actual);
    }
    public static void main(String[] args) {
        check("normal", "VALID", SurveyValidator.validate(120, 3500000000L, 17.385, 78.4867));
        check("zero count", "INVALID_COUNT", SurveyValidator.validate(0, 0, 0, 0));
        check("negative count", "INVALID_COUNT", SurveyValidator.validate(-1, 0, 0, 0));
        check("negative bytes", "INVALID_BYTES", SurveyValidator.validate(1, -1, 0, 0));
        check("lower boundaries", "VALID", SurveyValidator.validate(1, 0, -90, -180));
        check("upper boundaries", "VALID", SurveyValidator.validate(1, 0, 90, 180));
        check("latitude outside", "INVALID_LATITUDE", SurveyValidator.validate(1, 0, 90.01, 0));
        check("longitude outside", "INVALID_LONGITUDE", SurveyValidator.validate(1, 0, 0, -180.01));
        check("NaN latitude", "INVALID_LATITUDE", SurveyValidator.validate(1, 0, Double.NaN, 0));
        check("infinite longitude", "INVALID_LONGITUDE", SurveyValidator.validate(1, 0, 0, Double.POSITIVE_INFINITY));
        if (SurveyValidator.averageBytes(2, 5) != 2.5) throw new AssertionError("fractional average");
        if (!Double.isNaN(SurveyValidator.averageBytes(0, 5))) throw new AssertionError("zero count guard");
        System.out.println("PASS fractional average and zero count guard");
        System.out.println("12 checks passed");
    }
}
