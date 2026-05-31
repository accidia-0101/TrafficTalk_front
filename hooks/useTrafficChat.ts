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
import { useState, useRef, useEffect } from "react"
import { askQuery } from "@/lib/api/ask"

export interface ChatMessage {
    id: string
    role: "user" | "assistant"
    content: string
    timestamp: Date
}

// only extract "Answer" part
function extractAnswer(text: string): string {
    const idx = text.indexOf("Answer:")
    if (idx === -1) return text.trim()
    return text.substring(idx + "Answer:".length).trim()
}

export function useTrafficChat(initialMessage?: string) {
    const [messages, setMessages] = useState<ChatMessage[]>(() =>
        initialMessage
            ? [
                {
                    id: "init",
                    role: "assistant",
                    content: initialMessage,
                    timestamp: new Date(),
                },
            ]
            : []
    )
    const [input, setInput] = useState("")
    const [loading, setLoading] = useState(false)
    const endRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages, loading])
    const send = async () => {
        if (!input.trim() || loading) return
        const userMsg: ChatMessage = {
            id: `u-${Date.now()}`,
            role: "user",
            content: input,
            timestamp: new Date(),
        }
        setMessages(prev => [...prev, userMsg])
        setInput("")
        setLoading(true)
        try {
            const resp = await askQuery(userMsg.content)

            // --- 使用过滤函数提取核心 Answer ---
            const rawText = resp.answer || ""
            const answer = extractAnswer(rawText)

            const botMsg: ChatMessage = {
                id: `a-${Date.now()}`,
                role: "assistant",
                content: answer,
                timestamp: new Date(),
            }
            setMessages(prev => [...prev, botMsg])
        } catch (err) {
            setMessages(prev => [
                ...prev,
                {
                    id: `err-${Date.now()}`,
                    role: "assistant",
                    content: "Backend error. Please try again later.",
                    timestamp: new Date(),
                },
            ])
        } finally {
            setLoading(false)
        }
    }

    return {
        messages,
        input,
        setInput,
        loading,
        send,
        endRef,
    }
}
