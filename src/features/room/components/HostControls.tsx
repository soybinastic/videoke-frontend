import { useMutation } from "@tanstack/react-query";
import { roomRepository } from "@/features/room/api/roomRepository";
import { useRoomStore } from "@/features/room/store/roomStore";

interface HostControlsProps {
  roomCode: string;
}

export function HostControls({ roomCode }: HostControlsProps) {
  const { sessionId, isHost, syncFromRoom } = useRoomStore();

  const skipMutation = useMutation({
    mutationFn: () => roomRepository.skipSong(roomCode, sessionId),
    onSuccess: (room) => syncFromRoom(room, sessionId),
  });

  if (!isHost) return null;

  return (
    <div className="glass-panel rounded-2xl p-4 space-y-3">
      <h3 className="text-xs uppercase tracking-widest text-party-gold font-medium">
        Host controls
      </h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => skipMutation.mutate()}
          disabled={skipMutation.isPending}
          className="btn-ghost text-sm hover:border-party-pink/40"
        >
          ⏭ Skip song
        </button>
      </div>
    </div>
  );
}
