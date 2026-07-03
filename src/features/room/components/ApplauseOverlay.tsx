import { useUiStore } from "@/features/room/store/uiStore";

export function ApplauseOverlay() {
  const applauseActive = useUiStore((s) => s.applauseActive);

  if (!applauseActive) return null;

  const emojis = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    size: 1 + Math.random() * 1.5,
  }));

  return (
    <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-party-gold/5 animate-applause" />
      {emojis.map((e) => (
        <span
          key={e.id}
          className="absolute animate-float-up text-3xl"
          style={{
            left: `${e.x}%`,
            bottom: "20%",
            animationDelay: `${e.delay}s`,
            fontSize: `${e.size}rem`,
          }}
        >
          👏
        </span>
      ))}
      <p className="relative text-2xl font-display font-bold text-party-gold animate-applause">
        Bravo!
      </p>
    </div>
  );
}
