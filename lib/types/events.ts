/* -----------------------------------------------------------------------------
 * Copyright (c) 2025
 *
 * Authors:
 *   Zhenyan Xing
 *     School of Electrical Engineering and Computer Science,
 *     University of Ottawa
 *     zxing045@uottawa.ca
 *
 * All rights reserved.
 * ----------------------------------------------------------------------------- */

export interface AccidentOpenEvent {
    type: "accident_open"
    camera_id: string
    incident_id: string
    confidence: number
    ts: number
    [key: string]: any
}

export interface AccidentCloseEvent {
    type: "accident_close"
    camera_id: string
    incident_id: string
    start_ts: number
    end_ts: number
    duration_sec: number
    ts?: number
    [key: string]: any
}

export interface WeatherUpdateEvent {
    type: "weather_update"
    camera_id: string
    weather: string
    ts: number
    [key: string]: any
}

export interface GenericEvent {
    type: string
    camera_id?: string
    [key: string]: any
}

export type BackendEvent =
    | AccidentOpenEvent
    | AccidentCloseEvent
    | WeatherUpdateEvent
    | GenericEvent
