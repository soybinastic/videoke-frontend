import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { sessionService } from "@/core/session/sessionService";
import { roomRepository } from "@/features/room/api/roomRepository";
import { useRoomStore } from "@/features/room/store/roomStore";

export function useCreateRoom() {
  const navigate = useNavigate();
  const { setRoom, setDisplayName, setSessionId, setIsHost } = useRoomStore();

  return useMutation({
    mutationFn: ({ roomName, displayName }: { roomName: string; displayName: string }) => {
      const sessionId = sessionService.getSessionId();
      sessionService.setDisplayName(displayName);
      setSessionId(sessionId);
      setDisplayName(displayName);
      return roomRepository.createRoom(roomName, displayName, sessionId);
    },
    onSuccess: (room) => {
      setRoom(room);
      setIsHost(true);
      navigate(`/room/${room.code}`);
    },
  });
}

export function useJoinRoom() {
  const navigate = useNavigate();
  const { setRoom, setDisplayName, setSessionId, setIsHost } = useRoomStore();

  return useMutation({
    mutationFn: ({ code, displayName }: { code: string; displayName: string }) => {
      const sessionId = sessionService.getSessionId();
      sessionService.setDisplayName(displayName);
      setSessionId(sessionId);
      setDisplayName(displayName);
      return roomRepository.joinRoom(code.toUpperCase(), displayName, sessionId);
    },
    onSuccess: (room) => {
      setRoom(room);
      setIsHost(room.host_session_id === sessionService.getSessionId());
      navigate(`/room/${room.code}`);
    },
  });
}
