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

export interface AskResponse {
    ok: boolean
    answer: string
    [key: string]: any
}

export async function askQuery(query: string): Promise<AskResponse> {
    const resp = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
    })
    if (!resp.ok) {
        const text = await resp.text().catch(() => "")
        throw new Error(`Failed to call /api/ask: ${resp.status} ${text}`)
    }

    return await resp.json()
}
