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

const DJANGO_URL =
    process.env.NEXT_PUBLIC_DJANGO_URL || "http://127.0.0.1:8000"

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const resp = await fetch(`${DJANGO_URL}/api/stop`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        })
        const text = await resp.text()
        return new NextResponse(text, { status: resp.status })
    } catch (err) {
        console.error("Next.js /api/stop error:", err)
        return NextResponse.json(
            { ok: false, error: "Internal server error" },
            { status: 500 }
        )
    }
}
