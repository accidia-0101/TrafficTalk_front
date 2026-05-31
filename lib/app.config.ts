// TrafficTalk Configuration File
// This file contains all adjustable variables for the TrafficTalk application.

// Weather and Event Types
export type WeatherType = "clear" | "rain" | "fog" | "snow"
export type EventType = "accident" | "weather"

// Main Application Configuration
export const APP_CONFIG = {
  APP_NAME: "TrafficTalk",
  APP_DESCRIPTION: "Conversational Video Analytics for Road Monitoring",

  WEATHER_POLLING_INTERVAL: 5000,
  NOTIFICATIONS_POLLING_INTERVAL: 5000,
  VIDEO_STATUS_CHECK_INTERVAL: 5000,

  VIDEO_STREAMS: [
    {
      id: "stream-1",
      name: "North Main Road",
      location: "Highway 7 & County Road 12",
      defaultWeather: "clear" as WeatherType,
    },
    {
      id: "stream-2",
      name: "South Bridge Section",
      location: "Bridge Ave & Oak Street",
      defaultWeather: "clear" as WeatherType,
    },
  ],

  API_ENDPOINTS: {
    CHAT: "/api/chat",
    WEATHER: "/api/weather",
    NOTIFICATIONS: "/api/notifications",
  },

  PYTHON_BACKEND_URL: process.env.PYTHON_BACKEND_URL || "http://localhost:8000",

  UI: {
    NOTIFICATION_SCROLL_HEIGHT: "h-48",
    AI_CHAT_HEIGHT: "calc(100vh - 32rem)",
    UNREAD_BADGE_MAX: 99,
  },

  CHAT: {
    INITIAL_MESSAGE:
      "Welcome to TrafficTalk. I can help you review traffic events, analyze patterns, and answer questions about road monitoring data. How can I assist you today?",
    PLACEHOLDER: "Ask about traffic events...",
    LOADING_MESSAGE: "Analyzing data...",
    ERROR_MESSAGE: "Failed to connect to the backend. Please ensure the Python server is running at",
  },

  WEATHER_TYPES: ["clear", "rain", "fog", "snow"] as const,
  EVENT_TYPES: ["accident", "weather"] as const,

  TIME_FORMAT: {
    LOCALE: "en-US",
    TIME_OPTIONS: { hour: "2-digit", minute: "2-digit", second: "2-digit" } as const,
  },
} as const

// Default export for convenience
export default APP_CONFIG
