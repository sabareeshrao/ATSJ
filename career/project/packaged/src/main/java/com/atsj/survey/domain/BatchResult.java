package com.atsj.survey.domain;

public class BatchResult {
    public final int accepted;
    public final int rejected;
    public final int firstInvalidIndex;

    public BatchResult(int accepted, int rejected, int firstInvalidIndex) {
        this.accepted = accepted;
        this.rejected = rejected;
        this.firstInvalidIndex = firstInvalidIndex;
    }
}
