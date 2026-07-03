import { useUiStore } from "@/features/room/store/uiStore";

export function FloatingReactions() {
  const reactions = useUiStore((s) => s.reactions);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {reactions.map((r) => (
        <div
          key={r.id}
          className="absolute bottom-32 animate-float-up flex flex-col items-center"
          style={{ left: `${r.x}%` }}
        >
          <span className="text-4xl drop-shadow-lg">{r.emoji}</span>
          <span className="text-xs text-white/60 mt-1">{r.sender}</span>
        </div>
      ))}
    </div>
  );
}
