package com.purplle.api_service;

import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.FileReader;
import java.util.ArrayList;
import java.util.List;

@Service
public class AnalyticsService {

    public int getLatestVisitorCount() {

        String lastLine = "";

        try (BufferedReader br = new BufferedReader(
                new FileReader("../cv-service/visitor_analytics.csv"))) {

            String line;

            br.readLine();

            while ((line = br.readLine()) != null) {
                lastLine = line;
            }

            if (!lastLine.isEmpty()) {
                String[] parts = lastLine.split(",");
                return Integer.parseInt(parts[1]);
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return 0;
    }

    public List<Integer> getVisitorHistory() {

        List<Integer> history = new ArrayList<>();

        try (BufferedReader br = new BufferedReader(
                new FileReader("../cv-service/visitor_analytics.csv"))) {

            String line;

            br.readLine();

            while ((line = br.readLine()) != null) {

                String[] parts = line.split(",");

                history.add(Integer.parseInt(parts[1]));
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return history;
    }
}