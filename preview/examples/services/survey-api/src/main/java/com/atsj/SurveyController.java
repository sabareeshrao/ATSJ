package com.atsj;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/surveys")
public class SurveyController {
    @GetMapping
    public List<Survey> list() {
        return List.of(new Survey("SUR-101", "Hyderabad survey", "READY",
            17.3850, 78.4867));
    }
    record Survey(String id, String name, String status,
                  double latitude, double longitude) {}
}
