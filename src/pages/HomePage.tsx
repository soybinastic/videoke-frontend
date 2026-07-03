import { useState } from "react";
import { sessionService } from "@/core/session/sessionService";
import { useCreateRoom, useJoinRoom } from "@/features/room/hooks/useRoomMutations";

export function HomePage() {
  const [name, setName] = useState(sessionService.getDisplayName());
  const [roomName, setRoomName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [error, setError] = useState("");

  const createMutation = useCreateRoom();
  const joinMutation = useJoinRoom();

  const canProceed = name.trim().length >= 2;

  const handleCreate = () => {
    setError("");
    createMutation.mutate(
      { roomName, displayName: name },
      { onError: (err: Error) => setError(err.message) }
    );
  };

  const handleJoin = () => {
    setError("");
    joinMutation.mutate(
      { code: joinCode, displayName: name },
      { onError: (err: Error) => setError(err.message) }
    );
  };

  return (
    <div className="party-gradient-bg min-h-screen flex items-center justify-center p-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-party-purple/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-party-pink/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md space-y-8">
        <header className="text-center space-y-2">
          <div className="text-5xl mb-4">🎤</div>
          <h1 className="font-display text-5xl font-bold glow-text">Videoke</h1>
          <p className="text-white/50 text-sm">Online party karaoke with friends</p>
        </header>

        <div className="glass-panel rounded-3xl p-6 space-y-6">
          <div>
            <label className="text-xs uppercase tracking-widest text-white/40 font-medium">
              Your name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="What should we call you?"
              className="input-field mt-2"
              maxLength={50}
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs uppercase tracking-widest text-white/40 font-medium">
              Create a room
            </label>
            <input
              type="text"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              placeholder="Party name..."
              className="input-field"
              maxLength={100}
            />
            <button
              onClick={handleCreate}
              disabled={!canProceed || !roomName.trim() || createMutation.isPending}
              className="btn-primary w-full"
            >
              {createMutation.isPending ? "Creating..." : "Start a party"}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-white/30">or join</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <div className="space-y-3">
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              placeholder="Room code (e.g. ABC123)"
              className="input-field uppercase tracking-widest text-center font-mono"
              maxLength={6}
            />
            <button
              onClick={handleJoin}
              disabled={!canProceed || joinCode.length < 6 || joinMutation.isPending}
              className="btn-ghost w-full"
            >
              {joinMutation.isPending ? "Joining..." : "Join party"}
            </button>
          </div>

          {error && <p className="text-sm text-red-400 text-center">{error}</p>}
        </div>
      </div>
    </div>
  );
}
