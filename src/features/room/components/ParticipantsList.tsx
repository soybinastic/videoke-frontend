import { useMutation } from "@tanstack/react-query";
import { roomRepository } from "@/features/room/api/roomRepository";
import { useRoomStore } from "@/features/room/store/roomStore";
import type { Participant } from "@/features/room/types";

interface ParticipantsListProps {
  roomCode: string;
  participants: Participant[];
}

export function ParticipantsList({ roomCode, participants }: ParticipantsListProps) {
  const { sessionId, isHost, syncFromRoom } = useRoomStore();

  const transferMutation = useMutation({
    mutationFn: (participantId: string) =>
      roomRepository.transferHost(roomCode, sessionId, participantId),
    onSuccess: (room) => syncFromRoom(room, sessionId),
  });

  return (
    <div className="space-y-3">
      <h3 className="text-xs uppercase tracking-widest text-white/40 font-medium">
        In the room · {participants.length}
      </h3>
      <ul className="space-y-2">
        {participants.map((p) => (
          <li
            key={p.id}
            className="glass-panel rounded-xl px-3 py-2 text-sm flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-2 h-2 rounded-full bg-party-cyan animate-pulse shrink-0" />
              <span className="truncate">{p.display_name}</span>
              {p.is_host && <span className="text-xs text-party-gold shrink-0">★ Host</span>}
            </div>
            {isHost && !p.is_host && p.session_id !== sessionId && (
              <button
                onClick={() => transferMutation.mutate(p.id)}
                disabled={transferMutation.isPending}
                className="text-xs text-party-gold/80 hover:text-party-gold shrink-0 btn-ghost py-1 px-2"
              >
                Make host
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
