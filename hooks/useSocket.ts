/**
 * Custom React hook for Socket.IO connection management.
 * Provides type-safe event emitters and listeners with auto-reconnect.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import type { GameState, ErrorPayload } from "@/types/game";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

interface UseSocketReturn {
    socket: Socket | null;
    connected: boolean;
    emit: (event: string, data: any) => void;
    on: (event: string, handler: (data: any) => void) => void;
    off: (event: string, handler: (data: any) => void) => void;
}

export function useSocket(): UseSocketReturn {
    const [connected, setConnected] = useState(false);
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        // Create socket connection
        const socket = io(BACKEND_URL, {
            transports: ["websocket", "polling"],
            reconnection: true,
            reconnectionDelay: 1000,
            reconnectionAttempts: 5,
        });

        // Connection event handlers
        socket.on("connect", () => {
            console.log("[Socket.IO] Connected:", socket.id);
            setConnected(true);
        });

        socket.on("disconnect", () => {
            console.log("[Socket.IO] Disconnected");
            setConnected(false);
        });

        socket.on("connect_error", (error) => {
            console.error("[Socket.IO] Connection error:", error);
            setConnected(false);
        });

        socketRef.current = socket;

        // Cleanup on unmount
        return () => {
            socket.disconnect();
            socketRef.current = null;
        };
    }, []);

    const emit = (event: string, data: any) => {
        if (socketRef.current?.connected) {
            socketRef.current.emit(event, data);
        } else {
            console.warn("[Socket.IO] Cannot emit, not connected:", event);
        }
    };

    const on = (event: string, handler: (data: any) => void) => {
        socketRef.current?.on(event, handler);
    };

    const off = (event: string, handler: (data: any) => void) => {
        socketRef.current?.off(event, handler);
    };

    return {
        socket: socketRef.current,
        connected,
        emit,
        on,
        off,
    };
}
