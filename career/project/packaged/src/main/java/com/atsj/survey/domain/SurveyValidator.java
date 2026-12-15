package com.atsj.survey.domain;

public class SurveyValidator {
    public static String validate(int count, long bytes, double latitude, double longitude) {
        if (count <= 0) return "INVALID_COUNT";
        if (bytes < 0) return "INVALID_BYTES";
        if (!Double.isFinite(latitude) || latitude < -90 || latitude > 90) {
            return "INVALID_LATITUDE";
        }
        if (!Double.isFinite(longitude) || longitude < -180 || longitude > 180) {
            return "INVALID_LONGITUDE";
        }
        return "VALID";
    }
    public static double averageBytes(int count, long bytes) {
        if (count <= 0 || bytes < 0) return Double.NaN;
        return (double) bytes / count;
    }
}
