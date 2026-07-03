import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { sessionService } from "@/core/session/sessionService";
import { roomRepository } from "@/features/room/api/roomRepository";
import { useRoomStore } from "@/features/room/store/roomStore";

export function useRoomSession(code: string | undefined) {
  const navigate = useNavigate();
  const { room, displayName, sessionId, setDisplayName, setSessionId, syncFromRoom } =
    useRoomStore();

  const query = useQuery({
    queryKey: ["room", code],
    queryFn: () => roomRepository.getRoom(code!),
    enabled: !!code,
    refetchInterval: 30_000,
  });

  useEffect(() => {
    if (!displayName) {
      const stored = sessionService.getDisplayName();
      if (stored) {
        setDisplayName(stored);
      } else {
        navigate("/");
      }
    }
  }, [displayName, setDisplayName, navigate]);

  useEffect(() => {
    const sid = sessionId || sessionService.getSessionId();
    setSessionId(sid);

    if (!code || !displayName) return;

    roomRepository
      .joinRoom(code, displayName, sid)
      .then((joined) => syncFromRoom(joined, sid))
      .catch(() => navigate("/"));
  }, [code, displayName, sessionId, setSessionId, syncFromRoom, navigate]);

  useEffect(() => {
    if (query.data) {
      const sid = sessionId || sessionService.getSessionId();
      syncFromRoom(query.data, sid);
    }
  }, [query.data, sessionId, syncFromRoom]);

  return {
    room: room ?? query.data,
    isLoading: query.isLoading && !room,
    isError: query.isError,
  };
}
