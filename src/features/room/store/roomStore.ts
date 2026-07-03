import { create } from "zustand";
import type { Room } from "@/features/room/types";

/** Domain state: room data and session identity. */
interface RoomState {
  room: Room | null;
  displayName: string;
  sessionId: string;
  isHost: boolean;
  setRoom: (room: Room | null) => void;
  setDisplayName: (name: string) => void;
  setSessionId: (id: string) => void;
  setIsHost: (isHost: boolean) => void;
  syncFromRoom: (room: Room, sessionId: string) => void;
}

export const useRoomStore = create<RoomState>((set) => ({
  room: null,
  displayName: "",
  sessionId: "",
  isHost: false,

  setRoom: (room) => set({ room }),
  setDisplayName: (displayName) => set({ displayName }),
  setSessionId: (sessionId) => set({ sessionId }),
  setIsHost: (isHost) => set({ isHost }),

  syncFromRoom: (room, sessionId) =>
    set({
      room,
      isHost: room.host_session_id === sessionId,
    }),
}));
