package com.atsj.survey.domain;

public final class AcceptedSurvey {
    private final String id;
    private final int count;
    private final long bytes;
    private final double latitude;
    private final double longitude;

    private AcceptedSurvey(SurveyRecord raw) {
        String status = FullSurveyBatch.status(raw);
        if (!status.equals("VALID")) throw new IllegalArgumentException(status);
        this.id = raw.id;
        this.count = raw.count;
        this.bytes = raw.bytes;
        this.latitude = raw.latitude;
        this.longitude = raw.longitude;
    }
    public static AcceptedSurvey from(SurveyRecord raw) {
        return new AcceptedSurvey(raw);
    }
    public String getId() { return id; }
    public int getCount() { return count; }
    public long getBytes() { return bytes; }
    public double getLatitude() { return latitude; }
    public double getLongitude() { return longitude; }
    public double averageBytes() { return SurveyValidator.averageBytes(count, bytes); }

    @Override
    public boolean equals(Object other) {
        if (this == other) return true;
        if (!(other instanceof AcceptedSurvey)) return false;
        AcceptedSurvey that = (AcceptedSurvey) other;
        return id.equals(that.id)
                && count == that.count
                && bytes == that.bytes
                && Double.compare(latitude, that.latitude) == 0
                && Double.compare(longitude, that.longitude) == 0;
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(id, count, bytes, latitude, longitude);
    }
}
