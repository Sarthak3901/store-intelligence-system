package com.purplle.api_service;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
public class HistoryController {

    private final AnalyticsService analyticsService;

    public HistoryController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/api/history")
    public List<Integer> history() {
        return analyticsService.getVisitorHistory();
    }
}