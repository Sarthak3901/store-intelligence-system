# Store Intelligence Dashboard

## Overview

A real-time retail analytics dashboard built using:

- Python/OpenCV (CV Service)
- Spring Boot (API Service)
- React (Dashboard)

## Features

- Unique Visitor Count
- Current Occupancy
- Queue Size Monitoring
- Visitor Trend Visualization
- High Occupancy Alerts

## Run Instructions

### CV Service

cd cv-service
python track_people.py

### API Service

cd api-service
gradlew bootRun

### Dashboard

cd dashboard
npm install
npm run dev

Open:

http://localhost:5173

API Endpoint:

http://localhost:8081/api/analytics