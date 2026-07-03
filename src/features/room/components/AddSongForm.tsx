import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { youtubeParser } from "@/core/parsers/youtubeParser";
import { roomRepository } from "@/features/room/api/roomRepository";
import { useRoomStore } from "@/features/room/store/roomStore";

interface AddSongFormProps {
  roomCode: string;
}

export function AddSongForm({ roomCode }: AddSongFormProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const { displayName, sessionId, isHost } = useRoomStore();

  const mutation = useMutation({
    mutationFn: () => roomRepository.addToQueue(roomCode, url, displayName, sessionId),
    onSuccess: () => {
      setUrl("");
      setError("");
    },
    onError: (err: Error) => setError(err.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!youtubeParser.extractVideoId(url)) {
      setError("Paste a valid YouTube URL");
      return;
    }
    mutation.mutate();
  };

  if (!isHost) {
    return (
      <div className="space-y-2">
        <label className="text-xs uppercase tracking-widest text-white/40 font-medium">
          Add to queue
        </label>
        <p className="text-sm text-white/30 py-3 text-center">
          Only the host can add songs to the queue
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <label className="text-xs uppercase tracking-widest text-white/40 font-medium">
        Add to queue
      </label>
      <div className="flex gap-2">
        <input
          type="url"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            setError("");
          }}
          placeholder="Paste YouTube URL..."
          className="input-field flex-1 text-sm"
        />
        <button type="submit" disabled={mutation.isPending || !url} className="btn-primary text-sm px-4">
          {mutation.isPending ? "..." : "Add"}
        </button>
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </form>
  );
}
