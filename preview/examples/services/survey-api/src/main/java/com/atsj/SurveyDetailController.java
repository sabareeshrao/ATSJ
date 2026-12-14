package com.atsj;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController
@RequestMapping("/api/surveys")
public class SurveyDetailController {
 @GetMapping("/{id}")
 public ResponseEntity<?> find(@PathVariable String id) {
   if (!SurveyLookup.isValid(id)) return ResponseEntity.badRequest().build();
   if (!id.equals("SUR-101")) return ResponseEntity.notFound().build();
   return ResponseEntity.ok(Map.of("id",id,"name","Hyderabad survey",
     "status","READY","latitude",17.385,"longitude",78.4867));
 }
}
