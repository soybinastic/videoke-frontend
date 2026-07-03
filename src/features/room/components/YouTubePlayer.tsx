interface YouTubePlayerProps {
  videoId: string | null;
}

export function YouTubePlayer({ videoId }: YouTubePlayerProps) {
  if (!videoId) {
    return (
      <div className="aspect-video w-full rounded-2xl glass-panel flex flex-col items-center justify-center gap-3">
        <div className="text-5xl opacity-40">🎤</div>
        <p className="text-white/40 text-sm">Queue a song to get the party started</p>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full rounded-2xl overflow-hidden animate-pulse-glow border border-white/10">
      <iframe
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
        title="Karaoke Player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
