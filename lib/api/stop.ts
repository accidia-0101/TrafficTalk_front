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

export async function stopSession(sessionId: string) {
    const resp = await fetch("/api/stop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sse_id: sessionId }),
    })

    if (!resp.ok) {
        const text = await resp.text().catch(() => "")
        throw new Error(`Failed to stop session: ${resp.status} ${text}`)
    }

    return await resp.json()
}
