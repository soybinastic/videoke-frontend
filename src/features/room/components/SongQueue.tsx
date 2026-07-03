import { useMutation } from "@tanstack/react-query";
import { roomRepository } from "@/features/room/api/roomRepository";
import { useRoomStore } from "@/features/room/store/roomStore";
import type { QueueItem } from "@/features/room/types";

interface SongQueueProps {
  roomCode: string;
  items?: QueueItem[];
}

export function SongQueue({ roomCode, items = [] }: SongQueueProps) {
  const { sessionId, isHost, syncFromRoom } = useRoomStore();

  const removeMutation = useMutation({
    mutationFn: (itemId: string) => roomRepository.removeFromQueue(roomCode, itemId, sessionId),
    onSuccess: (room) => syncFromRoom(room, sessionId),
  });

  const queued = items.filter((i) => i.status !== "done");
  const playing = items.find((i) => i.status === "playing");
  const upNext = queued.filter((i) => i.status === "queued");

  return (
    <div className="space-y-3">
      <h3 className="text-xs uppercase tracking-widest text-white/40 font-medium">Up next</h3>

      {playing && (
        <div className="glass-panel rounded-xl p-3 border-l-2 border-party-pink">
          <p className="text-xs text-party-pink font-medium mb-1">Now playing</p>
          <p className="text-sm font-medium truncate">{playing.title}</p>
          <p className="text-xs text-white/40">{playing.added_by_name}</p>
        </div>
      )}

      {upNext.length === 0 && !playing ? (
        <p className="text-sm text-white/30 text-center py-6">Queue is empty</p>
      ) : (
        <ul className="space-y-2 max-h-64 overflow-y-auto">
          {upNext.map((item, idx) => (
            <li
              key={item.id}
              className="glass-panel rounded-xl p-3 flex items-center gap-3 group"
            >
              <span className="text-xs text-white/30 w-5 text-center">{idx + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">{item.title}</p>
                <p className="text-xs text-white/40">{item.added_by_name}</p>
              </div>
              {isHost && (
                <button
                  onClick={() => removeMutation.mutate(item.id)}
                  className="opacity-0 group-hover:opacity-100 text-white/30 hover:text-red-400 transition-all text-xs"
                  title="Remove"
                >
                  ✕
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
