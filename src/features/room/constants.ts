export const ALLOWED_REACTIONS = ["👏", "😂", "❤️"] as const;
export type ReactionEmoji = (typeof ALLOWED_REACTIONS)[number];

export const ROOM_EVENT = {
  QUEUE_UPDATED: "queue_updated",
  SONG_SKIPPED: "song_skipped",
  REACTION: "reaction",
  APPLAUSE: "applause",
  PARTICIPANT_JOINED: "participant_joined",
  HOST_CHANGED: "host_changed",
  VOICE_SIGNAL: "voice_signal",
} as const;
