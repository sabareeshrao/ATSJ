package com.atsj;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
class SurveyDetailControllerTest {
 private final SurveyDetailController controller = new SurveyDetailController();
 @Test void valid() { assertEquals(200, controller.find("SUR-101").getStatusCode().value()); }
 @Test void malformed() { assertEquals(400, controller.find("abc").getStatusCode().value()); }
 @Test void missing() { assertEquals(404, controller.find("SUR-999").getStatusCode().value()); }
}
