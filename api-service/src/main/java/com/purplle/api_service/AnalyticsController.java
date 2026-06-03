package com.purplle.api_service;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;


import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/api/analytics")
    public Map<String, Object> analytics() {

        int visitors = analyticsService.getLatestVisitorCount();

        return Map.of(
                "uniqueVisitors", visitors,
                "currentOccupancy", visitors,
                "queueSize", 0
        );
    }
}