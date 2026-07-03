import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { sessionService } from "@/core/session/sessionService";
import { AddSongForm } from "@/features/room/components/AddSongForm";
import { ApplauseButton } from "@/features/room/components/ApplauseButton";
import { ApplauseOverlay } from "@/features/room/components/ApplauseOverlay";
import { FloatingReactions } from "@/features/room/components/FloatingReactions";
import { HostControls } from "@/features/room/components/HostControls";
import { ParticipantsList } from "@/features/room/components/ParticipantsList";
import { ReactionBar } from "@/features/room/components/ReactionBar";
import { SongQueue } from "@/features/room/components/SongQueue";
import { VoiceChat } from "@/features/room/components/VoiceChat";
import { YouTubePlayer } from "@/features/room/components/YouTubePlayer";
import { useRoomSession } from "@/features/room/hooks/useRoomSession";
import { useRoomSocket } from "@/features/room/hooks/useRoomSocket";

export function RoomPage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const { room, isLoading, isError } = useRoomSession(code);
  useRoomSocket(code);

  const copyInvite = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(sessionService.getInviteLink(code));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="party-gradient-bg min-h-screen flex items-center justify-center">
        <p className="text-white/40 animate-pulse">Loading party...</p>
      </div>
    );
  }

  if (isError || !room) {
    return (
      <div className="party-gradient-bg min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-white/50">Room not found</p>
        <button onClick={() => navigate("/")} className="btn-primary">
          Go home
        </button>
      </div>
    );
  }

  const videoId = room.now_playing?.video_id ?? null;

  return (
    <div className="party-gradient-bg min-h-screen">
      <FloatingReactions />
      <ApplauseOverlay />

      <header className="border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/")} className="text-white/40 hover:text-white text-sm">
            ←
          </button>
          <div>
            <h1 className="font-display font-bold text-lg">{room.name}</h1>
            <p className="text-xs text-white/40 font-mono tracking-widest">{room.code}</p>
          </div>
        </div>
        <button onClick={copyInvite} className="btn-ghost text-sm">
          {copied ? "✓ Copied!" : "📋 Invite link"}
        </button>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-4">
          <YouTubePlayer videoId={videoId} />

          {room.now_playing ? (
            <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-party-pink uppercase tracking-widest">Now singing</p>
                <p className="font-medium">{room.now_playing.title}</p>
                <p className="text-sm text-white/40">{room.now_playing.added_by_name}</p>
              </div>
              <div className="flex items-center gap-3">
                <ApplauseButton roomCode={room.code} />
                <ReactionBar roomCode={room.code} />
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-4 py-2">
              <ReactionBar roomCode={room.code} />
              <ApplauseButton roomCode={room.code} />
            </div>
          )}
        </section>

        <aside className="space-y-4">
          <div className="glass-panel rounded-2xl p-4">
            <AddSongForm roomCode={room.code} />
          </div>

          <div className="glass-panel rounded-2xl p-4">
            <SongQueue roomCode={room.code} items={room.queue_items} />
          </div>

          <HostControls roomCode={room.code} />

          <div className="glass-panel rounded-2xl p-4">
            <ParticipantsList roomCode={room.code} participants={room.participants ?? []} />
          </div>

          <VoiceChat participants={room.participants ?? []} />
        </aside>
      </main>
    </div>
  );
}
