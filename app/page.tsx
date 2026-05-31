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

import { useMonitoringSession, type MonitoringCamera } from "@/hooks/useMonitoringSession"
import { useTrafficChat } from "@/hooks/useTrafficChat"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Clock, Video, MessageSquare, Send } from "lucide-react"
import { useEffect } from "react"

const CAMERA_COUNT = 40;

const cameras: MonitoringCamera[] = Array.from({ length: CAMERA_COUNT }, (_, i) => ({
    id: `cam-${i + 1}`,
    name: `Camera ${i + 1}`,
    location: `Road ${i + 1}`,
}));


export default function Page() {
    const {
        isRunning,
        start,
        stop,
        events,
        slots,
        setSlots,
        bindVideoRef,
        weatherByCamera,   // Fetch weather information
    } = useMonitoringSession(cameras)

    const chat = useTrafficChat("Hi, you can ask me about recent accidents on these cameras.")

    useEffect(() => {
        console.log("[PAGE] events from hook, length =", events.length, events)
    }, [events])

    return (
        <div className="min-h-screen p-6 flex flex-col gap-6">

            {/* Controls */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Traffic Monitoring</CardTitle>
                </CardHeader>

                <CardContent className="flex gap-4 items-end">

                    {/* Select Left */}
                    <div>
                        <div className="text-sm mb-1">Left Camera</div>
                        <select
                            className="border rounded px-2 py-1 text-sm"
                            value={slots.slot1 ?? ""}
                            onChange={e => setSlots(prev => ({ ...prev, slot1: e.target.value }))}
                        >
                            <option value="">-- Select --</option>
                            {cameras.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Select Right */}
                    <div>
                        <div className="text-sm mb-1">Right Camera</div>
                        <select
                            className="border rounded px-2 py-1 text-sm"
                            value={slots.slot2 ?? ""}
                            onChange={e => setSlots(prev => ({ ...prev, slot2: e.target.value }))}
                        >
                            <option value="">-- Select --</option>
                            {cameras.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    <Button disabled={!slots.slot1 || !slots.slot2 || isRunning} onClick={start}>
                        ▶ Play
                    </Button>
                    <Button variant="outline" disabled={!isRunning} onClick={stop}>
                        ⏹ Stop
                    </Button>

                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Videos */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">

                    {/* Left video */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm flex items-center gap-2">
                                Left Camera
                                {/* weather display */}
                                {slots.slot1 && weatherByCamera[slots.slot1] !== "unknown" && (
                                    <span className="px-2 py-0.5 text-xs bg-blue-200 rounded">
                                        {weatherByCamera[slots.slot1]}
                                    </span>
                                )}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <video
                                ref={el => {
                                    if (slots.slot1 && el) bindVideoRef(slots.slot1, el)
                                }}
                                src={slots.slot1 ? `/${slots.slot1}.mp4` : undefined}
                                className="w-full rounded"
                                muted
                                playsInline
                            />
                        </CardContent>
                    </Card>

                    {/* Right video */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm flex items-center gap-2">
                                Right Camera
                                {/*  weather display */}
                                {slots.slot2 && weatherByCamera[slots.slot2] !== "unknown" && (
                                    <span className="px-2 py-0.5 text-xs bg-blue-200 rounded">
                                        {weatherByCamera[slots.slot2]}
                                    </span>
                                )}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <video
                                ref={el => {
                                    if (slots.slot2 && el) bindVideoRef(slots.slot2, el)
                                }}
                                src={slots.slot2 ? `/${slots.slot2}.mp4` : undefined}
                                className="w-full rounded"
                                muted
                                playsInline
                            />
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Incidents */}
                <Card className="flex-1">
                    <CardHeader><CardTitle className="text-sm">Recent Incidents</CardTitle></CardHeader>
                    <CardContent className="h-64">
                        <ScrollArea className="h-full">
                            {events.length === 0 ? (
                                <p className="text-sm text-muted-foreground">No incidents yet.</p>
                            ) : (
                                <div className="space-y-3 text-xs">
                                    {events.map(evt => (
                                        <div key={evt.id} className="border rounded px-2 py-2 bg-muted/30">
                                            <div className="flex justify-between items-center">
                                                <span>{evt.status === "open" ? "🚨 Accident opened" : "✔ Accident closed"}</span>
                                                <span className="text-muted-foreground flex gap-1 items-center">
                                                    <Clock className="w-3 h-3" />
                                                    {evt.timestamp.toLocaleTimeString()}
                                                </span>
                                            </div>
                                            <div className="flex gap-2 text-muted-foreground">
                                                <Video className="w-3 h-3" />
                                                <span>{evt.cameraId}</span>
                                                <span>@ {evt.ptsInVideo.toFixed(1)}s</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>

            {/* Chat */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-sm flex gap-2 items-center">
                        <MessageSquare className="w-4 h-4" />
                        Traffic Assistant
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col h-[220px]">
                    <ScrollArea className="flex-1 mb-3">
                        <div className="space-y-3">
                            {chat.messages.map(m => (
                                <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                                    <div className={`px-3 py-2 rounded-lg max-w-[75%] text-sm ${
                                        m.role === "user"
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted"
                                    }`}>
                                        {m.content}
                                    </div>
                                </div>
                            ))}
                            <div ref={chat.endRef} />
                        </div>
                    </ScrollArea>

                    <div className="flex gap-2">
                        <Input
                            value={chat.input}
                            onChange={e => chat.setInput(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && chat.send()}
                        />
                        <Button onClick={chat.send}><Send className="w-4 h-4" /></Button>
                    </div>
                </CardContent>
            </Card>

        </div>
    )
}
