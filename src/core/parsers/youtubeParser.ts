/** Strategy interface for video URL parsing. */
export interface VideoUrlParser {
  extractVideoId(url: string): string | null;
}

const YOUTUBE_PATTERNS = [
  /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
];

export class YouTubeUrlParser implements VideoUrlParser {
  extractVideoId(url: string): string | null {
    for (const pattern of YOUTUBE_PATTERNS) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  }
}

export const youtubeParser = new YouTubeUrlParser();
