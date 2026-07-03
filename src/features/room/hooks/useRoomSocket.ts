import { useEffect, useRef } from "react";
import { useRoomStore } from "@/features/room/store/roomStore";
import { useUiStore } from "@/features/room/store/uiStore";
import { wsMessageDispatcher } from "@/features/room/services/wsMessageDispatcher";
import type { Room, WsMessage } from "@/features/room/types";

export function useRoomSocket(code: string | undefined, onRoomUpdate?: (room: Room) => void) {
  const wsRef = useRef<WebSocket | null>(null);
  const onRoomUpdateRef = useRef(onRoomUpdate);
  onRoomUpdateRef.current = onRoomUpdate;

  useEffect(() => {
    if (!code) return;

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const ws = new WebSocket(`${protocol}//${window.location.host}/ws/rooms/${code}/`);
    wsRef.current = ws;
    let unmounted = false;

    ws.onmessage = (event) => {
      const message: WsMessage = JSON.parse(event.data);
      const { setRoom, syncFromRoom, sessionId } = useRoomStore.getState();
      const { addReaction, triggerApplause } = useUiStore.getState();

      wsMessageDispatcher.dispatch(message, {
        setRoom,
        syncRoom: (room) => syncFromRoom(room, sessionId),
        addReaction,
        triggerApplause,
        onRoomUpdate: onRoomUpdateRef.current,
      });
    };

    ws.onopen = () => {
      if (unmounted) ws.close();
    };

    return () => {
      unmounted = true;
      ws.onmessage = null;
      ws.onopen = null;
      if (ws.readyState === WebSocket.OPEN) {
        ws.close();
      }
      wsRef.current = null;
    };
  }, [code]);

  const sendVoiceSignal = (signal: unknown, sender: string, target?: string) => {
    wsRef.current?.send(JSON.stringify({ type: "voice_signal", signal, sender, target }));
  };

  return { sendVoiceSignal };
}
