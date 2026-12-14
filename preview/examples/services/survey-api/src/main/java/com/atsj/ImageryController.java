package com.atsj;
import java.util.List;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/surveys/{id}/imagery")
public class ImageryController {
 private final ImageryRepository repository;
 public ImageryController(ImageryRepository repository){this.repository=repository;}
 @GetMapping public List<Item> list(@PathVariable String id) {
  return repository.findBySurvey(id).stream()
    .map(x->new Item(x.get("objectKey").s(),x.get("status").s())).toList();
 }
 record Item(String objectKey,String status){}
}
