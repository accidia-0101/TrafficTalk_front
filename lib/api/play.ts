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

import type { PlaySessionResponse } from "@/lib/types/play"

export async function startPlaySession(cameraIds: string[]): Promise<PlaySessionResponse> {
    const resp = await fetch("/api/play", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ camera_ids: cameraIds }),
    })
    if (!resp.ok) {
        const text = await resp.text().catch(() => "")
        throw new Error(`Failed to call /api/play: ${resp.status} ${text}`)
    }
    const data = await resp.json()
    return {
        ok: data.ok,
        session_id: data.session_id,
        sse_alerts_url: data.sse_alerts_url,
    }
}
