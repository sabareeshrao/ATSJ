package com.atsj;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController
@RequestMapping("/api/projects")
public class ProjectController {
  private final JdbcTemplate jdbc;
  public ProjectController(JdbcTemplate jdbc) { this.jdbc = jdbc; }
  @GetMapping("/{id}")
  public ResponseEntity<Map<String,Object>> find(@PathVariable String id) {
    var rows = jdbc.queryForList("SELECT id, name, status FROM projects WHERE id = ?", id);
    return rows.isEmpty() ? ResponseEntity.notFound().build() : ResponseEntity.ok(rows.get(0));
  }
}
