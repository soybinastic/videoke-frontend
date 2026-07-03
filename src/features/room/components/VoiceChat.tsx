import { useEffect, useRef, useState } from "react";
import { useRoomStore } from "@/features/room/store/roomStore";
import { useUiStore } from "@/features/room/store/uiStore";
import type { Participant } from "@/features/room/types";

interface VoiceChatProps {
  participants: Participant[];
}

export function VoiceChat({ participants }: VoiceChatProps) {
  const room = useRoomStore((s) => s.room);
  const { voiceChatEnabled, setVoiceChatEnabled } = useUiStore();
  const [isMuted, setIsMuted] = useState(true);
  const localStreamRef = useRef<MediaStream | null>(null);
  const peersRef = useRef<Map<string, RTCPeerConnection>>(new Map());

  const canChat = !room?.now_playing;

  useEffect(() => {
    if (!voiceChatEnabled || !canChat) {
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
      peersRef.current.forEach((pc) => pc.close());
      peersRef.current.clear();
      setIsMuted(true);
      return;
    }

    const startVoice = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        localStreamRef.current = stream;
        stream.getAudioTracks().forEach((t) => (t.enabled = false));
      } catch {
        setVoiceChatEnabled(false);
      }
    };

    startVoice();

    return () => {
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
      peersRef.current.forEach((pc) => pc.close());
      peersRef.current.clear();
    };
  }, [voiceChatEnabled, canChat, setVoiceChatEnabled]);

  const toggleMute = () => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const next = !isMuted;
    stream.getAudioTracks().forEach((t) => (t.enabled = !next));
    setIsMuted(next);
  };

  const toggleVoiceChat = () => {
    if (!canChat && !voiceChatEnabled) return;
    setVoiceChatEnabled(!voiceChatEnabled);
  };

  return (
    <div className="glass-panel rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs uppercase tracking-widest text-white/40 font-medium">Voice chat</h3>
        {!canChat && <span className="text-xs text-white/30">Between songs only</span>}
      </div>

      <p className="text-xs text-white/40">
        {canChat
          ? "Chat with friends while waiting for the next song."
          : "Voice chat pauses during performances."}
      </p>

      <div className="flex gap-2">
        <button
          onClick={toggleVoiceChat}
          disabled={!canChat && !voiceChatEnabled}
          className={`btn-ghost text-sm flex-1 ${voiceChatEnabled ? "border-party-cyan/40 bg-party-cyan/10" : ""}`}
        >
          {voiceChatEnabled ? "🎙 Connected" : "🎙 Join voice"}
        </button>
        {voiceChatEnabled && (
          <button onClick={toggleMute} className="btn-ghost text-sm">
            {isMuted ? "🔇 Unmute" : "🔊 Mute"}
          </button>
        )}
      </div>

      {voiceChatEnabled && (
        <p className="text-xs text-party-cyan/60">
          {participants.length - 1} other{participants.length !== 2 ? "s" : ""} in room
        </p>
      )}
    </div>
  );
}
