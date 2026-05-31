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


import { NextResponse } from "next/server";
const DJANGO_URL = process.env.NEXT_PUBLIC_DJANGO_URL;
if (!DJANGO_URL) {
    console.error("Missing NEXT_PUBLIC_DJANGO_URL in .env.local");
}
// Disable response caching (required)
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const sseId = searchParams.get("sse_id") || "sse-main";
    console.log("ENV DJANGO_URL =", DJANGO_URL);
    const upstreamUrl = `${DJANGO_URL}/sse/alerts?sse_id=${sseId}`;
    console.log("[Next] connecting to:", upstreamUrl);
    // Establish backend SSE request
    const upstream = await fetch(upstreamUrl, {
        headers: { Accept: "text/event-stream" },
        cache: "no-store",
        // Key point: keep the connection open and prevent Next.js from auto-aborting it
        signal: undefined,
    }).catch((err) => {
        console.error(" SSE upstream fetch error:", err);
        return null;
    });
    if (!upstream || !upstream.ok || !upstream.body) {
        console.error(" Upstream SSE error");
        return new NextResponse("SSE upstream error", { status: 500 });
    }
    console.log("[Next] upstream connected (raw http)");

    // Pipe and forward the stream
    const stream = new ReadableStream({
        start(controller) {
            const reader = upstream.body!.getReader();
            async function read() {
                try {
                    const { done, value } = await reader.read();
                    if (done) {
                        console.log("[Next] upstream closed");
                        controller.close();
                        return;
                    }
                    console.log("[Next] SSE chunk:", new TextDecoder().decode(value));
                    controller.enqueue(value);
                    read();
                } catch (err) {
                    console.log("[Next] SSE aborted:", err);
                    controller.close();
                }
            }
            read();
        },
    });

    return new NextResponse(stream, {
        headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache, no-transform",
            Connection: "keep-alive",
        },
    });
}
