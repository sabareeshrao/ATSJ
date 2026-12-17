package com.atsj.survey.build;

import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

final class AcceptedSurveyJUnitTest {
    @Test
    void acceptsValidSurvey() {
        AcceptedSurvey accepted = AcceptedSurvey.from(new SurveyRecord("SUR-VALID", 2, 100, 30, -97));
        assertAll(
                () -> assertEquals("SUR-VALID", accepted.getId()),
                () -> assertEquals(2, accepted.getCount()),
                () -> assertEquals(100L, accepted.getBytes()),
                () -> assertEquals(50.0, accepted.averageBytes()));
    }

    @Test
    void rejectsZeroCount() {
        var error = assertThrows(IllegalArgumentException.class,
                () -> AcceptedSurvey.from(new SurveyRecord("SUR-BAD", 0, 100, 30, -97)));
        assertEquals("INVALID_COUNT", error.getMessage());
    }
}
