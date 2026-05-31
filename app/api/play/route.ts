/* -----------------------------------------------------------------------------
 * Copyright (c) 2025
 *
 * Authors:
 *   Liruo Wang
 *     School of Electrical Engineering and Computer Science,
 *     University of Ottawa
 *     lwang032@uottawa.ca
 *
 *   Zhenyan Xing
 *     School of Electrical Engineering and Computer Science,
 *     University of Ottawa
 *     zxing045@uottawa.ca
 *
 * All rights reserved.
 * This file was written mainly by Zhenyan Xing, and modified by Liruo Wang.
 * ----------------------------------------------------------------------------- */
import { NextResponse } from "next/server"
const DJANGO_URL = process.env.NEXT_PUBLIC_DJANGO_URL || "http://127.0.0.1:8000"

export async function POST(req: Request) {
    try {
        const body = await req.json()
        // camera_ids is required
        if (!body.camera_ids || !Array.isArray(body.camera_ids)) {
            return NextResponse.json(
                { ok: false, error: "camera_ids must be provided as an array" },
                { status: 400 }
            )
        }
        // Forward request to Django /api/play
        const resp = await fetch(`${DJANGO_URL}/api/play`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        })
        if (!resp.ok) {
            const errText = await resp.text()
            return NextResponse.json(
                { ok: false, error: `Django returned ${resp.status}: ${errText}` },
                { status: 500 }
            )
        }
        const data = await resp.json()
        return NextResponse.json({
            ok: data.ok,
            session_id: data.session_id,
            sse_alerts_url: data.sse_alerts_url,
            results: data.results, // 前端可能不需要，但保留无害
        })
    } catch (err) {
        console.error("Next.js /api/play error:", err)
        return NextResponse.json(
            { ok: false, error: "Internal server error" },
            { status: 500 }
        )
    }
}
