package com.projectmonitoring.api;

import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {
    // Demonstration endpoint. Replace sample values with a JPA repository
    // backed by the projects table and add DTO validation/pagination.
    @GetMapping
    public List<Map<String, Object>> getProjects() {
        return List.of(
            Map.of("id", 1, "name", "National Highway Upgrade", "state", "Rajasthan", "riskLevel", "High"),
            Map.of("id", 2, "name", "Regional Hospital Expansion", "state", "Delhi", "riskLevel", "Low")
        );
    }
}
