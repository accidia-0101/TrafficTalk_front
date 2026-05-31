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
"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { startPlaySession } from "@/lib/api/play"
import { stopSession } from "@/lib/api/stop"
import { connectAlertsSSE } from "@/lib/api/sse"

export interface MonitoringCamera {
    id: string
    name: string
    location: string
}
export interface AccidentEvent {
    id: string
    cameraId: string
    status: "open" | "close"
    ptsInVideo: number
    timestamp: Date
}

export function useMonitoringSession(cameras: MonitoringCamera[]) {

    const [slots, setSlots] = useState<{ slot1: string | null; slot2: string | null }>({
        slot1: null,
        slot2: null,
    })
    const [events, setEvents] = useState<AccidentEvent[]>([])
    const [isRunning, setIsRunning] = useState(false)
    const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})
    // pending: wait until the corresponding timestamp in the video is reached
    const pendingRef = useRef<Record<string, { open?: AccidentEvent; close?: AccidentEvent }>>({})
    const sessionIdRef = useRef<string | null>(null)
    const sseRef = useRef<EventSource | null>(null)
    // weather state
    const [weatherByCamera, setWeatherByCamera] = useState<Record<string, string>>(
        Object.fromEntries(cameras.map(c => [c.id, "unknown"]))
    )

    // Initialize pending state
    useEffect(() => {
        pendingRef.current = Object.fromEntries(
            cameras.map(c => [c.id, {}])
        )
    }, [])



    //   SSE callback
    const handleSSE = useCallback((msg: any) => {
        if (!msg || !msg.type) return;
        if (msg.type === "weather") {
            console.log("[HOOK] WEATHER RECEIVED:", msg);

            const normalizeWeather = (raw: string) => {
                const w = raw?.toLowerCase() || "unknown"
                return (w.includes("rain") || w.includes("snow")) ? "rain/snow" : w
            }
            setWeatherByCamera(prev => ({
                ...prev,
                [msg.camera_id]: normalizeWeather(msg.weather),
            }));
            return;
        }



        // Accident events
        if (msg.type === "accident_open") {

            const cameraId = msg.camera_id;
            const pts = msg.pts_in_video;
            console.log("[HOOK] OPEN RECEIVED:", msg);

            pendingRef.current[cameraId].open = {
                id: msg.incident_id || `evt-${Date.now()}`,
                cameraId,
                status: "open",
                ptsInVideo: pts,
                timestamp: new Date(),
            };
            return;
        }

        // Close events are ignored (still received, but not added to pending / not sync-delayed / not pushed to UI)
        if (msg.type === "accident_close") {
            console.log("[HOOK] CLOSE RECEIVED (ignored):", msg);
            return;
        }
    }, []);

    // async for accident
    useEffect(() => {
        const timer = setInterval(() => {
            const ids = [slots.slot1, slots.slot2].filter(Boolean) as string[];
            ids.forEach(id => {
                const v = videoRefs.current[id];
                if (!v) return;
                const now = v.currentTime;
                const pending = pendingRef.current[id];
                // ----- open event triggered at the scheduled time -----
                if (pending.open && now >= pending.open.ptsInVideo) {
                    console.log("[SYNC] Trigger OPEN event for", id);
                    setEvents(prev => [
                        pending.open!,
                        ...prev,
                    ]);
                    pending.open = undefined;
                }
                // ----- close event triggered at the scheduled time -----
                if (pending.close && now >= pending.close.ptsInVideo) {
                    console.log("[SYNC] Trigger CLOSE event for", id);
                    setEvents(prev => [
                        pending.close!,
                        ...prev,
                    ]);
                    pending.close = undefined;
                }
            });
        }, 80);
        return () => clearInterval(timer);
    }, [slots]);



    // START
    const start = async () => {
        const selectedIds = [slots.slot1, slots.slot2].filter(Boolean) as string[]
        console.log("[MON] start() called, slots =", slots, "selectedIds =", selectedIds)
        if (selectedIds.length === 0) return
        setIsRunning(true)
        const { session_id, sse_alerts_url } = await startPlaySession(selectedIds)
        console.log("[MON] got session:", { session_id, sse_alerts_url })

        sessionIdRef.current = session_id
        sseRef.current = connectAlertsSSE(sse_alerts_url, {
            cameraIds: selectedIds,
            onEvent: handleSSE,
            onError: (err) => console.error("[MON] SSE error:", err),
        })
        await new Promise(r => setTimeout(r, 600))
        selectedIds.forEach(id => {
            const v = videoRefs.current[id]
            console.log("[MON] starting video for", id, "ref =", v)
            if (v) {
                v.currentTime = 0
                v.play().catch(err => console.warn("[MON] video.play error for", id, err))
            }
        })
    }



    // STOP

    const stop = async () => {
        if (sessionIdRef.current) await stopSession(sessionIdRef.current)
        sseRef.current?.close()
        sseRef.current = null
        Object.values(videoRefs.current).forEach(v => {
            if (v) {
                v.pause()
                v.currentTime = 0
            }
        })
        setEvents([])
        setIsRunning(false)
    }

    const bindVideoRef = (cameraId: string, el: HTMLVideoElement | null) => {
        if (el) videoRefs.current[cameraId] = el;
    };
    return {
        isRunning,
        start,
        stop,
        events,
        slots,
        setSlots,
        bindVideoRef,
        weatherByCamera,
    };
}
