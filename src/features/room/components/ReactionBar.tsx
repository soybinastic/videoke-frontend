import { useMutation } from "@tanstack/react-query";
import { roomRepository } from "@/features/room/api/roomRepository";
import { ALLOWED_REACTIONS } from "@/features/room/constants";
import { useRoomStore } from "@/features/room/store/roomStore";
import { useUiStore } from "@/features/room/store/uiStore";

interface ReactionBarProps {
  roomCode: string;
}

export function ReactionBar({ roomCode }: ReactionBarProps) {
  const displayName = useRoomStore((s) => s.displayName);
  const addReaction = useUiStore((s) => s.addReaction);

  const mutation = useMutation({
    mutationFn: (emoji: string) => roomRepository.sendReaction(roomCode, emoji, displayName),
  });

  const handleReaction = (emoji: string) => {
    addReaction(emoji, displayName);
    mutation.mutate(emoji);
  };

  return (
    <div className="flex items-center justify-center gap-3">
      {ALLOWED_REACTIONS.map((emoji) => (
        <button
          key={emoji}
          onClick={() => handleReaction(emoji)}
          className="w-12 h-12 rounded-2xl glass-panel text-2xl hover:scale-110 hover:border-party-pink/40 transition-all duration-200 active:scale-95"
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
