# TrafficTalk Frontend

TrafficTalk Frontend is the web dashboard interface for the TrafficTalk road monitoring system.

This project provides a browser-based interface for viewing road camera videos, receiving real-time accident alerts, and interacting with traffic event data through a chat panel.

## Overview

TrafficTalk is a conversational video analytics system designed for road monitoring scenarios. The system combines video analysis, accident detection, event management, and natural language query.

The frontend is responsible for the user-facing dashboard. It connects with the backend service to start camera analysis sessions, receive accident events, and display system responses.

## Main Features

- Road camera video display
- Camera session control
- Real-time accident alerts
- Accident event status panel
- Chat interface for traffic event queries
- Simple dashboard layout for non-technical users

## Frontend Responsibilities

The frontend does not run the AI model directly. Accident detection and chat-based event retrieval are handled by the backend.

The frontend mainly handles:

- Displaying video content
- Sending user actions to the backend
- Receiving real-time events through SSE
- Showing accident notifications
- Sending chat questions to the backend
- Displaying backend-generated answers

## System Workflow

```text
User Dashboard
      |
      | Start camera session
      v
Backend Analysis Service
      |
      | Accident open / close events
      v
Frontend Event Panel

User Chat Panel
      |
      | Natural language question
      v
Backend RAG Query Service
      |
      | Generated answer
      v
Frontend Chat Window
```

## Technology Stack
```text
Technology Stack
Next.js
React
TypeScript / JavaScript
CSS / Tailwind CSS
REST API
Server-Sent Events
```

## Current Status
```text
The frontend currently supports the main monitoring workflow, including video display, backend session control, real-time accident event updates, and chat-based query interaction.

This repository is used for project development and demonstration purposes only. It is not intended for public download or independent deployment.
```

## Contributors
```text
Liruo Wang
Zhenyan Xing
```