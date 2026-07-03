import { useMutation } from "@tanstack/react-query";
import { roomRepository } from "@/features/room/api/roomRepository";
import { useRoomStore } from "@/features/room/store/roomStore";
import { useUiStore } from "@/features/room/store/uiStore";

interface ApplauseButtonProps {
  roomCode: string;
}

export function ApplauseButton({ roomCode }: ApplauseButtonProps) {
  const displayName = useRoomStore((s) => s.displayName);
  const triggerApplause = useUiStore((s) => s.triggerApplause);

  const mutation = useMutation({
    mutationFn: () => roomRepository.sendApplause(roomCode, displayName),
  });

  const handleApplause = () => {
    triggerApplause();
    mutation.mutate();
  };

  return (
    <button
      onClick={handleApplause}
      className="btn-ghost flex items-center gap-2 text-sm hover:border-party-gold/40 hover:bg-party-gold/10"
    >
      <span className="text-lg">👏</span>
      Applause
    </button>
  );
}
