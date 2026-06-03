package com.purplle.api_service;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
public class AlertController {

    private final AnalyticsService analyticsService;

    public AlertController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/api/alerts")
    public List<Map<String, String>> alerts() {

        int visitors = analyticsService.getLatestVisitorCount();

        List<Map<String, String>> alerts = new ArrayList<>();

        if (visitors > 100) {
            alerts.add(
                    Map.of(
                            "type", "HIGH_OCCUPANCY",
                            "severity", "HIGH"
                    )
            );
        }

        return alerts;
    }
}