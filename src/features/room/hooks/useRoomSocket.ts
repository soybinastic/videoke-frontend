import { useEffect, useRef } from "react";
import { useRoomStore } from "@/features/room/store/roomStore";
import { useUiStore } from "@/features/room/store/uiStore";
import { wsMessageDispatcher } from "@/features/room/services/wsMessageDispatcher";
import type { Room, WsMessage } from "@/features/room/types";

export function useRoomSocket(code: string | undefined, onRoomUpdate?: (room: Room) => void) {
  const wsRef = useRef<WebSocket | null>(null);
  const sessionId = useRoomStore((s) => s.sessionId);
  const setRoom = useRoomStore((s) => s.setRoom);
  const syncFromRoom = useRoomStore((s) => s.syncFromRoom);
  const addReaction = useUiStore((s) => s.addReaction);
  const triggerApplause = useUiStore((s) => s.triggerApplause);

  useEffect(() => {
    if (!code) return;

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const ws = new WebSocket(`${protocol}//${window.location.host}/ws/rooms/${code}/`);
    wsRef.current = ws;

    ws.onmessage = (event) => {
      const message: WsMessage = JSON.parse(event.data);
      wsMessageDispatcher.dispatch(message, {
        setRoom,
        syncRoom: (room) => syncFromRoom(room, sessionId),
        addReaction,
        triggerApplause,
        onRoomUpdate,
      });
    };

    return () => {
      ws.close();
      wsRef.current = null;
    };
  }, [code, sessionId, setRoom, syncFromRoom, addReaction, triggerApplause, onRoomUpdate]);

  const sendVoiceSignal = (signal: unknown, sender: string, target?: string) => {
    wsRef.current?.send(JSON.stringify({ type: "voice_signal", signal, sender, target }));
  };

  return { sendVoiceSignal };
}
