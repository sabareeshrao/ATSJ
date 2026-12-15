package com.atsj.survey.domain;

public class SurveyRecord {
    public final String id;
    public final int count;
    public final long bytes;
    public final double latitude;
    public final double longitude;

    public SurveyRecord(String id, int count, long bytes, double latitude, double longitude) {
        this.id = id;
        this.count = count;
        this.bytes = bytes;
        this.latitude = latitude;
        this.longitude = longitude;
    }
}
