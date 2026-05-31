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

export interface SSEHandlers {
    onEvent?: (data: any) => void
    onError?: (err: any) => void
    /** List of cameraIds subscribed in the current session, e.g., ["cam-1", "cam-2"] */
    cameraIds?: string[]
}

export function connectAlertsSSE(sseAlertsUrl: string, handlers: SSEHandlers) {
    // Backend returns "/sse/alerts?sse_id=xxx" → routed through Next proxy "/api/alerts?sse_id=xxx"
    const qIndex = sseAlertsUrl.indexOf("?")
    const query = qIndex >= 0 ? sseAlertsUrl.substring(qIndex) : ""
    const finalUrl = `/api/alerts${query}`
    console.log("[SSE] connecting to", finalUrl)
    const es = new EventSource(finalUrl)

    const baseHandler = (ev: MessageEvent) => {
        try {
            const data = JSON.parse(ev.data)
            console.log("[SSE] browser got event:", ev.type, data)
            handlers.onEvent?.(data)
        } catch (err) {
            console.error("[SSE] JSON parse error", err, ev.data)
        }
    }
    // Compatible with possible future backend change to default event: message
    es.onmessage = baseHandler

    // Dynamically bind different SSE event names based on cameraId
    if (handlers.cameraIds && handlers.cameraIds.length > 0) {
        for (const id of handlers.cameraIds) {
            es.addEventListener(id, baseHandler)
        }
    }
    es.onerror = (err) => {
        console.error("[SSE] Error:", err)
        handlers.onError?.(err)
    }
    return es
}
